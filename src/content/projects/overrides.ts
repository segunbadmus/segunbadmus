/**
 * Per-project override flags for featured status, URLs, and visibility.
 */
export type ProjectOverride = {
  featured?: boolean;
  rank?: number;
  primaryUrlOverride?: string;
  liveUrl?: string;
  docsUrl?: string;
  highlights?: string[];
  categoryOverride?: string;
  hide?: boolean;
};

/** Manual overrides keyed by project id. */
export const projectOverrides: Record<string, ProjectOverride> = {
  "segunbadmus-platform-io": {
    featured: true,
    primaryUrlOverride: "https://segunbadmus.io",
    liveUrl: "https://segunbadmus.io",
    highlights: [
      "Strict static export to S3/CloudFront with CSP hash automation",
      "Typed Next.js UI with streamlined local build automation",
    ],
  },
  stardex: {
    featured: true,
    primaryUrlOverride: "https://stardex.segunbadmus.io",
    liveUrl: "https://stardex.segunbadmus.io",
    highlights: ["Search + cluster GitHub stars", "AI-powered exploration of starred repos"],
  },
  "docmind-ai-llm": {
    featured: true,
    highlights: [
      "Offline-first operation with zero cloud dependency",
      "5-agent LangGraph supervisor orchestration",
    ],
  },
  "polyagent-research-intelligence": {
    highlights: ["Modular multi-agent research orchestration", "Report generation pipeline"],
  },
};
