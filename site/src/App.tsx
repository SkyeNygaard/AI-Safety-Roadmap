import { useMemo, useState } from "react";
import atlasData from "./generated/atlas.json";
import type {
  Atlas,
  Experiment,
  FundingOpportunity,
  Landscape,
  SourceEntry,
} from "./types";

const atlas = atlasData as Atlas;
const humanSnapshot = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${atlas.meta.snapshot}T12:00:00Z`));

function Markdown({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={`markdown ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function SourceLink({ sourcePath }: { sourcePath: string }) {
  return (
    <a
      className="source-link"
      href={`${atlas.meta.repositoryUrl}/blob/main/${sourcePath}`}
      target="_blank"
      rel="noreferrer"
    >
      Canonical Markdown <span aria-hidden="true">↗</span>
    </a>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index" aria-hidden="true">
        {index}
      </div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="AI Safety Research Atlas home">
        <span className="wordmark-mark" aria-hidden="true">
          A
        </span>
        <span>Safety Research Atlas</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#funding">Funding</a>
        <a href="#landscape">Landscape</a>
        <a href="#experiments">Experiments</a>
        <a href="#forecasts">Forecasts</a>
        <a href="#sources">Sources</a>
      </nav>
      <span className="header-date">{atlas.meta.snapshot}</span>
    </header>
  );
}

function Hero() {
  return (
    <main id="top">
      <section className="hero page-shell" aria-labelledby="hero-title">
        <div className="hero-main">
          <p className="eyebrow">Technical research field guide · {humanSnapshot}</p>
          <h1 id="hero-title">
            What we know.
            <br />
            What remains open.
            <br />
            What to test next.
          </h1>
          <Markdown html={atlas.overview.introductionHtml} className="hero-intro" />
        </div>
        <aside className="hero-aside" aria-label="Atlas scope and counts">
          <div className="stat-grid">
            <div>
              <strong>{atlas.meta.landscapeCount}</strong>
              <span>research chapters</span>
            </div>
            <div>
              <strong>{atlas.meta.experimentCount}</strong>
              <span>handoff-ready experiments</span>
            </div>
            <div>
              <strong>{atlas.meta.uniqueOutboundLinks}</strong>
              <span>linked resources</span>
            </div>
            <div>
              <strong>{atlas.meta.sourceFiles}</strong>
              <span>canonical source files</span>
            </div>
          </div>
          <div className="scope-note">
            <p className="scope-label">Coverage note</p>
            <Markdown html={atlas.overview.coverageHtml} />
          </div>
        </aside>
      </section>
      <div className="snapshot-banner">
        <div className="page-shell snapshot-inner">
          <span>
            Frozen snapshot: <strong>{humanSnapshot}</strong>
          </span>
          <span>
            Funding pages and recent preprints age quickly. Follow the primary links before acting.
          </span>
        </div>
      </div>
    </main>
  );
}

function FundingCard({
  opportunity,
  urgent,
}: {
  opportunity: FundingOpportunity;
  urgent: boolean;
}) {
  return (
    <details className={`funding-card${urgent ? " is-urgent" : ""}`}>
      <summary>
        <span className="funding-rail" aria-hidden="true" />
        <span className="funding-summary">
          <span className="funding-status">
            {urgent ? "Time-sensitive" : opportunity.group}
          </span>
          <strong>{opportunity.title}</strong>
          {opportunity.status ? <span>{opportunity.status}</span> : null}
        </span>
        <span className="disclosure" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="funding-body">
        <Markdown html={opportunity.html} />
      </div>
    </details>
  );
}

function Funding() {
  const [activeGroup, setActiveGroup] = useState(atlas.funding.groups[0].title);
  const group =
    atlas.funding.groups.find((item) => item.title === activeGroup) ??
    atlas.funding.groups[0];

  return (
    <section id="funding" className="section page-shell">
      <SectionHeading
        index="01"
        eyebrow={`Funding radar · checked ${atlas.funding.checked}`}
        title="What people are looking to fund"
        description="Open routes, rolling possibilities, and priority signals are separated so a closed call never looks like an application opportunity."
      />

      <div className="funding-layout">
        <div>
          <div className="segmented-control" aria-label="Funding status">
            {atlas.funding.groups.map((item) => (
              <button
                key={item.title}
                type="button"
                className={item.title === group.title ? "is-active" : ""}
                aria-pressed={item.title === group.title}
                onClick={() => setActiveGroup(item.title)}
              >
                {item.title}
                <span>{item.opportunities.length}</span>
              </button>
            ))}
          </div>
          <div className="funding-list">
            {group.opportunities.map((opportunity) => (
              <FundingCard
                key={opportunity.title}
                opportunity={opportunity}
                urgent={group.title === "Time-sensitive now"}
              />
            ))}
          </div>
        </div>

        <aside className="funder-signals">
          <p className="eyebrow">Repeated selection signals</p>
          <h3>What a fundable project tends to show</h3>
          <Markdown html={atlas.funding.signalsHtml} />
          <details className="quiet-details">
            <summary>Recommended funding sequence</summary>
            <Markdown html={atlas.funding.sequenceHtml} />
          </details>
        </aside>
      </div>

      <div className="mats-strip">
        <div>
          <p className="eyebrow">MATS application signal</p>
          <h3>A finished artifact beats a long idea list.</h3>
        </div>
        <div>
          <Markdown html={atlas.mats.statusHtml} />
          <details className="quiet-details">
            <summary>Best portfolio choices for MATS</summary>
            <Markdown html={atlas.mats.portfolioHtml} />
            <Markdown html={atlas.mats.artifactHtml} />
          </details>
        </div>
      </div>
    </section>
  );
}

function LandscapeChapter({ landscape }: { landscape: Landscape }) {
  return (
    <article className="landscape-chapter">
      <div className="chapter-header">
        <p className="mode-label">{landscape.mode}</p>
        <h3>{landscape.title}</h3>
      </div>
      <Markdown html={landscape.summaryHtml} className="chapter-summary" />
      <div className="state-counts">
        <span>
          <strong>{landscape.establishedCount}</strong> established strands
        </span>
        <span>
          <strong>{landscape.openCount}</strong> open questions
        </span>
      </div>
      {landscape.soloHtml ? (
        <div className="solo-box">
          <p className="eyebrow">Laptop-scale entry points</p>
          <Markdown html={landscape.soloHtml} />
        </div>
      ) : null}
      <details className="chapter-details">
        <summary>Read the full field note</summary>
        <Markdown html={landscape.detailHtml} />
        <SourceLink sourcePath={landscape.sourcePath} />
      </details>
    </article>
  );
}

function LandscapeSection() {
  const [selectedId, setSelectedId] = useState(atlas.landscapes[0].id);
  const selected =
    atlas.landscapes.find((landscape) => landscape.id === selectedId) ??
    atlas.landscapes[0];

  return (
    <section id="landscape" className="section section-tint">
      <div className="page-shell">
        <SectionHeading
          index="02"
          eyebrow="State of the field"
          title="Six chapters, one research frontier"
          description="Each chapter separates reported evidence from active disagreement and ends with work that fits the stated hardware constraint."
        />
        <div className="landscape-layout">
          <div className="chapter-nav" role="tablist" aria-label="Research chapters">
            {atlas.landscapes.map((landscape, index) => (
              <button
                key={landscape.id}
                type="button"
                role="tab"
                aria-selected={landscape.id === selected.id}
                aria-controls="selected-landscape"
                className={landscape.id === selected.id ? "is-active" : ""}
                onClick={() => setSelectedId(landscape.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {landscape.title}
              </button>
            ))}
          </div>
          <div id="selected-landscape" role="tabpanel">
            <LandscapeChapter landscape={selected} />
          </div>
        </div>
      </div>
    </section>
  );
}

const levelOptions = ["All tiers", "L0", "L1", "L2", "L3"] as const;
const trackOptions = ["All", "Engineering", "Theory"] as const;

function ExperimentRow({ experiment }: { experiment: Experiment }) {
  return (
    <details className="experiment-row">
      <summary>
        <span className="experiment-id">{experiment.id}</span>
        <span className="experiment-title">
          <strong>{experiment.title}</strong>
          <span>{experiment.question}</span>
        </span>
        <span className="experiment-meta">
          <span>{experiment.track}</span>
          <span>{experiment.levels.join(" · ") || "Local"}</span>
        </span>
        <span className="disclosure" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="experiment-body">
        <div className="experiment-brief">
          <div>
            <p className="eyebrow">Compute shape</p>
            <p>{experiment.tierAndCost}</p>
          </div>
          {experiment.expectedOutput ? (
            <div>
              <p className="eyebrow">Expected output</p>
              <p>{experiment.expectedOutput}</p>
            </div>
          ) : null}
          {experiment.decisionRule ? (
            <div>
              <p className="eyebrow">Stop / go-no-go</p>
              <p>{experiment.decisionRule}</p>
            </div>
          ) : null}
        </div>
        <Markdown html={experiment.detailHtml} />
        <SourceLink sourcePath={experiment.sourcePath} />
      </div>
    </details>
  );
}

function Experiments() {
  const [query, setQuery] = useState("");
  const [track, setTrack] =
    useState<(typeof trackOptions)[number]>("All");
  const [level, setLevel] =
    useState<(typeof levelOptions)[number]>("All tiers");
  const [localOnly, setLocalOnly] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return atlas.experiments.filter((experiment) => {
      if (track !== "All" && experiment.track !== track) return false;
      if (level !== "All tiers" && !experiment.levels.includes(level)) return false;
      if (localOnly && experiment.execution !== "Local") return false;
      return (
        !normalized ||
        experiment.searchText.includes(normalized) ||
        experiment.title.toLowerCase().includes(normalized) ||
        experiment.id.toLowerCase() === normalized
      );
    });
  }, [level, localOnly, query, track]);

  return (
    <section id="experiments" className="section page-shell">
      <SectionHeading
        index="03"
        eyebrow="Experiment portfolio"
        title="Work one person can actually run"
        description={`${atlas.meta.experimentCount} plans include a decision question, protocol, confounds, compute shape, and an explicit reason to stop.`}
      />

      <div className="experiment-toolbar">
        <label className="search-field">
          <span className="visually-hidden">Search experiments</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions, methods, or IDs"
          />
        </label>
        <div className="filter-group" aria-label="Experiment track">
          {trackOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={track === option ? "is-active" : ""}
              aria-pressed={track === option}
              onClick={() => setTrack(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <label className="select-field">
          <span>Tier</span>
          <select
            value={level}
            onChange={(event) =>
              setLevel(event.target.value as (typeof levelOptions)[number])
            }
          >
            {levelOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="check-field">
          <input
            type="checkbox"
            checked={localOnly}
            onChange={(event) => setLocalOnly(event.target.checked)}
          />
          <span>Local only</span>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        Showing <strong>{filtered.length}</strong> of {atlas.experiments.length} experiments
      </p>
      <div className="experiment-list">
        {filtered.map((experiment) => (
          <ExperimentRow key={experiment.id} experiment={experiment} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state">
          No experiment matches those filters. Try a broader search or reset the tier.
        </div>
      ) : null}
    </section>
  );
}

function DecisionAid() {
  return (
    <section id="choose" className="section decision-section">
      <div className="page-shell">
        <SectionHeading
          index="04"
          eyebrow="Decision aid"
          title="Choose by the artifact you can finish"
          description="The recommended starts are judgments, not literature findings. Use them to narrow the portfolio, then do a fresh novelty check."
        />
        <div className="decision-grid">
          <div className="paper-panel">
            <p className="eyebrow">Current starting portfolio</p>
            <Markdown html={atlas.overview.startingPortfolioHtml} />
          </div>
          <div className="paper-panel">
            <p className="eyebrow">Hardware reality</p>
            <Markdown html={atlas.overview.hardwareHtml} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Forecasts() {
  return (
    <section id="forecasts" className="section page-shell">
      <SectionHeading
        index="05"
        eyebrow="Calibrated forecasts"
        title="Likely directions, clearly marked as predictions"
        description="These forecasts guide portfolio allocation. They are not reported findings and should not be cited as such."
      />
      <div className="forecast-warning">
        <span>Forecast, not fact</span>
        <Markdown html={atlas.future.interpretationHtml} />
      </div>
      <div className="forecast-list">
        {atlas.future.horizons.map((horizon, index) => (
          <details key={horizon.title} open={index === 0}>
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{horizon.title}</strong>
              <span className="disclosure" aria-hidden="true">
                +
              </span>
            </summary>
            <Markdown html={horizon.html} />
          </details>
        ))}
      </div>
      <details className="portfolio-details">
        <summary>Portfolio implications and rebalancing triggers</summary>
        <Markdown html={atlas.future.portfolioHtml} />
      </details>
    </section>
  );
}

function SourceCard({ source }: { source: SourceEntry }) {
  return (
    <details className="source-card">
      <summary>
        <span className="source-type">{source.collection}</span>
        <span>
          <strong>{source.title}</strong>
          <span>
            {source.subcategory || source.category}
            {source.labels.length ? ` · ${source.labels.join(" · ")}` : ""}
          </span>
        </span>
        <span className="disclosure" aria-hidden="true">
          +
        </span>
      </summary>
      <Markdown html={source.html} />
    </details>
  );
}

function Sources() {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("All");
  const [category, setCategory] = useState("All categories");
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(
    () => [
      "All categories",
      ...Array.from(new Set(atlas.sources.map((source) => source.category))).sort(),
    ],
    [],
  );
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return atlas.sources.filter((source) => {
      if (collection !== "All" && source.collection !== collection) return false;
      if (category !== "All categories" && source.category !== category) return false;
      return !normalized || source.searchText.includes(normalized);
    });
  }, [category, collection, query]);
  const visible = expanded ? filtered : filtered.slice(0, 12);

  return (
    <section id="sources" className="section source-section">
      <div className="page-shell">
        <SectionHeading
          index="06"
          eyebrow="Evidence library"
          title="Trace every claim back to a source"
          description="Preprints, lab reports, discussions, code, and mutable program pages remain visibly distinct."
        />
        <div className="source-toolbar">
          <label className="search-field">
            <span className="visually-hidden">Search sources</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setExpanded(false);
              }}
              placeholder="Search papers, organizations, methods"
            />
          </label>
          <div className="filter-group" aria-label="Source collection">
            {["All", "Evidence", "Implementation"].map((option) => (
              <button
                key={option}
                type="button"
                className={collection === option ? "is-active" : ""}
                aria-pressed={collection === option}
                onClick={() => {
                  setCollection(option);
                  setExpanded(false);
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <label className="select-field source-select">
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setExpanded(false);
              }}
            >
              {categories.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          <strong>{filtered.length}</strong> indexed entries ·{" "}
          {atlas.meta.uniqueOutboundLinks} unique links
        </p>
        <div className="source-list">
          {visible.map((source, index) => (
            <SourceCard
              key={`${source.collection}-${source.title}-${index}`}
              source={source}
            />
          ))}
        </div>
        {filtered.length > 12 ? (
          <button
            type="button"
            className="load-more"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show the first 12" : `Show all ${filtered.length} entries`}
          </button>
        ) : null}
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id="method" className="section page-shell method-section">
      <SectionHeading
        index="07"
        eyebrow="Method and limits"
        title="What this atlas does not establish"
      />
      <div className="method-grid">
        <Markdown html={atlas.overview.limitationsHtml} />
        <div className="canonical-note">
          <p className="eyebrow">One source of truth</p>
          <h3>The website is a view, not a second research archive.</h3>
          <p>
            Every chapter, experiment, deadline, forecast, and reference is generated from the
            repository’s Markdown during the build. Change the Markdown and the interface changes
            with it.
          </p>
          <a
            href={`${atlas.meta.repositoryUrl}/tree/main/research`}
            target="_blank"
            rel="noreferrer"
          >
            Browse the canonical research files <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="page-shell footer-inner">
        <div>
          <span className="wordmark-mark" aria-hidden="true">
            A
          </span>
          <strong>AI Safety Research Atlas</strong>
        </div>
        <p>
          Curated technical-safety map · snapshot {atlas.meta.snapshot} ·{" "}
          {atlas.meta.sourceFiles} canonical Markdown files
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Funding />
      <LandscapeSection />
      <Experiments />
      <DecisionAid />
      <Forecasts />
      <Sources />
      <Method />
      <Footer />
    </>
  );
}
