/* LoqopedPRO — qiymətləndirmə məlumat modeli, bal sistemi və şərh mühərriki */

export type DomainId =
  | "nitq"
  | "dislaliya"
  | "disleksiya"
  | "disqrafiya"
  | "diskalkuliya"
  | "fonema";

export type LevelId = "kritik" | "risk" | "normal" | "yuksak";

export interface Level {
  id: LevelId;
  label: string;
  short: string;
  min: number;
  max: number;
  color: string;
}

export const LEVELS: Level[] = [
  { id: "kritik", label: "Kritik dəstək ehtiyacı", short: "KRİTİK", min: 0, max: 44, color: "#B23A22" },
  { id: "risk", label: "Risk altında", short: "RİSK", min: 45, max: 64, color: "#D9862B" },
  { id: "normal", label: "Gözlənilən inkişaf səviyyəsi", short: "GÖZLƏNİLƏN", min: 65, max: 84, color: "#2C6E6B" },
  { id: "yuksak", label: "Yüksək nailiyyət", short: "YÜKSƏK", min: 85, max: 100, color: "#1B4D3E" },
];

export interface TestItem {
  id: string;
  label: string;
  note: string;
}

export interface Domain {
  id: DomainId;
  no: string;
  name: string;
  tag: string;
  blurb: string;
  color: string;
  items: TestItem[];
  /** Şərh — LEVELS indeksi ilə */
  read: string[];
  /** Fərdi inkişaf istiqamətləri, prioritet sırası ilə */
  priorities: string[];
}

const it = (id: string, label: string, note: string): TestItem => ({ id, label, note });

export const DOMAINS: Domain[] = [
  {
    id: "nitq",
    no: "01",
    name: "Nitq inkişafı",
    tag: "Danışma və anlama bacarıqları",
    blurb:
      "Spontan nitqin quruluşu, lüğət ehtiyatı, 2 addımlı göstərişlərin anlaşılması və hekayə quruluşu yoxlanılır.",
    color: "#D9482B",
    items: [
      it("n1", "Tam cümlə quruluşu (3 söz)", "Məs.: «Ana kitabı verdi.» — motivasiyalı şəkildə 5 cümlə"),
      it("n2", "2 addımlı göstərişin icrası", "«Masadakı qələmi qutuya qoy.»"),
      it("n3", "Sual-cavab mübadiləsi", "5 dəqiqə sərbət danışiqda mövzunun saxlanması"),
      it("n4", "Lüğət ehtiyatı", "3 dəqiqədə aydın səslənən unikal sözlərin sayı (≥20 = tam)"),
      it("n5", "Zaman və məkan istiqamətləri", "dünən / bu gün / sabah · altında / üstündə / sol tərəf"),
      it("n6", "Bağlı hekayənin canlandırılması", "3-4 hadisəli ardıcıl mətn, düzəldici suallarla"),
      it("n7", "Adlandırma sürəti", "20 şəkildən 30 saniyə ərzində doğru adların çatdırılması"),
      it("n8", "Aralıq səsli sözlərin təkrarı", "4-5 hecalı sıra — eşitmə yaddaşının saxlanması"),
    ],
    read: [
      "Nitq anlanmasında və cümlə strukturunda kəsaplaşma var. Uşaq 2 addımlı göstərişi müstəqil yerinə yetirmir, lüğət ehtiyatı yaş normasının xeyli altındadır.",
      "Nitq inkişafı yaşa nisbətən geridədir: cümlələr qısa qalır, hekayədə hadisə sırası itməklə müşahidə olunur. Strukturlaşdırılmış dəstək dərhal başlanmalıdır.",
      "Nitq inkişafı yaş norması daxilindədir. Spontan nitq axını normal, anlama suallarına cavablar tamdır; incə fərqlər (mürəkkəb bağlayıcılar) məşq mövzusudur.",
      "Nitq inkişafı yaş normasını üstələyir: mürəkkəb cümlə quruluşu, zəngin lüğət və hekayə strukturu sərbəst şəkildə istifadə olunur.",
    ],
    priorities: [
      "Gündəlik 10 dəqiqə «mən nə görürəm» təkrar mərhələli danışıq — mövzu saxlanmağı dəstəkləyir.",
      "2 addımlı göstərişləri əvvəlcə jestlə, sonra sözlə icra etdirin; addım sayını həftədə bir artırın.",
      "Rəngli kartlarla lüğət genişləndirmə: həftədə 10 yeni söz, hər sözü 3 cümlədə işlətmə.",
      "Bağlı hekayə üçün «əvvəl → sonra → sonda» lövhəsi ilə hadisə sırası qurulması.",
      "Bağlayıcı sözləri (və, amma, çünki, sonra) hədəfli şəkildə işləyin.",
      "Nitqi yazıya köçürmə (diktofona danışdırıb yazaq) — axın və sürət üzgüclüyünü artırır.",
    ],
  },
  {
    id: "dislaliya",
    no: "02",
    name: "Dislaliya",
    tag: "Səslərin düzgün tələffüzü",
    blurb:
      "Fonetik mövqe, səs itməsi və əvəzlənmə növləri, ümumi anlaşıqlılıq faizi və düzəldici stimulyasiyadan asılılıq.",
    color: "#14645F",
    items: [
      it("d1", "Fonetik mövqeyin təyini", "/s/ · /ş/ · /ç/ — dodaq, dil və çənə mövqeyinin düzgünlüyü"),
      it("d2", "/r/ və /l/ səslərinin tələffüzü", "Söz içi və söz başında, 10 hərfli nümunədə"),
      it("d3", "Səs itməsi (omission)", "40 sözlük nümunədə buraxılan səslərin sayı"),
      it("d4", "Səs əvəzlənməsi (substitution)", "Yanlış səsin qəbul edilmə növü və tezliyi"),
      it("d5", "Tələffüzün avtomatikliyi", "10 sözlük siyahı — birinci cəhddə düzgünlük"),
      it("d6", "Ümumi anlaşıqlılıq indeksi", "Yad dinləyici tərəfindən 0–100% qiymətləndirmə"),
      it("d7", "Kompozisiyalı sözlərin tələffüzü", "Bir neçə səsli, çətinliyi artan sözlər"),
      it("d8", "Stimulyasiyadan asılılıq", "Düzəldici kömək olmadan köçürmə — keçid mərhələsi"),
    ],
    read: [
      "Tələffüz səhvləri danışıq axınına ciddi təsir edir, yad dinləyici mətnin çox hissəsini başa düşmür. Fonetik mövqe işi əsas prioritetdir.",
      "Müəyyən səs qruplarında məqsədli səhv qalır (adətən /r/, /s/ qrupu və səs əvəzlənməsi). Düzgün mövqeyi öyrədilmiş, lakin avtomatikliyə keçid tam baş verməmişdir.",
      "Tələffüz yaş norması daxilindədir; yalnız nadir hallarda (yorğunluq, sürətli danışıq) səs itməsi müşahidə olunur.",
      "Bütün hədəf səslər doğru mövqedə və avtomatik şəkildə səslənir; tələffüz nitq axınına heç bir maneə yaratmır.",
    ],
    priorities: [
      "Nəfəs-işarə məşqi: 5 saniyə uzun «s-s-s» və «ş-ş-ş» — dili mövqeyə gətirir.",
      "Güzgü ilə iş: dilin, dodaqların və çənənin doğru mövqeyini vizual təsdiqləyin.",
      "Hədəf səsi əvvəlcə hecədə, sonra sözdə, sonra cümlədə məşq edin (mərhələli üsul).",
      "Səhv səsləri «qeyd etdirmə» oyunu — uşaq öz səhvini tutanda düzəldir.",
      "Həftədə 3 dəfə 5 dəqiqəlik qısa təkrar məşqi (spaced practice) — avtomatikliyi sürətləndirir.",
      "Danışıq sürətini azaltmaq üçün «yavaş danış» oyuna keçin ki, səslər yerini tapsın.",
    ],
  },
  {
    id: "disleksiya",
    no: "03",
    name: "Disleksiya",
    tag: "Oxuma bacarıqları",
    blurb:
      "Qrafem-fonem bağlanması, dekodlama, elmxalı oxuma, oxuma sürəti, hərf yöndəməsi və oxuduğunu anlama.",
    color: "#D9482B",
    items: [
      it("o1", "Hərf-səs bağlanması", "Hərflərin səslərinə çevrilməsi — 30 hərfli siyahı"),
      it("o2", "Sadə sözlərin oxunması", "CV / CVC quruluşlu, tanınan sözlər"),
      it("o3", "Çətin sözlərin oxunması", "Çoxhecalı, vurğu qeyri-müəyyən sözlər"),
      it("o4", "Elmxalı (mənasız) sözlərin oxunması", "Dekodlamanın hərflə asılılığını ayırır"),
      it("o5", "Oxuma sürəti", "Saniyədə doğru hərf — yaş normasına nisbətən"),
      it("o6", "Oxuduğunu anlama", "4 sual: fakt, səbəb, nəticə, fərziyə"),
      it("o7", "Hərf yöndəməsi", "b/d/p/q · m/n · c/ç · ə/i yön xətası"),
      it("o8", "Sətir izləmə və mətn itirmə", "Oxu zamanı sətir və söz itməsi"),
    ],
    read: [
      "Oxuma bacarığı yaş normasının xeyli altındadır: hərf-səs bağı zəif, elmxalı sözlərdə ciddi ləngimə var. Strukturlaşdırılmış dekodlama proqramı təcili başlanmalıdır.",
      "Oxumada gerilik var, xüsusən sürət və çoxhecalı sözlərdə. Uşaq mətni «toplayır» oxuyur — anlama da buna görə enir.",
      "Oxuma yaş norması daxilindədir. Nadir hallarda sürət və ya aydınlıq düşür; məşqlə avtomatiklik artırıla bilər.",
      "Oxuma bacarığı yaş normasını üstələyir: səlis, sürətli dekodlama və güclü oxuduğunu anlama.",
    ],
    priorities: [
      "Gündəlik 10 dəqiqə səsli oxu — eyni mətni 3 dəfə təkrar oxutma sürəti qaldırır.",
      "Hərf-səs kartları ilə sistemli dekodlama: əvvəl səs, sonra birləşmə, sonra söz.",
      "Elmxalı sözlər üzərində məşq — hərf səhvini «oxuma» ilə qarışdırmağı aradan qaldırır.",
      "B/d/p/q və m/n hərflərini güzgü, çəkmə və jest işarəsi ilə ayırın.",
      "Oxu sonrası 1 cümləlik xülasə tələb edin — anlamanı oxuma ilə birlikdə qoruyur.",
      "Mətni sətir-markeri ilə oxumaq — sətir itməsini azaldır.",
    ],
  },
  {
    id: "disqrafiya",
    no: "04",
    name: "Disqrafiya",
    tag: "Yazı bacarıqları",
    blurb:
      "Diktat keyfiyyəti, müəyyən sözlər, səs-hərf qeydiyyatı, qrafik koordinasiya, yazı sürəti və durğu işarələri.",
    color: "#14645F",
    items: [
      it("y1", "Diktatda hərf səhv nisbəti", "100 hərflik mətndə yanlış və buraxılan hərflər"),
      it("y2", "Müəyyən sözlərin yazılışı", "funkcional sözlər: və, bu, üçün, o, idi"),
      it("y3", "Yeni sözün yazılışı", "Səs-hərf qeydiyyatı — eşitdiyini yazma"),
      it("y4", "Qrafik hərəkət koordinasiyası", "Hərf formalarının oxşarlığı, çevrilmə, əyri xətlər"),
      it("y5", "Böyük/kiçik hərf və boşluq", "Sözün ayrılması, cümlə başının işarələnməsi"),
      it("y6", "Yazı sürəti", "Dəqiqədə hərf və söz sayı"),
      it("y7", "Sətir araşdırması və işarələr", "Sətir boyu düzgünlük, nöqtə və vergül"),
      it("y8", "Yazılı mətnin strukturu", "Yeni sətir, mətnin bölünməsi, müəllif quruluşu"),
    ],
    read: [
      "Yazı ciddi əmək sərfi tələb edir, hərf səhvləri çoxdur və mətn strukturu itməklə müşahidə olunur. Motorik və fonoloji hazırlıq birlikdə dəstəklənməlidir.",
      "Yazida yaş normasına uyğun olmayan səhvlər (xüsusən müəyyən sözlər və səs-hərf qeydiyyatı) qalır. Sistemli məşq və qısa diktatlar effekt verir.",
      "Yazı keyfiyyəti yaş norması daxilindədir; yalnız sürət və ya müəyyən sözlərdə nadir səhvlər müşahidə olunur.",
      "Yazı səlis, sürətli və strukturlaşdırılmışdır; səhv nisbəti minimaldır.",
    ],
    priorities: [
      "Gündəlik 5 dəqiqə qısa diktat — keyfiyyət və sürət eyni vaxtda artır.",
      "Müəyyən sözləri «söz bankı» kartlarında müntəzəm təkrarlayın.",
      "Əvvəlcə dəyərsiz vərəqdə kalibrləşdirmə: böyük hərflər, hərəkət istiqaməti, təzyiq.",
      "Səs-hərf qeydiyyatını yüksək səslə oxudaraq yazma (kodlaşdırma) üsulu.",
      "Durğu işarələrini cümlənin nəfəs ritmi ilə öyrədin — nöqtə = nəfəs.",
      "Yazını 3 mərhələdə ayırın: plan → xam mətn → təmizlənmiş mətn.",
    ],
  },
  {
    id: "diskalkuliya",
    no: "05",
    name: "Diskalkuliya",
    tag: "Riyazi bacarıqlar",
    blurb:
      "Sayma, riyazi əməllərin avtomatikliyi, saxlama yaddaşı, saat/vaxt, riyazi terminlər və məkan istiqaməti.",
    color: "#D9482B",
    items: [
      it("r1", "Ardıcıl sayma", "0-dan 50-yə qədər — ləngimə və sıçrayışlar"),
      it("r2", "Tərs sayma", "30-dan 0-a — istiqamət çevrilməsi"),
      it("r3", "Əməllərin avtomatikliyi", "Toplama və çıxma — 20 sual, 2 dəqiqə"),
      it("r4", "Saxlama yaddaşı", "Əks-sıra rəqəm təkrarı (4-5 rəqəm)"),
      it("r5", "Saat və vaxt oxunması", "Saat, yarım saat, «keçdi» / «keçmədi»"),
      it("r6", "Riyazi terminlərin anlaşılması", "yumaq · qalıq · ardıcıl · hər biri"),
      it("r7", "Məkan istiqaməti və cədvəl", "sol/sağ · yuxarı/aşağı · cədvəldə sətir-sütun"),
      it("r8", "Kəmiyyət müqayisəsi", "çox/az/tənmiş · ≈ · > · < — vizual və şifahi"),
    ],
    read: [
      "Riyazi düşüncədə kəsaplama var: sayma ləngiməklə gedir, əməllər avtomatik deyil və terminlər qarışır. Konkret-dramatik materialla başlanmalıdır.",
      "Riyazi bacarıqlar yaş normasının altındadır, xüsusən sürət və saxlama yaddaşı sahəsində. Riyazi dilin öyrənilməsi ayrıca hədəf olmalıdır.",
      "Riyazi bacarıqlar yaş norması daxilindədir; yalnız sürət və ya mürəkkəb məsələlərdə ləngimə müşahidə olunur.",
      "Riyazi bacarıqlar yaş normasını üstələyir: avtomatik əməllər, güclü müqayisə və məkan istiqaməti.",
    ],
    priorities: [
      "Rəqəmləri saymaq üçün hərəkətli material: düymə, çubuk, nöqtə sayma.",
      "Əməlləri «söz hekayəsi» ilə öyrədin — riyazi termin əvvəlcə rəqəmdən əvvəl gəlir.",
      "Gündəlik 2 dəqiqəlik avtomatiklik təlqini (20 sual) — sürət həftədə artır.",
      "Saat üzərində real obyektlə iş: kölgə, qrafik, «nə qədər qalıb» sualı.",
      "Sol/sağ istiqamətini bədən üzərində möhkəmləndirin (gözəl əl → sol əl).",
      "Xəta günləşdirməyin — səhv «məlumat» kimi oxunur və düzəldilir.",
    ],
  },
  {
    id: "fonema",
    no: "06",
    name: "Fonematik qavrama",
    tag: "Nitq səslərinin fərqləndirilməsi",
    blurb:
      "Səs ayırma, birləşdirmə, silmə, çevirmə, uyğunluq, hecə sayımı və səs ardıcıllığının yadda saxlanması.",
    color: "#14645F",
    items: [
      it("f1", "İlk səsin ayırd edilməsi", "Cüt nümunələrdə fərqli olanı seçmək"),
      it("f2", "Səslərin birləşdirilməsi", "Tək-tək səslərdən söz düzəltmə (blending)"),
      it("f3", "Səsin silinməsi", "«balıq» → «alıq» — birinci səsi çıxarmaq"),
      it("f4", "Səsin çevrilməsi", "«dal» → «lad» — səs ardıcıllığının çevrilməsi"),
      it("f5", "Uyğunluq tapma", "Son səsi eyni olan sözləri tapmaq"),
      it("f6", "Hecə sayımı", "Sözü hissələrə ayırmaq və saymaq"),
      it("f7", "Uyğun sözlərin seçimi", "Assonans — səs uyğunluğu olan variantı seçmək"),
      it("f8", "Səs ardıcıllığının saxlanması", "3-4 səsli sıra — əks sırada təkrar"),
    ],
    read: [
      "Fonematik qavrama ciddi şəkildə geridədir: səs ayırma və birləşdirmədə çətinlik birbaşa oxuma və yazıya təsir edir. Prioritet sahə.",
      "Fonematik bacarıqlarda ləngimə var — xüsusən səs silmə/çevirmə əməliyyatları. Bu, oxuma və yazının əsas risk faktorudur.",
      "Fonematik qavrama yaş norması daxilindədir; yalnız mürəkkəb əməliyyatlarda (çevirmə) yavaşlıq müşahidə olunur.",
      "Fonematik qavrama güclüdür: səsləri ayırır, birləşdirir və çevirmə əməliyyatlarını sərbəst yerinə yetirir.",
    ],
    priorities: [
      "Oyun əsasında səs ayırma: « hansı fərqlidir? » — gündəlik 5 dəqiqə.",
      "Səsləri çubuqla «yığmaq» — birləşdirmə əməliyyatını toxunaraq öyrətmək.",
      "Baş sözləri silmə oyunu («balıq» → «alıq») — həftədə 3 dəfə.",
      "Əks sırada təkrar (əvvəlcə hecə, sonra səs) — saxlama yaddaşını qurur.",
      "Uyğunluq: son səsi eyni olan sözləri tapmaq — oxuma proqnozunu gücləndirir.",
      "Hecə sayımını addımla (ayaq vuraraq) edin — ritm qavramasını bərpa edir.",
    ],
  },
];

export const DOMAIN_MAP: Record<DomainId, Domain> = DOMAINS.reduce((acc, d) => {
  acc[d.id] = d;
  return acc;
}, {} as Record<DomainId, Domain>);

/* ---------- Orofacial müayinə ---------- */

export type OroStatus = "normal" | "diqqet" | "leke";

export interface OroItem {
  id: string;
  group: string;
  label: string;
  hint: string;
}

export const ORO_GROUPS = ["Üz quruluşu", "Dişlər", "Dil", "Yanaqlar", "Funksional"] as const;

export const ORO_ITEMS: OroItem[] = [
  { id: "o-sim", group: "Üz quruluşu", label: "Üz simmetriyası", hint: "Dinc və danışaq zamanı sağ-sol fərqi" },
  { id: "o-dodaq", group: "Üz quruluşu", label: "Dodaqların mövqeyi və dəstəyi", hint: "Dinc halda bağlıdırmı, «açiq üz» görünüşü" },
  { id: "o-cene", group: "Üz quruluşu", label: "Çənə hərəkəti və bağlanma", hint: "Açılma amplitudası, klik, asimmetriya" },
  { id: "o-dis", group: "Dişlər", label: "Diş sırası və bağlanma", hint: "Üst-alt sırası, tıqlama, malokluziya əlaməti" },
  { id: "o-diastema", group: "Dişlər", label: "Diastema / əksik və artıq diş", hint: "Boşluq, erkən düşmüş süd dişi, sıxlıq" },
  { id: "o-til-m", group: "Dil", label: "Dilin istirahət mövqeyi", hint: "Dinc halda dil ucu üst dodağa toxunurmu" },
  { id: "o-til-h", group: "Dil", label: "Dilin hərəkəti və həcmi", hint: "Yuxarı/yan hərəkət, protruziya, frenektomiya" },
  { id: "o-yanaq", group: "Yanaqlar", label: "Yanaqların tonusu", hint: "Tonus, buzzer/rezil qoruma funksiyası" },
  { id: "o-nefes", group: "Funksional", label: "Ağız və burun nəfəsi tarazlığı", hint: "Ağız nəfəsi, yuxu zamanı səs" },
  { id: "o-yutma", group: "Funksional", label: "Yutma nümunəsi və dili itələmə", hint: "Yudum zamanı dodaq/çənə gərginliyi" },
];

export const ORO_STATUSES: { id: OroStatus; label: string; color: string; score: number }[] = [
  { id: "normal", label: "Normal", color: "#1B4D3E", score: 2 },
  { id: "diqqet", label: "Diqqət", color: "#D9862B", score: 1 },
  { id: "leke", label: "Ləkə", color: "#B23A22", score: 0 },
];

/* ---------- Bal hesablaması ---------- */

export type Answers = Record<string, number>;
export type OroAnswers = Record<string, { status: OroStatus; note: string }>;

export interface DomainResult {
  id: DomainId;
  score: number;
  max: number;
  pct: number;
  level: Level;
}

export interface Report {
  overall: number;
  percentile: number;
  level: Level;
  domains: DomainResult[];
  oroIndex: number;
  oroFlags: number;
}

export function levelOf(pct: number): Level {
  return LEVELS.find((l) => pct >= l.min && pct <= l.max) ?? LEVELS[0];
}

export function domainResult(id: DomainId, answers: Answers): DomainResult {
  const d = DOMAIN_MAP[id];
  const max = d.items.length * 2;
  const score = d.items.reduce((sum, item) => sum + (answers[item.id] ?? 0), 0);
  const pct = Math.round((score / max) * 100);
  return { id, score, max, pct, level: levelOf(pct) };
}

export function percentileFrom(pct: number): number {
  // Yaş norması kohortuna yaxınlaşdırılmış rank qrafiki (0–99)
  const t = Math.min(99, Math.max(1, pct));
  const mapped = Math.round(50 + (t - 50) * 0.92 + (t > 50 ? 4 : -4) * (Math.abs(t - 50) / 50));
  return Math.min(99, Math.max(1, mapped));
}

export function buildReport(answers: Answers, oro: OroAnswers): Report {
  const domains = DOMAINS.map((d) => domainResult(d.id, answers));
  const totalScore = domains.reduce((s, d) => s + d.score, 0);
  const totalMax = domains.reduce((s, d) => s + d.max, 0);
  const overall = Math.round((totalScore / totalMax) * 100);

  const scored = ORO_ITEMS.map((i) => ORO_STATUSES.find((s) => s.id === (oro[i.id]?.status ?? "normal"))!.score);
  const oroIndex = Math.round((scored.reduce((a, b) => a + b, 0) / (ORO_ITEMS.length * 2)) * 100);
  const oroFlags = ORO_ITEMS.filter((i) => (oro[i.id]?.status ?? "normal") !== "normal").length;

  return {
    overall,
    percentile: percentileFrom(overall),
    level: levelOf(overall),
    domains,
    oroIndex,
    oroFlags,
  };
}

/* ---------- Tövsiyə hesablaması ---------- */

export function planHours(overall: number): string {
  if (overall < 45) return "Həftədə 4 sessiya × 45 dəqiqə + gündəlik 15 dəqiqə ev məşqi";
  if (overall < 65) return "Həftədə 3 sessiya × 45 dəqiqə + gündəlik 10 dəqiqə ev məşqi";
  if (overall < 85) return "Həftədə 2 sessiya × 40 dəqiqə + həftə sonu təkrar";
  return "Həftədə 1 sessiya × 40 dəqiqə + məktəb daxili izləmə";
}

export function referrals(report: Report): string[] {
  const out: string[] = [];
  const byId = Object.fromEntries(report.domains.map((d) => [d.id, d]));
  if (byId.dislaliya && byId.dislaliya.pct < 45) out.push("LOR — qulaq-burun-boğaz müayinəsi (eşitmə və artikulyasiya orqanı)");
  if (report.oroFlags >= 3) out.push("Ortodont — diş bağlanması və çənə inkişafının qiymətləndirilməsi");
  if (byId.nitq && byId.nitq.pct < 45) out.push("Uşaq nevroloqu — ümumi inkişaf və nevroloji statusun istisna edilməsi");
  if (byId.fonema && byId.fonema.pct < 45) out.push("Psixoloq — işlək yaddaş və diqqət qiymətləndirməsi");
  if (byId.diskalkuliya && byId.diskalkuliya.pct < 45) out.push("Məktəb psixoloqu — riyazi hazırlığın dəstəklənməsi");
  if (!out.length) out.push("İstiqamət yoxdur — 3 aydan sonra nəzarət qiymətləndirməsi tövsiyə olunur");
  return out;
}

export function referenceNo(id: number, date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `LP-${y}${m}-${String(id).padStart(4, "0")}`;
}
