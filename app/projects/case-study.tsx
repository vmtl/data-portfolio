import Link from "next/link";
import Image from "next/image";

export type CaseStudyData = {
  name: string; subtitle: string; intro: string; status: string;
  metrics: {value: string; label: string}[]; evidenceNote: string;
  stages: {title: string; detail: string}[];
  sections: {title: string; paragraphs: string[]}[];
  skills: string[]; links: {label: string; href: string}[];
  live: string; repo: string; other: {name: string; href: string};
};

export default function CaseStudy({ study }: {study: CaseStudyData}) {
  return (
    <main className="min-h-screen bg-[#fbf5eb] text-[#30282a] [font-family:var(--font-geist-sans),Arial,sans-serif] [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4">
      <header className="border-b-4 border-[#d4b578] bg-gradient-to-br from-[#801d32] to-[#a1263d] text-[#fff7eb]">
        <nav aria-label="Portfolio navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-b border-[#e7c88a]/60 px-6 py-5 sm:px-10">
          <Link href="/" className="font-serif text-2xl font-semibold text-[#ffe4a6]">Eric Williams.</Link>
          <div className="flex flex-wrap items-center gap-5"><Link href="/#projects" className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">All projects</Link><Link href="/resume" className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">Résumé</Link></div>
        </nav>
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffe4a6]">Technical case study</p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-tight tracking-tight">{study.name}</h1>
          <p className="mt-3 text-lg font-semibold text-[#ffe4a6]">{study.subtitle}</p>
          <p className="mt-5 max-w-3xl leading-relaxed">{study.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={study.live} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-[#e7c88a] px-5 py-3 text-sm font-semibold text-[#461521] hover:bg-[#f4db9e]">Launch application</a>
            <a href={study.repo} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-[#f4db9e] px-5 py-3 text-sm font-semibold hover:bg-[#6a192b]">Source code</a>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
        <p className="border-l-2 border-[#a1263d] bg-[#efe2d0] p-4 text-sm leading-relaxed">{study.status}</p>
        {study.name === "Ghost Warehouse" && (
          <section aria-labelledby="application-screenshots" className="mt-10 border-t border-[#d9c8b1] pt-8">
            <h2 id="application-screenshots" className="font-serif text-3xl tracking-tight">Application screenshots</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#655459]">Actual public application views captured December 6, 2026. Operational figures are synthetic and archived, not live commercial results.</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {[
                ["overview", "Warehouse Command Center", "Operational KPIs and matched synthetic scenarios."],
                ["operations", "Historical operations dashboard", "Archived operating trends and scenario comparison."],
                ["engineering", "Data Engineering Explorer", "Relational modeling, lineage and quality evidence."],
              ].map(([id, title, caption]) => (
                <figure key={id} className="min-w-0 overflow-hidden rounded-sm border border-[#c8a36a] bg-[#f4e8db]">
                  <a href={`/project-screenshots/ghost-warehouse-${id}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${title} screenshot`}>
                    <Image src={`/project-screenshots/ghost-warehouse-${id}.jpg`} alt={title + " — " + caption} width={1600} height={1000} sizes="(min-width: 768px) 50vw, 100vw" unoptimized className="h-auto w-full" />
                  </a>
                  <figcaption className="p-4"><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[#655459]">{caption} Select image to view full size.</p></figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
        {study.name === "Ghost Warehouse" && (<section className="mt-10 border-t border-[#d9c8b1] pt-8" aria-labelledby="review-formats"><h2 id="review-formats" className="font-serif text-3xl tracking-tight">One project, three analytical experiences</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{[["Web application","Explore operational analytics and data engineering evidence.","https://ghost-warehouse.vercel.app"],["Excel workbook","Review offline management reporting, PivotTables and financial sensitivity.","https://github.com/vmtl/ghost-warehouse/raw/f807332f79749a7bc0d14dd6977d5534cf1290d2/artifacts/excel/Ghost_Warehouse_Executive_Operations_v2.0_Final.xlsx"],["Power BI","Explore the seven-page report and downloadable reviewer packages.","#power-bi"]].map(([title,detail,href])=><article key={title} className="border border-[#c8a36a] bg-[#f4e8db] p-5"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed">{detail}</p><a href={href} className="mt-3 inline-block text-sm font-semibold text-[#8c243a] underline">Explore {title}</a></article>)}</div></section>)}
        {study.name === "Ghost Warehouse" && (
          <section id="power-bi" className="mt-10 border-t border-[#d9c8b1] pt-8" aria-labelledby="power-bi-title">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8c243a]">Business intelligence / Power BI</p>
            <h2 id="power-bi-title" className="mt-3 font-serif text-3xl tracking-tight">Enterprise Intelligence · v2.1.3</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-[#655459]">A seven-page Power BI report built from pinned synthetic warehouse experiments. Python ETL produces five versioned extracts; typed Power Query imports feed a star schema with six relationships and 31 explicit DAX measures. The report uses an embedded snapshot and refreshes offline.</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">{[["383","Source rows"],["31","DAX measures"],["7","Report pages"]].map(([value,label])=><div key={label} className="border-t-2 border-[#c8a36a] pt-3"><dt className="text-sm">{label}</dt><dd className="font-serif text-3xl text-[#8c243a]">{value}</dd></div>)}</dl>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="border border-[#c8a36a] bg-[#f4e8db] p-5"><h3 className="font-semibold">Receiving optimization</h3><p className="mt-2 text-sm leading-relaxed">698 additional shipped orders (+14.01%) and $358,543.64 more modeled operating income at identical purchase commitments.</p></article>
              <article className="border border-[#c8a36a] bg-[#f4e8db] p-5"><h3 className="font-semibold">Predictive replenishment</h3><p className="mt-2 text-sm leading-relaxed">214 fewer shipped orders (−9.03%) and $4.70M higher purchase commitments than static replenishment. Further parameter testing is warranted.</p></article>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#655459]">Separate matched synthetic experiments; outcomes are modeled, not realized savings. Do not combine counterfactual policies.</p>
            <h3 className="mt-6 font-semibold">Report and reviewer downloads</h3>
            <p className="mt-2 text-sm text-[#655459]">Review the PDF without Power BI, or open the PBIX in compatible Power BI Desktop on Windows. The editable offline package includes the PBIP project.</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{[{"label":"Download interactive Power BI report (.pbix)","href":"https://github.com/vmtl/ghost-warehouse-bi/raw/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/Ghost_Warehouse_Enterprise_Intelligence_v2.1.3.pbix"},{"label":"Download editable offline project (.zip)","href":"https://github.com/vmtl/ghost-warehouse-bi/raw/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/GhostWarehouse_Enterprise_Intelligence_v2.1.3_Offline.zip"},{"label":"Read seven-page report (.pdf)","href":"https://github.com/vmtl/ghost-warehouse-bi/raw/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/Ghost_Warehouse_Enterprise_Intelligence_v2.1.3.pdf"},{"label":"Download seven dashboard images (.zip)","href":"https://github.com/vmtl/ghost-warehouse-bi/raw/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/GhostWarehouse_PowerBI_Gallery_v2.1.3.zip"}].map(a=><li key={a.href}><a className="block rounded-sm border border-[#c8a36a] p-4 text-sm font-semibold text-[#8c243a] hover:bg-[#f4e8db]" href={a.href}>{a.label}</a></li>)}</ul>
            <p className="mt-4 text-xs leading-relaxed text-[#655459]">Static exports may clip scrollable table rows. Standalone PBIX reopening and drill-through propagation were not independently evidenced. <a href="https://github.com/vmtl/ghost-warehouse-bi/blob/08bc9ac1b25ac857b93ff0dd54f9507ecb4ca9d6/releases/v2.1.3/README.md" className="underline">Release methodology and validation</a>.</p>
          </section>
        )}
        {study.name === "FleetIQ" && (<section id="fleetiq-screenshots" className="mt-10 border-t border-[#d9c8b1] pt-8"><h2 className="font-serif text-3xl tracking-tight">Application screenshots</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{[["/project-screenshots/fleetiq-overview.png","Executive Overview"],["/project-screenshots/fleetiq-data.png","Data Engineering Explorer"],["/project-screenshots/fleetiq-fleet.png","Fleet Operations"],["/project-screenshots/fleetiq-about.png","About & Methodology"]].map(([src,label])=><figure key={src} className="min-w-0 overflow-hidden rounded-sm border border-[#c8a36a] bg-[#f4e8db]"><a href={src} target="_blank" rel="noopener noreferrer"><Image src={src} alt={label} width={1440} height={900} unoptimized className="h-auto w-full" /></a><figcaption className="p-4 text-sm font-semibold">{label}</figcaption></figure>)}</div></section>)}
        {study.name === "Ghost Warehouse" && (<section id="power-bi-gallery" className="mt-10 border-t border-[#d9c8b1] pt-8"><h2 className="font-serif text-3xl tracking-tight">Power BI report gallery</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{[["/project-screenshots/power-bi-1.png","Executive Command Center"],["/project-screenshots/power-bi-2.png","Fulfillment & Operations"],["/project-screenshots/power-bi-3.png","Inventory & Capacity"],["/project-screenshots/power-bi-4.png","Financial Intelligence"],["/project-screenshots/power-bi-5.png","Policy Experiment Analysis"],["/project-screenshots/power-bi-6.png","Operational Drill-through"],["/project-screenshots/power-bi-7.png","Data Quality & Methodology"]].map(([src,label])=><figure key={src} className="min-w-0 overflow-hidden rounded-sm border border-[#c8a36a] bg-[#f4e8db]"><a href={src} target="_blank" rel="noopener noreferrer"><Image src={src} alt={label} width={1440} height={900} unoptimized className="h-auto w-full" /></a><figcaption className="p-4 text-sm font-semibold">{label}</figcaption></figure>)}</div></section>)}
        <section aria-labelledby="evidence" className="mt-10">
          <h2 id="evidence" className="font-serif text-3xl tracking-tight">Evidence at a glance</h2>
          <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {study.metrics.map(m=><div key={m.label} className="flex flex-col border-t-2 border-[#c8a36a] pt-4"><dt className="text-sm leading-relaxed text-[#655459]">{m.label}</dt><dd className="order-first mb-2 font-serif text-3xl tracking-tight text-[#8c243a]">{m.value}</dd></div>)}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-[#655459]">{study.evidenceNote}</p>
        </section>
        <section aria-labelledby="engineering-highlights" className="mt-10">
          <h2 id="engineering-highlights" className="font-serif text-3xl tracking-tight">Engineering evidence for reviewers</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#655459]">Concrete implementation and validation evidence, with release boundaries and original sources linked below.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {study.name === "Ghost Warehouse" ? (
              <>
                <article className="border-l-4 border-[#a1263d] bg-[#f4e8db] p-5">
                  <h3 className="font-semibold">SQL query optimization</h3>
                  <p className="mt-2 text-sm leading-relaxed">An indexed PostgreSQL batch query reduced the archived server-side median from 376.907 ms to 3.589 ms, with 17,135 equivalent result rows and zero differences under bidirectional EXCEPT ALL. This is not an end-to-end performance claim.</p>
                </article>
                <article className="border-l-4 border-[#a1263d] bg-[#f4e8db] p-5">
                  <h3 className="font-semibold">Data quality and reproducibility</h3>
                  <p className="mt-2 text-sm leading-relaxed">A signed inventory movement ledger supports reconciliation. The documented evidence catalog includes 26 quality rules, 10 lineage mappings and 12/12 matched normalized entity fingerprints in a deterministic replay.</p>
                </article>
              </>
            ) : (
              <>
                <article className="border-l-4 border-[#a1263d] bg-[#f4e8db] p-5">
                  <h3 className="font-semibold">Source ingestion and modeling</h3>
                  <p className="mt-2 text-sm leading-relaxed">At the December 5 development checkpoint, Python scanned 2,272,548 source rows and retained 3,818 distinct complaint IDs across 47 commercial vehicle platforms. The v2 DuckDB model is development evidence, not a verified public rollout.</p>
                </article>
                <article className="border-l-4 border-[#a1263d] bg-[#f4e8db] p-5">
                  <h3 className="font-semibold">Validation and analytical integrity</h3>
                  <p className="mt-2 text-sm leading-relaxed">Candidate and fresh-ingestion jobs each passed 112 tests. Validation covers keys, counts, source metadata and SQL-to-pandas summary parity; voluntary complaints are not verified failures or failure rates.</p>
                </article>
              </>
            )}
          </div>
        </section>
        <nav aria-label="Case study evidence shortcuts" className="mt-8 flex flex-wrap gap-3 text-sm">
          <a href="#architecture" className="rounded-sm border border-[#c8a36a] px-4 py-2 font-semibold text-[#8c243a] hover:bg-[#f4e8db]">Pipeline architecture</a>
          <a href="#technical-evidence" className="rounded-sm border border-[#c8a36a] px-4 py-2 font-semibold text-[#8c243a] hover:bg-[#f4e8db]">Technical evidence</a>
          <a href="#reproducible-evidence" className="rounded-sm border border-[#c8a36a] px-4 py-2 font-semibold text-[#8c243a] hover:bg-[#f4e8db]">Source documentation</a>
        </nav>
        <section aria-labelledby="architecture" className="mt-12 border-t border-[#d9c8b1] pt-8">
          <h2 id="architecture" className="font-serif text-3xl tracking-tight">System architecture</h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {study.stages.map((s,i)=><li key={s.title} className="border border-[#c8a36a] bg-[#f4e8db] p-5"><span className="text-xs font-semibold text-[#8c243a]">Step {i+1}</span><h3 className="mt-2 text-base font-semibold">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#655459]">{s.detail}</p></li>)}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-[#655459]">Conceptual architecture; see release status and engineering sources for implementation boundaries.</p>
        </section>
        <div id="technical-evidence" />
        {study.sections.map(s=><section key={s.title} className="mt-10 grid gap-4 border-t border-[#d9c8b1] pt-8 md:grid-cols-[0.85fr_1.15fr]"><h2 className="font-serif text-3xl tracking-tight">{s.title}</h2><div className="space-y-4 leading-relaxed text-[#655459]">{s.paragraphs.map(p=><p key={p}>{p}</p>)}</div></section>)}
        <section className="mt-10 border-t border-[#d9c8b1] pt-8">
          <h2 className="font-serif text-3xl tracking-tight">Transferable skills</h2>
          <ul className="mt-5 flex flex-wrap gap-2">{study.skills.map(s=><li key={s} className="border border-[#d9c8b1] bg-[#f5e7df] px-3 py-2 text-sm font-medium text-[#653247]">{s}</li>)}</ul>
        </section>
        <section id="reproducible-evidence" className="mt-10 border-t border-[#d9c8b1] pt-8">
          <h2 className="font-serif text-3xl tracking-tight">Reproducible evidence</h2>
          <ul className="mt-5 space-y-3">{study.links.map(l=><li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#8c243a] underline underline-offset-4">{l.label}</a></li>)}</ul>
        </section>
      </div>
      <footer className="bg-[#801d32] text-[#fff7eb]"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-8 sm:px-10"><Link href="/#projects" className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">Return to all projects</Link><Link href="/resume" className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">Résumé</Link><Link href="/privacy" className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">Privacy</Link><Link href={study.other.href} className="text-sm font-semibold text-[#ffe4a6] underline-offset-4 hover:underline">Explore {study.other.name}</Link></div></footer>
    </main>
  );
}
