export type FundingOpportunity = {
  title: string;
  group: string;
  status: string;
  links: Array<{ label: string; href: string }>;
  html: string;
  searchText: string;
};

export type Landscape = {
  id: string;
  title: string;
  mode: string;
  summary: string;
  summaryHtml: string;
  establishedCount: number;
  openCount: number;
  soloHtml: string;
  detailHtml: string;
  sourcePath: string;
};

export type Experiment = {
  id: string;
  title: string;
  track: "Engineering" | "Theory";
  question: string;
  tierAndCost: string;
  levels: string[];
  execution: "Local" | "Local pilot + external extension";
  expectedOutput: string;
  decisionRule: string;
  searchText: string;
  detailHtml: string;
  sourcePath: string;
};

export type SourceEntry = {
  title: string;
  category: string;
  subcategory: string;
  collection: "Evidence" | "Implementation";
  labels: string[];
  links: Array<{ label: string; href: string }>;
  text: string;
  html: string;
  searchText: string;
};

export type Atlas = {
  meta: {
    title: string;
    snapshot: string;
    intendedReader: string;
    repositoryUrl: string;
    sourceFiles: number;
    landscapeCount: number;
    experimentCount: number;
    evidenceEntryCount: number;
    implementationEntryCount: number;
    uniqueOutboundLinks: number;
  };
  overview: {
    snapshot: string;
    intendedReader: string;
    introductionHtml: string;
    coverageHtml: string;
    hardwareHtml: string;
    startingPortfolioHtml: string;
    limitationsHtml: string;
  };
  landscapes: Landscape[];
  experiments: Experiment[];
  funding: {
    checked: string;
    groups: Array<{
      title: string;
      opportunities: FundingOpportunity[];
    }>;
    signalsHtml: string;
    sequenceHtml: string;
  };
  mats: {
    statusHtml: string;
    portfolioHtml: string;
    artifactHtml: string;
  };
  future: {
    interpretationHtml: string;
    horizons: Array<{ title: string; html: string }>;
    portfolioHtml: string;
  };
  sources: SourceEntry[];
};
