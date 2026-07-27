import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = path.resolve(siteRoot, "..");
const generatedDirectory = path.join(siteRoot, "src", "generated");
const generatedFile = path.join(generatedDirectory, "atlas.json");
const repository =
  process.env.GITHUB_REPOSITORY ?? "SkyeNygaard/AI-Safety-Roadmap";
const repositoryUrl = `https://github.com/${repository}`;

const paths = {
  overview: "research/README.md",
  funding: "research/funding.md",
  mats: "research/mats_strategy.md",
  engineering: "research/experiments/engineering.md",
  theory: "research/experiments/theory.md",
  future: "research/future_directions.md",
  sourceIndex: "resources/source_index.md",
  ecosystem: "resources/github_ecosystem.md",
  landscapes: [
    "research/landscape/agent_control.md",
    "research/landscape/reward_evaluator_integrity.md",
    "research/landscape/agent_security.md",
    "research/landscape/monitorability_interpretability.md",
    "research/landscape/oversight_auditing.md",
    "research/landscape/theory_safety_cases.md",
  ],
};

marked.setOptions({
  gfm: true,
  breaks: false,
});

function fail(message) {
  throw new Error(`[content] ${message}`);
}

async function readSource(sourcePath) {
  return readFile(path.join(repositoryRoot, sourcePath), "utf8");
}

function lex(markdown) {
  return marked.lexer(markdown);
}

function normalizeText(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenText(token) {
  if (!token) return "";
  if (Array.isArray(token)) return token.map(tokenText).join(" ");
  if (token.type === "link") {
    return token.tokens ? tokenText(token.tokens) : token.text ?? "";
  }
  if (token.tokens) return tokenText(token.tokens);
  if (token.items) return token.items.map(tokenText).join(" ");
  if (token.rows) return token.rows.map(tokenText).join(" ");
  if (token.header) return tokenText(token.header);
  return token.text ?? token.raw ?? "";
}

function walkTokens(tokens, visitor) {
  for (const token of tokens) {
    visitor(token);
    if (token.tokens) walkTokens(token.tokens, visitor);
    if (token.items) walkTokens(token.items, visitor);
    if (token.header) walkTokens(token.header, visitor);
    if (token.rows) {
      for (const row of token.rows) walkTokens(row, visitor);
    }
  }
}

function headingSections(tokens, depth) {
  const sections = [];
  let current;

  for (const token of tokens) {
    if (token.type === "heading" && token.depth === depth) {
      if (current) sections.push(current);
      current = {
        title: normalizeText(tokenText(token)),
        tokens: [],
      };
      continue;
    }
    if (current) current.tokens.push(token);
  }

  if (current) sections.push(current);
  return sections;
}

function requireSection(tokens, heading, sourcePath) {
  const section = headingSections(tokens, 2).find(
    (candidate) => candidate.title.toLowerCase() === heading.toLowerCase(),
  );
  if (!section) fail(`${sourcePath} is missing the "${heading}" section`);
  return section;
}

function rewriteHref(href, sourcePath) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("#")
  ) {
    return href;
  }

  const [target, fragment] = href.split("#", 2);
  const resolved = path.posix.normalize(
    path.posix.join(path.posix.dirname(sourcePath), target),
  );
  return `${repositoryUrl}/blob/main/${resolved}${fragment ? `#${fragment}` : ""}`;
}

function renderTokens(tokens, sourcePath) {
  const html = marked.parser(tokens);
  return html.replace(/href="([^"]+)"/g, (_match, href) => {
    const rewritten = rewriteHref(href, sourcePath);
    const external =
      rewritten.startsWith("http://") || rewritten.startsWith("https://");
    return `href="${rewritten}"${external ? ' target="_blank" rel="noreferrer"' : ""}`;
  });
}

function renderSection(section, sourcePath) {
  return renderTokens(section.tokens, sourcePath);
}

function extractField(tokens, label) {
  const raw = tokens.map((token) => token.raw ?? "").join("");
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const markdownMatch = raw.match(
    new RegExp(
      `\\*\\*${escapedLabel}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*(?:[-*+]\\s+)?\\*\\*[^\\n*]+:\\*\\*|\\n\\s*\\n|$)`,
      "i",
    ),
  );
  if (markdownMatch) return normalizeText(markdownMatch[1]);

  const normalizedLabel = label.toLowerCase();
  let value = "";

  walkTokens(tokens, (token) => {
    if (value || !["paragraph", "list_item"].includes(token.type)) return;
    const text = normalizeText(tokenText(token));
    if (text.toLowerCase().startsWith(`${normalizedLabel}:`)) {
      value = text.slice(label.length + 1).trim();
    }
  });

  return value;
}

function extractLinks(tokens) {
  const links = [];
  walkTokens(tokens, (token) => {
    if (token.type !== "link" || !token.href) return;
    const href = token.href;
    const label = normalizeText(tokenText(token));
    if (!links.some((link) => link.href === href && link.label === label)) {
      links.push({ label, href });
    }
  });
  return links;
}

function listCount(tokens, headingNames) {
  const subsection = headingSections(tokens, 3).find((section) =>
    headingNames.some(
      (heading) => section.title.toLowerCase() === heading.toLowerCase(),
    ),
  );
  if (!subsection) return 0;
  const list = subsection.tokens.find((token) => token.type === "list");
  return list?.items?.length ?? 0;
}

function stripDocumentHeader(tokens) {
  const firstSectionIndex = tokens.findIndex(
    (token) => token.type === "heading" && token.depth === 2,
  );
  return firstSectionIndex >= 0 ? tokens.slice(firstSectionIndex) : tokens;
}

function compactExcerpt(tokens, maxLength = 280) {
  const paragraph = tokens.find((token) => token.type === "paragraph");
  const text = paragraph ? normalizeText(tokenText(paragraph)) : "";
  return text.length > maxLength ? `${text.slice(0, maxLength).trim()}…` : text;
}

async function parseOverview() {
  const markdown = await readSource(paths.overview);
  const tokens = lex(markdown);
  const snapshot = extractField(tokens, "Snapshot date");
  const intendedReader = extractField(tokens, "Intended reader");
  if (!snapshot || !intendedReader) {
    fail(`${paths.overview} must declare Snapshot date and Intended reader`);
  }

  const firstHeadingIndex = tokens.findIndex(
    (token) => token.type === "heading" && token.depth === 2,
  );
  const introductionTokens = tokens
    .slice(1, firstHeadingIndex)
    .filter(
      (token) =>
        token.type !== "paragraph" ||
        !normalizeText(tokenText(token)).startsWith("Snapshot date:"),
    );

  return {
    snapshot,
    intendedReader,
    introductionHtml: renderTokens(introductionTokens, paths.overview),
    coverageHtml: renderSection(
      requireSection(tokens, "Coverage boundary", paths.overview),
      paths.overview,
    ),
    hardwareHtml: renderSection(
      requireSection(tokens, "Hardware feasibility tiers", paths.overview),
      paths.overview,
    ),
    startingPortfolioHtml: renderSection(
      requireSection(tokens, "Current best starting portfolio", paths.overview),
      paths.overview,
    ),
    limitationsHtml: renderSection(
      requireSection(tokens, "Claims this guide does not make", paths.overview),
      paths.overview,
    ),
  };
}

async function parseLandscape(sourcePath, snapshot) {
  const markdown = await readSource(sourcePath);
  const tokens = lex(markdown);
  const titleToken = tokens.find(
    (token) => token.type === "heading" && token.depth === 1,
  );
  const title = titleToken ? normalizeText(tokenText(titleToken)) : "";
  const mode = extractField(tokens, "Primary mode");
  const landscapeSnapshot = extractField(tokens, "Landscape snapshot");
  if (!title || !mode) fail(`${sourcePath} is missing its title or primary mode`);
  if (landscapeSnapshot !== snapshot) {
    fail(`${sourcePath} has snapshot ${landscapeSnapshot}; expected ${snapshot}`);
  }

  const h2 = headingSections(tokens, 2);
  const introduction =
    h2.find((section) =>
      [
        "what this field is trying to do",
        "threat model",
        "what “monitorability” means here",
        "two related problems",
        "the terminology problem",
        "why this category exists",
      ].includes(section.title.toLowerCase()),
    ) ?? h2[0];
  const state = h2.find((section) =>
    section.title.toLowerCase().startsWith("where things stand"),
  );
  const questions = h2.find((section) =>
    /(solo-research|strong laptop-scale)/i.test(section.title),
  );

  return {
    id: path.basename(sourcePath, ".md"),
    title,
    mode,
    summary: compactExcerpt(introduction.tokens),
    summaryHtml: renderSection(introduction, sourcePath),
    establishedCount: state
      ? listCount(state.tokens, ["Established", "Relatively solid"])
      : 0,
    openCount: state
      ? listCount(state.tokens, ["Open or disputed", "Genuinely unsettled"])
      : 0,
    soloHtml: questions ? renderSection(questions, sourcePath) : "",
    detailHtml: renderTokens(stripDocumentHeader(tokens), sourcePath),
    sourcePath,
  };
}

function extractFollowingBlock(tokens, label) {
  const target = label.toLowerCase();
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (
      token.type === "paragraph" &&
      normalizeText(tokenText(token)).toLowerCase() === target
    ) {
      const next = tokens[index + 1];
      return next ? normalizeText(tokenText(next)) : "";
    }
  }
  return "";
}

async function parseExperimentFile(sourcePath, track, snapshot) {
  const markdown = await readSource(sourcePath);
  const tokens = lex(markdown);
  const fileSnapshot = extractField(tokens, "Snapshot");
  if (fileSnapshot !== snapshot) {
    fail(`${sourcePath} has snapshot ${fileSnapshot}; expected ${snapshot}`);
  }

  return headingSections(tokens, 2)
    .filter((section) => /^[ET]\d+\./.test(section.title))
    .map((section) => {
      const match = section.title.match(/^([ET]\d+)\.\s+(.+)$/);
      if (!match) fail(`Could not parse experiment heading "${section.title}"`);
      const [, id, title] = match;
      const question = extractField(section.tokens, "Decision question");
      if (!question) fail(`${sourcePath} ${id} is missing its Decision question`);

      const tierAndCost =
        extractField(section.tokens, "Tier and cost") ||
        extractField(section.tokens, "Compute");
      const expectedOutput =
        extractField(section.tokens, "Expected artifact") ||
        extractFollowingBlock(section.tokens, "Expected outputs");
      const decisionRule =
        extractField(section.tokens, "Kill rule") ||
        extractFollowingBlock(section.tokens, "Go/no-go");
      const levels = [...new Set(tierAndCost.match(/\bL[0-3]\b/g) ?? [])];
      const execution =
        /\b(hosted|api|rented|frontier|h100|gpu)\b/i.test(tierAndCost)
          ? "Local pilot + external extension"
          : "Local";

      return {
        id,
        title,
        track,
        question,
        tierAndCost,
        levels,
        execution,
        expectedOutput,
        decisionRule,
        searchText: normalizeText(tokenText(section.tokens)).toLowerCase(),
        detailHtml: renderSection(section, sourcePath),
        sourcePath,
      };
    });
}

async function parseFunding(snapshot) {
  const markdown = await readSource(paths.funding);
  const tokens = lex(markdown);
  const checkedMatch = markdown.match(/^Checked\s+(\d{4}-\d{2}-\d{2})\./m);
  const checked = checkedMatch?.[1] ?? "";
  if (checked !== snapshot) {
    fail(`${paths.funding} has checked date ${checked}; expected ${snapshot}`);
  }

  const groups = [];
  for (const group of headingSections(tokens, 2)) {
    if (
      !["Time-sensitive now", "Plausible now", "Priority signals, not open routes"].includes(
        group.title,
      )
    ) {
      continue;
    }

    const opportunities = headingSections(group.tokens, 3).map((opportunity) => {
      const status = extractField(opportunity.tokens, "Status");
      const links = extractLinks(opportunity.tokens).map((link) => ({
        ...link,
        href: rewriteHref(link.href, paths.funding),
      }));
      return {
        title: opportunity.title,
        group: group.title,
        status,
        links,
        html: renderSection(opportunity, paths.funding),
        searchText: normalizeText(tokenText(opportunity.tokens)).toLowerCase(),
      };
    });

    groups.push({
      title: group.title,
      opportunities,
    });
  }

  return {
    checked,
    groups,
    signalsHtml: renderSection(
      requireSection(tokens, "What funders consistently reward", paths.funding),
      paths.funding,
    ),
    sequenceHtml: renderSection(
      requireSection(tokens, "Recommended sequence", paths.funding),
      paths.funding,
    ),
  };
}

async function parseMats(snapshot) {
  const markdown = await readSource(paths.mats);
  const tokens = lex(markdown);
  const checkedMatch = markdown.match(/^Checked\s+(\d{4}-\d{2}-\d{2})\./m);
  if (checkedMatch?.[1] !== snapshot) {
    fail(`${paths.mats} must be checked on ${snapshot}`);
  }

  return {
    statusHtml: renderSection(
      requireSection(tokens, "Current status", paths.mats),
      paths.mats,
    ),
    portfolioHtml: renderSection(
      requireSection(tokens, "Best portfolio choices from this repository", paths.mats),
      paths.mats,
    ),
    artifactHtml: renderSection(
      requireSection(tokens, "What the artifact must demonstrate", paths.mats),
      paths.mats,
    ),
  };
}

function labelsFromText(text) {
  return [
    ...new Set(
      [...text.matchAll(/\[([A-Z][A-Z0-9 /;,.-]+)\]/g)].map((match) =>
        match[1].trim(),
      ),
    ),
  ];
}

async function parseSourceFile(sourcePath, collection) {
  const markdown = await readSource(sourcePath);
  const tokens = lex(markdown);
  const entries = [];
  let category = "";
  let subcategory = "";

  for (const token of tokens) {
    if (token.type === "heading" && token.depth === 2) {
      category = normalizeText(tokenText(token));
      subcategory = "";
      continue;
    }
    if (token.type === "heading" && token.depth === 3) {
      subcategory = normalizeText(tokenText(token));
      continue;
    }
    if (token.type !== "list") continue;

    for (const item of token.items ?? []) {
      const links = extractLinks(item.tokens ?? [item]);
      const externalLinks = links.filter((link) =>
        /^https?:\/\//.test(link.href),
      );
      if (externalLinks.length === 0) continue;
      const text = normalizeText(tokenText(item));
      const title = externalLinks[0].label || text.split(".")[0];
      entries.push({
        title,
        category,
        subcategory,
        collection,
        labels: labelsFromText(text),
        links: externalLinks,
        text,
        html: renderTokens(item.tokens ?? [item], sourcePath),
        searchText: `${title} ${category} ${subcategory} ${text}`.toLowerCase(),
      });
    }
  }

  return entries;
}

async function parseFuture(snapshot) {
  const markdown = await readSource(paths.future);
  const tokens = lex(markdown);
  const forecastDate = extractField(tokens, "Forecast date");
  if (forecastDate !== snapshot) {
    fail(`${paths.future} has forecast date ${forecastDate}; expected ${snapshot}`);
  }

  const horizons = headingSections(tokens, 2)
    .filter((section) => /-month forecasts/.test(section.title))
    .map((section) => ({
      title: section.title,
      html: renderSection(section, paths.future),
    }));
  if (horizons.length !== 3) {
    fail(`${paths.future} must contain 6-, 12-, and 24-month forecast sections`);
  }

  return {
    interpretationHtml: renderSection(
      requireSection(tokens, "Interpretation", paths.future),
      paths.future,
    ),
    horizons,
    portfolioHtml: renderSection(
      requireSection(tokens, "Portfolio implications", paths.future),
      paths.future,
    ),
  };
}

async function validateRelativeLinks(sourcePaths) {
  const failures = [];
  const linkPattern = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;

  for (const sourcePath of sourcePaths) {
    const markdown = await readSource(sourcePath);
    for (const match of markdown.matchAll(linkPattern)) {
      const rawTarget = match[1].split(/\s+/, 1)[0].replace(/[<>]/g, "");
      if (
        !rawTarget ||
        /^(#|\/|https?:\/\/|mailto:)/.test(rawTarget)
      ) {
        continue;
      }
      const target = decodeURIComponent(rawTarget.split("#", 1)[0]);
      const resolved = path.resolve(
        repositoryRoot,
        path.dirname(sourcePath),
        target,
      );
      try {
        await stat(resolved);
      } catch {
        failures.push(`${sourcePath} -> ${target}`);
      }
    }
  }

  if (failures.length > 0) {
    fail(`Unresolved relative Markdown links:\n${failures.join("\n")}`);
  }
}

async function main() {
  const overview = await parseOverview();
  const allSourcePaths = [
    paths.overview,
    paths.funding,
    paths.mats,
    paths.engineering,
    paths.theory,
    paths.future,
    paths.sourceIndex,
    paths.ecosystem,
    ...paths.landscapes,
  ];

  await validateRelativeLinks(allSourcePaths);

  const [landscapes, engineering, theory, funding, mats, future, evidence, tools] =
    await Promise.all([
      Promise.all(
        paths.landscapes.map((sourcePath) =>
          parseLandscape(sourcePath, overview.snapshot),
        ),
      ),
      parseExperimentFile(
        paths.engineering,
        "Engineering",
        overview.snapshot,
      ),
      parseExperimentFile(paths.theory, "Theory", overview.snapshot),
      parseFunding(overview.snapshot),
      parseMats(overview.snapshot),
      parseFuture(overview.snapshot),
      parseSourceFile(paths.sourceIndex, "Evidence"),
      parseSourceFile(paths.ecosystem, "Implementation"),
    ]);

  const experiments = [...engineering, ...theory];
  const sources = [...evidence, ...tools];
  const uniqueOutboundLinks = new Set(
    sources.flatMap((source) => source.links.map((link) => link.href)),
  ).size;

  if (landscapes.length !== 6) fail("Expected six landscape chapters");
  if (engineering.length !== 17) fail("Expected 17 engineering experiments");
  if (theory.length !== 10) fail("Expected 10 theory experiments");
  if (funding.groups.flatMap((group) => group.opportunities).length < 7) {
    fail("Funding map unexpectedly contains fewer than seven opportunities");
  }

  const atlas = {
    meta: {
      title: "AI Safety Research Atlas",
      snapshot: overview.snapshot,
      intendedReader: overview.intendedReader,
      repositoryUrl,
      sourceFiles: allSourcePaths.length,
      landscapeCount: landscapes.length,
      experimentCount: experiments.length,
      evidenceEntryCount: evidence.length,
      implementationEntryCount: tools.length,
      uniqueOutboundLinks,
    },
    overview,
    landscapes,
    experiments,
    funding,
    mats,
    future,
    sources,
  };

  await mkdir(generatedDirectory, { recursive: true });
  await writeFile(generatedFile, `${JSON.stringify(atlas, null, 2)}\n`);
  console.log(
    `Built ${path.relative(repositoryRoot, generatedFile)} from ${allSourcePaths.length} Markdown files: ` +
      `${landscapes.length} landscapes, ${experiments.length} experiments, ` +
      `${sources.length} source entries, ${uniqueOutboundLinks} unique links.`,
  );
}

await main();
