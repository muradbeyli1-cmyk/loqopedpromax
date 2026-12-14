import { Mark, Wordmark } from "./Brand";

const STATS = [
  { k: "06", v: "istiqamət" },
  { k: "48", v: "test tapşırığı" },
  { k: "10", v: "orofacial göstərici" },
  { k: "01", v: "dəqiqədə hesabat" },
];

export default function Hero() {
  return (
    <header className="relative no-print">
      {/* Form başlığı */}
      <div className="border-b border-rule">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
          <span className="label-mono text-greige">Nümunə forma · LP-01 · Səhifə 1/9</span>
          <span className="label-mono text-greige">
            Kliniki qiymətləndirmə vərəqi · buraxılış 4.2
          </span>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 text-ink">
          <Mark className="h-9 w-9 shrink-0" />
          <Wordmark className="text-[1.6rem] leading-none" />
        </a>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {[
            ["İstiqamətlər", "#istiqametler"],
            ["Qiymətləndirmə", "#studio"],
            ["Dünyada örnəklər", "#ornekler"],
            ["Arxiv", "#arxiv"],
          ].map(([t, h]) => (
            <a
              key={h}
              href={h}
              className="label-mono border-b border-transparent pb-0.5 text-ink-soft transition-colors hover:border-vermilion hover:text-vermilion"
            >
              {t}
            </a>
          ))}
        </nav>
      </div>

      {/* Hero */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-0 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:pr-10">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-vermilion" />
            <span className="label-mono text-vermilion">Loqopedik qiymətləndirmə · rəqəmsal</span>
          </div>

          <h1
            className="mt-6 font-display text-[clamp(2.4rem,6.4vw,5.6rem)] font-black leading-[0.92] tracking-[-0.035em]"
            style={{ fontStretch: "108%" }}
          >
            Loqopedik qiymətləndirmədə{" "}
            <span className="relative inline-block">
              <span className="relative z-10">yeni rəqəmsal yanaşma</span>
              <span className="absolute inset-x-0 bottom-[0.1em] z-0 h-[0.28em] bg-vermilion/25" />
            </span>
          </h1>

          <p className="mt-7 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-soft">
            Müasir texnologiyalar əsasında hazırlanmış kompleks loqopedik qiymətləndirmə proqramı
            uşaqların nitq inkişafını, tələffüzünü, oxuma, yazı və riyazi bacarıqlarını,
            fonematik qavramasını və üz-dil aparatının vəziyyətini vahid protokol üzrə yoxlayır.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#studio"
              className="group inline-flex items-center gap-3 bg-ink px-7 py-4 font-display text-sm font-bold tracking-wide text-paper uppercase transition-colors hover:bg-vermilion"
            >
              Qiymətləndirməyə başla
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#ornekler"
              className="inline-flex items-center gap-3 border border-ink px-7 py-4 font-display text-sm font-bold tracking-wide uppercase transition-colors hover:bg-stock"
            >
              Dünyada örnəklər
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.v} className="bg-paper px-4 py-4">
                <dt className="font-display text-3xl font-black leading-none" style={{ fontStretch: "115%" }}>
                  {s.k}
                </dt>
                <dd className="label-mono mt-2 text-greige">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mt-10 lg:col-span-5 lg:mt-0">
          <div className="absolute -left-3 top-6 hidden h-full w-full bg-vermilion lg:block" />
          <figure className="relative">
            <img
              src="images/hero.jpg"
              alt="Loqopedik qiymətləndirmə vərəqi, fonetik kartlar və alətlər"
              className="relative aspect-[4/3] w-full object-cover object-left lg:aspect-[3/4]"
              loading="eager"
            />
            <figcaption className="relative mt-3 border-t border-rule pt-2 font-mono text-[0.7rem] leading-snug text-greige">
              Şəkil 1. Qiymətləndirmə masası — stimul kartları, titrəyici çəkic və yoxlama
              vərəqi.
            </figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}
