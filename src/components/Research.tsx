const ROWS: { org: string; place: string; what: string }[] = [
  {
    org: "ASHA — American Speech-Language-Hearing Association",
    place: "ABŞ",
    what: "Nitq-dili patologiyası üzrə praktika qaydaları, ICF əsaslı fəaliyyət və iştirak modeli",
  },
  {
    org: "CELF-5 — Clinical Evaluation of Language Fundamentals",
    place: "ABŞ / Yeni Zelandiya",
    what: "Strukturlaşdırılmış ifa və anlama dil qiymətləndirməsi (Wiig, Semel & Secord)",
  },
  {
    org: "GFTA-3 — Goldman-Fristoe Test of Articulation",
    place: "ABŞ",
    what: "Səs mövqeyi və tələffüz səhv növləri üzrə ən geniş istifadə olunan test",
  },
  {
    org: "WHO ICF-CY",
    place: "Beynəlxalq",
    what: "Uşaqlar və yeniyetmələr üçün funksiya, fəaliyyət və iştirak beynəlxalq təsnifatı",
  },
  {
    org: "CATALISE konsensusu (Bishop vd., 2017)",
    place: "Böyük Britaniya / Yeni Zelandiya",
    what: "Dil inkişafində gerilik (DLD) və disleksiya ayırıcılığı üzrə konsensus meyarları",
  },
  {
    org: "NHS Speech and Language Therapy",
    place: "Böyük Britaniya",
    what: "Məktəb əsaslı mürtəçe (triage) skriningi və gözləmə siyahısı idarəetməsi",
  },
  {
    org: "Stellenbosch University Language Clinic",
    place: "Cənubi Afrika",
    what: "İki və çoxdilli uşaqlarda dil qiymətləndirməsinə adaptasiya edilmiş yanaşma",
  },
  {
    org: "ICLPhA — Clinical Linguistics & Phonetics Association",
    place: "Beynəlxalq",
    what: "Kliniki linqvistika və fonetikanın qiymətləndirmə metodları üzrə beynəlxalq platforma",
  },
];

export default function Research() {
  return (
    <section id="ornekler" className="no-print mt-28 border-t border-rule bg-stock/70">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="label-mono text-vermilion">Bölmə 07 · Dünya təcrübəsi</span>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[0.98] tracking-[-0.03em]"
              style={{ fontStretch: "106%" }}
            >
              Dünyada örnəklər
            </h2>
            <p className="mt-5 max-w-[42ch] text-[0.95rem] leading-relaxed text-ink-soft">
              LoqopedPRO öz bal sistemini beynəlxalq qəbul olunmuş qiymətləndirmə çərçivələri
              üzərində qurur: hər bir tapşırıq ya mövcud standart testlərin strukturundan, ya da
              ICF-CY funksional modelindən götürülüb.
            </p>
            <p className="mt-4 max-w-[42ch] border-l-2 border-vermilion pl-4 text-[0.9rem] leading-relaxed text-ink-soft">
              LoqopedPRO diaqnoz qoymur. Çıxan hesabat sertifikatlı loqoped tərəfindən şərh
              edilməli və valideyn məlumatlandırılmalıdır.
            </p>
            <figure className="mt-8">
              <img
                src="images/research.jpg"
                alt="Beynəlxalq kliniki test vəsaitlərinin yığını"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="mt-2 font-mono text-[0.7rem] text-greige">
                Şəkil 2. Qiymətləndirmə vəsaitləri arxivi.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-8">
            <div className="hidden border-b border-ink pb-2 sm:grid sm:grid-cols-[1fr_9rem_1.4fr] sm:gap-6">
              <span className="label-mono text-greige">Təşkilat / vasitə</span>
              <span className="label-mono text-greige">Mənsub olduğu yer</span>
              <span className="label-mono text-greige">Qiymətləndirmə yanaşması</span>
            </div>
            <ul>
              {ROWS.map((r, i) => (
                <li
                  key={r.org}
                  className="grid grid-cols-1 gap-1 border-b border-rule py-5 transition-colors hover:bg-card sm:grid-cols-[1fr_9rem_1.4fr] sm:gap-6"
                >
                  <div className="flex gap-3">
                    <span className="font-mono text-xs text-vermilion">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[0.98rem] font-semibold leading-snug tracking-tight">
                      {r.org}
                    </span>
                  </div>
                  <span className="pl-7 font-mono text-xs leading-snug text-teal sm:pl-0">
                    {r.place}
                  </span>
                  <span className="pl-7 text-[0.9rem] leading-relaxed text-ink-soft sm:pl-0">
                    {r.what}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
