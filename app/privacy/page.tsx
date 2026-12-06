import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Eric Williams Portfolio",
  description: "How this portfolio measures website usage.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function Privacy() {
  return <main className="min-h-screen bg-[#fbf5eb] text-[#30282a] [font-family:var(--font-geist-sans),Arial,sans-serif]">
    <header className="border-b-4 border-[#d4b578] bg-[#801d32] text-[#fff7eb]">
      <div className="mx-auto max-w-4xl px-6 py-8 sm:px-10">
        <Link href="/" className="font-serif text-2xl font-semibold text-[#ffe4a6]">Eric Williams.</Link>
        <h1 className="mt-8 font-serif text-4xl">Portfolio privacy</h1>
      </div>
    </header>
    <div className="mx-auto max-w-4xl space-y-6 px-6 py-12 leading-relaxed text-[#655459] sm:px-10">
      <p>This portfolio uses Vercel Web Analytics, when enabled, to measure visits to the homepage and technical case studies. Its purpose is to understand which work receives interest and improve the portfolio.</p>
      <p>Vercel Web Analytics uses request-derived hashes rather than tracking cookies. This portfolio restricts its analytics to the three public content paths, removes query strings and fragments, and does not send custom events, submitted personal information, or visitor identities. It honors supported Global Privacy Control and Do Not Track browser signals. Vercel may process limited device, referrer and approximate geographic information as described in its analytics documentation.</p>
      <p>Analytics does not run on preview deployments. External project, GitHub and LinkedIn links lead to separately operated sites, which have their own privacy practices.</p>
      <p><a href="https://vercel.com/docs/analytics/privacy-policy" className="font-semibold text-[#8c243a] underline underline-offset-4" target="_blank" rel="noopener noreferrer">Vercel Web Analytics privacy documentation</a></p>
      <Link href="/" className="inline-block rounded-sm bg-[#a1263d] px-5 py-3 text-sm font-semibold text-white">Return to portfolio</Link>
    </div>
  </main>;
}
