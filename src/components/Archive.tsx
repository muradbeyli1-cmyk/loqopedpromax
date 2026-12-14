"use client";

import { useEffect, useState } from "react";
import { fmtDate } from "./Report";

export interface ArchiveRow {
  id: number;
  ref: string;
  childName: string;
  age: number;
  examiner: string;
  createdAt: string;
  result: { overall?: number; level?: { label?: string; color?: string } };
}

export default function Archive({ initial }: { initial: ArchiveRow[] }) {
  const [rows, setRows] = useState<ArchiveRow[]>(initial);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/assessments", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.items)) setRows(data.items);
      } catch {
        /* arxiv mövcud deyil */
      }
    };
    const onRefresh = () => void load();
    window.addEventListener("lp:refresh", onRefresh);
    return () => window.removeEventListener("lp:refresh", onRefresh);
  }, []);

  return (
    <section id="arxiv" className="no-print mx-auto mt-24 max-w-[1400px] px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
        <div>
          <span className="label-mono text-vermilion">Bölmə 08 · Arxiv</span>
          <h2
            className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[0.98] tracking-[-0.03em]"
            style={{ fontStretch: "106%" }}
          >
            Son qiymətləndirmələr
          </h2>
        </div>
        <p className="max-w-[34ch] text-sm leading-relaxed text-ink-soft">
          Hər hesabat PostgreSQL arxivinə yazılır; referans nömrəsi ilə geri çağırıla bilər.
        </p>
      </div>

      {rows.length === 0 ? (
        <div className="mt-6 border border-dashed border-rule bg-card px-6 py-14 text-center">
          <div className="mx-auto mb-4 h-10 w-10 border-2 border-rule" />
          <p className="font-display text-lg font-bold">Arxiv hələ boşdur</p>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-greige">
            Yuxarıdakı studiyada ilk qiymətləndirməni tamamlayın — hesabat avtomatik olaraq burada
            görünəcək.
          </p>
          <a
            href="#studio"
            className="mt-6 inline-flex items-center gap-2 bg-ink px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-paper transition-colors hover:bg-vermilion"
          >
            Qiymətləndirməyə başla →
          </a>
        </div>
      ) : (
        <ul className="mt-2">
          {rows.map((r) => {
            const pct = r.result?.overall ?? 0;
            const color = r.result?.level?.color ?? "#16140F";
            return (
              <li
                key={r.id}
                className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-rule py-4 transition-colors hover:bg-stock/60 sm:grid-cols-[10rem_1fr_12rem_auto]"
              >
                <span className="font-mono text-xs font-semibold tracking-widest text-vermilion">
                  {r.ref}
                </span>
                <span className="truncate font-display text-base font-bold tracking-tight">
                  {r.childName}
                  <span className="ml-2 font-mono text-xs font-normal text-greige">
                    {r.age} yaş
                  </span>
                </span>
                <span className="hidden font-mono text-xs text-greige sm:block">
                  {fmtDate(new Date(r.createdAt))} · {r.examiner}
                </span>
                <span className="flex items-center gap-3">
                  <span className="hidden h-2.5 w-24 bg-paper ring-1 ring-rule sm:block">
                    <span
                      className="block h-full"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </span>
                  <span
                    className="font-display text-xl font-black leading-none"
                    style={{ color }}
                  >
                    %{pct}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
