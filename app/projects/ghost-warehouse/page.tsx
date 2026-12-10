import type { Metadata } from "next";
import CaseStudy, { type CaseStudyData } from "../case-study";

export const metadata: Metadata = {
  title: "Ghost Warehouse | Technical Case Study | Eric Williams",
  description: "Explore PostgreSQL modeling, SQL query optimization, inventory reconciliation and controlled synthetic warehouse experiments.",
  alternates: { canonical: "/projects/ghost-warehouse" },
  openGraph: {
    type: "website",
    siteName: "Eric Williams Portfolio",
    title: "Ghost Warehouse | Technical Case Study | Eric Williams",
    description: "Explore PostgreSQL modeling, SQL query optimization, inventory reconciliation and controlled synthetic warehouse experiments.",
    url: "/projects/ghost-warehouse",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Eric Williams — From raw data to operational intelligence" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghost Warehouse | Technical Case Study | Eric Williams",
    description: "Explore PostgreSQL modeling, SQL query optimization, inventory reconciliation and controlled synthetic warehouse experiments.",
    images: ["/opengraph-image"],
  },
};

const study: CaseStudyData = {
  "name": "Ghost Warehouse",
  "subtitle": "Inventory and operational intelligence",
  "intro": "An independent data engineering and analytics platform that models a fictional distribution operation, reconciles inventory transactions and tests operational policies with reproducible synthetic evidence.",
  "status": "Release boundary: Portfolio Edition v2.0 is documented as a development release candidate, not verified in production. All operational and financial data are synthetic. Archived reporting is separate from live database-backed routes.",
  "metrics": [
    {
      "value": "17,135",
      "label": "Equivalent result rows in indexed SQL benchmark"
    },
    {
      "value": "376.907 ms",
      "label": "Original median batch query execution"
    },
    {
      "value": "3.589 ms",
      "label": "Indexed median batch query execution"
    }
  ],
  "evidenceNote": "December 30, 2025 synthetic checkpoint. This is a server-side SQL component benchmark, not end-to-end replay speed or a production performance guarantee. Separate compute environments and cache effects may affect timings.",
  "stages": [
    {
      "title": "Generate",
      "detail": "Python simulation creates orders, receiving and fulfillment transactions."
    },
    {
      "title": "Reconcile",
      "detail": "PostgreSQL signed inventory movement ledger, balances and SQL reporting."
    },
    {
      "title": "Engineer",
      "detail": "Pinned development research for dimensional modeling, ETL watermarks, lineage and quality."
    },
    {
      "title": "Deliver",
      "detail": "Versioned evidence archives feed static Next.js analytical workspaces; live routes are separate."
    }
  ],
  "sections": [
    {
      "title": "Business problem",
      "paragraphs": [
        "Distribution operations need consistent visibility into inventory, receiving, order fulfillment and procurement. Transaction-level evidence must reconcile to reporting measures, while operational experiments should compare matched scenarios instead of treating simulation outputs as actual business results."
      ]
    },
    {
      "title": "Engineering solution",
      "paragraphs": [
        "The Python simulation generates deterministic operational data in PostgreSQL. A signed movement ledger is the authoritative quantity source. SQL views, constraints and daily reconciliation checks support reporting.",
        "Development research includes six core dimensions, seven core facts, slowly changing dimension history, incremental watermarks and lineage. The static employer archive uses version-controlled JSON, enabling review without a live database connection."
      ]
    },
    {
      "title": "Performance and validation",
      "paragraphs": [
        "A read-only benchmark compared an original batch query with an indexed version. The covering index on order_id and order_line_id includes product_id and quantity. Both arms returned 17,135 rows; bidirectional EXCEPT ALL found zero differences.",
        "The archived experiment used six batch executions per arm, excluding the first from each reported median. The result measures server execution only. The documentation also records 12/12 normalized entity fingerprints matched in a deterministic replay and an evidence catalog containing 41 selected schema definitions, 26 quality rules and 10 lineage mappings."
      ]
    },
    {
      "title": "Analytical value",
      "paragraphs": [
        "In the matched synthetic December receiving study, the combined placement and receiving policy produced 29.27% more received units, 14.01% more shipped orders and 12.61% less closing backlog. The combined study does not isolate individual policy effects."
      ]
    },
    {
      "title": "Excel management reporting",
      "paragraphs": [
        "The offline Executive Operations Intelligence workbook extends Ghost Warehouse reporting into Microsoft Excel. Its December 9, 2026 v2.0 workbook includes 24 worksheets, 12 charts, 383 embedded source records, four policy alternatives, editable performance targets, daily exception diagnostics, financial sensitivity analysis, backlog recovery planning, statistical analysis, period filtering and native PivotTable and slicer exploration.",
        "The workbook uses versioned synthetic observations from December 2025 through January 2026. It does not require Neon or an external data connection. The owner tested native Excel interaction and repaired the Scenario slicer; the saved package includes 23 protected sheets, 17 navigation links and 24 print areas. Download the pinned workbook to review in Microsoft Excel."
      ]
    },
    {
      "title": "Limitations",
      "paragraphs": [
        "The warehouse, its employees and financial outcomes are fictional. Model assumptions are illustrative, not real warehouse observations. Dimensional and incremental ETL research lives on pinned development checkpoints; archived pages do not imply that live production ETL is running. No generalized end-to-end speedup or realized savings is claimed."
      ]
    }
  ],
  "skills": [
    "Python",
    "PostgreSQL",
    "SQL",
    "Relational modeling",
    "Dimensional modeling",
    "Query optimization",
    "Data quality",
    "Controlled experiments",
    "Next.js",
    "Business intelligence", "Power BI", "DAX", "Power Query M", "Excel", "PivotTables"
  ],
  "links": [
    {"label":"Download Excel Executive Operations workbook (.xlsx)","href":"https://github.com/vmtl/ghost-warehouse/raw/f807332f79749a7bc0d14dd6977d5534cf1290d2/artifacts/excel/Ghost_Warehouse_Executive_Operations_v2.0_Final.xlsx"},
    {"label":"Power BI v2.1.3 documentation and semantic model","href":"https://github.com/vmtl/ghost-warehouse-bi/blob/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/releases/v2.1.3/README.md"},
    {
      "label": "Employer review and repository documentation",
      "href": "https://github.com/vmtl/ghost-warehouse"
    },
    {
      "label": "Architecture and data boundaries",
      "href": "https://github.com/vmtl/ghost-warehouse/blob/main/docs/portfolio/architecture.md"
    },
    {
      "label": "Original indexed SQL benchmark",
      "href": "https://github.com/vmtl/ghost-warehouse/blob/main/docs/evidence/annual-order-line-performance-2025-12-30.json"
    },
    {
      "label": "Original matched receiving archive",
      "href": "https://github.com/vmtl/ghost-warehouse/blob/8f3513eb8aa8416b70b1d52693265b75866a720c/data/portfolio/receiving-experiment.json"
    }
  ],
  "live": "https://ghost-warehouse.vercel.app",
  "repo": "https://github.com/vmtl/ghost-warehouse",
  "other": {
    "name": "FleetIQ",
    "href": "/projects/fleetiq"
  }
};

export default function Page() { return <CaseStudy study={study} />; }
