import { DOMAINS } from "@/lib/assessment";

export default function Directions() {
  return (
    <section id="istiqametler" className="no-print mx-auto mt-24 max-w-[1400px] px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
        <div>
          <span className="label-mono text-vermilion">Bölmə 02 · Yoxlama istiqamətləri</span>
          <h2
            className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[0.98] tracking-[-0.03em]"
            style={{ fontStretch: "106%" }}
          >
            Altı istiqamət, vahid protokol
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm leading-relaxed text-ink-soft">
          Hər istiqamət 8 tapşırıqdan ibarətdir. Hər tapşırıq 0–2 bal aralığında qiymətləndirilir;
          domain faizi yaş normasına nisbətən şərh edilir.
        </p>
      </div>

      <ol className="mt-0">
        {DOMAINS.map((d) => (
          <li key={d.id} className="group border-b border-rule">
            <a
              href="#studio"
              className="grid grid-cols-[3.5rem_1fr] items-start gap-x-4 gap-y-2 py-7 transition-colors hover:bg-stock sm:grid-cols-[6rem_1fr] sm:gap-x-8 lg:grid-cols-[6rem_16rem_1fr_7rem]"
            >
              <span
                className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-black leading-[0.8] text-rule transition-colors group-hover:text-vermilion"
                style={{ fontStretch: "120%" }}
              >
                {d.no}
              </span>

              <div className="col-span-1 min-w-0">
                <h3
                  className="font-display text-xl font-extrabold leading-tight tracking-[-0.02em] sm:text-2xl"
                  style={{ fontStretch: "104%" }}
                >
                  {d.name}
                </h3>
                <p className="label-mono mt-1.5 text-greige">{d.tag}</p>
              </div>

              <p className="col-span-2 max-w-[62ch] text-[0.95rem] leading-relaxed text-ink-soft lg:col-span-1">
                {d.blurb}
              </p>

              <div className="col-span-2 flex items-center gap-3 lg:col-span-1 lg:justify-end">
                <span
                  className="h-3 w-3 shrink-0"
                  style={{ backgroundColor: d.color }}
                  aria-hidden="true"
                />
                <span className="label-mono text-greige">{d.items.length} tapşırıq</span>
                <span className="text-vermilion transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </a>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-px border border-rule bg-rule md:grid-cols-3">
        {[
          {
            t: "Rəqəmsal qiymətləndirmə",
            b: "Vahid bal cədvəli, avtomatik faizlər və percentil hesablanması — əl ilə hesablama aradan qalxır.",
          },
          {
            t: "Nəticələrin təhlili",
            b: "Hər domain üzrə səviyyə (kritik / risk / gözlənələn / yüksək) və izahedici şərh avtomatik formalaşır.",
          },
          {
            t: "Fərdi inkişaf istiqamətləri",
            b: "Ən zəif domenlərdən prioritet məşqlər çıxarılır, həftəlik saat və ev məşqi rejimi təyin olunur.",
          },
        ].map((c) => (
          <div key={c.t} className="bg-card p-6">
            <div className="mb-4 h-1 w-10 bg-vermilion" />
            <h4 className="font-display text-base font-bold tracking-tight">{c.t}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
