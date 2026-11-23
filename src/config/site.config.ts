/**
 * ARMAĞAN MERİDYEN GÜZELLİK — TEK MERKEZİ YAPILANDIRMA
 *
 * Sitedeki bütün marka verisi (isim, adres, telefon, saatler, renkler,
 * ölçümleme anahtarları, hizmet listesi) yalnızca bu dosyada tutulur.
 * Bileşenlerde ve sayfalarda sabit yazılmış marka değeri YOKTUR.
 *
 * TODO ile işaretli alanlar henüz teyit edilmedi.
 */

export type ServiceFaq = { q: string; a: string };

export type ServiceBlock =
  { t: "h2"; text: string } | { t: "p"; text: string } | { t: "ul"; items: string[] };

/** Görsellerin kök dizini. Tam yol ServiceImage içinde kurulur. */
export const GORSEL_KOKU = "/images";
/** `klasor` verilmediğinde kullanılan varsayılan. */
export const VARSAYILAN_GORSEL_KLASORU = "hizmetler";

export type ServiceImageRef = {
  /**
   * Dosyanın KÖK ADI — klasör ve uzantı YOK, örn. "kuafor-sariyer".
   *
   * NEDEN: tam yol burada dursaydı hidrasyon verisinde düz bir metin olarak
   * görünüyordu ("/images/hizmetler/kuafor-sariyer") ve Google bunu adres
   * sanıp tarayarak 404 üretiyordu. Tam yol artık ServiceImage içinde
   * kuruluyor; scripts/static-postbuild.mjs çıktıda uzantısız /images
   * metni kalmadığını doğruluyor.
   */
  base: string;
  /** `/images` altındaki klasör. Verilmezse "hizmetler". */
  klasor?: string;
  /** Stok görsellerde kaynak notu, örn. "Unsplash / takwa abdo" */
  credit?: string;
  alt: string;
  /** Üretilmiş genişlikler (srcset bundan kurulur). Kaynaktan büyütme yapılmaz. */
  widths: number[];
  /** En büyük sürümün gerçek piksel ölçüsü — düzen kaymasını (CLS) önler */
  width: number;
  height: number;
  /** Kırpma odağı, örn. kare görsel 16:9 kutuda gösterilirken */
  objectPosition?: string;
};

export type Service = {
  /** URL parçası: /hizmetler/<slug> */
  slug: string;
  /** Menü ve kart etiketi */
  navLabel: string;
  /** H1'de kullanılan hizmet adı — başlık "<Hizmet> Sarıyer" olarak kurulur */
  name: string;
  /**
   * <title>'ın marka öncesi kısmı. Verilmezse "<name> <ilçe>" kullanılır.
   * 60 karakter sınırı yine merkezî olarak uygulanır: sığmazsa marka adı
   * kısa biçime düşer.
   */
  titleBase?: string;
  /**
   * Service şemasındaki `serviceType`. Verilmezse navLabel kullanılır —
   * menüdeki etiket ile şemadaki tür farklı olacaksa burası doldurulur.
   */
  serviceType?: string;
  /** false ise sayfa üretilmez, menüde ve sitemap'te görünmez */
  enabled: boolean;
  /** İmza uygulaması: ana sayfada ayrı bölümde öne çıkar */
  signature?: boolean;
  /** meta description — 155 karakteri geçmemeli */
  description: string;
  /** Kart ve hero altı kısa tanım */
  summary: string;
  /** Kartlarda ve sayfa başında kullanılan temsili görsel (stok). null ise yer tutucu. */
  image?: ServiceImageRef | null;
  /** Sayfa içinde ikinci bir temsili görsel. */
  secondaryImage?: ServiceImageRef | null;
  /** Sayfa gövdesi: tanım, uygulama süreci, kimler için */
  blocks: ServiceBlock[];
  /** Sayfa sonundaki sorumlu kullanım / uygunluk notu */
  note?: string;
  faqs: ServiceFaq[];
};

export const siteConfig = {
  /* ---------------- Kimlik ---------------- */
  name: "Armağan Meridyen Güzellik",
  /** KVKK aydınlatma metninde geçecek ticari unvan */
  legalName: "Armağan Meridyen Güzellik",
  /** Başlıklarda yer kalmadığında kullanılan kısa marka adı */
  shortName: "Armağan Meridyen",
  /** Hero üstündeki küçük konum etiketi ve OG kartı — logoda KULLANILMAZ */
  tagline: "Sarıyer · Kilyos Caddesi",

  /**
   * Sitenin kanonik kök adresi — protokol dahil, sonunda eğik çizgi olmadan.
   * Canonical, og:url, og:image, JSON-LD ve sitemap bu değerden üretilir.
   */
  domain: "https://www.armaganmeridyenguzellik.com",

  /**
   * Logo. Henüz görsel logo yok; metin logo kullanılıyor.
   * src dolduğunda SiteNav ve footer otomatik olarak görsele geçer.
   */
  logo: {
    type: "image" as "text" | "image",
    /** Metin logonun üst satırı — favicon baş harfleri de buradan türer */
    primaryLine: "Armağan Meridyen",
    /** Metin logonun alt satırı (iki yanında dekoratif çizgi) */
    secondaryLine: "Güzellik",
    /**
     * YATAY KİLİT — header. Vektör logodan (armaganlogo.pdf) işaret ve yazı
     * ayrıştırılıp işaret solda / yazı sağda yeniden dizildi. Harfler orijinal
     * çizimin eğrileri; yazı fontla yeniden yazılmadı.
     */
    yatay: {
      src: "/logo/armagan-logo-yatay-268.webp",
      src2x: "/logo/armagan-logo-yatay-536.webp",
      width: 268,
      height: 56,
    },
    /** Yalnız işaret — yatay kilidin sığmadığı dar ekranlar için */
    isaret: {
      src: "/logo/armagan-isaret-56.webp",
      src2x: "/logo/armagan-isaret-111.webp",
      width: 56,
      height: 56,
    },
    /**
     * KARE/DİKEY logo — footer ve JSON-LD. JSON-LD'de bilinçli olarak bu
     * kalıyor: Google kareye yakın oranı tercih ediyor.
     */
    src: "/logo/armagan-logo-240.webp" as string | null,
    src2x: "/logo/armagan-logo-480.webp",
    /** Gerçek piksel ölçüsü (saydam kenar boşluğu kırpılmış hâli) */
    width: 240,
    height: 221,
    alt: "Armağan Meridyen Güzellik",
  },

  /* ---------------- Renkler ----------------
   * Palet logodan alınmıştır: işaretin grisi #585A5B ve şeridin şeftalisi
   * #F9B08B. :root değişkenleri __root.tsx tarafından buradan basılır, OG
   * görseli de aynı değerlerden üretilir.
   *
   * KURAL — şeftali (accent) ASLA metin rengi değildir: krem zeminde 1.53:1.
   * Şeftali tonunda yazı gerekiyorsa accentStrong kullanılır (4.96:1).
   */
  colors: {
    /** Krem zemin — bu turda değişmedi */
    background: "#F7F5F1",
    /** Gövde metni: koyu nötr, zeminde 13.1:1 */
    foreground: "#2D2A26",
    card: "#FCFBF9",
    muted: "#EFECE7",
    /** İkincil metin — AA için koyulaştırıldı (eski değer 4.21:1 kalıyordu) */
    mutedForeground: "#6A6762",
    border: "#E3DED6",
    /** Logonun grisi: buton zemini, çizgiler, odak halkası */
    primary: "#5F6060",
    /** Buton hover'ı — açılmaz, koyulaşır */
    primaryHover: "#4A4B4B",
    primaryForeground: "#FFFFFF",
    /** Logonun şeftalisi — YALNIZCA dekoratif (çerçeve, doku, yüzey) */
    accent: "#FABB98",
    /** Şeftali ailesinin metin tonu — vurgu başlıkları ve üst etiket */
    accentStrong: "#9A5A37",
    /** Şeftalinin en açık hâli — bölüm zeminleri, hover yüzeyi */
    accentSoft: "#FDF1EA",
    /** Başlık vurgularında kullanılan degrade — iki ucu da AA geçer */
    gradientFrom: "#9A5A37",
    gradientTo: "#7E4529",
  },

  /* ---------------- Adres ---------------- */
  address: {
    streetAddress: "Maden Mah. Kilyos Cd. No:151/A",
    addressLocality: "Sarıyer",
    addressRegion: "İstanbul",
    postalCode: "34450",
    addressCountry: "TR",
  },

  /** Harita gömme adresi. null ise haritanın yerine yer tutucu basılır. */
  mapEmbedUrl: null as string | null,

  /** Enlem/boylam. null ise JSON-LD'ye geo eklenmez. TODO: ölçülecek. */
  geo: null as { latitude: number; longitude: number } | null,

  /* ---------------- İletişim ---------------- */
  /** ARAMA hattı. WhatsApp ayrı bir numara — aşağıdaki `whatsapp` bloğuna bakın. */
  phone: {
    /** Ekranda görünen biçim */
    display: "+90 532 470 09 84",
    /** tel: bağlantısı */
    href: "tel:+905324700984",
  },

  email: "info@armaganmeridyenguzellik.com",

  /**
   * WhatsApp AYRI BİR HAT. Arama hattı (phone) ile aynı numara değil —
   * WhatsApp'a asistan bakıyor, telefon salonun arama hattı. İkisi sitede
   * bilerek ayrı satırlarda gösteriliyor; karıştırılmamalı.
   */
  whatsapp: {
    /** wa.me numarası — başında + ve boşluk yok */
    number: "905307700984",
    /** Ekranda görünen biçim */
    display: "+90 530 770 09 84",
    /** Butonlara tıklayınca açılan hazır mesaj */
    defaultMessage: "Merhaba, bilgi ve randevu almak istiyorum.",
  },

  /** Instagram profil adresi. Boşsa bağlantı render edilmez. */
  instagram: "https://www.instagram.com/armaganmeridyenguzellik/",

  /** Google işletme yorumu bırakma bağlantısı. Boşsa bağlantı render edilmez. */
  reviewUrl: "https://g.page/r/CZAviIbw_eZoEBM/review",

  /* ---------------- Çalışma saatleri ----------------
   * Hem görünür metin hem JSON-LD openingHoursSpecification buradan üretilir;
   * ikisi birbirinden ayrılamaz. Salon haftanın yedi günü açık.
   */
  hours: {
    opens: "10:00",
    closes: "19:00",
    /** Açık günler (schema.org gün adları) */
    openDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    /** Ekranda görünen satırlar */
    displayLines: ["Her gün 10:00–19:00"],
    /** Kısa, cümle içinde kullanılan biçim */
    displayShort: "Her gün 10:00–19:00",
  },

  /* ---------------- Kurucu ---------------- */
  founder: {
    name: "Armağan Baysal",
    jobTitle: "Kurucu",
    /** Portre — 4:5 kırpım, WebP 480/800 */
    image: "/images/kurucu/armagan-baysal-800.webp",
  },

  /* ---------------- Footer künyesi ---------------- */
  partner: {
    name: "Wellness All Club",
  },
  credit: {
    name: "TrairX Technology",
    url: "https://www.trairx.com",
  },

  /* ---------------- Ölçümleme ve widget'lar ----------------
   * HEPSİ BOŞ. Boş olduğu sürece ilgili etiket veya betik HİÇ render edilmez;
   * sayfaya tek bir üçüncü taraf isteği gitmez.
   */
  analytics: {
    /** Google Search Console doğrulama meta içeriği */
    searchConsoleToken: "",
    /** GA4 ölçüm kimliği */
    ga4Id: "",
    /** Google Tag Manager kapsayıcı kimliği */
    gtmId: "",
    /**
     * Meta Pixel kimliği.
     * Pixel yükleyici betiği depoda BİLİNÇLİ olarak yok (bkz. Analytics.tsx).
     * İhtiyaç duyulursa Tag Manager üzerinden, çerez rızası alındıktan sonra
     * eklenmelidir.
     */
    metaPixelId: "",
  },

  /** Canlı destek widget'ı. Anahtar boşken widget yüklenmez. */
  widget: {
    /** WellnessAllClub canlı destek kiracı anahtarı */
    trairxTenantKey: "1fc74e56-47e8-491c-bb2c-61c2ad30070a",
    scriptSrc: "https://www.wellnessallclub.com/widget.js",
    title: "Canlı Destek",
    /** KVKK metnindeki veri sorumlusu adı widget'a bu alandan geçer */
    business: "Armağan Meridyen Güzellik",
    /** Sağ alttaki sabit WhatsApp butonuyla çakışmasın diye balon yukarı alınır */
    offset: "88",
    /** Site paletinin primary'si — balon da logo grisinde */
    color: "#5F6060",
  },

  /* ---------------- Özellik bayrakları ---------------- */
  features: {
    /** Blog modülü kapalı: menüde, sitemap'te ve rotalarda yok, veritabanı bağlantısı yok. */
    blog: false,
    /** Galeri henüz yok. */
    gallery: false,
  },

  /** İletişim formunun alıcısı yalnızca .env'den okunur; boşsa form WhatsApp'a yönlenir. */
  contactFormRecipientEnvVar: "CONTACT_FORM_TO",
} as const;

/* ---------------- Hizmetler ----------------
 * Hizmet sayfaları bu listeden otomatik üretilir (bkz. src/routes/hizmetler_.$slug.tsx).
 * enabled:false olan hizmet için sayfa, menü girdisi ve sitemap kaydı oluşmaz.
 */
export const services: Service[] = [
  {
    slug: "tirnak-bakimi-protez-tirnak",
    navLabel: "Tırnak Bakımı & Protez Tırnak",
    name: "Tırnak Bakımı & Protez Tırnak",
    enabled: true,
    description:
      "Sarıyer Kilyos Caddesi'nde tırnak bakımı ve protez tırnak. Form, boy ve dolum planı için WhatsApp'tan ön görüşme yapabilirsiniz.",
    summary:
      "Tırnağın kendi yapısına bakıp, günlük hayatınıza uyan bir boy ve forma birlikte karar veriyoruz.",
    image: {
      base: "tirnak-uygulamasi-gercek",
      alt: "Armağan Meridyen Güzellik'te tırnak uygulaması",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Tırnak bakımında işe tırnağınızın o günkü hâlini görmekle başlıyoruz. Kendi tırnağınızın kalınlığı, uzama yönü ve ellerinizi gün içinde nasıl kullandığınız; seçilecek boyu da, formu da belirliyor. Klasik bakım da protez uygulaması da aynı hazırlık adımlarıyla ilerliyor.",
      },
      { t: "h2", text: "Uygulama nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Ön görüşme.</strong> Nasıl bir boy, hangi form ve hangi renk istediğinizi konuşuyoruz.",
          "<strong>Hazırlık.</strong> Hijyene özen gösterilen, hazırlanmış bir alanda çalışıyoruz; tırnak yüzeyi ve etrafı uygulamaya hazırlanıyor.",
          "<strong>Şekillendirme.</strong> Protezde seçilen forma göre uzatma yapılıyor, kalınlık tırnak boyunca dengeleniyor.",
          "<strong>Renk ve kapanış.</strong> Renk ya da şeffaf kaplama uygulanıyor, kenarlar temizleniyor, el ve tırnak çevresi nemlendiriliyor.",
          "<strong>Dolum planı.</strong> Tırnağınızın uzama hızına göre bir sonraki randevu için aralık öneriyoruz.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Kendi tırnağı çabuk kırıldığı için boy tutturamayanlar",
          "Özel bir gün öncesi derli toplu bir el görünümü isteyenler",
          "Klavye ve ev işiyle çok vakit geçirdiği için kısa ve sağlam bir form arayanlar",
          "Uzun süredir oje kullanmayıp sade bir bakımla başlamak isteyenler",
        ],
      },
    ],
    faqs: [
      {
        q: "Randevu ne kadar sürüyor?",
        a: "Klasik bakım, protez uygulamasına göre daha kısa sürüyor. Protezde ilk randevu daha uzun, çünkü boy ve form birlikte kararlaştırılıyor. Size ayıracağımız süreyi randevuyu verirken söylüyoruz; böylece gününüzü ona göre planlayabiliyorsunuz. Aklınızdaki uygulamayı WhatsApp'tan yazarsanız süreyi önceden paylaşırız. Süre konusunda sürpriz yaşamamanız bizim için de önemli.",
      },
      {
        q: "Dolum için ne sıklıkla gelmeliyim?",
        a: "Tırnağın uzama hızı kişiden kişiye değişiyor, bu yüzden herkes için geçerli tek bir aralık söylemiyoruz. Uygulamanın sonunda sizin tırnağınıza bakarak bir aralık öneriyoruz. Arada emin olamazsanız tırnağınızın fotoğrafını WhatsApp'tan gönderin, gelmeden önce birlikte değerlendirelim. Erken gelmeniz gerekiyorsa bunu da açıkça söylüyoruz, bekletmeden randevu ayarlıyoruz.",
      },
      {
        q: "Kendi tırnağım çok kısa, yine de yapılabilir mi?",
        a: "Çoğu durumda yapılabiliyor, ama karar vermeden önce tırnağınızı yerinde görmek istiyoruz. Salona uğradığınızda birkaç dakikada bakıp uygun olup olmadığını açıkça söylüyoruz. Uygun değilse zorlamıyor, önce tırnağın toparlanması için ne yapılabileceğini konuşuyoruz. Bu kısa değerlendirme için randevu almanıza gerek yok, gün içinde uğramanız yeterli.",
      },
      {
        q: "Uygulama sonrası nelere dikkat etmeliyim?",
        a: "İlk saatlerde tırnağı darbeden ve uzun süreli sıcak sudan korumanızı öneriyoruz. Ev işlerinde eldiven kullanmak kenarların daha uzun süre düzgün kalmasını sağlıyor. Randevu sonunda size özel bakım notlarını tek tek anlatıyor, sonrasında aklınıza takılanı WhatsApp'tan sorabiliyorsunuz. Gerekirse bu notları WhatsApp'tan yazılı olarak da gönderiyoruz.",
      },
    ],
  },
  {
    slug: "manikur-pedikur",
    navLabel: "Manikür & Pedikür",
    name: "Manikür & Pedikür",
    enabled: true,
    description:
      "Sarıyer'de manikür ve pedikür randevusu. El ve ayak bakımı, tırnak eti düzeni ve nemlendirme için WhatsApp'tan yazabilirsiniz.",
    summary: "El ve ayağın bakımını acele etmeden yapan, klasik ve sade bir randevu.",
    image: {
      base: "manikur-pedikur-gercek",
      alt: "Armağan Meridyen Güzellik'te manikür ve pedikür istasyonu",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Manikür ve pedikür, çoğu zaman en çok ihmal edilen bakım oluyor. Oysa tırnak etinin düzenli olması ve ayak derisinin yumuşaması, günlük konforu doğrudan etkiliyor. Randevuda elinizin ve ayağınızın o günkü ihtiyacına göre ilerliyoruz.",
      },
      { t: "h2", text: "Uygulama nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Yumuşatma.</strong> El ya da ayak, bakıma hazırlanacak şekilde yumuşatılıyor.",
          "<strong>Tırnak düzeni.</strong> Boy ve form istediğiniz şekilde ayarlanıyor, tırnak eti düzenleniyor.",
          "<strong>Deri bakımı.</strong> Pedikürde sertleşmiş bölgeler, rahatsızlık vermeyecek şekilde inceltiliyor.",
          "<strong>Nemlendirme.</strong> Bakım, el ya da ayak masajı ve nemlendirme ile tamamlanıyor.",
          "<strong>İsteğe bağlı renk.</strong> Oje ya da şeffaf kaplama isterseniz kapanışta uygulanıyor.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Ayakta çok vakit geçirdiği için ayak derisi sertleşenler",
          "Tırnak eti düzensizliğinden rahatsız olanlar",
          "Açık ayakkabı sezonuna hazırlık yapmak isteyenler",
          "Ojesiz, yalnızca bakım isteyenler",
        ],
      },
    ],
    faqs: [
      {
        q: "Manikür ve pedikürü aynı randevuda yaptırabilir miyim?",
        a: "Evet, ikisi aynı randevuda yapılabiliyor. Bu durumda size ayrılacak süre doğal olarak uzuyor, bu yüzden randevuyu birlikte planlamamız gerekiyor. WhatsApp'tan ikisini birden istediğinizi yazarsanız o güne yeterli zamanı baştan ayırırız ve beklemeden başlarız. Böylece tek gelişte hem el hem ayak bakımı tamamlanmış oluyor.",
      },
      {
        q: "Hijyen konusunda nasıl çalışıyorsunuz?",
        a: "Hijyene özen gösteriyor, her randevuya hazırlanmış bir alanla başlıyoruz. Bu konuda merak ettiğiniz bir şey varsa randevu sırasında sormaktan çekinmeyin; nasıl çalıştığımızı anlatmaktan memnun oluruz. Soru sormanızı tuhaf karşılamıyoruz, aksine doğru buluyoruz. Salona geldiğinizde çalışma alanını kendiniz de görebilir, dilediğinizi sorabilirsiniz.",
      },
      {
        q: "Oje istemiyorum, yine de gelebilir miyim?",
        a: "Elbette. Randevuların önemli bir kısmı yalnızca bakım için alınıyor: tırnak boyu, tırnak eti düzeni ve nemlendirme. Renk istemediğinizi baştan söylemeniz yeterli, bakımı şeffaf kaplamayla ya da tamamen ürünsüz bitiriyoruz. Bakımın kendisi zaten tırnağın ve derinin düzeni için yapılıyor, renk tamamen isteğe bağlı.",
      },
    ],
  },
  {
    slug: "kirpik-lifting",
    navLabel: "Kirpik Lifting",
    name: "Kirpik Lifting",
    enabled: true,
    description:
      "Sarıyer'de kirpik lifting uygulaması. Kendi kirpiğinizin duruşunu değiştiren işlem için randevu ve bilgi WhatsApp üzerinden alınabilir.",
    summary: "Yeni kirpik eklemeden, kendi kirpiğinizin duruşunu değiştiren sade bir uygulama.",
    image: {
      base: "ipek-kirpik-sariyer",
      alt: "Kirpik lifting uygulaması – örnek görsel",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "Kirpik lifting, kendi kirpiklerinizin yukarı doğru kıvrılmasını sağlayan bir uygulama. Yeni kirpik eklenmiyor; var olanın duruşu değişiyor. Sabah aynanın karşısında geçen süreyi kısaltmak isteyenlerin sık tercih ettiği işlerden biri.",
      },
      { t: "h2", text: "Uygulama nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Göz çevresi hazırlanıyor.</strong> Makyaj kalıntıları temizleniyor, alt kirpikler ayrılıyor.",
          "<strong>Kalıp seçimi.</strong> Kirpik boyunuza uygun kıvrım kalıbı seçiliyor — istediğiniz etkiyi burada birlikte konuşuyoruz.",
          "<strong>Uygulama.</strong> Kirpikler kalıp üzerine tek tek yerleştiriliyor ve belirlenen sürelerde bekletiliyor.",
          "<strong>Bakım ve kapanış.</strong> Son adımda kirpik besleyici uygulanıyor, göz çevresi temizleniyor.",
          "<strong>Sonrası.</strong> İlk saatlerde nelere dikkat etmeniz gerektiğini yazılı olarak da paylaşıyoruz.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Kirpiği düz uzadığı için maskarayla istediği açıklığı yakalayamayanlar",
          "Takma kirpikle uğraşmak istemeyenler",
          "Gözlük kullandığı için kirpiğinin cama değmesinden rahatsız olanlar",
          "Sade ve bakımlı bir günlük görünüm arayanlar",
        ],
      },
    ],
    faqs: [
      {
        q: "Kendi kirpiğime zarar verir mi?",
        a: "Uygulamada kirpiğe yeni bir ek yapılmıyor, var olan kirpik kalıp üzerinde şekillendiriliyor. Kirpiklerinizin o günkü durumunu randevu başında birlikte değerlendiriyoruz. Kirpik yapınız uygulamaya uygun görünmüyorsa açıkça söylüyor ve yapmıyoruz; bu kararı sizden saklamıyoruz. Kirpiğinizin durumunu uygulamadan sonraki haftalarda da birlikte takip edebiliyoruz.",
      },
      {
        q: "Etkisi ne kadar sürüyor?",
        a: "Kirpiğin kendi yenilenme döngüsüne bağlı olduğu için kişiden kişiye değişiyor; herkese uyan tek bir süre söylemek doğru olmaz. Uygulamadan sonra sizin kirpiğinize bakarak gerçekçi bir aralık söylüyoruz. Bu aralık, bir sonraki randevunuzu planlamak için yeterli oluyor. Bu aralık yaklaşıktır; kesin bir süre garantisi vermiyoruz.",
      },
      {
        q: "Aynı gün makyaj yapabilir miyim?",
        a: "İlk saatlerde göz çevresini olabildiğince rahat bırakmanızı öneriyoruz; su ve ürün teması bu aşamada iyi sonuç vermiyor. Randevu sonunda ilk gün ne yapıp ne yapmamanız gerektiğini tek tek anlatıyoruz. Önemli bir davetiniz varsa randevuyu ona göre öne almanız daha rahat oluyor. Böylece ilk günü rahat geçirmiş olursunuz.",
      },
      {
        q: "Kaş laminasyonuyla aynı randevuda yapılabilir mi?",
        a: "Çoğu zaman mümkün oluyor. İkisini birlikte düşünüyorsanız WhatsApp'tan yazın; aynı güne iki uygulamanın da hakkını verecek süreyi birlikte ayarlayalım. Böylece tek gelişte hem kaş hem kirpik tamamlanmış oluyor ve ikinci bir randevuya gerek kalmıyor. Hangi sırayla yapılacağını da randevu başında birlikte belirliyoruz.",
      },
    ],
  },
  {
    slug: "ipek-kirpik",
    navLabel: "İpek Kirpik",
    name: "İpek Kirpik",
    enabled: true,
    description:
      "Sarıyer Kilyos Caddesi'nde ipek kirpik uygulaması. Yoğunluk ve boy tercihini konuşmak için WhatsApp'tan ön görüşme yapabilirsiniz.",
    summary: "Kirpiklere tek tek eklenen tellerle, istediğiniz yoğunlukta bir bakış.",
    image: {
      base: "kirpik-lifting-sariyer",
      alt: "İpek kirpik uygulaması – örnek görsel",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "İpek kirpikte teller, kendi kirpiklerinize tek tek ekleniyor. Ne kadar yoğun bir görünüm istediğiniz tamamen size bağlı: günlük hayatta fark edilmeyecek kadar sade de olabilir, daha belirgin de. Bu tercihi uygulamaya başlamadan önce birlikte netleştiriyoruz.",
      },
      { t: "h2", text: "Uygulama nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Tercih konuşması.</strong> İstediğiniz yoğunluk ve boy, göz şeklinize göre birlikte seçiliyor.",
          "<strong>Hazırlık.</strong> Göz çevresi temizleniyor, alt kirpikler bantla ayrılıyor.",
          "<strong>Uygulama.</strong> Teller, kendi kirpiklerinize tek tek yerleştiriliyor.",
          "<strong>Kontrol.</strong> Simetri ve dağılım kontrol ediliyor, gerekirse tamamlanıyor.",
          "<strong>Dolum planı.</strong> Kirpikler doğal döngüsüyle döküldükçe yapılacak dolum için aralık öneriliyor.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Maskara kullanmayı bırakmak isteyenler",
          "Özel bir gün öncesi daha belirgin bir bakış isteyenler",
          "Kendi kirpiği seyrek göründüğü için yoğunluk arayanlar",
          "Günlük hazırlık süresini kısaltmak isteyenler",
        ],
      },
    ],
    faqs: [
      {
        q: "Uygulama sırasında rahatsızlık duyar mıyım?",
        a: "Uygulama boyunca gözleriniz kapalı şekilde uzanıyorsunuz ve işlem kirpik tellerine yapılıyor. Rahatsızlık hissederseniz söylemeniz yeterli, ara veriyoruz. Göz çevrenizde hassasiyet ya da bilinen bir alerjiniz varsa randevu başında paylaşın; buna göre nasıl ilerleyeceğimize birlikte karar verelim. Konforunuz bizim için uygulamanın hızından daha önemli.",
      },
      {
        q: "Ne sıklıkla dolum gerekiyor?",
        a: "Kirpikler kendi döngüsünde döküldüğü için dolum ihtiyacı kişiden kişiye değişiyor. Uygulamanın ardından sizin kirpik yapınıza göre bir aralık öneriyoruz. Aradan zaman geçtiyse ve emin değilseniz fotoğraf gönderin; dolum mu yoksa yeni uygulama mı gerektiğini önceden söyleyelim. Dolum zamanını geçirirseniz yeni uygulama gerekebilir; bunu baştan söylüyoruz.",
      },
      {
        q: "İpek kirpik mi, kirpik lifting mi bana uygun?",
        a: "İkisi farklı sonuç veriyor: lifting kendi kirpiğinizin duruşunu değiştiriyor, ipek kirpik ise yoğunluk ekliyor. Hangisinin size uyacağına kirpik yapınıza ve istediğiniz görünüme bakarak birlikte karar veriyoruz. Kararsızsanız WhatsApp'tan yazın, ikisinin farkını örneklerle anlatalım. Hangisini seçerseniz seçin, uygulamaya başlamadan önce beklentinizi birlikte netleştiriyoruz.",
      },
      {
        q: "Günlük bakımı nasıl olmalı?",
        a: "Kirpikleri ovalamamak ve yağ içeriği yüksek göz temizleyicilerinden kaçınmak genel öneri. Tarakla nazikçe taramak dağınık görünmesini engelliyor. Randevu sonunda size yazılı bir bakım notu veriyoruz; uygulanması kolay, kısa bir liste olmasına özen gösteriyoruz. Bakım adımlarını uygulamak zorunda hissetmeyin; sorularınızı istediğiniz zaman sorabilirsiniz.",
      },
    ],
  },
  {
    slug: "kas-laminasyonu",
    navLabel: "Kaş Laminasyonu",
    name: "Kaş Laminasyonu",
    enabled: true,
    description:
      "Sarıyer Kilyos Caddesi'nde kaş laminasyonu. Kaş kıllarının yönünü toparlayan uygulama için randevu WhatsApp'tan alınabilir.",
    summary: "Dağınık uzayan kaş kıllarını tek yöne toplayan, dolgun bir görünüm veren uygulama.",
    image: {
      base: "kas-laminasyonu-sariyer",
      alt: "Taranmış, dolgun kaşın yakın çekimi",
      credit: "Unsplash / takwa abdo",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "Kaş laminasyonu, farklı yönlere uzayan kaş kıllarını tek bir yönde toparlıyor. Kaşın kendi kıllarıyla çalışıldığı için sonuç doğal duruyor ve sabah kaş fırçasıyla uğraşma ihtiyacı azalıyor.",
      },
      { t: "h2", text: "Uygulama nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Kaş okuması.</strong> Kaşınızın doğal yönünü, boşlukları ve yüz hatlarınıza göre istediğiniz formu konuşuyoruz.",
          "<strong>Temizlik.</strong> Kaş ve çevresi uygulamaya hazırlanıyor.",
          "<strong>Yönlendirme.</strong> Kıllar belirlenen forma göre yerleştiriliyor ve ürün belirlenen sürelerde bekletiliyor.",
          "<strong>Şekil ve bakım.</strong> Gerekirse alt-üst hat düzenleniyor, kapanışta kaş bakım ürünü uygulanıyor.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Kaş kılları düzensiz uzadığı için her sabah fırçayla uğraşanlar",
          "Kaşı seyrek görünenler ve daha dolgun bir hat isteyenler",
          "Kaş kalemini azaltıp daha sade bir görünüm arayanlar",
          "Uzun süredir kaşına dokunmamış, baştan bir form isteyenler",
        ],
      },
    ],
    faqs: [
      {
        q: "Kaşımın şekli tamamen değişir mi?",
        a: "Amaç kaşı baştan yaratmak değil, var olan kılları toparlayıp daha derli toplu göstermek. Kaşınızda boşluk varsa laminasyon bunu tek başına kapatmaz. Hangi formun sizin kaşınızda gerçekçi olduğunu uygulamaya başlamadan önce açıkça konuşuyor, abartılı bir sonuç vaat etmiyoruz. Gerçekçi olmayan bir sonuç için sizi ikna etmeye çalışmıyoruz.",
      },
      {
        q: "Ne kadar sürüyor?",
        a: "Uygulama tek randevuda tamamlanıyor. Kaşınızın yoğunluğuna ve istenen forma göre süre biraz değişiyor; randevuyu verirken size ayıracağımız zamanı söylüyoruz. Aynı gün başka bir uygulama da düşünüyorsanız bunu baştan belirtin, planlamayı ona göre yapalım. Kaşınızda düzeltme gerekiyorsa bunu da aynı randevuda tamamlamaya çalışıyoruz.",
      },
      {
        q: "Sonrasında nelere dikkat etmeliyim?",
        a: "İlk saatlerde kaşı suyla fazla temas ettirmemek ve ovalamamak genel öneri. Sonraki günlerde kaş bakım ürününü düzenli kullanmak, kılların daha yumuşak kalmasına yardımcı oluyor. Randevu sonunda size özel notları tek tek anlatıyoruz ve istediğinizde WhatsApp'tan tekrar paylaşıyoruz. Notları yazılı olarak da paylaşıyoruz, unutma ihtimaliniz kalmasın.",
      },
      {
        q: "Uygunluk için nasıl bilgi alırım?",
        a: "WhatsApp'tan yazmanız yeterli. Kaşınızın fotoğrafını gönderirseniz uygulamanın size uygun olup olmadığını önceden konuşabiliriz. Uygun görünmüyorsa bunu baştan söyler, bunun yerine kaş bakımı için ne yapılabileceğini anlatırız. Randevuyu ondan sonra planlıyoruz. Böylece randevuya gelmeden önce ne bekleyeceğinizi bilmiş olursunuz ve boşa yol yürümezsiniz.",
      },
    ],
  },
  {
    slug: "cilt-bakimi",
    navLabel: "Cilt Bakımı",
    name: "Cilt Bakımı",
    enabled: true,
    description:
      "Sarıyer'de cilt bakımı randevusu. Cildinizi dinleyerek planlanan temizlik ve bakım adımları için WhatsApp'tan yazabilirsiniz.",
    summary: "Cildinize zaman ayırmak: temizlik, nemlendirme ve size uygun bir ev rutini.",
    image: {
      base: "cilt-bakimi-gercek",
      alt: "Armağan Meridyen Güzellik'te cilt bakımı cihazı",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Cilt bakımını tek bir kalıp uygulama olarak görmüyoruz. Kuru bir cilde yapılan bakımla, gün içinde parlayan bir cilde yapılan bakım aynı değil. Randevunun başında cildinizi ve alışkanlıklarınızı konuşuyor, adımları ona göre seçiyoruz.",
      },
      { t: "h2", text: "Randevu nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Sohbet.</strong> Cildinizin gün içindeki hâlini, kullandığınız ürünleri ve varsa hassasiyetlerinizi dinliyoruz.",
          "<strong>Temizlik.</strong> Yüzey temizliği yapılıyor, cilt bakıma hazırlanıyor.",
          "<strong>Bakım adımları.</strong> Cildinizin o günkü ihtiyacına göre seçilen adımlar sırayla uygulanıyor.",
          "<strong>Nemlendirme ve kapanış.</strong> Bakım nemlendirme ile tamamlanıyor.",
          "<strong>Ev rutini.</strong> Evde sürdürebileceğiniz sade bir sıralama öneriyoruz — uzun listeler yerine uygulanabilir olanı.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Cilt bakımına yeni başlayan ve nereden başlayacağını bilmeyenler",
          "Gün içinde cildi parlayan ya da gergin hissedenler",
          "Özel bir gün öncesinde cildini dinlendirmek isteyenler",
          "Düzenli bir bakım alışkanlığı kurmak isteyenler",
        ],
      },
    ],
    note: "Burada yapılan bakım kozmetik bir uygulamadır, tıbbi tedavi değildir. Cildinizle ilgili tıbbi bir şüpheniz varsa önce bir hekime danışmanızı öneriyoruz.",
    faqs: [
      {
        q: "Hangi bakımın bana uygun olduğunu nasıl anlarız?",
        a: "Randevunun ilk bölümünde cildinize bakıyor ve günlük alışkanlıklarınızı konuşuyoruz. Adımları bu görüşmeye göre birlikte seçiyoruz. Emin olmadığımız bir şeyi uygulamıyor, cildinizin o gün uygun olmadığını düşünürsek bakımı sadeleştiriyoruz. Kararı sizden gizlemeden, sebebiyle birlikte anlatıyoruz. Bu değerlendirmeyi her randevuda yeniden yapıyoruz, çünkü cilt haftadan haftaya değişebiliyor.",
      },
      {
        q: "Ne sıklıkla gelmeliyim?",
        a: "Bu, cildin ihtiyacına ve evde sürdürdüğünüz rutine göre değişiyor. İlk randevudan sonra size gerçekçi bir aralık öneriyoruz ve bunu zorunlu bir program gibi sunmuyoruz. Aradaki değişimi WhatsApp'tan da konuşabiliyor, gerekirse randevuyu öne ya da geriye alıyoruz. Bütçenize ve zamanınıza uyan bir düzen bulmak bizim için de önemli.",
      },
      {
        q: "Hassas cildim var, yine de gelebilir miyim?",
        a: "Hassasiyetinizi randevu başında söylemeniz yeterli. Adımları buna göre sadeleştiriyor, cildi yormayacak bir sıra izliyoruz. Uygun olmadığını düşündüğümüz bir uygulamayı önermiyoruz. Doktor takibinde olduğunuz bir durum varsa, bakımdan önce hekiminize danışmanızı rica ediyoruz. Hassasiyet bildirmeniz bakımın kalitesini düşürmez, aksine doğru adımları seçmemizi sağlar.",
      },
      {
        q: "Randevu almadan gelebilir miyim?",
        a: "Cilt bakımı için size ayrı bir zaman ayırmamız gerektiğinden randevuyla gelmenizi öneriyoruz. WhatsApp'tan yazarsanız o haftanın uygun saatlerini paylaşırız ve size uyan saati birlikte seçeriz. Böylece geldiğinizde doğrudan başlıyoruz, bekleme ihtimali ortadan kalkıyor. Aynı gün için yer kalmışsa onu da memnuniyetle paylaşıyoruz.",
      },
    ],
  },
  {
    slug: "kafa-masaji",
    navLabel: "Kafa Masajı",
    name: "Kafa Masajı",
    enabled: true,
    signature: true,
    description:
      "Sarıyer Kilyos Caddesi'nde kafa masajı. Saçlı deri ve ense bölgesine uygulanan rahatlatıcı seans için WhatsApp'tan randevu alabilirsiniz.",
    summary: "Saçlı deri, ense ve omuz hattına uygulanan, rahatlamaya yönelik bir seans.",
    image: {
      base: "kafa-masaji-gercek",
      alt: "Armağan Meridyen Güzellik'te kafa masajı (head spa)",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Kafa masajı, salonumuzun imza uygulamalarından biri. Saçlı deri, ense ve omuz hattı boyunca ilerleyen, tamamen rahatlamaya yönelik bir seans. Ekran başında geçen uzun günlerden sonra en çok istenen randevulardan.",
      },
      { t: "h2", text: "Seans nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Kısa görüşme.</strong> Baskı tercihinizi ve rahatsız olduğunuz bir bölge olup olmadığını konuşuyoruz.",
          "<strong>Yerleşme.</strong> Sırtüstü ya da oturur konumda, rahat edeceğiniz şekilde yerleşiyorsunuz.",
          "<strong>Uygulama.</strong> Saçlı deri, ense ve omuz hattı sırayla çalışılıyor; baskı seans boyunca size göre ayarlanıyor.",
          "<strong>Kapanış.</strong> Seans yavaşlayarak bitiyor; isterseniz birkaç dakika daha dinlenebiliyorsunuz.",
        ],
      },
      {
        t: "p",
        text: 'Aynı gün saçınızla da ilgilenmek isterseniz <a href="/hizmetler/kuafor">kuaför</a> ya da <a href="/hizmetler/sac-spa">saç spa</a> randevusunu arka arkaya planlayabiliyoruz.',
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Gün boyu ekran başında oturduğu için ense ve omzu yorulanlar",
          "Kendine ayıracak kısa ama sakin bir zaman arayanlar",
          "Saç bakımıyla birlikte rahatlatıcı bir seans isteyenler",
          "Masaj deneyimi olmayan ve hafif bir uygulamayla başlamak isteyenler",
        ],
      },
    ],
    note: "Bu uygulama rahatlama amaçlıdır; tıbbi bir tedavi ya da teşhis yerine geçmez. Bilinen bir rahatsızlığınız varsa randevu öncesinde bize söyleyin.",
    faqs: [
      {
        q: "Saçım yağlanır mı?",
        a: "Seansı ürünlü ya da ürünsüz yapabiliyoruz; tercihinizi baştan sorduğumuz için karar sizde. Ürün kullanılmasını istemezseniz uygulama kuru yapılıyor ve saçınızda kalıntı kalmıyor. Randevu sonrası planınız varsa bunu söyleyin, seansı ona göre planlayalım. Ürünlü seansta da saçınız seans sonunda yıkanabiliyor, bunu birlikte kararlaştırıyoruz.",
      },
      {
        q: "Ne kadar sürüyor?",
        a: "Seans süresini randevuyu verirken paylaşıyoruz; isteğinize göre daha kısa ya da daha uzun planlanabiliyor. İlk kez geliyorsanız daha ölçülü bir süreyle başlamanızı öneriyoruz. Nasıl geçtiğini birlikte değerlendirip bir sonraki randevuyu ona göre ayarlıyoruz. Süreyi uzatmak isterseniz bunu randevu alırken söylemeniz yeterli, programı ona göre açıyoruz.",
      },
      {
        q: "Baskı sert mi olacak?",
        a: "Baskıyı seans boyunca siz belirliyorsunuz. Başlarken tercih ettiğiniz seviyeyi soruyor, uygulama sırasında da zaman zaman kontrol ediyoruz. Rahatsız eden bir nokta olursa söylemeniz yeterli, hemen hafifletiyoruz. Amaç gevşemek, bu yüzden hiçbir aşamada zorlamıyoruz. Baskıyı artırmak isterseniz de aynı şekilde söylemeniz yeterli; tempoyu size göre ayarlıyoruz.",
      },
      {
        q: "Meridyen masajıyla birlikte alınabilir mi?",
        a: "Evet, iki imza uygulamamızı aynı randevuda birleştirebiliyoruz. Bu durumda size ayıracağımız süre uzuyor, bu yüzden planı önceden yapmamız gerekiyor. WhatsApp'tan ikisini birden istediğinizi yazın; o güne yeterli zamanı ayırıp size uygun saati paylaşalım. İki seansı aynı güne sığdırmak her zaman mümkün olmayabilir; takvime birlikte bakalım.",
      },
    ],
  },
  {
    slug: "meridyen-masaji",
    navLabel: "Meridyen Masajı",
    name: "Meridyen Masajı",
    enabled: true,
    signature: true,
    description:
      "Sarıyer'de meridyen masajı. Geleneksel meridyen hatları boyunca ilerleyen rahatlatıcı seans için WhatsApp'tan randevu alabilirsiniz.",
    summary:
      "Geleneksel meridyen hatları boyunca ilerleyen, baştan sona rahatlamaya yönelik bir seans.",
    image: {
      base: "meridyen-masaji-gercek",
      alt: "Armağan Meridyen Güzellik'te meridyen masajı",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Meridyen masajı, salonumuzun imza uygulamalarından biri. Geleneksel meridyen hatları boyunca ilerleyen, yavaş tempolu ve rahatlamaya yönelik bir seans. Bu uygulamaya ayrı bir önem veriyoruz; randevuyu da buna göre planlıyoruz.",
      },
      { t: "h2", text: "Seans nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Ön görüşme.</strong> Beklentinizi, baskı tercihinizi ve çalışılmasını istemediğiniz bölgeleri konuşuyoruz.",
          "<strong>Hazırlık.</strong> Seans alanı hazırlanıyor, rahat edeceğiniz şekilde yerleşiyorsunuz.",
          "<strong>Uygulama.</strong> Meridyen hatları boyunca, yavaş ve düzenli bir tempoda ilerleniyor.",
          "<strong>Kapanış.</strong> Seans kademeli olarak yavaşlayarak bitiyor, ardından dinlenme süresi veriliyor.",
        ],
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Yoğun bir haftanın ardından sakin bir seans arayanlar",
          "Hızlı tempolu masaj yerine yavaş bir uygulamayı tercih edenler",
          "Kendine düzenli bir dinlenme zamanı ayırmak isteyenler",
          "Salonun imza uygulamalarını merak edenler",
        ],
      },
    ],
    note: "Bu uygulama rahatlama amaçlıdır; tıbbi bir tedavi ya da teşhis yerine geçmez, hastalık iyileştirme iddiası taşımaz. Bilinen bir rahatsızlığınız veya hamilelik durumunuz varsa randevu öncesinde bize bildirin.",
    faqs: [
      {
        q: "Meridyen masajı tedavi amaçlı mı?",
        a: "Hayır. Bu seans rahatlama ve dinlenme amacıyla uygulanıyor; tıbbi bir tedavi, teşhis ya da iyileştirme iddiası taşımıyor. Sağlıkla ilgili bir şikâyetiniz varsa önce hekiminize danışmanızı rica ediyoruz. Doktor takibindeyseniz, seansın uygun olup olmadığını onunla konuşmanız en doğrusu. Beklentinizi gerçekçi tutmak, bu seansın bizim için en önemli kuralı.",
      },
      {
        q: "İlk kez geliyorum, nasıl hazırlanmalıyım?",
        a: "Özel bir hazırlık gerekmiyor. Seanstan hemen önce ağır yemek yememenizi ve rahat kıyafetle gelmenizi öneriyoruz. Gelmeden önce aklınızdaki soruları WhatsApp'tan sorabilirsiniz. Randevu başında da kısa bir görüşme yapıyor, beklentinizi ve baskı tercihinizi birlikte netleştiriyoruz. Seans boyunca rahatsız olursanız durdurmamızı isteyebilirsiniz; bu tamamen sizin tercihiniz.",
      },
      {
        q: "Seans ne kadar sürüyor?",
        a: "Süreyi randevuyu verirken paylaşıyoruz ve isteğinize göre ayarlayabiliyoruz. İlk seansta daha ölçülü bir süre tercih etmenizi öneriyoruz; uygulamanın size nasıl geldiğini böyle daha rahat değerlendiriyorsunuz. Sonraki randevuları bu deneyime göre birlikte planlıyoruz. Seans sonrası birkaç dakika dinlenmek isterseniz bunun için de zaman ayırıyoruz.",
      },
      {
        q: "Kafa masajıyla farkı ne?",
        a: "Kafa masajı saçlı deri, ense ve omuz hattına odaklanıyor ve daha kısa bir seans. Meridyen masajı ise vücut hatları boyunca ilerleyen, daha geniş kapsamlı ve yavaş tempolu bir uygulama. Hangisinin size uyacağından emin değilseniz WhatsApp'tan yazın, ikisini örnekleyerek anlatalım. İkisini aynı gün denemek de mümkün.",
      },
    ],
  },
  {
    slug: "solaryum",
    navLabel: "Solaryum",
    name: "Solaryum",
    enabled: true,
    description:
      "Sarıyer Kilyos Caddesi'nde solaryum. Seans süresi uzman tarafından belirlenir, koruyucu gözlük zorunludur. Bilgi için WhatsApp.",
    summary: "Seans süresinin uzman tarafından belirlendiği, kurallı bir kullanım.",
    image: {
      base: "solaryum-gercek",
      alt: "Armağan Meridyen Güzellik'te solaryum kabini",
      widths: [720, 1080],
      width: 1080,
      height: 607,
    },

    blocks: [
      {
        t: "p",
        text: "Solaryumu kurallı bir uygulama olarak ele alıyoruz. Seansa başlamadan önce cilt tipiniz değerlendiriliyor ve süreyi uzmanımız belirliyor. Kendi isteğinizle süre uzatma yapılmıyor; bu konuda esnek davranmıyoruz.",
      },
      { t: "h2", text: "Kullanım kuralları" },
      {
        t: "ul",
        items: [
          "<strong>Süreyi uzman belirler.</strong> Seans süresi cilt tipinize göre belirlenir; talep üzerine uzatılmaz.",
          "<strong>Koruyucu gözlük zorunludur.</strong> Gözlüksüz seans yapılmaz.",
          "<strong>18 yaşından küçüklere uygulanmaz.</strong>",
          "<strong>Cilt durumu sorulur.</strong> Güneş yanığı, yeni yapılmış bir cilt uygulaması ya da ilaç kullanımı varsa seans ertelenir.",
          "<strong>Kabin her seanstan sonra temizlenir.</strong>",
        ],
      },
      { t: "h2", text: "Kimler için uygun değil?" },
      {
        t: "ul",
        items: [
          "18 yaşından küçükler",
          "Güneşe karşı hassasiyeti olduğunu bilenler",
          "Işığa duyarlılık yapabilecek ilaç kullananlar",
          "Yakın zamanda cilt uygulaması yaptırmış olanlar",
        ],
      },
    ],
    note: "Solaryum kozmetik bir uygulamadır; herhangi bir sağlık faydası vaat edilmez. Cildinizle ilgili bir şüpheniz varsa kullanmadan önce hekiminize danışın.",
    faqs: [
      {
        q: "Seans süresini ben seçebilir miyim?",
        a: "Hayır. Süreyi cilt tipinize bakarak uzmanımız belirliyor ve talep üzerine uzatmıyoruz. Bu kuralı istisnasız uyguluyoruz, çünkü sürenin kişiye göre ayarlanması kullanımın en önemli parçası. Size uygun süreyi ilk seansta birlikte belirliyor ve sonraki seanslarda da onu esas alıyoruz. İlk kez geliyorsanız daha kısa bir süreyle başlıyoruz.",
      },
      {
        q: "Koruyucu gözlük şart mı?",
        a: "Evet, gözlüksüz seans yapmıyoruz. Göz çevresi bu tür ışığa karşı korunması gereken bir bölge ve bu konuda esneklik tanımıyoruz. Gözlük salonda hazır bulunuyor, ayrıca getirmenize gerek yok. Kuralı baştan söylüyoruz ki randevuya geldiğinizde sürpriz olmasın. Gözlüğü seans boyunca çıkarmamanız gerekiyor, bunu da hatırlatıyoruz.",
      },
      {
        q: "Ne sıklıkla kullanılabilir?",
        a: "Sıklık cilt tipine göre değişiyor ve sık kullanımı teşvik etmiyoruz. İlk seansın ardından uzmanımız size uygun bir aralık söylüyor. Bu aralığın altına inmenizi önermiyoruz. Cildinizde bir değişiklik fark ederseniz kullanmaya ara verin ve bir hekime danışın. Sık kullanım için bizden onay beklemeyin; böyle bir öneride bulunmuyoruz.",
      },
    ],
  },
  {
    slug: "ems",
    navLabel: "EMS",
    name: "EMS",
    enabled: true,
    description:
      "Sarıyer'de EMS seansı. Uygunluk ön görüşmede değerlendirilir. Bilgi ve randevu için WhatsApp'tan yazabilirsiniz.",
    summary: "Uygunluğun ön görüşmede değerlendirildiği, kurallı bir seans.",
    // Elinizdeki stok görsel EMS cihazını göstermiyor; salondan gerçek fotoğraf
    image: {
      base: "ems-gercek",
      alt: "Armağan Meridyen Güzellik'te EMS Five Star cihazı",
      widths: [720, 1080],
      width: 1080,
      height: 1080,
      objectPosition: "center",
    },

    blocks: [
      {
        t: "p",
        text: "Salonumuzda EMS Five Star cihazıyla uygulama yapıyoruz. EMS seansına başlamadan önce bir ön görüşme yapıyoruz. Bu görüşmede sağlık geçmişinizi ve varsa bilinen rahatsızlıklarınızı soruyoruz; uygunluk bu görüşmede değerlendiriliyor. Sonuç vaat etmiyoruz, seansın nasıl ilerleyeceğini anlatıyoruz.",
      },
      { t: "h2", text: "Seans nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Ön görüşme.</strong> Uygunluk değerlendiriliyor; uygun görülmezse seans yapılmıyor.",
          "<strong>Hazırlık.</strong> Ekipman ve seans alanı hazırlanıyor, nasıl ilerleyeceği anlatılıyor.",
          "<strong>Uygulama.</strong> Seans boyunca şiddet, konforunuza göre ayarlanıyor.",
          "<strong>Kapanış.</strong> Seans sonrası nelere dikkat etmeniz gerektiği anlatılıyor.",
        ],
      },
      { t: "h2", text: "Kimler için uygun değil?" },
      {
        t: "ul",
        items: [
          "Kalp pili veya benzeri implant kullananlar",
          "Hamileler",
          "Doktor takibinde olup hekiminden onay almamış olanlar",
          "Uygulama bölgesinde açık yara veya cilt sorunu bulunanlar",
        ],
      },
    ],
    note: "Uygunluk ön görüşmede değerlendirilir. Bu uygulama tıbbi bir tedavi değildir; sağlıkla ilgili bir sonuç ya da kalıcı bir değişim vaat edilmez. Doktor takibindeyseniz önce hekiminize danışın.",
    faqs: [
      {
        q: "Bana uygun olup olmadığını nasıl anlarız?",
        a: "Seanstan önce bir ön görüşme yapıyoruz ve sağlık geçmişinizi soruyoruz. Verdiğiniz bilgilere göre uygun görmezsek seansı yapmıyoruz; bunu sebebiyle birlikte açıkça söylüyoruz. Doktor takibinde olduğunuz bir durum varsa, önce hekiminizin görüşünü almanızı rica ediyoruz. Verdiğiniz bilgiler yalnızca uygunluk değerlendirmesi için kullanılıyor.",
      },
      {
        q: "Sonuç garanti ediyor musunuz?",
        a: "Hayır. Hiçbir sonuç, süre ya da kalıcı değişim vaat etmiyoruz. Seansın nasıl ilerlediğini ve neler hissedebileceğinizi anlatıyoruz, bunun ötesinde bir iddiada bulunmuyoruz. Beklentinizi ön görüşmede açık açık konuşuyoruz ki gerçekçi olmayan bir umutla başlamayın. Sonuç vaat eden bir anlatımla randevu almanızı istemiyoruz.",
      },
      {
        q: "Seans sırasında rahatsızlık duyarsam ne olur?",
        a: "Seans boyunca şiddet sizin konforunuza göre ayarlanıyor. Rahatsızlık hissederseniz söylemeniz yeterli; hemen hafifletiyor, gerekirse seansı durduruyoruz. Bunu bir aksaklık olarak görmüyoruz. Nasıl hissettiğinizi seans sırasında zaman zaman biz de soruyoruz. Seansı yarıda bırakmak isterseniz bu tamamen sizin kararınız; bunu hiçbir şekilde sorun etmiyoruz.",
      },
    ],
  },
  {
    slug: "kuafor",
    navLabel: "Kuaför",
    name: "Kuaför",
    titleBase: "Kuaför Sarıyer · Zekeriyaköy",
    enabled: true,
    description:
      "Sarıyer ve Zekeriyaköy'de kuaför: saç kesimi, fön, boya, röfle ve balyaj, keratin bakımı, özel gün saçı. Her gün 10:00–19:00, WhatsApp'tan randevu.",
    summary: "Kesimden föne, boyadan özel gün saçına kadar saçla ilgili her işin tek adresi.",
    image: {
      base: "kuafor-sariyer",
      alt: "Kuaförde fırçayla saç şekillendirme – örnek görsel",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "Kuaför bölümünde saçla ilgili işlerin tamamını bir arada yapıyoruz: kesim, fön ve şekillendirme, boya, röfle ve balyaj, keratin ve bakım uygulamaları, özel günler için topuz ve maşa. Hepsinde aynı sırayı izliyoruz — önce konuşuyor, sonra başlıyoruz.",
      },
      { t: "h2", text: "Kuaför hizmetlerimiz" },
      {
        t: "ul",
        items: [
          "<strong>Saç kesimi:</strong> Yüz şeklinize ve saç yapınıza uygun kesim; kısa bir ön görüşmeyle istediğiniz görünümü netleştiriyoruz.",
          "<strong>Fön ve şekillendirme:</strong> Günlük kullanım ya da özel gün için düz, dalgalı veya hacimli fön.",
          "<strong>Saç boyama:</strong> Tek renk boya ve dip boya; boya öncesi saç ve saçlı deri durumunuzu değerlendiriyoruz.",
          "<strong>Röfle ve balyaj:</strong> Daha doğal geçişli açık tonlar için balyaj, belirgin açıklık için röfle; saç sağlığınıza uygun olanı birlikte seçiyoruz.",
          "<strong>Keratin ve saç bakımı:</strong> Kabaran, yıpranmış saçlar için bakım uygulamaları.",
          "<strong>Özel gün saçı:</strong> Topuz, maşa ve özel gün hazırlıkları; düğün ve nişan için deneme randevusu planlanabilir.",
        ],
      },
      { t: "h2", text: "Nasıl ilerler?" },
      {
        t: "ul",
        items: [
          "<strong>Ön görüşme.</strong> Saç tipinizi, saçınıza daha önce uygulanmış işlemleri ve istediğiniz görünümü konuşuyoruz. Varsa referans fotoğrafınıza birlikte bakıyoruz.",
          "<strong>Ne gerçekçi, onu söylüyoruz.</strong> Saçınızın mevcut rengi ve yapısı, istenen sonucun tek seansta mümkün olup olmadığını belirler; bunu baştan açıkça konuşuyoruz.",
          "<strong>Hazırlık ve uygulama.</strong> Seçilen işlem adım adım uygulanıyor; kimyasal işlemlerde bekleme süreleri takip ediliyor.",
          "<strong>Kapanış.</strong> Fön ve şekillendirmeyle bitiriyor, evde saçı nasıl taşıyacağınızı anlatıyoruz.",
        ],
      },
      { t: "h2", text: "Bilmeniz gerekenler" },
      {
        t: "ul",
        items: [
          "Boya, röfle, balyaj ve keratin gibi kimyasal işlemlerden önce hassasiyetinizi sormamız gerekiyor; daha önce bir tepki yaşadıysanız mutlaka söyleyin.",
          "Bu işlemlerden önce <strong>tutam testi</strong> önerilir. İsterseniz işlemi ayrı bir güne alıp önce testi yapıyoruz.",
          "Saçlı deride yara, tahriş ya da yeni yapılmış bir işlem varsa randevuyu erteleyebiliriz.",
          "Sonuç; saçın mevcut rengine, yapısına ve geçmiş işlemlere göre kişiden kişiye değişir. Belirli bir ton ya da kalıcılık garantisi vermiyoruz.",
        ],
      },
      { t: "h2", text: "Saç Laminasyonu" },
      {
        t: "p",
        text: 'Saç laminasyonu, saç telinin etrafını ince bir tabakayla kaplayarak daha parlak ve düzgün bir görünüm hedefleyen bir bakım uygulaması. Saçın rengini değiştirmiyor, kalıcı olarak düzleştirmiyor; etkisi kalıcı değil, saç yıkandıkça azalıyor. Saçı mat görünenler, kabarma ve elektriklenmeden rahatsız olanlar ya da özel bir gün öncesi geçici bir bakım arayanlar için uygun. Salonda uygulama genellikle 1–2 saat sürüyor; süre saçın boyuna, kalınlığına ve seçilen ürüne göre değişiyor. Saçınız boyalıysa ya da yakın zamanda kimyasal işlem gördüyse randevu başında söylemeniz önemli. Ayrıntı için <a href="/blog/sac-laminasyonu-nedir">Saç Laminasyonu Nedir?</a> ve <a href="/blog/evde-mi-kuaforde-mi-sac-laminasyonu">Evde mi, Kuaförde mi?</a> yazılarımıza bakabilirsiniz.',
      },
      { t: "h2", text: "Saç bakımıyla birlikte" },
      {
        t: "p",
        text: 'Kuaför hizmetini <a href="/hizmetler/sac-spa">saç spa</a> ve <a href="/hizmetler/kafa-masaji">kafa masajı</a> ile birleştirerek aynı randevuda bakımlı bir saç ve rahatlatıcı bir mola planlayabilirsiniz.',
      },
    ],
    note: "Kimyasal işlemler kozmetik uygulamalardır. Saç ya da saçlı deriyle ilgili tıbbi bir şikâyetiniz varsa önce bir hekime danışmanızı öneriyoruz.",
    faqs: [
      {
        q: "Boya için önce test yapılması şart mı?",
        a: "Zorunlu tutmuyoruz ama öneriyoruz, özellikle daha önce boya ya da keratin sonrası bir tepki yaşadıysanız. Test için işlemi ayrı bir güne alıyoruz; küçük bir tutamda deneyip sonucu birlikte değerlendiriyoruz. Hassasiyetinizi randevu alırken söylemeniz, günü ona göre planlamamız için yeterli.",
      },
      {
        q: "İstediğim rengi tek seansta alabilir miyim?",
        a: "Saçınızın mevcut rengi, yapısı ve geçmiş işlemleri bunu belirliyor; koyudan açığa geçişlerde çoğu zaman birden fazla seans gerekiyor. Ön görüşmede saçınıza bakıp neyin gerçekçi olduğunu açıkça söylüyoruz. Tek seansta mümkün değilse zorlamıyor, kaç adımda gidilebileceğini anlatıyoruz.",
      },
      {
        q: "Özel gün saçı için ne kadar önceden randevu almalıyım?",
        a: "Topuz ve toplama modeller için randevuyu mümkün olduğunca erken almanızı öneriyoruz; düğün ve nişan dönemlerinde saatler hızlı doluyor. Provalı çalışmak isterseniz bunu da baştan söyleyin, iki ayrı randevu planlıyoruz. WhatsApp'tan yazdığınızda o haftanın boş saatlerini paylaşıyoruz.",
      },
      {
        q: "Röfle mi balyaj mı?",
        a: "Balyaj daha yumuşak ve doğal geçişler verir; röfle daha belirgin ve düzenli açıklık sağlar. Saç renginize ve bakım alışkanlığınıza göre birlikte karar veriyoruz.",
      },
      {
        q: "Saç laminasyonu ne kadar kalıcı?",
        a: "Etkisi kalıcı değil. Uygulama saç telinin dışında ince bir film oluşturduğu için saç yıkandıkça ve yenilendikçe yavaş yavaş azalıyor; genellikle birkaç hafta boyunca belirgin kalıyor. Saç yapınıza, yıkama sıklığınıza ve kullandığınız ürünlere göre bu süre değişir. Sülfatsız şampuan kullanmak ve çok sıcak suyla yıkamamak etkiyi biraz daha uzatıyor.",
      },
      {
        q: "Kuaförde saç laminasyonu ne kadar sürer?",
        a: "Salonda uygulama genellikle 1–2 saat arasında tamamlanıyor. Süre saçın boyuna, kalınlığına ve seçilen ürüne göre değişiyor; randevu alırken size ayıracağımız zamanı önceden paylaşıyoruz.",
      },
    ],
  },
  {
    slug: "sac-spa",
    navLabel: "Saç Spa",
    name: "Saç Spa",
    enabled: true,
    description:
      "Sarıyer Kilyos Caddesi'nde saç spa. Saçlı deri temizliği, bakım ve rahatlatıcı masajla ilerleyen seans için WhatsApp.",
    summary: "Saçlı deri temizliği, bakım maskesi ve rahatlatıcı bir masajla ilerleyen seans.",
    image: {
      base: "sac-spa-sariyer",
      alt: "Saç spa uygulaması – örnek görsel",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "Saç spa, saç bakımını acele etmeden yapan bir seans. Saçlı derinin temizliğiyle başlıyor, bakım adımlarıyla devam ediyor ve rahatlatıcı bir masajla bitiyor. Saç yapınıza göre hangi adımların uygun olduğunu randevu başında birlikte seçiyoruz.",
      },
      { t: "h2", text: "Seans nasıl ilerliyor?" },
      {
        t: "ul",
        items: [
          "<strong>Saç ve saçlı deri değerlendirmesi.</strong> Saçınızın o günkü durumunu ve alışkanlıklarınızı konuşuyoruz.",
          "<strong>Temizlik.</strong> Saçlı deri, bakıma hazırlanacak şekilde temizleniyor.",
          "<strong>Bakım.</strong> Saç yapınıza uygun bakım adımı uygulanıyor ve bekletiliyor.",
          "<strong>Masaj.</strong> Saçlı deri ve ense bölgesine rahatlatıcı bir masaj yapılıyor.",
          "<strong>Kapanış.</strong> Saç durulanıp kurutuluyor; evde sürdürebileceğiniz sade bir bakım önerisi paylaşılıyor.",
        ],
      },
      {
        t: "p",
        text: 'Kesim, boya ya da fön de düşünüyorsanız seansı <a href="/hizmetler/kuafor">kuaför</a> randevusuyla aynı güne alabiliriz; hangisinin önce yapılacağını birlikte kararlaştırıyoruz.',
      },
      { t: "h2", text: "Kimler için uygun?" },
      {
        t: "ul",
        items: [
          "Saçlı derisi hızlı yağlanan ya da gergin hissedenler",
          "Düzenli bakım alışkanlığı kurmak isteyenler",
          "Saç bakımıyla birlikte rahatlatıcı bir seans arayanlar",
          "Kendine ayıracak sakin bir zaman isteyenler",
        ],
      },
    ],
    faqs: [
      {
        q: "Saçımı yıkamış olarak mı gelmeliyim?",
        a: "Gerekmiyor. Seans zaten saçlı deri temizliğiyle başlıyor, bu yüzden saçınızı yıkamadan gelebilirsiniz. Saçınızda ürün birikimi varsa bunu söylemeniz yeterli, temizlik adımını ona göre planlıyoruz. Kuaför işlemi düşünüyorsanız, hangisinin önce yapılacağını birlikte kararlaştıralım. Saçınızın son durumunu görmemiz, doğru adımları seçmemiz için yeterli oluyor.",
      },
      {
        q: "Boyalı saça uygulanabilir mi?",
        a: "Saçınızın boyalı olduğunu ve en son ne zaman işlem gördüğünü randevu başında bize söyleyin. Bakım adımlarını buna göre seçiyoruz. Uygun görmediğimiz bir adımı uygulamıyor, sebebini de anlatıyoruz. Emin değilseniz WhatsApp'tan saçınızın fotoğrafını gönderebilirsiniz. Saç boyası sonrası bekleme süresi gerekiyorsa bunu da birlikte planlıyoruz.",
      },
      {
        q: "Ne sıklıkla gelmek gerekir?",
        a: "Bu, saç yapınıza ve evde sürdürdüğünüz rutine göre değişiyor; sabit bir program dayatmıyoruz. İlk seanstan sonra size gerçekçi bir aralık öneriyoruz. Aradaki değişimi WhatsApp'tan konuşup randevuyu öne ya da geriye alabiliyoruz. Seans aralığını kaçırmanız bir sorun yaratmıyor; kaldığınız yerden rahatlıkla devam ediyoruz.",
      },
    ],
  },
  {
    slug: "epilasyon",
    navLabel: "Lazer Epilasyon",
    name: "Lazer Epilasyon",
    /** Şemadaki tür, menü etiketinden farklı yazılıyor */
    serviceType: "Lazer epilasyon",
    titleBase: "Lazer Epilasyon Sarıyer · Zekeriyaköy",
    enabled: true,
    description:
      "Sarıyer ve Zekeriyaköy'de lazer epilasyon: kıl ve cilt yapınıza göre seans planı, ön görüşme ve bakım önerileri. Her gün 10:00–19:00. WhatsApp'tan randevu.",
    summary: "Kıl ve cilt yapınıza göre çıkarılan seans planıyla ilerleyen uygulama.",
    image: {
      base: "epilasyon-sariyer",
      alt: "Sarıyer'de lazer epilasyon uygulaması",
      widths: [800, 1600],
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        t: "p",
        text: "Lazer epilasyon, istenmeyen kıllarda uzun süreli ve belirgin azalma sağlamayı amaçlayan bir uygulamadır. Salonumuzda her lazer epilasyon sürecine kısa bir ön görüşmeyle başlıyor; kıl renginize, cilt tonunuza ve uygulanacak bölgeye göre size özel bir seans planı çıkarıyoruz.",
      },
      { t: "h2", text: "Nasıl ilerler?" },
      {
        t: "ul",
        items: [
          "<strong>Ön görüşme.</strong> Cilt ve kıl yapınızı değerlendirir, kullandığınız ilaçları ve hassasiyetlerinizi konuşuruz.",
          "<strong>Hazırlık.</strong> Bölge temizlenir; seanstan bir gün önce tıraş edilmiş olması yeterlidir.",
          "<strong>Uygulama.</strong> Lazer, bölgeye ve cilt tipinize uygun ayarlarla uygulanır.",
          "<strong>Sonrası.</strong> Bölge rahatlatılır; bakım önerilerini size iletiriz.",
        ],
      },
      { t: "h2", text: "Seans sayısı ve aralık" },
      {
        t: "p",
        text: 'Çoğu kişi için ortalama 6–8 seans planlanır. Lazer yalnızca aktif büyüme evresindeki kılları etkilediği için seanslar arasında bekleme yapılır: yüzde genellikle 4–6 hafta, vücut bölgelerinde 6–8 hafta. Ayrıntılar için <a href="/blog/lazer-epilasyon-kac-seans-surer">\u201cLazer Epilasyon Kaç Seans Sürer?\u201d</a> yazımıza bakabilirsiniz.',
      },
      { t: "h2", text: "Uygulanan bölgeler" },
      {
        t: "p",
        text: "Yüz (üst dudak, çene), koltuk altı, kol, bacak, bikini bölgesi, sırt ve diğer bölgeler. Hangi bölgelerin uygun olduğunu ön görüşmede birlikte belirliyoruz.",
      },
      { t: "h2", text: "Bilmeniz gerekenler" },
      {
        t: "ul",
        items: [
          "Seans öncesi ve sonrası haftalarda güneşlenme, solaryum ve bronzlaştırıcı ürün kullanmayın.",
          "Seanslar arasında ağda, cımbız veya epilatör kullanmayın; yalnızca tıraş yapın.",
          "Hamilelik, emzirme, bölgede aktif enfeksiyon/yara, cildi ışığa duyarlı yapan ilaç kullanımı ve dövmeli bölgelerde uygulama yapılmaz; gerektiğinde önce hekiminize danışın.",
          "Çok açık renkli, gri veya beyaz kıllarda lazerin etkisi sınırlıdır.",
        ],
      },
    ],
    faqs: [
      {
        q: "Lazer epilasyon acıtır mı?",
        a: "Çoğu kişi uygulamayı lastik çarpmasına benzer kısa bir sıcaklık hissi olarak tarif eder. Hassasiyet bölgeye ve kişiye göre değişir; seans boyunca rahatınızı kontrol ediyoruz.",
      },
      {
        q: "Kaç seans gerekir?",
        a: "Ortalama 6–8 seans planlanır; bölge, kıl rengi, cilt tonu ve hormonal etkenlere göre değişebilir.",
      },
      {
        q: "Seanstan sonra güneşe çıkabilir miyim?",
        a: "Seans sonrası günlerde doğrudan güneşten ve solaryumdan kaçının; dışarı çıkarken yüksek korumalı güneş kremi kullanın.",
      },
      {
        q: "Lazer epilasyon kalıcı mı?",
        a: "Amaç kıllarda uzun süreli ve belirgin azalmadır; kalan kıllar genellikle daha ince ve açık renkli çıkar. Her kılın ömür boyu yok olacağı garanti edilemez, zamanla hatırlatma seansı gerekebilir.",
      },
    ],
  },
];

/* ---------------- Türetilmiş değerler ve yardımcılar ---------------- */

/** Sitenin kanonik kök adresi (sonunda eğik çizgi yok). */
export const SITE_URL = siteConfig.domain.replace(/\/+$/, "");

/** Verilen yol için mutlak adres. */
export function siteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

/** Hazır mesajlı WhatsApp sohbet bağlantısı. */
export function whatsappLink(message: string = siteConfig.whatsapp.defaultMessage): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Menüde, sitemap'te ve hizmet listelerinde kullanılan açık hizmetler. */
export const enabledServices = services.filter((s) => s.enabled);

/** Ana sayfada ayrı bölümde öne çıkan imza uygulamaları. */
export const signatureServices = enabledServices.filter((s) => s.signature);

export function serviceBySlug(slug: string): Service | undefined {
  return enabledServices.find((s) => s.slug === slug);
}

/** Hizmet sayfasının yolu. */
export function servicePath(slug: string): string {
  return `/hizmetler/${slug}`;
}

/**
 * Hizmet sayfasının <title> değeri: "<Hizmet> Sarıyer | <Marka>".
 * 60 karakteri aşarsa marka adı kısa biçimine düşer — sınır elle değil,
 * burada garanti edilir.
 */
export function serviceTitle(service: Service): string {
  const base = `${service.titleBase ?? `${service.name} ${siteConfig.address.addressLocality}`} | `;
  const full = base + siteConfig.name;
  return full.length <= 60 ? full : base + siteConfig.shortName;
}

/**
 * Görünen tek satırlık adres. Sitedeki her yerde BU biçim kullanılır:
 * "Maden Mah. Kilyos Cd. No:151/A, 34450 Sarıyer/İstanbul"
 */
export function addressLine(): string {
  const a = siteConfig.address;
  const postal = isFilled(a.postalCode) ? `${a.postalCode} ` : "";
  return `${a.streetAddress}, ${postal}${a.addressLocality}/${a.addressRegion}`;
}

/** Adresi Google Haritalar'da arayan bağlantı. */
export function mapsSearchLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine())}`;
}

/** Instagram profil adresi — girilmemişse null. */
export function instagramUrl(): string | null {
  return isFilled(siteConfig.instagram) ? siteConfig.instagram : null;
}

/** Instagram kullanıcı adı (@ olmadan) — adresten türetilir. */
export function instagramHandle(): string | null {
  const url = instagramUrl();
  if (!url) return null;
  const match = url.replace(/\/+$/, "").match(/instagram\.com\/([^/?#]+)/i);
  return match ? match[1] : null;
}

/** Google yorum bırakma adresi — girilmemişse null. */
export function reviewUrl(): string | null {
  return isFilled(siteConfig.reviewUrl) ? siteConfig.reviewUrl : null;
}

/** Bir alanın gerçekten doldurulup doldurulmadığı. */
export function isFilled(value: string): boolean {
  return Boolean(value) && !value.startsWith("TODO");
}
