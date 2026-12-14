import { desc } from "drizzle-orm";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import Directions from "@/components/Directions";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import Studio from "@/components/Studio";
import Archive, { type ArchiveRow } from "@/components/Archive";
import { Mark, Wordmark } from "@/components/Brand";

export const dynamic = "force-dynamic";

async function loadArchive(): Promise<ArchiveRow[]> {
  try {
    const rows = await db
      .select()
      .from(assessments)
      .orderBy(desc(assessments.createdAt))
      .limit(8);
    return rows.map((r) => ({
      id: r.id,
      ref: r.ref,
      childName: r.childName,
      age: r.age,
      examiner: r.examiner,
      createdAt: r.createdAt.toISOString(),
      result: r.result as ArchiveRow["result"],
    }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const archive = await loadArchive();

  return (
    <main id="top" className="pb-24">
      <Hero />
      <Directions />
      <Studio />
      <Research />
      <Archive initial={archive} />

      <footer className="no-print mt-28 border-t-2 border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Mark className="h-9 w-9 text-paper" />
              <Wordmark className="text-[1.5rem] leading-none text-paper" />
            </div>
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-paper/70">
              Müasir texnologiyalar əsasında hazırlanmış kompleks loqopedik qiymətləndirmə proqramı.
              Altı istiqamət, 48 tapşırıq, 10 orofacial göstərici və avtomatik hesabat.
            </p>
          </div>

          <div className="lg:col-span-3">
            <span className="label-mono text-vermilion">İstiqamətlər</span>
            <ul className="mt-4 space-y-2 text-sm text-paper/70">
              {[
                "Nitq inkişafı",
                "Dislaliya",
                "Disleksiya",
                "Disqrafiya",
                "Diskalkuliya",
                "Fonematik qavrama",
              ].map((t) => (
                <li key={t}>
                  <a href="#istiqametler" className="transition-colors hover:text-paper">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <span className="label-mono text-vermilion">Məlumat</span>
            <ul className="mt-4 space-y-2 text-sm text-paper/70">
              <li>
                <a href="#studio" className="transition-colors hover:text-paper">
                  Qiymətləndirmə studiyası
                </a>
              </li>
              <li>
                <a href="#ornekler" className="transition-colors hover:text-paper">
                  Dünyada örnəklər
                </a>
              </li>
              <li>
                <a href="#arxiv" className="transition-colors hover:text-paper">
                  Arxiv
                </a>
              </li>
            </ul>
            <p className="mt-6 border-l-2 border-vermilion pl-4 text-xs leading-relaxed text-paper/60">
              LoqopedPRO diaqnoz qoymur. Hesabat sertifikatlı loqoped tərəfindən şərh edilməlidir.
            </p>
          </div>
        </div>

        <div className="border-t border-paper/15">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
            <span className="label-mono text-paper/50">
              © {new Date().getFullYear()} LoqopedPRO · Kliniki qiymətləndirmə sistemi
            </span>
            <span className="label-mono text-paper/50">Nümunə forma LP-01 · Buraxılış 4.2</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
