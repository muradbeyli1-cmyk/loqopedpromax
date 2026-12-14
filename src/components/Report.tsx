"use client";

import { motion } from "framer-motion";
import Radar from "./Radar";
import {
  DOMAINS,
  ORO_GROUPS,
  ORO_ITEMS,
  ORO_STATUSES,
  planHours,
  referrals,
  type DomainResult,
  type OroAnswers,
  type Report as ReportData,
} from "@/lib/assessment";

export interface ChildInfo {
  name: string;
  age: string;
  sex: string;
  language: string;
  examiner: string;
  setting: string;
  notes: string;
}

const MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avqust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
];

export const fmtDate = (d: Date) =>
  `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

const PRIORITY_COUNT: Record<string, number> = {
  kritik: 5,
  risk: 4,
  normal: 3,
  yuksak: 2,
};

function Chip({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="label-mono inline-block px-2 py-1 text-paper"
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  );
}

function Bar({ pct, color, delay = 0 }: { pct: number; color: string; delay?: number }) {
  return (
    <div className="h-3 w-full border border-rule bg-paper">
      <motion.div
        className="h-full origin-left"
        style={{ backgroundColor: color }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: Math.max(0.01, pct / 100) }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

interface Props {
  child: ChildInfo;
  answers: Record<string, number>;
  oro: OroAnswers;
  report: ReportData;
  refNo: string;
  date: Date;
  saved: boolean;
}

export default function Report({ child, answers, oro, report, refNo, date, saved }: Props) {
  const sorted = [...report.domains].sort((a, b) => a.pct - b.pct);
  const weakest = sorted.slice(0, 3);
  const topPriorities = weakest.flatMap((d) =>
    (DOMAINS.find((x) => x.id === d.id)?.priorities ?? []).slice(
      0,
      d.pct < 45 ? 2 : 1,
    ).map((p) => ({ domain: DOMAINS.find((x) => x.id === d.id)!.name, text: p })),
  );

  const answered = Object.keys(answers).length;

  if (answered === 0) {
    return (
      <div className="border border-dashed border-rule bg-card px-6 py-16 text-center">
        <div className="mx-auto mb-5 h-12 w-12 border-2 border-rule" />
        <h3 className="font-display text-xl font-black tracking-tight">Hesabat hələ hazır deyil</h3>
        <p className="mx-auto mt-3 max-w-[52ch] text-sm leading-relaxed text-greige">
          Heç bir test tapşırığı qiymətləndirilməyib. Addımlar siyahısından bir istiqamət seçib
          tapşırıqlara bal verin — hesabat avtomatik olaraq burada formalaşacaq.
        </p>
        <span className="label-mono mt-6 inline-block text-vermilion">0 / 48 tapşırıq</span>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* ---------- Başlıq lövhəsi ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="print-block relative border-2 border-ink bg-card"
      >
        <div className="absolute right-0 top-0 h-16 w-16 bg-vermilion" aria-hidden="true" />
        <div className="border-b border-rule px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pr-16">
            <span className="label-mono text-vermilion">LoqopedPRO · Kliniki hesabat</span>
            <span className="font-mono text-sm font-semibold tracking-widest">{refNo}</span>
          </div>
          <h2
            className="mt-3 font-display text-[clamp(1.6rem,3.6vw,2.6rem)] font-black leading-[1.02] tracking-[-0.03em]"
            style={{ fontStretch: "106%" }}
          >
            {child.name} — loqopedik qiymətləndirmə hesabatı
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Yaş", `${child.age} yaş`],
            ["Cins", child.sex],
            ["Ana dili", child.language],
            ["Mühit", child.setting],
            ["Qiymətləndirən", child.examiner],
            ["Tarix", fmtDate(date)],
          ].map(([k, v]) => (
            <div key={k} className="bg-card px-4 py-3">
              <dt className="label-mono text-greige">{k}</dt>
              <dd className="mt-1 truncate font-mono text-sm font-medium" title={v}>
                {v}
              </dd>
            </div>
          ))}
        </dl>
        {!saved && (
          <div className="border-t border-rule bg-ochre/15 px-6 py-2.5 text-xs text-ink-soft sm:px-8">
            ⚠ Arxivə yox — hesabat brauzer yaddaşında formalaşdırıldı (server qeydiyyatı mümkün
            olmadı).
          </div>
        )}
      </motion.div>

      {/* ---------- Ümumi xülasə ---------- */}
      <div className="grid gap-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="lg:col-span-4"
        >
          <div className="border-2 border-ink" style={{ backgroundColor: report.level.color }}>
            <div className="px-6 py-5 text-paper">
              <span className="label-mono opacity-80">Ümumi nəticə</span>
              <div
                className="mt-2 font-display text-[clamp(3.6rem,11vw,5.5rem)] font-black leading-[0.85] tracking-[-0.05em]"
                style={{ fontStretch: "118%" }}
              >
                %{report.overall}
              </div>
              <div className="mt-3 font-display text-base font-bold uppercase tracking-wide">
                {report.level.label}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-ink/20 text-paper">
              <div className="px-6 py-4" style={{ backgroundColor: report.level.color }}>
                <span className="label-mono opacity-75">Percentil</span>
                <div className="font-display text-3xl font-black">%{report.percentile}</div>
              </div>
              <div className="px-6 py-4" style={{ backgroundColor: report.level.color }}>
                <span className="label-mono opacity-75">Orofacial indeks</span>
                <div className="font-display text-3xl font-black">%{report.oroIndex}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 border border-rule bg-card p-5">
            <span className="label-mono text-greige">Məlumat dəstliliyi</span>
            <p className="mt-2 font-display text-2xl font-black">
              {answered} / {DOMAINS.reduce((s, d) => s + d.items.length, 0)}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              test tapşırığı qiymətləndirildi · {report.oroFlags} orofacial ləkə qeyd olundu
            </p>
            <div className="mt-4 tick-rule h-3 border border-rule bg-paper" />
          </div>

          <div className="mt-6 border-l-2 border-vermilion bg-stock/60 p-5">
            <span className="label-mono text-vermilion">İstiqamət</span>
            <ul className="mt-3 space-y-2">
              {referrals(report).map((r) => (
                <li key={r} className="flex gap-2 text-sm leading-snug text-ink-soft">
                  <span className="text-vermilion">▸</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="lg:col-span-8"
        >
          <div className="border border-rule bg-card p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
              <span className="label-mono text-greige">Şəkil 3 · Domain profili</span>
              <span className="label-mono text-greige">0 — 100 bal</span>
            </div>
            <div className="mt-2">
              <Radar
                values={report.domains.map((d) => d.pct)}
                labels={DOMAINS.map((d) => d.name.split(" ")[0])}
                colors={DOMAINS.map((d) => d.color)}
              />
            </div>
            <p className="mt-1 border-t border-rule pt-3 text-sm leading-relaxed text-ink-soft">
              Hər ox bir istiqamətdir; mərkəz 0 bal, xarici hədd 100 bal. Poliqonun mərkəzə
              yaxınlaşması o domenin dəstək ehtiyacını göstərir.
            </p>
          </div>
        </motion.div>
      </div>

      {/* ---------- Domain lövhələri ---------- */}
      <section>
        <div className="flex items-end justify-between border-b-2 border-ink pb-3">
          <h3
            className="font-display text-xl font-black tracking-tight sm:text-2xl"
            style={{ fontStretch: "104%" }}
          >
            Nəticələrin təhlili — istiqamət üzrə
          </h3>
          <span className="label-mono text-greige">Bölmə 04</span>
        </div>

        <div className="mt-6 space-y-5">
          {report.domains.map((d: DomainResult, i) => {
            const meta = DOMAINS.find((x) => x.id === d.id)!;
            return (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="print-block border border-rule bg-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule px-5 py-4 sm:px-6">
                  <div className="flex min-w-0 gap-4">
                    <span
                      className="font-display text-3xl font-black leading-none text-rule"
                      style={{ fontStretch: "118%" }}
                    >
                      {meta.no}
                    </span>
                    <div className="min-w-0">
                      <h4
                        className="font-display text-lg font-extrabold tracking-tight sm:text-xl"
                        style={{ fontStretch: "104%" }}
                      >
                        {meta.name}
                      </h4>
                      <p className="label-mono mt-1 text-greige">{meta.tag}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-ink-soft">
                      {d.score} / {d.max}
                    </span>
                    <span
                      className="font-display text-3xl font-black leading-none"
                      style={{ fontStretch: "112%" }}
                    >
                      %{d.pct}
                    </span>
                    <Chip color={d.level.color}>{d.level.short}</Chip>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 sm:px-6">
                  <Bar pct={d.pct} color={meta.color} delay={0.1} />
                  <p className="mt-4 max-w-[80ch] text-[0.95rem] leading-relaxed text-ink-soft">
                    {meta.read[LEVEL_INDEX(d.level.id)]}
                  </p>

                  <div className="mt-5 border-t border-rule pt-4">
                    <span className="label-mono text-vermilion">Fərdi inkişaf istiqamətləri</span>
                    <ul className="mt-3 grid gap-2 md:grid-cols-2">
                      {meta.priorities.slice(0, PRIORITY_COUNT[d.level.id]).map((p, k) => (
                        <li key={p} className="flex gap-3 bg-stock/50 p-3">
                          <span className="font-mono text-xs text-vermilion">
                            {String(k + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm leading-snug text-ink-soft">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ---------- Orofacial ---------- */}
      <section className="print-block border border-rule bg-card">
        <div className="grid gap-0 lg:grid-cols-[1fr_18rem]">
          <div className="p-5 sm:p-6">
            <div className="flex items-end justify-between border-b-2 border-ink pb-3">
              <h3
                className="font-display text-xl font-black tracking-tight sm:text-2xl"
                style={{ fontStretch: "104%" }}
              >
                Üz quruluşu · dişlər · dil · yanaqlar
              </h3>
              <span className="label-mono text-greige">Bölmə 05</span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-rule">
                    <th className="label-mono py-2 pr-3 text-greige">Qrup</th>
                    <th className="label-mono py-2 pr-3 text-greige">Göstərici</th>
                    <th className="label-mono py-2 pr-3 text-greige">Vəziyyət</th>
                    <th className="label-mono py-2 text-greige">Qeyd</th>
                  </tr>
                </thead>
                <tbody>
                  {ORO_GROUPS.map((g) =>
                    ORO_ITEMS.filter((i) => i.group === g).map((item) => {
                      const val = oro[item.id];
                      const st =
                        ORO_STATUSES.find((s) => s.id === (val?.status ?? "normal")) ??
                        ORO_STATUSES[0];
                      return (
                        <tr key={item.id} className="border-b border-rule/70 align-top">
                          <td className="py-2.5 pr-3 font-mono text-[0.7rem] uppercase tracking-wider text-greige">
                            {g}
                          </td>
                          <td className="py-2.5 pr-3 text-sm">{item.label}</td>
                          <td className="py-2.5 pr-3">
                            <Chip color={st.color}>{st.label}</Chip>
                          </td>
                          <td className="py-2.5 text-sm text-ink-soft">
                            {val?.note?.trim() ? val.note : <span className="text-greige">—</span>}
                          </td>
                        </tr>
                      );
                    }),
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <figure className="relative min-h-[220px] border-t border-rule lg:border-l lg:border-t-0">
            <img
              src="images/orofacial.jpg"
              alt="Orofacial müayinə alətləri"
              className="h-full min-h-[240px] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-ink/80 px-3 py-2 font-mono text-[0.68rem] text-paper">
              Şəkil 4. Orofacial müayinə dəsti.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Dəstək planı ---------- */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="print-block border-2 border-ink bg-card p-5 sm:p-6">
          <span className="label-mono text-vermilion">Bölmə 06 · Fərdi dəstək planı</span>
          <h3
            className="mt-2 font-display text-xl font-black tracking-tight sm:text-2xl"
            style={{ fontStretch: "104%" }}
          >
            Həftəlik rejim
          </h3>
          <p className="mt-3 font-mono text-sm leading-relaxed text-teal">{planHours(report.overall)}</p>
          <ol className="mt-5 space-y-3">
            {topPriorities.slice(0, 6).map((p, i) => (
              <li key={`${p.domain}-${i}`} className="flex gap-3 border-b border-rule pb-3">
                <span className="font-display text-lg font-black leading-none text-vermilion">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="label-mono text-greige">{p.domain}</span>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="print-block border border-rule bg-card p-5 sm:p-6">
          <span className="label-mono text-vermilion">Növbəti addımlar</span>
          <h3
            className="mt-2 font-display text-xl font-black tracking-tight sm:text-2xl"
            style={{ fontStretch: "104%" }}
          >
            İstiqamət və nəzarət
          </h3>
          <ul className="mt-4 space-y-3">
            {referrals(report).map((r) => (
              <li key={r} className="flex gap-3 border-b border-rule pb-3 text-sm leading-snug">
                <span className="text-vermilion">◆</span>
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-6 border border-rule bg-stock/50 p-4">
            <span className="label-mono text-greige">Valideynə ötürülən mesaj</span>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {report.overall < 45
                ? "Nəticələr kritik dəstək ehtiyacını göstərir. Müdaxilə mümkün qədər tez başlamalı və həftəlik rejimə ciddi riayət olunmalıdır."
                : report.overall < 65
                  ? "Nəticələr risk altında olduğunu göstərir. Strukturlaşdırılmış məşqlə 3 ay ərzində əhəmiyyətli irəliləyiş gözlənilir."
                  : report.overall < 85
                    ? "Nəticələr yaş norması daxilindədir. Mövcud bacarıqları qorumaq və incə fərqləri gücləndirmək üçün dəstək davam etdirilir."
                    : "Nəticələr yaş normasını üstələyir. Bərpaedici məşqə ehtiyac yoxdur; zənginləşdirici fəaliyyətlər tövsiyə olunur."}
            </p>
          </div>

          {child.notes?.trim() && (
            <div className="mt-4 border-l-2 border-vermilion pl-4">
              <span className="label-mono text-greige">Kliniki qeyd</span>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{child.notes}</p>
            </div>
          )}
        </div>
      </section>

      {/* ---------- İmza ---------- */}
      <div className="grid gap-6 border-t-2 border-ink pt-6 sm:grid-cols-3">
        {[
          ["Qiymətləndirən loqoped", child.examiner],
          ["Tarix", fmtDate(date)],
          ["Hesabat nömrəsi", refNo],
        ].map(([k, v]) => (
          <div key={k}>
            <div className="h-10 border-b border-ink" />
            <span className="label-mono mt-2 block text-greige">{k}</span>
            <span className="font-mono text-sm">{v}</span>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-greige">
        Bu hesabat LoqopedPRO tərəfindən avtomatik formalaşdırılıb və diaqnoz xarakteri daşımır.
        Nəticələr sertifikatlı loqoped tərəfindən klinik kontekstlə birlikdə şərh edilməlidir.
        Qiymətləndirmə tarixi: {fmtDate(date)} · {refNo}
      </p>
    </div>
  );
}

function LEVEL_INDEX(id: string) {
  return id === "kritik" ? 0 : id === "risk" ? 1 : id === "normal" ? 2 : 3;
}
