import type { Metadata } from "next";
import CaseStudy, { type CaseStudyData } from "../case-study";

export const metadata: Metadata = {
  title: "FleetIQ | Technical Case Study | Eric Williams",
  description: "Explore FleetIQ's Python ingestion pipeline, data validation, DuckDB development and commercial vehicle decision intelligence.",
  alternates: { canonical: "/projects/fleetiq" },
  openGraph: {
    type: "website",
    siteName: "Eric Williams Portfolio",
    title: "FleetIQ | Technical Case Study | Eric Williams",
    description: "Explore FleetIQ's Python ingestion pipeline, data validation, DuckDB development and commercial vehicle decision intelligence.",
    url: "/projects/fleetiq",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Eric Williams — From raw data to operational intelligence" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FleetIQ | Technical Case Study | Eric Williams",
    description: "Explore FleetIQ's Python ingestion pipeline, data validation, DuckDB development and commercial vehicle decision intelligence.",
    images: ["/opengraph-image"],
  },
};

const study: CaseStudyData = {
  "name": "FleetIQ",
  "subtitle": "Commercial vehicle decision intelligence",
  "intro": "A source-to-dashboard research platform that transforms public vehicle records into transparent comparisons, maintenance context and ownership planning tools.",
  "status": "Release boundary: the public Streamlit application and v2 development branch may differ. The DuckDB architecture and December 5 engineering results below describe documented development evidence, not a verified production rollout.",
  "metrics": [
    {
      "value": "2,272,548",
      "label": "Source rows scanned in fresh ingestion"
    },
    {
      "value": "3,818",
      "label": "Distinct complaint IDs retained"
    },
    {
      "value": "47",
      "label": "Commercial vehicle platforms"
    }
  ],
  "evidenceNote": "December 5, 2026 development checkpoint: 5,474 complaint-component rows; candidate and fresh-ingestion jobs each passed 112 tests. Counts are historical snapshot values, not failure rates.",
  "stages": [
    {
      "title": "Acquire",
      "detail": "NHTSA complaint archive and source-qualified vehicle references."
    },
    {
      "title": "Transform",
      "detail": "Python classification, narrative enrichment, deduplication and unknown-value preservation."
    },
    {
      "title": "Validate & model",
      "detail": "CSV/JSON authoritative data; derived DuckDB snapshot, facts, dimensions and bridges in v2."
    },
    {
      "title": "Deliver",
      "detail": "Streamlit filters, complaint evidence, maintenance context and ownership scenarios."
    }
  ],
  "sections": [
    {
      "title": "Business problem",
      "paragraphs": [
        "Fleet operators need comparable evidence about reported issues, maintenance and ownership costs, but these sources have different grains and incomplete coverage. Combining raw complaints with unmatched vehicle sales would create misleading reliability measures."
      ]
    },
    {
      "title": "Engineering solution",
      "paragraphs": [
        "Python ingestion standardizes make/model families, records unresolved classifications and generates complaint-component rows. Narrative enrichment consolidates unique complaint identifiers and preserves missing mileage rather than inventing it.",
        "The v2 DuckDB snapshot separates vehicle dimensions, complaint and sales facts, and component/issue bridges. A source manifest and SQL-to-pandas parity checks protect lineage and existing calculations."
      ]
    },
    {
      "title": "Quality and validation",
      "paragraphs": [
        "The snapshot builder validates keys, counts, source metadata and summary parity before atomically replacing the derived database. CSV/JSON remain authoritative; a fallback preserves access if the snapshot is unavailable.",
        "Documented CI ran the original baseline, candidate regression and fresh-ingestion validation. The December 5 run reported 58 original baseline tests and 112 tests in each candidate and fresh-ingestion job; these overlapping suites are not additive."
      ]
    },
    {
      "title": "Analytical value",
      "paragraphs": [
        "Users can investigate complaint patterns, model-year cohorts, official safety recalls and sourced maintenance references. Deterministic cost scenarios let operators explore assumptions without representing estimated costs as actual paid expenses."
      ]
    },
    {
      "title": "Limitations",
      "paragraphs": [
        "Complaints are voluntary reports, not verified failures or repair outcomes. Manufacturer maintenance coverage and sales verification remain incomplete. Calendar-year sales are not model-year vehicle populations. Cost scenarios are not predictions; fleet workspace data is session-local in the pilot."
      ]
    }
  ],
  "skills": [
    "Python",
    "pandas",
    "ETL",
    "Data validation",
    "DuckDB",
    "SQL",
    "Data modeling",
    "Streamlit",
    "GitHub Actions",
    "Business intelligence"
  ],
  "links": [
    {
      "label": "Engineering case study and local reproduction commands",
      "href": "https://github.com/vmtl/fleetiq/blob/main/docs/ENGINEERING_CASE_STUDY.md"
    },
    {
      "label": "December 5 validation workflow (run 47530709770)",
      "href": "https://github.com/vmtl/fleetiq/actions/runs/47530709770"
    },
    {
      "label": "Repository documentation and release boundaries",
      "href": "https://github.com/vmtl/fleetiq"
    }
  ],
  "live": "https://fleetintel.streamlit.app/",
  "repo": "https://github.com/vmtl/fleetiq",
  "other": {
    "name": "Ghost Warehouse",
    "href": "/projects/ghost-warehouse"
  }
};

export default function Page() { return <CaseStudy study={study} />; }
