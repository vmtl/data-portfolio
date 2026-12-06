"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { captures, type Capture } from "./screenshot-manifest";

export function ProjectGallery({projectId, mode}: {projectId: string; mode: "cover" | "full"}) {
  const items = captures.filter(c => c.project === projectId && (mode === "full" || c.id === "overview"));
  const [selected, setSelected] = useState<Capture | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  if (!items.length) return null;
  return (
    <section aria-label="Application screenshots" className={mode === "full" ? "mt-12 border-t border-[#d9c8b1] pt-8" : ""}>
      {mode === "full" && <><h2 className="font-serif text-3xl tracking-tight">Application walkthrough</h2><p className="mt-3 text-sm leading-relaxed text-[#655459]">Captured from the public application at the dates shown. Interfaces and data may change.</p></>}
      <div className={mode === "full" ? "mt-5 grid gap-5 sm:grid-cols-2" : ""}>
        {items.map(c => <figure key={c.id} className="min-w-0">
          <button type="button" className="block w-full overflow-hidden rounded-sm border border-[#c8a36a] bg-[#efe2d0] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a1263d]" aria-label={"Enlarge " + c.title} onClick={e => {trigger.current = e.currentTarget; setSelected(c); dialog.current?.showModal();}}>
            <Image src={"/project-screenshots/" + c.file} alt={c.caption} width={c.width} height={c.height} className="h-auto w-full object-contain" sizes={mode === "cover" ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 640px) 45vw, 100vw"} />
          </button>
          <figcaption className="mt-3 text-sm leading-relaxed text-[#655459]"><span className="font-semibold text-[#8c243a]">{c.title}</span> — {c.caption}<span className="mt-1 block text-xs">Captured {c.capturedAt.slice(0,10)} UTC · <a className="underline underline-offset-2" href={c.url} target="_blank" rel="noopener noreferrer">Open source application</a></span></figcaption>
        </figure>)}
      </div>
      <dialog ref={dialog} aria-label={selected?.title || "Enlarged application screenshot"} className="m-auto max-h-[95vh] w-[95vw] max-w-7xl overflow-auto rounded-sm border border-[#c8a36a] bg-[#fbf5eb] p-4 text-[#30282a] backdrop:bg-black/70" onClose={() => {setSelected(null); trigger.current?.focus();}}>
        <div className="mb-3 flex items-center justify-between gap-4"><h3 className="font-semibold">{selected?.title}</h3><button type="button" onClick={() => dialog.current?.close()} className="rounded-sm bg-[#a1263d] px-4 py-2 text-sm font-semibold text-white">Close</button></div>
        {selected && <Image src={"/project-screenshots/" + selected.file} alt={selected.caption} width={selected.width} height={selected.height} className="h-auto w-full" sizes="95vw" />}
        {selected && <p className="mt-3 text-sm">{selected.caption}</p>}
      </dialog>
    </section>
  );
}
