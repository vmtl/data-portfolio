import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Eric Williams | Data Analytics & Engineering",
  description: "Explore Eric Williams's end-to-end data pipelines, SQL, Python, operational analytics and business intelligence projects.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Eric Williams Portfolio",
    title: "Eric Williams | Data Analytics & Engineering",
    description: "Explore Eric Williams's end-to-end data pipelines, SQL, Python, operational analytics and business intelligence projects.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Eric Williams — From raw data to operational intelligence" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eric Williams | Data Analytics & Engineering",
    description: "Explore Eric Williams's end-to-end data pipelines, SQL, Python, operational analytics and business intelligence projects.",
    images: ["/opengraph-image"],
  },
};

const projects = [
  {
    id: "fleetiq", category: "Automotive intelligence",
    name: "FleetIQ", subtitle: "Commercial vehicle risk intelligence",
    description: "Turning publicly reported vehicle problems into actionable fleet ownership insights through automated ingestion, data validation and interactive analysis.",
    facts: [["2.2M+", "Source records scanned"], ["47", "Vehicle platforms"], ["112", "Tests per validation job"]],
    note: "Metrics from the documented December 5, 2026 development checkpoint. Complaint reports are not verified failures or reliability rates; v2 development features are not verified in production.",
    skills: ["Python", "pandas", "ETL", "GitHub Actions", "Streamlit"],
    steps: [["NHTSA", "Public complaint archive"], ["Python ETL", "Normalize & classify"], ["Validated data", "Quality checks"], ["Streamlit", "Interactive analysis"]],
    methods: "The documented Python ingestion pipeline acquires the NHTSA archive, filters and standardizes commercial vehicle records, preserves complaint identifiers, validates outputs and enriches complaint narratives. The application exposes component patterns, approximate reporting age and original evidence without conflating complaint counts with failure rates.",
    live: "https://fleetintel.streamlit.app/",
    repo: "https://github.com/vmtl/fleetiq",
  },
  {
    id: "ghost-warehouse", category: "Warehouse operations",
    name: "Ghost Warehouse", subtitle: "Inventory & operational intelligence",
    description: "Uncovering inventory discrepancies, fulfillment inefficiencies and operational risks through relational data engineering and business intelligence.",
    facts: [["17,135", "Equivalent benchmark rows"], ["26", "Documented quality rules"], ["10", "Lineage mappings"]],
    note: "Documented development and archived evidence; the warehouse and all operational records are synthetic.",
    skills: ["Python", "SQL / PostgreSQL", "Neon", "GitHub Actions", "Next.js / TypeScript", "Vercel", "Business Intelligence", "Data Quality"],
    steps: [["Python", "Operations simulation"], ["PostgreSQL", "Persistent cloud data"], ["SQL", "Integrity & analytics"], ["Next.js", "Archived reporting"]],
    methods: "Python simulation generates synthetic warehouse transactions for PostgreSQL. A signed inventory movement ledger and SQL reconciliation support the engineering model; version-controlled evidence archives feed static Next.js reporting. Live database-backed routes are separate, and development ETL is not represented as production.",
    live: "https://ghost-warehouse.vercel.app",
    repo: "https://github.com/vmtl/ghost-warehouse",
  },
];

const expertise = [
  { title: "Data analysis", skills: ["SQL", "Python", "pandas", "NumPy", "Excel"] },
  { title: "Data engineering", skills: ["ETL pipelines", "PostgreSQL", "Data validation", "GitHub Actions", "VBA", "PowerShell"] },
  { title: "Business intelligence", skills: ["Amazon Quick", "Data visualization", "KPI reporting", "Operational analytics", "Streamlit", "Power BI", "DAX"] },
];

const primary = "inline-flex items-center justify-center rounded-sm bg-[#a1263d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#801d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1263d]";
const secondary = "inline-flex items-center justify-center rounded-sm border border-[#a1263d] px-5 py-3 text-sm font-semibold text-[#801d32] transition hover:bg-[#f3e2df] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1263d]";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em] text-[#8c243a]";

function Architecture({ project }: { project: (typeof projects)[number] }) {
  return (
    <figure className="relative overflow-hidden rounded-sm border border-[#c8a36a] bg-[#702033] p-5 text-[#fff7eb] shadow-xl sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(90deg, #d8b87933 1px, transparent 1px), linear-gradient(#d8b87933 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="relative">
        <div className="flex items-center justify-between border-b border-[#d4b578]/40 pb-5">
          <span className="font-serif text-2xl tracking-tight">{project.name}</span>
          <span className="text-[10px] uppercase tracking-[0.15em] text-[#f2d397]">System map</span>
        </div>
        <div className="my-7 space-y-3">
          {project.steps.map(([title, detail], index) => (
            <div key={title}>
              <div className="flex items-center gap-4 rounded-sm border border-[#d4b578]/40 bg-[#4b1726]/65 p-3">
                <span className="font-mono text-xs text-[#f2d397]">0{index + 1}</span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-[#f4dfd6]">{detail}</p>
                </div>
              </div>
              {index < project.steps.length - 1 && <div aria-hidden="true" className="mx-auto h-3 w-px bg-[#d4b578]" />}
            </div>
          ))}
        </div>
        <figcaption className="text-xs leading-relaxed text-[#f4dfd6]">Architecture overview · Open the live application to explore the actual interface.</figcaption>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#fbf5eb] text-[#30282a] [font-family:var(--font-geist-sans),Arial,sans-serif] [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4">
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3 focus:text-[#801d32]">Skip to projects</a>
      <header className="relative isolate overflow-hidden bg-[#a1263d] text-[#fff7eb]" style={{ backgroundImage: "radial-gradient(ellipse at 85% 20%, #c94b60 0%, transparent 48%), linear-gradient(125deg, #801d32, #a1263d 65%, #a93247)" }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-20" style={{ backgroundImage: "linear-gradient(90deg, #f0d9a933 1px, transparent 1px), linear-gradient(#f0d9a933 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-[#e7c88a]/85 px-6 py-4 sm:gap-5 sm:px-10 sm:py-6">
          <a href="#top" className="font-serif text-2xl font-semibold tracking-tight text-[#ffe4a6]">Eric Williams<span className="text-white">.</span></a>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-[#fff7eb] sm:gap-x-7">
            <a href="#projects" className="border-b border-transparent pb-1 text-[#fff7eb] transition-colors hover:border-[#f4db9e] hover:text-[#ffe4a6] focus-visible:border-[#f4db9e]">Projects</a>
            <Link href="/resume" className="border-b border-transparent pb-1 text-[#fff7eb] transition-colors hover:border-[#f4db9e] hover:text-[#ffe4a6] focus-visible:border-[#f4db9e]">Résumé</Link>
            <a href="#experience" className="border-b border-transparent pb-1 text-[#fff7eb] transition-colors hover:border-[#f4db9e] hover:text-[#ffe4a6] focus-visible:border-[#f4db9e]">Experience</a>
            <a href="#about" className="border-b border-transparent pb-1 text-[#fff7eb] transition-colors hover:border-[#f4db9e] hover:text-[#ffe4a6] focus-visible:border-[#f4db9e]">About</a>
            <a href="#contact" className="border-b border-transparent pb-1 text-[#fff7eb] transition-colors hover:border-[#f4db9e] hover:text-[#ffe4a6] focus-visible:border-[#f4db9e]">Contact</a>
          </div>
        </nav>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-11 sm:gap-12 sm:px-10 sm:py-20 lg:py-24 lg:grid-cols-[1.45fr_0.55fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase leading-relaxed tracking-[0.13em] text-[#f4db9e]">Data analytics · Data engineering · Business intelligence</p>
            <h1 className="max-w-4xl font-serif text-[clamp(2.125rem,6vw,4.5rem)] leading-[1.12] tracking-[-0.025em] text-balance">From raw data to <span className="text-[#ffe4a6]">operational intelligence.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#fff7eb] sm:text-lg">I design automated data pipelines, engineer reliable datasets, and build analytical applications that transform complex business problems into actionable insights.</p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#projects" className="rounded-sm bg-[#e7c88a] px-5 py-3 text-center text-sm font-semibold text-[#461521] transition hover:bg-[#f4db9e]">Explore my projects</a>
              <a href="#experience" className="rounded-sm border border-[#f4db9e] px-5 py-3 text-center text-sm font-semibold text-[#fff7eb] transition hover:bg-[#6a192b]">Professional experience</a>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <svg viewBox="0 0 280 300" className="w-full text-[#e7c88a]" aria-hidden="true">
              <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" opacity=".4"/></pattern></defs>
              <rect x="1" y="1" width="278" height="298" rx="2" fill="url(#dots)" stroke="currentColor" strokeOpacity=".6"/>
              {[40,90,140,190,240].map((x) => <line key={x} x1={x} x2={x} y1="35" y2="264" stroke="currentColor" strokeOpacity=".2"/>)}
              {[50,100,150,200,250].map((y) => <line key={y} x1="24" x2="256" y1={y} y2={y} stroke="currentColor" strokeOpacity=".2"/>)}
              <path d="M24 241 C55 229 58 184 91 189 S126 210 143 157 S189 126 202 111 S229 61 256 52" fill="none" stroke="currentColor" strokeWidth="2.5"/>
              {[[24,241],[91,189],[143,157],[202,111],[256,52]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
              <path d="M24 264 H256 M24 35 V264" stroke="currentColor" strokeOpacity=".65"/>
            </svg>
            <p className="mt-3 text-right text-[10px] uppercase tracking-[0.25em] text-[#f4db9e]">Data to decisions · decorative illustration</p>
          </div>
        </div>
        <div className="border-t border-[#e7c88a]/80 border-b-4 border-b-[#d4b578] bg-[#721b2e]/35">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-6 py-4 sm:grid-cols-3 sm:gap-5 sm:px-10 sm:py-5">
            {[["Acquire", "Ingestion & ETL"], ["Engineer", "Modeling & quality"], ["Deliver", "Analytics & decisions"]].map(([title, detail]) => <div key={title} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-3 sm:grid-cols-1 sm:gap-1 lg:grid-cols-[5.5rem_minmax(0,1fr)]"><span className="text-sm font-semibold text-[#ffe4a6]">{title}</span><span className="text-sm leading-snug text-[#fff7eb]">{detail}</span></div>)}
          </div>
        </div>
      </header>

      <section id="projects" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-12 sm:px-10 sm:py-20">
        <p className={eyebrow}>Selected work / 01</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-5xl">Data products, built end to end.</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#655459]">Explore data engineering, analytics and business intelligence across distinct business problems. Each project demonstrates transferable skills in building reliable data and supporting informed decisions.</p>
        <div className="mt-14 space-y-20">
          {projects.map((project, index) => (
            <article id={project.id} key={project.id} className="grid items-center gap-8 border-t border-[#d9c8b1] pt-10 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className={eyebrow}>{project.category}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{project.name}</h3>
                <p className="mt-2 text-lg font-semibold text-[#8c243a]">{project.subtitle}</p>
                <p className="mt-5 text-base leading-relaxed text-[#655459]">{project.description}</p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-[#d9c8b1] py-5">
                  {project.facts.map(([value, label]) => <div key={label}><dt className="text-xs leading-snug text-[#655459]">{label}</dt><dd className="order-first mt-1 font-serif text-2xl text-[#8c243a] sm:text-3xl">{value}</dd></div>)}
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-[#655459]">{project.note}</p>
                <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
                  {project.skills.map((skill) => <li key={skill} className="rounded-sm border border-[#e1cfc3] bg-[#f5e7df] px-2.5 py-1 text-xs font-medium text-[#653247]">{skill}</li>)}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className={primary} href={project.live} target="_blank" rel="noopener noreferrer">Launch application</a>
                  <Link className={secondary} href={`/projects/${project.id}`}>Read case study</Link>
                  <a className={secondary} href={project.repo} target="_blank" rel="noopener noreferrer">Source code</a>
                  {project.id === "ghost-warehouse" && <Link className={secondary} href="/projects/ghost-warehouse#power-bi">Power BI report</Link>}
                </div>
                <details className="group mt-5 border-t border-[#d9c8b1] pt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-[#8c243a]">Quick technical overview</summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#655459]">{project.methods}</p>
                </details>
              </div>
              <Architecture project={project} />
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="scroll-mt-8 border-y border-[#c8a36a] bg-[#efe2d0]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:px-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div><p className={eyebrow}>Career / 02</p><h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">Built on real operational experience.</h2></div>
          <div className="border-l-2 border-[#a1263d] pl-6">
            <p className={eyebrow}>Amazon</p>
            <h3 className="mt-2 font-serif text-2xl">Data &amp; Reporting Analyst</h3>
            <p className="mt-4 leading-relaxed text-[#655459]">Developed automated reporting solutions, data pipelines and operational analytics to support fulfillment center performance, inventory accuracy and business decisions.</p>
            <p className="mt-4 text-sm font-medium text-[#8c243a]">SQL · Python · ETL · Excel · Reporting automation · Business intelligence</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
              {[
                ["13+", "Automated data pipelines built and maintained"],
                ["45+ min", "Daily manual preparation eliminated through Daily Business Review automation"],
                ["400+", "Consecutive days of zero-miss automated reporting"],
                ["~$205K/yr", "Estimated correctable inventory-loss exposure identified through statistical analysis; not realized savings"],
              ].map(([value, label]) => <div key={label} className="flex min-w-0 flex-col border-t-2 border-[#c8a36a] pt-4"><dt className="text-sm leading-relaxed text-[#655459]">{label}</dt><dd className="mb-2 font-serif text-3xl tracking-tight text-[#8c243a] sm:text-4xl" style={{ order: -1 }}>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-20 sm:px-10">
        <p className={eyebrow}>Capabilities / 03</p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">Technical expertise</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {expertise.map((group, i) => <div key={group.title} className="border-t-2 border-[#a1263d] pt-5"><p className="font-mono text-xs text-[#8c243a]">0{i + 1}</p><h3 className="mt-3 font-serif text-2xl">{group.title}</h3><ul className="mt-4 space-y-2 text-sm text-[#655459]">{group.skills.map((skill) => <li key={skill} className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#a1263d]"/>{skill}</li>)}</ul></div>)}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl scroll-mt-8 border-t border-[#d9c8b1] px-6 py-20 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div><p className={eyebrow}>Background / 04</p><h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">About me</h2></div>
          <div className="space-y-5 text-lg leading-relaxed text-[#655459]"><p>I&apos;m a data analytics professional with experience automating business processes, developing reporting solutions and analyzing performance in large-scale fulfillment environments.</p><p>I&apos;m pursuing a Bachelor of Science in Data Science at the University of Phoenix, with an interest in applying data engineering and analytics to real-world operational challenges.</p><p>My goal is to combine technical expertise with operational experience to help organizations solve complex problems and make better decisions through data.</p></div>
        </div>
      </section>
      <footer id="contact" className="scroll-mt-8 bg-[#801d32] text-[#fff7eb]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f4db9e]">Contact / 05</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight tracking-tight text-[#ffe4a6] sm:text-5xl">Let&apos;s turn data into something useful.</h2>
          <p className="mt-5 max-w-xl leading-relaxed">I&apos;m interested in opportunities across data analytics, business intelligence, data engineering and operational improvement.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/plat-williams" target="_blank" rel="noopener noreferrer" className="rounded-sm bg-[#e7c88a] px-6 py-3 text-sm font-bold text-[#461521] hover:bg-[#f4db9e]">LinkedIn</a>
            <a href="https://github.com/vmtl" target="_blank" rel="noopener noreferrer" className="rounded-sm border border-[#f4db9e] px-6 py-3 text-sm font-semibold hover:bg-[#6a192b]">GitHub</a>
            <a href="mailto:platmaw@gmail.com" className="rounded-sm border border-[#f4db9e] px-6 py-3 text-sm font-semibold hover:bg-[#6a192b]">Email me</a>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#d4b578]/50 pt-6 text-xs text-[#f4dfd6]"><span>Eric Williams · Data analytics &amp; engineering</span><div className="flex flex-wrap gap-4"><Link href="/privacy" className="font-semibold text-[#f4db9e]">Privacy</Link><a href="#top" className="font-semibold text-[#f4db9e]">Back to top</a></div></div>
        </div>
      </footer>
    </main>
  );
}
