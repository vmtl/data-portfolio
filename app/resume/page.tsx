import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Résumé | Eric Williams",
  description: "Professional experience, data engineering projects and technical skills of Eric Williams.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#fbf5eb] px-6 py-12 text-[#30282a] sm:px-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-[#8c243a] underline underline-offset-4">← Back to portfolio</Link>
        <header className="mt-8 border-b-2 border-[#a1263d] pb-6">
          <h1 className="font-serif text-4xl font-semibold">Eric Williams</h1>
          <p className="mt-2 text-sm text-[#655459]">Huntsville, AL · Data Analytics &amp; Engineering</p>
          <p className="mt-2 text-sm"><a href="https://www.linkedin.com/in/plat-williams" className="underline">LinkedIn</a> · <a href="https://github.com/vmtl" className="underline">GitHub</a></p>
        </header>
        <div className="mt-6 flex flex-wrap items-center gap-4"><a href="/Eric_Williams_Resume.pdf.pdf" download="Eric_Williams_Resume.pdf" className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#a1263d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#801d32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1263d]">Download résumé (PDF)</a><span className="text-sm text-[#655459]">One-page résumé</span></div>
        <section className="mt-8">
          <h2 className="font-serif text-2xl">Professional profile</h2>
          <p className="mt-3 leading-relaxed">Data and reporting analyst experienced in SQL, Python, ETL automation, inventory intelligence, and operational analytics. Built 13+ automated pipelines and reporting tools, led a 70+ job data warehouse migration without reporting downtime, and identified approximately $205K annually in correctable inventory losses.</p>
        </section>
        <section className="mt-8">
          <h2 className="font-serif text-2xl">Experience</h2>
          <div className="mt-4 space-y-5">
            <article><h3 className="font-semibold">Amazon · Data and Reporting Analyst</h3><p className="text-sm text-[#655459]">July 2024 – July 2026</p><p className="mt-2">Developed SQL, Python, VBA, and PowerShell reporting and data pipelines. Automated daily business reviews, saving 45+ minutes per day and supporting 400+ consecutive zero-miss reporting days.</p></article>
            <article><h3 className="font-semibold">Amazon · Capacity Analyst</h3><p className="text-sm text-[#655459]">February 2022 – July 2024</p><p className="mt-2">Automated capacity reporting and supported configuration and planning across 20+ pick zones.</p></article>
            <article><h3 className="font-semibold">Amazon · Operations Associate</h3><p className="text-sm text-[#655459]">August 2020 – February 2022</p><p className="mt-2">Developed operational expertise in fulfillment, inbound processes, and inventory workflows.</p></article>
            <article><h3 className="font-semibold">Clovis Express · Delivery Driver</h3><p className="text-sm text-[#655459]">October 2026 – Present</p></article>
          </div>
        </section>
        <section className="mt-8">
          <h2 className="font-serif text-2xl">Selected projects</h2>
          <p className="mt-3"><Link className="font-semibold text-[#8c243a] underline" href="/projects/fleetiq">FleetIQ</Link> — Python ETL, DuckDB development modeling, SQL validation and Streamlit. December 2026 development checkpoint: 2,272,548 source rows scanned and 3,818 distinct complaint IDs retained.</p>
          <p className="mt-3"><Link className="font-semibold text-[#8c243a] underline" href="/projects/ghost-warehouse">Ghost Warehouse</Link> — Synthetic PostgreSQL inventory ledger, reconciliation and SQL optimization. Archived benchmark: 376.907 ms to 3.589 ms median server execution with equivalent result rows.</p>
        </section>
        <section className="mt-8">
          <h2 className="font-serif text-2xl">Technical skills</h2>
          <p className="mt-3">SQL · Python · pandas · NumPy · PostgreSQL · DuckDB · Redshift · Athena · ETL · Data validation · PowerShell · VBA · GitHub Actions · Streamlit · Business intelligence</p>
        </section>
        <section className="mt-8 pb-12">
          <h2 className="font-serif text-2xl">Education</h2>
          <p className="mt-3">University of Phoenix · B.S. Data Science, in progress (expected December 2027)</p>
          <p>Google Data Analytics Professional Certificate · Completed</p>
        </section>
      </div>
    </main>
  );
}