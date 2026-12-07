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
