"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Report, { type ChildInfo } from "./Report";
import {
  DOMAINS,
  ORO_GROUPS,
  ORO_ITEMS,
  ORO_STATUSES,
  buildReport,
  referenceNo,
  type OroStatus,
} from "@/lib/assessment";

interface Step {
  id: string;
  label: string;
}

const STEPS: Step[] = [
  { id: "profil", label: "Profil" },
  ...DOMAINS.map((d) => ({ id: d.id, label: d.name })),
  { id: "orofacial", label: "Üz / dil" },
  { id: "hesabat", label: "Hesabat" },
];

const TOTAL_ITEMS = DOMAINS.reduce((s, d) => s + d.items.length, 0);

const FIELD =
  "w-full border border-rule bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-greige focus:border-vermilion";

function ScoreSeg({
  value,
  onChange,
  color,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
  color: string;
}) {
  const opts = [
    { v: 0, s: "Yoxdur" },
    { v: 1, s: "Qismən" },
    { v: 2, s: "Tam" },
  ];
  return (
    <div className="grid grid-cols-3 gap-px border border-rule bg-rule">
      {opts.map((o) => {
        const active = value === o.v;
        return (
          <button
            key={o.v}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.v)}
            className={`px-2 py-2 text-center transition-colors ${
              active ? "text-paper" : "bg-paper text-ink-soft hover:bg-stock"
            }`}
            style={active ? { backgroundColor: color } : undefined}
          >
            <span className="block font-display text-base font-black leading-none">{o.v}</span>
            <span className="label-mono mt-1 block text-[0.58rem] leading-none">{o.s}</span>
          </button>
        );
      })}
    </div>
  );
}

const SAMPLE_ANSWERS: Record<string, number> = {};
const seed = (ids: string[], vals: number[]) => ids.forEach((id, i) => (SAMPLE_ANSWERS[id] = vals[i]));
DOMAINS.forEach((d) => {
  const ids = d.items.map((i) => i.id);
  const vals: Record<string, number[]> = {
    nitq: [2, 1, 2, 1, 2, 1, 1, 1],
    dislaliya: [1, 1, 1, 1, 1, 1, 1, 0],
    disleksiya: [1, 2, 1, 1, 1, 2, 1, 0],
    disqrafiya: [1, 1, 2, 1, 1, 2, 1, 1],
    diskalkuliya: [2, 1, 2, 2, 1, 2, 1, 1],
    fonema: [1, 1, 1, 1, 1, 1, 1, 0],
  };
  seed(ids, vals[d.id]);
});

const SAMPLE_ORO: Record<string, { status: OroStatus; note: string }> = {};
ORO_ITEMS.forEach((i) => (SAMPLE_ORO[i.id] = { status: "normal", note: "" }));
SAMPLE_ORO["o-til-m"] = { status: "diqqet", note: "Dinc halda dil ucu aşağı düşür" };
SAMPLE_ORO["o-yanaq"] = { status: "diqqet", note: "Yanaq tonusu azalmış, qida yığılır" };
SAMPLE_ORO["o-dis"] = { status: "diqqet", note: "Üst diş sırasında sıxlıq" };
SAMPLE_ORO["o-nefes"] = { status: "leke", note: "Ağız nəfəsi, gecə xorultu qeyd olunub" };

export default function Studio() {
  const [step, setStep] = useState(0);
  const [child, setChild] = useState<ChildInfo>({
    name: "",
    age: "",
    sex: "Oğlan",
    language: "Azərbaycan dili",
    examiner: "",
    setting: "Klinika",
    notes: "",
  });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [oro, setOro] = useState<Record<string, { status: OroStatus; note: string }>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [refNo, setRefNo] = useState(() => referenceNo(0, new Date()));
  const [err, setErr] = useState("");
  const postedRef = useRef(false);

  const report = useMemo(() => buildReport(answers, oro), [answers, oro]);
  const answered = Object.keys(answers).length;
  const isLast = step === STEPS.length - 1;

  const fillSample = () => {
    setChild({
      name: "Məmmədova Zəhra Nəsrəddin qızı",
      age: "7",
      sex: "Qız",
      language: "Azərbaycan dili",
      examiner: "A. Quliyeva, loqoped",
      setting: "Məktəbəqədər qrup",
      notes:
        "Valideyn 6 aydan artıq «s», «r» səslərində çətinlikdən şikayətlənib. Doğuş normal, ilk sözlər 18 ayda.",
    });
    setAnswers({ ...SAMPLE_ANSWERS });
    setOro({ ...SAMPLE_ORO });
    setErr("");
  };

  const submit = async () => {
    if (postedRef.current) return;
    postedRef.current = true;
    setSaving(true);
    try {
      const res = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childName: child.name.trim() || "Adsız uşaq",
          age: Number(child.age) || 0,
          sex: child.sex,
          language: child.language,
          examiner: child.examiner.trim() || "—",
          setting: child.setting,
          notes: child.notes,
          answers,
          orofacial: oro,
        }),
      });
      if (!res.ok) throw new Error("save failed");
      const row = await res.json();
      setRefNo(row.ref);
      setSaved(true);
      window.dispatchEvent(new CustomEvent("lp:refresh"));
    } catch {
      setSaved(false);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (step === STEPS.length - 1 && Object.keys(answers).length > 0) void submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const go = (dir: 1 | -1) => {
    setErr("");
    if (dir === 1 && step === 0 && !child.name.trim()) {
      setErr("Uşaq adı daxil edilməlidir.");
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, Math.max(0, s + dir)));
    if (dir === 1) {
      document.getElementById("studio")?.scrollIntoView({ block: "start" });
    }
  };

  const current = STEPS[step];
  const currentDomain = DOMAINS.find((d) => d.id === current.id);

  return (
    <section id="studio" className="mx-auto mt-24 max-w-[1400px] px-5 sm:px-8">
      <div className="no-print flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
        <div>
          <span className="label-mono text-vermilion">Bölmə 03 · Qiymətləndirmə studiyası</span>
          <h2
            className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[0.98] tracking-[-0.03em]"
            style={{ fontStretch: "106%" }}
          >
            Vərəqi doldurun, hesabat çıxsın
          </h2>
        </div>
        <p className="max-w-[34ch] text-sm leading-relaxed text-ink-soft">
          Hər tapşırıq üçün bal verin. Sağdakı yoxlama vərəqi real vaxtda yenilənir.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:gap-8">
        {/* -------- Sol rels -------- */}
        <nav className="no-print lg:sticky lg:top-6 lg:h-fit lg:w-[13rem] lg:shrink-0">
          <div className="label-mono mb-2 hidden text-greige lg:block">Addımlar</div>
          <ul className="flex gap-px overflow-x-auto border border-rule bg-rule lg:flex-col lg:overflow-visible">
            {STEPS.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={s.id} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => {
                      setErr("");
                      setStep(i);
                    }}
                    className={`flex w-full items-center gap-2.5 px-3 py-3 text-left transition-colors lg:px-3 ${
                      active
                        ? "bg-vermilion text-paper"
                        : done
                          ? "bg-ink text-paper hover:bg-ink-soft"
                          : "bg-paper text-ink-soft hover:bg-stock"
                    }`}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="font-mono text-xs font-semibold tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="whitespace-nowrap text-[0.8rem] font-medium lg:whitespace-normal lg:leading-tight">
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 hidden border border-rule bg-card p-3 lg:block">
            <div className="label-mono text-greige">Proqres</div>
            <div className="mt-2 font-display text-2xl font-black leading-none">
              {Math.round((answered / TOTAL_ITEMS) * 100)}%
            </div>
            <div className="mt-3 tick-rule h-2.5 border border-rule bg-paper">
              <div
                className="h-full bg-vermilion transition-all duration-500"
                style={{ width: `${(answered / TOTAL_ITEMS) * 100}%` }}
              />
            </div>
            <div className="mt-2 font-mono text-[0.68rem] text-greige">
              {answered} / {TOTAL_ITEMS} tapşırıq
            </div>
          </div>
        </nav>

        {/* -------- Əsas vərəq -------- */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
            <span className="label-mono text-greige">
              Addım {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
            </span>
            <span className="label-mono text-vermilion">{current.label}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              {/* ---- Profil ---- */}
              {current.id === "profil" && (
                <div className="grid gap-8 lg:grid-cols-[1fr_16rem]">
                  <div>
                    <h3
                      className="font-display text-2xl font-black tracking-tight"
                      style={{ fontStretch: "104%" }}
                    >
                      Uşaq profili
                    </h3>
                    <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-soft">
                      Bu məlumatlar hesabatın başlıq lövhəsində görünür. Hamısı sonradan dəyişdirilə
                      bilər.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <label className="sm:col-span-2">
                        <span className="label-mono text-greige">Ad, soyad və ata adı</span>
                        <input
                          className={`${FIELD} mt-1.5`}
                          value={child.name}
                          placeholder="Məs.: Məmmədova Zəhra Nəsrəddin qızı"
                          onChange={(e) => setChild({ ...child, name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span className="label-mono text-greige">Yaş</span>
                        <input
                          className={`${FIELD} mt-1.5`}
                          inputMode="numeric"
                          value={child.age}
                          placeholder="7"
                          onChange={(e) => setChild({ ...child, age: e.target.value })}
                        />
                      </label>
                      <label>
                        <span className="label-mono text-greige">Cins</span>
                        <select
                          className={`${FIELD} mt-1.5`}
                          value={child.sex}
                          onChange={(e) => setChild({ ...child, sex: e.target.value })}
                        >
                          <option>Oğlan</option>
                          <option>Qız</option>
                        </select>
                      </label>
                      <label>
                        <span className="label-mono text-greige">Ana dili</span>
                        <select
                          className={`${FIELD} mt-1.5`}
                          value={child.language}
                          onChange={(e) => setChild({ ...child, language: e.target.value })}
                        >
                          <option>Azərbaycan dili</option>
                          <option>Rus dili</option>
                          <option>Türk dili</option>
                          <option>İngilis dili</option>
                          <option>Qarışıq (iki dilli)</option>
                        </select>
                      </label>
                      <label>
                        <span className="label-mono text-greige">Qiymətləndirən</span>
                        <input
                          className={`${FIELD} mt-1.5`}
                          value={child.examiner}
                          placeholder="A. Quliyeva, loqoped"
                          onChange={(e) => setChild({ ...child, examiner: e.target.value })}
                        />
                      </label>
                      <label className="sm:col-span-2">
                        <span className="label-mono text-greige">Mühit</span>
                        <select
                          className={`${FIELD} mt-1.5`}
                          value={child.setting}
                          onChange={(e) => setChild({ ...child, setting: e.target.value })}
                        >
                          <option>Klinika</option>
                          <option>Məktəbəqədər qrup</option>
                          <option>Ümumi təhsil məktəbi</option>
                          <option>Ev</option>
                          <option>Onlayn</option>
                        </select>
                      </label>
                      <label className="sm:col-span-2">
                        <span className="label-mono text-greige">Kliniki qeyd</span>
                        <textarea
                          rows={4}
                          className={`${FIELD} mt-1.5 resize-y`}
                          value={child.notes}
                          placeholder="Anamnez, valideyn şikayəti, əvvəlki müalicə..."
                          onChange={(e) => setChild({ ...child, notes: e.target.value })}
                        />
                      </label>
                    </div>

                    {err && (
                      <p className="mt-4 border-l-2 border-vermilion bg-vermilion/10 px-3 py-2 text-sm text-brick">
                        {err}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={fillSample}
                      className="mt-6 inline-flex items-center gap-2 border border-ink px-5 py-3 font-display text-xs font-bold uppercase tracking-wider transition-colors hover:bg-stock"
                    >
                      ↻ Nümunə məlumatlarla doldur
                    </button>
                  </div>

                  <figure className="lg:pt-10">
                    <img
                      src="images/writing.jpg"
                      alt="Uşağın əlləri — yazı vərəqi üzərində"
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 font-mono text-[0.68rem] leading-snug text-greige">
                      Şəkil 5. Yazı vərəqi — qiymətləndirmənin əməli hissəsi.
                    </figcaption>
                  </figure>
                </div>
              )}

              {/* ---- Domain ---- */}
              {currentDomain && (
                <div>
                  <div className="flex flex-wrap items-start gap-4">
                    <span
                      className="font-display text-[clamp(2.5rem,6vw,4rem)] font-black leading-[0.8] text-rule"
                      style={{ fontStretch: "120%" }}
                    >
                      {currentDomain.no}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className="font-display text-2xl font-black tracking-tight sm:text-3xl"
                        style={{ fontStretch: "104%" }}
                      >
                        {currentDomain.name}
                      </h3>
                      <p className="label-mono mt-1 text-greige">{currentDomain.tag}</p>
                      <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
                        {currentDomain.blurb}
                      </p>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="label-mono text-greige">Domain</div>
                      <div
                        className="font-display text-4xl font-black leading-none"
                        style={{ color: currentDomain.color }}
                      >
                        %{report.domains.find((d) => d.id === currentDomain.id)?.pct ?? 0}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t-2 border-ink">
                    {currentDomain.items.map((item, i) => (
                      <div
                        key={item.id}
                        className="grid gap-3 border-b border-rule py-5 sm:grid-cols-[1fr_15rem] sm:gap-6"
                      >
                        <div className="flex gap-4">
                          <span className="font-mono text-xs font-semibold text-vermilion">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[0.98rem] font-medium leading-snug">{item.label}</p>
                            <p className="mt-1 text-sm leading-snug text-greige">{item.note}</p>
                          </div>
                        </div>
                        <div className="sm:self-center">
                          <div className="label-mono mb-1.5 text-greige">Bal · 0–2</div>
                          <ScoreSeg
                            value={answers[item.id]}
                            color={currentDomain.color}
                            onChange={(v) => setAnswers({ ...answers, [item.id]: v })}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 font-mono text-xs text-greige">
                    {currentDomain.items.filter((i) => answers[i.id] !== undefined).length} /{" "}
                    {currentDomain.items.length} tapşırıq qiymətləndirilib
                  </p>
                </div>
              )}

              {/* ---- Orofacial ---- */}
              {current.id === "orofacial" && (
                <div>
                  <h3
                    className="font-display text-2xl font-black tracking-tight sm:text-3xl"
                    style={{ fontStretch: "104%" }}
                  >
                    Üz quruluşu, dişlər, dil və yanaqlar
                  </h3>
                  <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-ink-soft">
                    Uşağın üz-dil aparatının vəziyyəti nitqin artikulyasiya hazırlığını birbaşa
                    müəyyən edir. Hər göstəricini qiymətləndirin və lazım gələrsə qeyd yazın.
                  </p>

                  <figure className="mt-6 lg:hidden">
                    <img
                      src="images/orofacial.jpg"
                      alt="Orofacial müayinə alətləri"
                      className="aspect-[16/9] w-full object-cover"
                      loading="lazy"
                    />
                  </figure>

                  <div className="mt-7 space-y-7">
                    {ORO_GROUPS.map((g) => (
                      <div key={g}>
                        <div className="flex items-center gap-3 border-b border-ink pb-2">
                          <span className="h-2.5 w-2.5 bg-vermilion" />
                          <span className="label-mono">{g}</span>
                        </div>
                        <div className="mt-3 space-y-3">
                          {ORO_ITEMS.filter((i) => i.group === g).map((item) => {
                            const val = oro[item.id] ?? { status: "normal" as OroStatus, note: "" };
                            return (
                              <div
                                key={item.id}
                                className="grid gap-3 border-b border-rule pb-3 sm:grid-cols-[1fr_15rem] sm:gap-6"
                              >
                                <div>
                                  <p className="text-[0.98rem] font-medium leading-snug">
                                    {item.label}
                                  </p>
                                  <p className="mt-1 text-sm leading-snug text-greige">{item.hint}</p>
                                </div>
                                <div className="space-y-2">
                                  <div className="grid grid-cols-3 gap-px border border-rule bg-rule">
                                    {ORO_STATUSES.map((s) => {
                                      const active = val.status === s.id;
                                      return (
                                        <button
                                          key={s.id}
                                          type="button"
                                          aria-pressed={active}
                                          onClick={() =>
                                            setOro({ ...oro, [item.id]: { ...val, status: s.id } })
                                          }
                                          className={`label-mono px-1 py-2 text-center text-[0.58rem] transition-colors ${
                                            active ? "text-paper" : "bg-paper hover:bg-stock"
                                          }`}
                                          style={active ? { backgroundColor: s.color } : undefined}
                                        >
                                          {s.label}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  <input
                                    className={FIELD}
                                    aria-label={`${item.label} üzrə qeyd`}
                                    placeholder="Qeyd..."
                                    value={val.note}
                                    onChange={(e) =>
                                      setOro({ ...oro, [item.id]: { ...val, note: e.target.value } })
                                    }
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ---- Hesabat ---- */}
              {current.id === "hesabat" && (
                <div>
                  <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border border-rule bg-card px-4 py-3">
                    <span className="label-mono text-greige">
                      {saving ? "Arxivə yazılır..." : saved ? "Arxivə yazıldı ✓" : "Arxivə yox"}
                    </span>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="border border-ink px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-colors hover:bg-stock"
                    >
                      ⎙ Hesabatı çap et / PDF
                    </button>
                  </div>
                  <Report
                    child={child}
                    answers={answers}
                    oro={oro}
                    report={report}
                    refNo={refNo}
                    date={new Date()}
                    saved={saved}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* -------- Naviqasiya -------- */}
          <div className="no-print mt-10 flex items-center justify-between gap-4 border-t-2 border-ink pt-5">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => go(-1)}
              className="border border-ink px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider transition-colors hover:bg-stock disabled:cursor-not-allowed disabled:border-rule disabled:text-greige"
            >
              ← Geri
            </button>

            <div className="hidden flex-1 gap-1 sm:flex" aria-hidden="true">
              {STEPS.map((s, i) => (
                <span
                  key={s.id}
                  className={`h-1.5 flex-1 transition-colors ${
                    i <= step ? "bg-vermilion" : "bg-rule"
                  }`}
                />
              ))}
            </div>

            {!isLast && (
              <button
                type="button"
                onClick={() => go(1)}
                className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider text-paper transition-colors hover:bg-vermilion"
              >
                {step === STEPS.length - 2 ? "Hesabatı hazırla" : "Növbəti"}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            )}
            {isLast && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-3 border border-ink px-6 py-3.5 font-display text-xs font-bold uppercase tracking-wider transition-colors hover:bg-stock"
              >
                Yenidən qiymətləndir
              </button>
            )}
          </div>
        </div>

        {/* -------- Sağ yoxlama vərəqi -------- */}
        <aside className="no-print lg:sticky lg:top-6 lg:h-fit lg:w-[17rem] lg:shrink-0">
          <div className="border border-rule bg-card">
            <div className="flex items-center justify-between border-b border-ink px-4 py-3">
              <span className="label-mono">Yoxlama vərəqi</span>
              <span className="font-mono text-xs text-vermilion">{refNo}</span>
            </div>

            <div className="px-4 py-4">
              <div className="flex items-baseline justify-between">
                <span className="label-mono text-greige">Ümumi</span>
                <span
                  className="font-display text-3xl font-black leading-none"
                  style={{ color: report.level.color }}
                >
                  %{report.overall}
                </span>
              </div>
              <div className="mt-3 tick-rule h-3 border border-rule bg-paper">
                <div
                  className="h-full transition-all duration-500"
                  style={{ width: `${report.overall}%`, backgroundColor: report.level.color }}
                />
              </div>
              <div className="mt-1.5 font-mono text-[0.68rem] text-greige">
                {report.level.label}
              </div>
            </div>

            <ul className="border-t border-rule">
              {DOMAINS.map((d) => {
                const r = report.domains.find((x) => x.id === d.id)!;
                return (
                  <li key={d.id} className="border-b border-rule px-4 py-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[0.8rem] font-medium">{d.name}</span>
                      <span className="font-mono text-[0.7rem] text-greige">
                        {r.score}/{r.max}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-2 flex-1 bg-paper ring-1 ring-rule">
                        <div
                          className="h-full transition-all duration-500"
                          style={{ width: `${r.pct}%`, backgroundColor: d.color }}
                        />
                      </div>
                      <span
                        className="font-mono text-[0.7rem] font-semibold"
                        style={{ color: r.level.color }}
                      >
                        %{r.pct}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between px-4 py-3">
              <span className="label-mono text-greige">Orofacial</span>
              <span className="font-mono text-xs font-semibold text-teal">
                {report.oroFlags} ləkə · %{report.oroIndex}
              </span>
            </div>
          </div>

          <p className="mt-3 font-mono text-[0.68rem] leading-relaxed text-greige">
            Bal: 0 — tapşırıq yerinə yetirilmədi · 1 — köməklə / qismən · 2 — müstəqil və düzgün.
          </p>
        </aside>
      </div>
    </section>
  );
}
