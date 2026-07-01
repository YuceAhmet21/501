/* ulasim.js - KPSS Ulaşım Haritası Motoru */

window.activeUlasimFilter = "Tümü";
window.currentUlasimSlide = 0;
window.activeUlasimCity = "";

const ULASIM_FILTERS = [
  ["Tümü", "TÜMÜ", "#334155"],
  ["Karayolu", "KARAYOLU", "#111827"],
  ["Demiryolu", "DEMİRYOLU", "#2563eb"],
  ["Havayolu", "HAVAYOLU", "#7c3aed"]
];

const ULASIM_TYPE_COLORS = {
  "Karayolu": "#111827",
  "Demiryolu": "#2563eb",
  "Havayolu": "#7c3aed"
};

const ULASIM_RAIL_STYLE = {
  "YHT": { color: "#dc2626", width: 3.9, dash: "" },
  "Geleneksel": { color: "#2563eb", width: 2.7, dash: "7 5" },
  "Feribot": { color: "#0891b2", width: 2.4, dash: "2 7" }
};

const ULASIM_TYPE_EMOJIS = {
  "Karayolu": "🛣️",
  "Demiryolu": "🚆",
  "Havayolu": "✈️"
};

const ULASIM_CITY_COORDS = {
  "Edirne": [26.56, 41.68],
  "Kırklareli": [27.22, 41.73],
  "Lüleburgaz": [27.36, 41.41],
  "Tekirdağ": [27.51, 40.98],
  "İstanbul": [28.98, 41.01],
  "Kocaeli": [29.92, 40.77],
  "Yalova": [29.28, 40.65],
  "Sakarya": [30.40, 40.78],
  "Düzce": [31.16, 40.84],
  "Bolu": [31.61, 40.73],
  "Bilecik": [29.98, 40.14],
  "Eskişehir": [30.52, 39.78],
  "Ankara": [32.86, 39.93],
  "Kırıkkale": [33.51, 39.84],
  "Yozgat": [34.81, 39.82],
  "Kırşehir": [34.16, 39.15],
  "Nevşehir": [34.71, 38.62],
  "Aksaray": [34.03, 38.37],
  "Niğde": [34.68, 37.97],
  "Karaman": [33.22, 37.18],
  "Konya": [32.49, 37.87],
  "Mersin": [34.64, 36.81],
  "Çukurova": [34.89, 36.92],
  "Adana": [35.32, 37.00],
  "Osmaniye": [36.25, 37.07],
  "Gaziantep": [37.38, 37.07],
  "Şanlıurfa": [38.79, 37.16],
  "Hatay": [36.20, 36.40],
  "Çanakkale": [26.41, 40.15],
  "Bursa": [29.06, 40.20],
  "Balıkesir": [27.89, 39.65],
  "Manisa": [27.43, 38.61],
  "İzmir": [27.14, 38.42],
  "Aydın": [27.84, 37.84],
  "Denizli": [29.09, 37.78],
  "Afyon": [30.55, 38.76],
  "Kayseri": [35.48, 38.72],
  "Sivas": [37.02, 39.75],
  "Erzincan": [39.49, 39.75],
  "Erzurum": [41.27, 39.90],
  "Kars": [43.10, 40.60],
  "Samsun": [36.33, 41.29],
  "Ordu-Giresun": [38.07, 40.97],
  "Trabzon": [39.72, 41.00],
  "Rize-Artvin": [40.85, 41.17],
  "Zonguldak": [31.79, 41.45],
  "Karabük": [32.62, 41.20],
  "Malatya": [38.35, 38.36],
  "Elazığ": [39.22, 38.68],
  "Tatvan": [42.28, 38.50],
  "Diyarbakır": [40.23, 37.91],
  "Antalya": [30.71, 36.90],
  "Van": [43.37, 38.50],
  "Muğla": [28.36, 37.21],
  "Dalaman": [28.79, 36.71],
  "Milas-Bodrum": [27.67, 37.25]
};

const ULASIM_ROUTES = [
  {
    id: "karayolu-ana-transit",
    type: "Karayolu",
    label: "Edirne - İstanbul - Ankara - Aksaray - Niğde - Çukurova - Şanlıurfa Ana Koridoru",
    width: 5.5,
    dash: "",
    cities: ["Edirne", "Tekirdağ", "İstanbul", "Kocaeli", "Sakarya", "Düzce", "Bolu", "Ankara", "Aksaray", "Niğde", "Adana", "Osmaniye", "Gaziantep", "Şanlıurfa"]
  },
  {
    id: "karayolu-kirklareli-tali",
    type: "Karayolu",
    label: "Kırklareli Tali Bağlantısı",
    width: 2.4,
    dash: "4 4",
    cities: ["Tekirdağ", "Kırklareli"]
  },
  {
    id: "karayolu-kirsehir-nevsehir-tali",
    type: "Karayolu",
    label: "Kırşehir - Nevşehir Tali Bağlantısı",
    width: 2.4,
    dash: "4 4",
    cities: ["Aksaray", "Kırşehir", "Nevşehir"]
  },
  {
    id: "karayolu-marmara-ege",
    type: "Karayolu",
    label: "Marmara - Ege Karayolu Aksı",
    width: 5.1,
    dash: "",
    cities: ["İstanbul", "Yalova", "Bursa", "Balıkesir", "Manisa", "İzmir", "Aydın", "Denizli"]
  },
  {
    id: "karayolu-canakkale-balikesir",
    type: "Karayolu",
    label: "Marmara Ringi / Çanakkale - Balıkesir Bağlantısı",
    width: 5.9,
    color: "#7f1d1d",
    dash: "",
    cities: ["Tekirdağ", "Çanakkale", "Balıkesir"]
  },
  {
    id: "karayolu-akdeniz-baglanti",
    type: "Karayolu",
    label: "Niğde - Mersin - Adana - Hatay Bağlantısı",
    width: 4.5,
    dash: "",
    cities: ["Niğde", "Mersin", "Adana", "Hatay"]
  },
  {
    id: "yht-istanbul-ankara",
    type: "Demiryolu",
    railKind: "YHT",
    label: "İstanbul - Eskişehir - Ankara YHT",
    cities: ["İstanbul", "Kocaeli", "Bilecik", "Eskişehir", "Ankara"]
  },
  {
    id: "yht-ankara-konya-karaman",
    type: "Demiryolu",
    railKind: "YHT",
    label: "Ankara - Konya - Karaman YHT",
    cities: ["Ankara", "Konya", "Karaman"]
  },
  {
    id: "yht-ankara-sivas",
    type: "Demiryolu",
    railKind: "YHT",
    label: "Ankara - Kırıkkale - Yozgat - Sivas YHT",
    cities: ["Ankara", "Kırıkkale", "Yozgat", "Sivas"]
  },
  {
    id: "demiryolu-ankara-kayseri-sivas",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Ankara - Kayseri - Sivas Geleneksel Demiryolu",
    cities: ["Ankara", "Kayseri", "Sivas"]
  },
  {
    id: "demiryolu-izmir-aydin-denizli-afyon",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "İzmir - Aydın - Denizli - Afyon Demiryolu",
    cities: ["İzmir", "Aydın", "Denizli", "Afyon", "Eskişehir"]
  },
  {
    id: "demiryolu-izmir-manisa-afyon",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "İzmir - Manisa - Afyon Demiryolu",
    cities: ["İzmir", "Manisa", "Afyon"]
  },
  {
    id: "demiryolu-mersin-adana-gaziantep",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Mersin - Adana - Gaziantep Liman/Sanayi Demiryolu",
    cities: ["Mersin", "Adana", "Gaziantep"]
  },
  {
    id: "demiryolu-zonguldak-karabuk",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Irmak - Karabük - Zonguldak Demiryolu",
    cities: ["Kırıkkale", "Karabük", "Zonguldak"]
  },
  {
    id: "demiryolu-samsun-sivas",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Samsun - Sivas Demiryolu",
    cities: ["Samsun", "Sivas"]
  },
  {
    id: "demiryolu-dogu-ekspresi",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Sivas - Erzurum - Kars Geleneksel Demiryolu",
    cities: ["Sivas", "Erzincan", "Erzurum", "Kars"]
  },
  {
    id: "demiryolu-tatvan",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Sivas - Malatya - Elazığ - Tatvan Demiryolu",
    cities: ["Sivas", "Malatya", "Elazığ", "Tatvan"]
  },
  {
    id: "demiryolu-diyarbakir",
    type: "Demiryolu",
    railKind: "Geleneksel",
    label: "Malatya - Elazığ - Diyarbakır Demiryolu",
    cities: ["Malatya", "Elazığ", "Diyarbakır"]
  },
  {
    id: "demiryolu-tatvan-van-feribot",
    type: "Demiryolu",
    railKind: "Feribot",
    label: "Tatvan - Van Gölü Tren Feribotu",
    cities: ["Tatvan", "Van"]
  }
];

const ULASIM_AIRPORTS = [
  "İstanbul", "Ankara", "İzmir", "Antalya", "Trabzon", "Samsun", "Diyarbakır", "Erzurum", "Van", "Gaziantep", "Kayseri", "Konya",
  "Dalaman", "Milas-Bodrum", "Ordu-Giresun", "Rize-Artvin", "Çukurova", "Nevşehir"
];

const kpssUlasimConceptData = {
  "Karayolu Ulaşımı": {
    types: ["Karayolu"],
    emoji: "🛣️",
    type: "Türkiye'de En Yaygın Ulaşım Türü",
    signature: "Türkiye'de yolcu ve yük taşımacılığında en yaygın kullanılan ulaşım türü karayoludur.",
    factor: "Kapıdan kapıya ulaşım sağlaması, esnek güzergâh ve yaygın yol ağı",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Türkiye'de en yaygın ulaşım türü karayoludur.",
      "Ana transit koridor; Edirne-İstanbul-Ankara-Aksaray-Niğde-Çukurova-Gaziantep-Şanlıurfa doğrultusunda düşünülür.",
      "Kırşehir-Nevşehir hattı ana otoyol değil, İç Anadolu'da tali bağlantı olarak gösterilir.",
      "KPSS ipucu: Karayolu güzergâhını yer şekilleri, geçitler, sanayi ve nüfus yoğunluğu belirler."
    ]
  },
  "Demiryolu Ulaşımı": {
    types: ["Demiryolu"],
    emoji: "🚆",
    type: "YHT + Geleneksel Demiryolu Ayrımı",
    signature: "Demiryolları ağır ve hacimli yük taşımada avantajlıdır; YHT hatları ile geleneksel hatlar aynı şey değildir.",
    factor: "Yer şekilleri, sanayi merkezleri, liman bağlantıları ve maden-taşımacılık ihtiyacı",
    sectorAnswer: "Demiryolu ulaşımı",
    features: [
      "YHT hatları kırmızı çizgiyle, geleneksel demiryolları mavi kesikli çizgiyle gösterilir.",
      "Ankara-Sivas YHT; Kayseri üzerinden değil Kırıkkale-Yozgat-Sivas doğrultusunda düşünülür.",
      "İzmir-Aydın hattı Türkiye'nin ilk demiryolu hattı olarak KPSS'de önemlidir.",
      "KPSS ipucu: Demiryolu = düşük taşıma maliyeti + yüksek ilk yatırım + yer şekillerinden güçlü etkilenme."
    ]
  },
  "Havayolu Ulaşımı": {
    types: ["Havayolu"],
    emoji: "✈️",
    type: "Hızlı Fakat Maliyeti Yüksek Ulaşım",
    signature: "Havayolu, hız avantajı yüksek; maliyeti karayolu ve demiryoluna göre daha fazla olan ulaşım türüdür.",
    factor: "Büyükşehir fonksiyonları, turizm, ticaret ve uzun mesafe yolculuk ihtiyacı",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Havayolu ulaşımı özellikle büyükşehirlerde ve turizm merkezlerinde gelişmiştir.",
      "İstanbul, Ankara, İzmir ve Antalya havayolu trafiği açısından öne çıkan merkezlerdir.",
      "Ordu-Giresun ve Rize-Artvin deniz dolgusu havalimanları KPSS için ayırt edici örneklerdir.",
      "KPSS ipucu: Havayolu = hızlı ulaşım + yüksek maliyet + turizm/büyükşehir etkisi."
    ]
  }
};

const kpssUlasimData = {
  "İstanbul": {
    types: ["Karayolu", "Demiryolu", "Havayolu"], emoji: "🛣️🚆✈️",
    type: "Türkiye'nin Ana Ulaşım Kavşağı",
    signature: "İstanbul; boğazlar, köprüler, Marmaray, YHT bağlantısı ve havalimanlarıyla Türkiye'nin en önemli ulaşım merkezidir.",
    factor: "Kıtalararası konum, yoğun nüfus, sanayi, ticaret ve liman-havalimanı bağlantıları",
    sectorAnswer: "Karayolu, demiryolu ve havayolu kavşağı",
    features: [
      "Asya ile Avrupa arasındaki konumu ulaşım fonksiyonunu güçlendirir.",
      "Boğaz köprüleri, Marmaray ve ana karayolu aksları burada düğümlenir.",
      "İstanbul Havalimanı ve Sabiha Gökçen aktif yolcu trafiğinde öne çıkar; Atatürk Havalimanı yolcu taşımacılığında eski önemini kaybetmiştir.",
      "KPSS ipucu: İstanbul = Türkiye'nin en güçlü ulaşım, ticaret ve aktarma kavşağı."
    ]
  },
  "Kocaeli": {
    types: ["Karayolu", "Demiryolu"], emoji: "🛣️🚆",
    type: "İstanbul - Ankara Sanayi/Ulaşım Koridoru",
    signature: "Kocaeli, İstanbul-Ankara ana ulaşım aksı üzerinde yer alır ve sanayi-liman bağlantılarıyla öne çıkar.",
    factor: "Marmara konumu, limanlar, sanayi ve ana karayolu-demiryolu koridoru",
    sectorAnswer: "Karayolu ve demiryolu bağlantısı",
    features: [
      "Marmara'nın doğusunda İstanbul'u Anadolu'ya bağlayan ana geçiş alanıdır.",
      "Sanayi ve liman faaliyetleri ulaşım ağını güçlendirir.",
      "İstanbul-Ankara hattında karayolu ve demiryolu birlikte önemlidir.",
      "KPSS ipucu: Kocaeli = sanayi + liman + İstanbul-Ankara ulaşım aksı."
    ]
  },
  "Bursa": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Marmara - Ege Karayolu ve Sanayi Bağlantısı",
    signature: "Bursa, Marmara'nın güneyinde sanayi, otomotiv ve karayolu bağlantılarıyla öne çıkar.",
    factor: "Sanayi, nüfus, tarımsal hammadde ve Marmara-Ege geçiş konumu",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Marmara ile Ege arasındaki karayolu bağlantılarında önemli duraktır.",
      "Sanayi ve otomotiv faaliyetleri ulaşım ihtiyacını artırır.",
      "İstanbul-Yalova-Bursa-Balıkesir-İzmir hattı içinde düşünülür.",
      "KPSS ipucu: Bursa = sanayi merkezi + Marmara-Ege karayolu bağlantısı."
    ]
  },
  "Ankara": {
    types: ["Karayolu", "Demiryolu", "Havayolu"], emoji: "🛣️🚆✈️",
    type: "İç Anadolu Ulaşım Kavşağı ve Başkent",
    signature: "Ankara, Türkiye'nin iç kesimlerinde karayolu ve demiryolu ağlarının düğümlendiği ana merkezlerden biridir.",
    factor: "Merkezi konum, başkent fonksiyonu, idari-ticari hareketlilik ve YHT bağlantıları",
    sectorAnswer: "Karayolu, demiryolu ve havayolu kavşağı",
    features: [
      "Türkiye'nin iç kesimlerinde merkezi konuma sahiptir.",
      "Güneye inen ana karayolu koridoru Ankara-Aksaray-Niğde doğrultusunda gösterilir.",
      "YHT bağlantıları Ankara'nın ulaşım fonksiyonunu güçlendirir.",
      "KPSS ipucu: Ankara = iç kesimlerin ulaşım düğümü + başkent fonksiyonu."
    ]
  },
  "Aksaray": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Ankara - Niğde Ana Koridoru",
    signature: "Aksaray, Ankara'dan güneye inen ana karayolu koridorunda kritik geçiş noktasıdır.",
    factor: "İç Anadolu'da kuzey-güney transit geçiş konumu",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Ankara-Niğde doğrultulu ana ulaşım aksında yer alır.",
      "Kırşehir ve Nevşehir ana otoyol koridoru değil, tali bağlantı olarak düşünülür.",
      "İç Anadolu'da düz alanlar karayolu ulaşımını kolaylaştırır.",
      "KPSS ipucu: Ankara'dan Çukurova'ya inişte Aksaray-Niğde hattı ana omurgadır."
    ]
  },
  "Niğde": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "İç Anadolu - Çukurova Geçişi",
    signature: "Niğde, İç Anadolu'yu Çukurova ve Akdeniz'e bağlayan ana karayolu geçişinde yer alır.",
    factor: "Ankara-Aksaray-Niğde-Çukurova transit konumu",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Ankara-Aksaray doğrultusundan gelen ana koridor Niğde üzerinden güneye iner.",
      "Çukurova, Mersin ve Adana bağlantılarında geçiş görevi görür.",
      "Toros geçitleri İç Anadolu-Akdeniz bağlantısını belirler.",
      "KPSS ipucu: İç Anadolu'dan Akdeniz'e geçişte Niğde önemli düğümdür."
    ]
  },
  "Kırşehir": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Tali Karayolu Bağlantısı",
    signature: "Kırşehir, ana otoyol omurgasından ayrılan İç Anadolu tali bağlantısı olarak gösterilir.",
    factor: "İç Anadolu'da bölgesel bağlantı konumu",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Ana Ankara-Niğde otoyol koridoru Kırşehir merkezinden geçirilmez.",
      "Haritada öğrenciyi yanıltmamak için ince/tali çizgiyle gösterilir.",
      "İç Anadolu'da karayolu ulaşımı yer şekilleri açısından görece kolaydır.",
      "KPSS ipucu: Ana güzergâh ile tali devlet yolu ayrımına dikkat edilir."
    ]
  },
  "Nevşehir": {
    types: ["Karayolu", "Havayolu"], emoji: "🛣️✈️",
    type: "Kapadokya Turizm ve Bölgesel Ulaşım Merkezi",
    signature: "Nevşehir, Kapadokya turizmi nedeniyle karayolu ve havayolu ulaşımında ayırt edici bir merkezdir.",
    factor: "Turizm, Kapadokya çekim alanı ve bölgesel hava ulaşımı",
    sectorAnswer: "Karayolu ve havayolu ulaşımı",
    features: [
      "Ana Ankara-Niğde otoyol koridoru üzerinde değil, tali bağlantı olarak düşünülür.",
      "Kapadokya turizmi havayolu ve karayolu ulaşımını güçlendirir.",
      "İç Anadolu turizm-ulaşım ilişkisi için iyi bir örnektir.",
      "KPSS ipucu: Nevşehir = Kapadokya turizmi + bölgesel havalimanı."
    ]
  },
  "Kırklareli": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Trakya Tali Bağlantısı",
    signature: "Kırklareli, Edirne-İstanbul ana otoyolu üzerinde ana durak değil; kuzeye ayrılan tali bağlantı olarak düşünülür.",
    factor: "Trakya'da bölgesel bağlantı ve sınır-kırsal alan ilişkisi",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "O-3 ana aksı Kırklareli merkezden değil daha güneydeki koridordan ilerler.",
      "Bu nedenle haritada ince tali bağlantı ile gösterilir.",
      "Trakya'da karayolu ulaşımı yer şekilleri bakımından görece kolaydır.",
      "KPSS ipucu: Şematik haritada ana hat ve tali bağlantı ayrımı yapılmalıdır."
    ]
  },
  "Çanakkale": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Marmara - Ege Geçiş Bağlantısı",
    signature: "Çanakkale, Trakya'yı Güney Marmara ve Ege'ye bağlayan stratejik geçiş alanıdır.",
    factor: "Boğaz geçişi, Marmara-Ege bağlantısı ve köprü etkisi",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Çanakkale-Balıkesir bağlantısı Marmara-Ege ulaşımında önemlidir.",
      "Boğaz geçişleri ulaşım coğrafyasında stratejik değer taşır.",
      "Trakya'dan Ege'ye alternatif bağlantı sağlar.",
      "KPSS ipucu: Çanakkale = boğaz geçişi + Marmara-Ege bağlantısı."
    ]
  },
  "Balıkesir": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Marmara - Ege Kavşak Alanı",
    signature: "Balıkesir, İstanbul-Bursa-İzmir ve Çanakkale-Ege bağlantılarında kavşak özelliği gösterir.",
    factor: "Marmara ve Ege arasındaki geçiş konumu",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Marmara ile Ege arasındaki ana karayolu bağlantılarında yer alır.",
      "Çanakkale bağlantısı ile Ege-Marmara geçişi güçlenir.",
      "Sanayi, tarım ve turizm bağlantıları ulaşımı destekler.",
      "KPSS ipucu: Balıkesir = Marmara-Ege geçiş kavşağı."
    ]
  },
  "Eskişehir": {
    types: ["Demiryolu"], emoji: "🚆",
    type: "Demiryolu ve YHT Kavşağı",
    signature: "Eskişehir, İstanbul-Ankara demiryolu/YHT hattı üzerinde klasik bir kavşak merkezidir.",
    factor: "İç Batı Anadolu geçiş konumu ve Ankara-İstanbul demiryolu aksı",
    sectorAnswer: "Demiryolu ulaşımı",
    features: [
      "İstanbul-Ankara demiryolu hattı üzerinde yer alır.",
      "YHT bağlantılarıyla demiryolu ulaşımında öne çıkar.",
      "İç Batı Anadolu'nun ulaşım kavşaklarından biridir.",
      "KPSS ipucu: Eskişehir = YHT + Ankara-İstanbul demiryolu aksı."
    ]
  },
  "Kırıkkale": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Ankara - Sivas YHT ve Irmak Bağlantısı",
    signature: "Kırıkkale, Ankara-Sivas YHT duraklarından biri ve Irmak-Karabük-Zonguldak bağlantısının başlangıç alanıdır.",
    factor: "Ankara'ya yakınlık, demiryolu kavşağı ve İç Anadolu geçiş konumu",
    sectorAnswer: "Demiryolu ve karayolu ulaşımı",
    features: [
      "Ankara-Sivas YHT hattında Kırıkkale-Yozgat-Sivas doğrultusu kullanılır.",
      "Irmak-Karabük-Zonguldak hattı maden-sanayi bağlantısı açısından önemlidir.",
      "İç Anadolu'da ulaşım kavşak özelliği gösterir.",
      "KPSS ipucu: Kırıkkale = YHT durağı + Zonguldak hattına bağlanan iç kesim."
    ]
  },
  "Yozgat": {
    types: ["Demiryolu"], emoji: "🚆",
    type: "Ankara - Sivas YHT Güzergâhı",
    signature: "Yozgat, Ankara-Sivas YHT hattının Kayseri yerine geçtiği ana duraklardan biridir.",
    factor: "Ankara-Sivas hızlı demiryolu güzergâhı",
    sectorAnswer: "YHT ulaşımı",
    features: [
      "Ankara-Sivas YHT hattı Kırıkkale-Yozgat-Sivas doğrultusunda düşünülür.",
      "Kayseri geleneksel demiryolu hattında önemlidir; YHT hattı ile karıştırılmamalıdır.",
      "İç Anadolu'nun doğu-batı demiryolu bağlantısını güçlendirir.",
      "KPSS ipucu: Ankara-Sivas YHT = Kırıkkale + Yozgat + Sivas."
    ]
  },
  "Konya": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "İç Anadolu Karayolu-Demiryolu Bağlantısı",
    signature: "Konya, Ankara-Konya-Karaman YHT bağlantısı ve İç Anadolu karayolu ağlarıyla öne çıkar.",
    factor: "Geniş düzlükler, merkezi konum ve İç Anadolu bağlantıları",
    sectorAnswer: "Karayolu, demiryolu ve havayolu ulaşımı",
    features: [
      "İç Anadolu'da ulaşımın görece kolay olduğu düzlük alanlardan biridir.",
      "Ankara-Konya YHT bağlantısı ve Konya-Karaman hattı KPSS için güncel demiryolu bilgisidir.",
      "Karayolu ve havayolu bağlantıları bölgesel merkezliği destekler.",
      "KPSS ipucu: Konya = YHT + İç Anadolu ulaşım düğümü."
    ]
  },
  "Karaman": {
    types: ["Demiryolu"], emoji: "🚆",
    type: "Konya - Karaman YHT Bağlantısı",
    signature: "Karaman, Konya üzerinden YHT/demiryolu bağlantısıyla İç Anadolu güneyinde öne çıkar.",
    factor: "Konya bağlantısı, sanayi ve güney koridorlarına yaklaşım",
    sectorAnswer: "Demiryolu ulaşımı",
    features: [
      "Konya-Karaman hattı güncel YHT/demiryolu bilgisi olarak haritada gösterilir.",
      "İç Anadolu'nun güney bağlantılarında önemlidir.",
      "Konya üzerinden Ankara'ya bağlanması ulaşım fonksiyonunu artırır.",
      "KPSS ipucu: Konya-Karaman hattını Ankara-Konya ile birlikte hatırla."
    ]
  },
  "Sivas": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Doğu-Batı Demiryolu Kavşağı",
    signature: "Sivas, Ankara-Sivas YHT'nin son durağı ve doğuya uzanan geleneksel demiryollarının kavşak merkezidir.",
    factor: "Doğu-Batı bağlantısı ve iç kesim geçiş konumu",
    sectorAnswer: "Demiryolu ve karayolu bağlantısı",
    features: [
      "Ankara-Sivas YHT hattında son duraktır.",
      "Sivas'tan Erzincan-Erzurum-Kars ve Malatya-Elazığ-Tatvan yönlerine geleneksel demiryolu uzanır.",
      "Samsun-Sivas hattı Karadeniz-iç kesim bağlantısını sağlar.",
      "KPSS ipucu: Sivas = demiryolunda iç kesim kavşağı."
    ]
  },
  "Kayseri": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "Geleneksel Demiryolu ve İç Anadolu Ulaşım Merkezi",
    signature: "Kayseri, Ankara-Sivas geleneksel demiryolu ve İç Anadolu karayolu-havayolu bağlantılarında öne çıkar; YHT hattı ile karıştırılmaz.",
    factor: "Sanayi, merkezi konum ve İç Anadolu geçiş yolları",
    sectorAnswer: "Geleneksel demiryolu, karayolu ve havayolu bağlantısı",
    features: [
      "Kayseri geleneksel demiryolu bağlantısında önemlidir.",
      "Ankara-Sivas YHT hattı Kayseri üzerinden geçmez; Yozgat üzerinden geçer.",
      "Sanayi ve ticaret ulaşım ihtiyacını artırır.",
      "KPSS ipucu: Kayseri = geleneksel demiryolu + sanayi; YHT tuzağına dikkat."
    ]
  },
  "İzmir": {
    types: ["Karayolu", "Demiryolu", "Havayolu"], emoji: "🛣️🚆✈️",
    type: "Ege'nin Ana Ulaşım ve Liman Merkezi",
    signature: "İzmir, Ege Bölgesi'nin liman, karayolu, demiryolu ve havayolu açısından en önemli merkezidir.",
    factor: "Geniş hinterland, liman, sanayi, ticaret ve turizm bağlantıları",
    sectorAnswer: "Karayolu, demiryolu ve havayolu merkezi",
    features: [
      "Ege Bölgesi'nin dışa açılan ana liman ve ulaşım merkezidir.",
      "İzmir-Aydın hattı Türkiye'nin ilk demiryolu hattı olarak KPSS'de önemlidir.",
      "Manisa, Aydın, Denizli ve Afyon bağlantıları Ege demiryolu ağını güçlendirir.",
      "KPSS ipucu: İzmir = liman + ilk demiryolu + Ege ulaşım merkezi."
    ]
  },
  "Aydın": {
    types: ["Karayolu", "Demiryolu"], emoji: "🛣️🚆",
    type: "Türkiye'nin İlk Demiryolu Hattı",
    signature: "Aydın, İzmir-Aydın demiryolu hattı nedeniyle KPSS'de ayırt edici bir ulaşım bilgisidir.",
    factor: "Tarım, liman-hinterland ilişkisi ve Ege ovaları",
    sectorAnswer: "Demiryolu ve karayolu ulaşımı",
    features: [
      "İzmir-Aydın hattı Türkiye'nin ilk demiryolu hattıdır.",
      "Ege'de doğu-batı doğrultulu grabenler ulaşımı kolaylaştırır.",
      "Tarım ürünlerinin limana taşınması demiryolunun kuruluş mantığıyla ilişkilidir.",
      "KPSS ipucu: İlk demiryolu = İzmir-Aydın."
    ]
  },
  "Denizli": {
    types: ["Karayolu", "Demiryolu"], emoji: "🛣️🚆",
    type: "Ege İç Kesim Bağlantısı",
    signature: "Denizli, İzmir-Aydın doğrultusunun iç kesimlere uzanan demiryolu ve karayolu bağlantısında yer alır.",
    factor: "Ege grabenleri, sanayi ve turizm bağlantısı",
    sectorAnswer: "Demiryolu ve karayolu ulaşımı",
    features: [
      "Ege'de doğu-batı uzanışlı ovalar ulaşımı kolaylaştırır.",
      "İzmir-Aydın-Denizli hattı liman-hinterland ilişkisini gösterir.",
      "Sanayi ve turizm ulaşım ihtiyacını artırır.",
      "KPSS ipucu: Ege'de ulaşım dağlar kıyıya dik uzandığı için iç kesimlere daha kolay uzanır."
    ]
  },
  "Afyon": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "İç Batı Anadolu Demiryolu Kavşağı",
    signature: "Afyon, Ege'yi İç Anadolu'ya bağlayan demiryolu ve karayolu kavşak alanıdır.",
    factor: "İç Batı Anadolu geçiş konumu",
    sectorAnswer: "Demiryolu ve karayolu ulaşımı",
    features: [
      "İzmir-Manisa-Afyon ve Denizli-Afyon bağlantıları Ege'nin iç kesimlere açılmasını sağlar.",
      "Karayolu ve demiryolu kavşak özelliği gösterir.",
      "Ege ile İç Anadolu arasındaki geçişte önemlidir.",
      "KPSS ipucu: Afyon = Ege-İç Anadolu ulaşım kavşağı."
    ]
  },
  "Adana": {
    types: ["Karayolu", "Demiryolu"], emoji: "🛣️🚆",
    type: "Çukurova Karayolu-Demiryolu Kavşağı",
    signature: "Adana, Mersin limanı ve Gaziantep sanayi hattına bağlanan karayolu-demiryolu koridorunda yer alır.",
    factor: "Çukurova, sanayi, tarım ve liman bağlantıları",
    sectorAnswer: "Karayolu ve demiryolu ulaşımı",
    features: [
      "Mersin-Adana-Gaziantep sanayi ve liman koridorunda önemlidir.",
      "İç Anadolu-Akdeniz bağlantılarında geçiş merkezidir.",
      "Çukurova Uluslararası Havalimanı Adana-Mersin çevresinin hava ulaşımında güncel merkezdir.",
      "KPSS ipucu: Adana = Çukurova ulaşım kavşağı + liman-sanayi bağlantısı."
    ]
  },
  "Mersin": {
    types: ["Karayolu", "Demiryolu"], emoji: "🛣️🚆",
    type: "Akdeniz Liman ve Sanayi Bağlantısı",
    signature: "Mersin, liman fonksiyonu ile karayolu ve demiryolu ulaşımında Akdeniz'in önemli merkezidir.",
    factor: "Liman, Çukurova hinterlandı, sanayi ve dış ticaret",
    sectorAnswer: "Karayolu, demiryolu ve liman bağlantısı",
    features: [
      "Mersin Limanı, Çukurova ve Güneydoğu'nun dışa açılmasında önemlidir.",
      "Mersin-Adana-Gaziantep hattı liman-sanayi bağlantısıdır.",
      "Çukurova Havalimanı Mersin-Adana sınırına yakın konumuyla güncel ulaşım bilgisidir.",
      "KPSS ipucu: Mersin = liman + Çukurova hinterlandı."
    ]
  },
  "Gaziantep": {
    types: ["Karayolu", "Demiryolu", "Havayolu"], emoji: "🛣️🚆✈️",
    type: "Güneydoğu Sanayi ve Ulaşım Merkezi",
    signature: "Gaziantep, karayolu-demiryolu-havayolu bağlantıları ve sanayisiyle Güneydoğu'nun en güçlü ulaşım merkezlerindendir.",
    factor: "Sanayi, Ortadoğu pazarına yakınlık ve kavşak konumu",
    sectorAnswer: "Karayolu, demiryolu ve havayolu bağlantısı",
    features: [
      "Mersin-Adana hattıyla liman bağlantısı kurar.",
      "Sanayi ve ihracat ulaşım fonksiyonunu artırır.",
      "Güneydoğu'da karayolu ve havayolu ulaşımında öne çıkar.",
      "KPSS ipucu: Gaziantep = sanayi + Güneydoğu ulaşım kavşağı."
    ]
  },
  "Şanlıurfa": {
    types: ["Karayolu"], emoji: "🛣️",
    type: "Güneydoğu Karayolu Uzantısı",
    signature: "Şanlıurfa, Edirne'den başlayıp Güneydoğu'ya uzanan ana karayolu koridorunun doğu duraklarından biridir.",
    factor: "GAP, tarım, sınır ticareti ve karayolu bağlantısı",
    sectorAnswer: "Karayolu ulaşımı",
    features: [
      "Güneydoğu Anadolu'da karayolu ulaşımı ve sınır bağlantıları önemlidir.",
      "GAP ve tarım faaliyetleri ulaşım ihtiyacını artırır.",
      "Gaziantep üzerinden batıya bağlanır.",
      "KPSS ipucu: Şanlıurfa = GAP + Güneydoğu karayolu bağlantısı."
    ]
  },
  "Antalya": {
    types: ["Havayolu", "Karayolu"], emoji: "✈️🛣️",
    type: "Turizm ve Havayolu Merkezi",
    signature: "Antalya, turizm nedeniyle havayolu ulaşımının en çok geliştiği merkezlerden biridir.",
    factor: "Turizm, kıyı konumu ve uluslararası yolcu hareketi",
    sectorAnswer: "Havayolu ve karayolu ulaşımı",
    features: [
      "Dış turizm hareketi havayolu ulaşımını güçlendirir.",
      "Toroslar nedeniyle kıyı-iç kesim bağlantılarında geçitler önemlidir.",
      "Karayolu ve havayolu birlikte gelişmiştir.",
      "KPSS ipucu: Antalya = turizm + havayolu."
    ]
  },
  "Çukurova": {
    types: ["Havayolu"], emoji: "✈️",
    type: "Adana - Mersin Ortak Hava Ulaşım Merkezi",
    signature: "Çukurova Uluslararası Havalimanı, Adana ve Mersin çevresinin güncel büyük havayolu merkezidir.",
    factor: "Çukurova nüfusu, sanayi, tarım, liman ve bölgesel yolcu talebi",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Adana-Mersin hattının hava ulaşımında güncel merkez olarak gösterilir.",
      "Çukurova'nın tarım, sanayi ve liman hinterlandı hava yolu talebini artırır.",
      "Eski kitaplarda Adana Şakirpaşa vurgusu kalabilir; güncel merkez Çukurova Havalimanı'dır.",
      "KPSS ipucu: Çukurova = Adana-Mersin ortak güncel havalimanı."
    ]
  },
  "Trabzon": {
    types: ["Havayolu", "Karayolu"], emoji: "✈️🛣️",
    type: "Doğu Karadeniz Ulaşım Merkezi",
    signature: "Trabzon, Doğu Karadeniz'de havayolu ve kıyı karayolu ulaşımının önemli merkezidir.",
    factor: "Bölgesel merkezlik, turizm, ticaret ve dağlık yapı",
    sectorAnswer: "Havayolu ve karayolu ulaşımı",
    features: [
      "Doğu Karadeniz'de kıyı boyunca karayolu ulaşımı gelişmiştir.",
      "Dağlık yapı nedeniyle iç kesim bağlantıları sınırlıdır.",
      "Bölgesel merkezlik havayolunu güçlendirir.",
      "KPSS ipucu: Trabzon = Doğu Karadeniz kıyı ulaşımı + havayolu."
    ]
  },
  "Samsun": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "Karadeniz - İç Kesim Bağlantısı",
    signature: "Samsun, Karadeniz kıyısını iç kesimlere bağlayan önemli ulaşım merkezlerinden biridir.",
    factor: "Liman, Canik Dağlarının görece alçaklığı ve Samsun-Sivas bağlantısı",
    sectorAnswer: "Karayolu, demiryolu ve havayolu bağlantısı",
    features: [
      "Karadeniz'de iç kesimlerle bağlantısı güçlü olan illerdendir.",
      "Samsun-Sivas hattı kıyı-iç kesim bağlantısı açısından önemlidir.",
      "Liman ve bölgesel merkezlik ulaşım fonksiyonunu artırır.",
      "KPSS ipucu: Samsun = Karadeniz'in iç kesimlere açılan ulaşım kapısı."
    ]
  },
  "Ordu-Giresun": {
    types: ["Havayolu"], emoji: "✈️",
    type: "Denize Dolgu Havalimanı",
    signature: "Ordu-Giresun Havalimanı, Türkiye'de deniz dolgusu üzerine yapılan ilk havalimanı olarak KPSS'de ayırt edici bir örnektir.",
    factor: "Karadeniz kıyısında yer darlığı, dağlık yapı ve bölgesel ulaşım ihtiyacı",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Karadeniz kıyısında deniz dolgusu üzerine inşa edilmiştir.",
      "Ordu ve Giresun çevresinin bölgesel hava ulaşımını güçlendirir.",
      "Dağlık kıyı topografyası nedeniyle mühendislik çözümü olarak öne çıkar.",
      "KPSS ipucu: İlk denize dolgu havalimanı = Ordu-Giresun."
    ]
  },
  "Rize-Artvin": {
    types: ["Havayolu"], emoji: "✈️",
    type: "Doğu Karadeniz Denize Dolgu Havalimanı",
    signature: "Rize-Artvin Havalimanı, Türkiye'de deniz dolgusu üzerine yapılan ikinci havalimanı olarak hatırlanır.",
    factor: "Doğu Karadeniz'de dağlık kıyı yapısı ve bölgesel ulaşım ihtiyacı",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Doğu Karadeniz'de deniz dolgusu üzerine yapılmıştır.",
      "Rize ve Artvin çevresinin hava ulaşımı ihtiyacını karşılar.",
      "Dağlık arazi nedeniyle havalimanı yapımında kıyı dolgusu çözümü kullanılmıştır.",
      "KPSS ipucu: İkinci denize dolgu havalimanı = Rize-Artvin."
    ]
  },
  "Diyarbakır": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "Güneydoğu Bölgesel Ulaşım Merkezi",
    signature: "Diyarbakır, Güneydoğu Anadolu'da karayolu, demiryolu ve havayolu bağlantısıyla bölgesel merkezdir.",
    factor: "Bölgesel merkezlik, nüfus, ticaret ve uzaklık koşulları",
    sectorAnswer: "Karayolu, demiryolu ve havayolu bağlantısı",
    features: [
      "Güneydoğu Anadolu'nun önemli bölgesel merkezlerindendir.",
      "Havayolu uzaklık ve bölgesel merkezlik nedeniyle önem kazanır.",
      "Malatya-Elazığ-Diyarbakır demiryolu bağlantısı geleneksel hat olarak gösterilir.",
      "KPSS ipucu: Diyarbakır = Güneydoğu bölgesel ulaşım merkezi."
    ]
  },
  "Erzurum": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "Doğu Anadolu Geçiş ve Demiryolu Merkezi",
    signature: "Erzurum, Doğu Anadolu'da karayolu-demiryolu bağlantısı ve havayolu ulaşımıyla öne çıkar.",
    factor: "Doğu-Batı geçiş konumu, yükselti, iklim ve uzaklık koşulları",
    sectorAnswer: "Geleneksel demiryolu, karayolu ve havayolu bağlantısı",
    features: [
      "Doğu Anadolu'da ulaşım yer şekilleri ve iklimden güçlü etkilenir.",
      "Sivas-Erzurum-Kars hattı geleneksel demiryolu olarak düşünülür; YHT değildir.",
      "Havayolu, uzaklık ve kış koşulları nedeniyle stratejik önem taşır.",
      "KPSS ipucu: Erzurum = Doğu Anadolu geçiş merkezi + ulaşımda yer şekilleri etkisi."
    ]
  },
  "Kars": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Doğu Demiryolu Ucu ve Sınır Bağlantısı",
    signature: "Kars, doğu demiryolu bağlantısı ve sınır ulaşımıyla hatırlanır.",
    factor: "Sınır konumu, doğu-batı demiryolu hattı ve stratejik geçiş",
    sectorAnswer: "Geleneksel demiryolu ve karayolu bağlantısı",
    features: [
      "Sivas-Erzurum-Kars hattının doğudaki önemli duraklarındandır.",
      "Kars-Tiflis-Bakü bağlantısı sınır ve dış ticaret açısından önemlidir.",
      "Doğu Anadolu'da yer şekilleri ulaşım maliyetini artırır.",
      "KPSS ipucu: Kars = doğu demiryolu bağlantısı + sınır konumu."
    ]
  },
  "Zonguldak": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Taş Kömürü - Demir Çelik - Liman Bağlantısı",
    signature: "Zonguldak, Irmak-Karabük-Zonguldak demiryolu ile taş kömürü, liman ve demir-çelik bağlantısı açısından önemlidir.",
    factor: "Taş kömürü, liman, ağır sanayi ve maden taşımacılığı",
    sectorAnswer: "Geleneksel demiryolu ve karayolu bağlantısı",
    features: [
      "Irmak-Karabük-Zonguldak hattı maden-sanayi-liman ilişkisini gösterir.",
      "Ağır ve hacimli yük taşımacılığında demiryolu avantajlıdır.",
      "Zonguldak limanı ve taş kömürü havzası ulaşım coğrafyasında önemlidir.",
      "KPSS ipucu: Zonguldak = taş kömürü + demiryolu + liman-sanayi bağlantısı."
    ]
  },
  "Karabük": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Demir-Çelik ve Demiryolu Bağlantısı",
    signature: "Karabük, Zonguldak taş kömürü ve demir-çelik sanayisiyle bağlantılı demiryolu hattında öne çıkar.",
    factor: "Ağır sanayi, maden taşımacılığı ve Zonguldak bağlantısı",
    sectorAnswer: "Geleneksel demiryolu ve karayolu bağlantısı",
    features: [
      "Irmak-Karabük-Zonguldak hattının önemli sanayi durağıdır.",
      "Demir-çelik sanayisi ağır yük taşımacılığı gerektirir.",
      "Zonguldak taş kömürü ile sanayi bağlantısı KPSS için önemlidir.",
      "KPSS ipucu: Karabük = demir-çelik + demiryolu."
    ]
  },
  "Elazığ": {
    types: ["Demiryolu", "Karayolu"], emoji: "🚆🛣️",
    type: "Doğu ve Güneydoğu Demiryolu Geçişi",
    signature: "Elazığ, Malatya'dan Tatvan ve Diyarbakır yönlerine ayrılan geleneksel demiryolu geçişinde yer alır.",
    factor: "Doğu Anadolu geçiş konumu ve bölgesel bağlantılar",
    sectorAnswer: "Geleneksel demiryolu ve karayolu bağlantısı",
    features: [
      "Sivas-Malatya-Elazığ-Tatvan hattı Van Gölü bağlantısına gider.",
      "Elazığ-Diyarbakır bağlantısı Güneydoğu'ya geçiş sağlar.",
      "Doğu Anadolu'da yer şekilleri ulaşım maliyetini artırır.",
      "KPSS ipucu: Elazığ = Tatvan/Van Gölü ve Diyarbakır yönlerine ayrım noktası."
    ]
  },
  "Tatvan": {
    types: ["Demiryolu"], emoji: "🚆",
    type: "Van Gölü Tren Feribotu Bağlantısı",
    signature: "Tatvan, demiryolunun Van Gölü kıyısına ulaştığı ve Van'a tren feribotuyla bağlandığı noktadır.",
    factor: "Van Gölü engeli, feribot bağlantısı ve İran yönlü demiryolu ulaşımı",
    sectorAnswer: "Demiryolu + tren feribotu bağlantısı",
    features: [
      "Demiryolu kara üzerinden doğrudan Van'a uzanmaz; Tatvan'a kadar gelir.",
      "Tatvan-Van arasında Van Gölü üzerinden tren feribotu bağlantısı kurulur.",
      "Bu bilgi KPSS'de ayırt edici bir ulaşım-coğrafya ayrıntısıdır.",
      "KPSS ipucu: Tatvan-Van = demiryolu + feribot."
    ]
  },
  "Van": {
    types: ["Demiryolu", "Havayolu", "Karayolu"], emoji: "🚆✈️🛣️",
    type: "Van Gölü Feribotu ve Doğu Anadolu Hava Ulaşımı",
    signature: "Van, demiryolunda Tatvan-Van tren feribotu ve havayolunda Doğu Anadolu bölgesel merkezi olarak hatırlanır.",
    factor: "Uzaklık, dağlık yapı, Van Gölü engeli ve bölgesel merkezlik",
    sectorAnswer: "Havayolu, karayolu ve tren feribotu bağlantısı",
    features: [
      "Demiryolu Van'a kara üzerinden doğrudan ulaşmaz; Tatvan-Van Gölü feribot bağlantısı kullanılır.",
      "Doğu Anadolu'da uzaklık ve yer şekilleri havayolunun önemini artırır.",
      "Van Gölü çevresi ve sınır bağlantıları ulaşımda etkilidir.",
      "KPSS ipucu: Van = Tatvan-Van feribotu + Doğu Anadolu havayolu."
    ]
  },
  "Muğla": {
    types: ["Havayolu", "Karayolu"], emoji: "✈️🛣️",
    type: "Turizm ve İki Uluslararası Havalimanı",
    signature: "Muğla, turizm potansiyeli nedeniyle Dalaman ve Milas-Bodrum havalimanlarıyla ayırt edici bir ildir.",
    factor: "Turizm, kıyı konumu ve uluslararası yolcu hareketi",
    sectorAnswer: "Havayolu ve karayolu ulaşımı",
    features: [
      "Dalaman ve Milas-Bodrum havalimanları Muğla'nın turizm ulaşımını güçlendirir.",
      "İstanbul dışında iki aktif uluslararası havalimanıyla KPSS tuzağı oluşturabilecek illerdendir.",
      "Kıyı turizmi ve uluslararası yolcu trafiği etkilidir.",
      "KPSS ipucu: Muğla = turizm + Dalaman + Milas-Bodrum."
    ]
  }
};

Object.assign(kpssUlasimData, {
  "Dalaman": {
    types: ["Havayolu"], emoji: "✈️",
    type: "Muğla / Turizm Havalimanı",
    signature: "Dalaman Havalimanı, Muğla'nın özellikle güneybatı kıyıları ve turizm merkezleri için önemli hava ulaşım kapısıdır.",
    factor: "Turizm, kıyı konumu ve uluslararası yolcu hareketi",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Muğla'da Dalaman ve Milas-Bodrum olmak üzere iki önemli havalimanı bulunur.",
      "Dalaman; Fethiye, Marmaris ve çevresindeki turizm hareketlerini destekler.",
      "Kıyı turizmi ve uluslararası yolcu talebi havayolu ulaşımını güçlendirir.",
      "KPSS ipucu: Muğla = iki havalimanı tuzağı; Dalaman + Milas-Bodrum."
    ]
  },
  "Milas-Bodrum": {
    types: ["Havayolu"], emoji: "✈️",
    type: "Muğla / Turizm Havalimanı",
    signature: "Milas-Bodrum Havalimanı, Bodrum ve çevresindeki yoğun turizm hareketine hizmet eden önemli hava ulaşım merkezidir.",
    factor: "Turizm, kıyı konumu ve uluslararası yolcu hareketi",
    sectorAnswer: "Havayolu ulaşımı",
    features: [
      "Milas-Bodrum Havalimanı, Muğla'nın ikinci güçlü hava ulaşım noktasıdır.",
      "Bodrum turizmi ve yaz sezonundaki uluslararası yolcu hareketiyle öne çıkar.",
      "Muğla'da iki havalimanı olması turizm-ulaşım ilişkisini gösterir.",
      "KPSS ipucu: Muğla'da tek ikon yok; Dalaman ve Milas-Bodrum birlikte hatırlanır."
    ]
  }
});

const kpssUlasimLineData = {};

const ULASIM_ROUTE_KPSS_NOTES = {
  "karayolu-ana-transit": "Türkiye'nin batı-doğu ve kuzey-güney transit hareketini birleştiren ana karayolu omurgasıdır; Ankara'dan güneye inişte Aksaray-Niğde hattı vurgulanır.",
  "karayolu-kirklareli-tali": "Kırklareli ana O-3 koridoru üzerinde değil, Trakya'da ana hattan kuzeye ayrılan tali bağlantı olarak düşünülür.",
  "karayolu-kirsehir-nevsehir-tali": "Kırşehir-Nevşehir hattı ana otoyol omurgası değil, Aksaray çevresinden ayrılan bölgesel/tali bağlantı olarak gösterilir.",
  "karayolu-marmara-ege": "Marmara'yı Ege'ye bağlayan İstanbul-İzmir otoyolu aksını temsil eder; Osmangazi Köprüsü ve lojistik süreyi kısaltma mantığıyla hatırlanır.",
  "karayolu-canakkale-balikesir": "Marmara Ringi ve 1915 Çanakkale Köprüsü bağlantısını temsil eder; Trakya'yı Güney Marmara ve Ege'ye alternatif güzergâhla bağlar.",
  "karayolu-akdeniz-baglanti": "İç Anadolu'yu Çukurova, Mersin Limanı, Adana ve Hatay'a bağlayan Akdeniz geçiş koridorunu temsil eder.",
  "yht-istanbul-ankara": "Türkiye'nin en kritik YHT omurgalarından biridir; İstanbul, Eskişehir ve Ankara arasındaki yolcu hareketini güçlendirir.",
  "yht-ankara-konya-karaman": "Ankara-Konya YHT omurgasının güneye Karaman'a uzanan güncel demiryolu bağlantısını temsil eder.",
  "yht-ankara-sivas": "Ankara-Sivas YHT hattı Kayseri'den değil Kırıkkale-Yozgat-Sivas doğrultusundan geçer; KPSS'de sık karıştırılır.",
  "demiryolu-ankara-kayseri-sivas": "Kayseri, Ankara-Sivas geleneksel demiryolunda önemlidir; ancak YHT güzergâhı ile karıştırılmamalıdır.",
  "demiryolu-izmir-aydin-denizli-afyon": "İzmir-Aydın hattı Türkiye'nin ilk demiryolu bilgisini ve Ege'de liman-hinterland ilişkisini anlatır.",
  "demiryolu-izmir-manisa-afyon": "Ege'nin iç kesimlere açılan geleneksel demiryolu bağlantısını ve Afyon kavşak rolünü gösterir.",
  "demiryolu-mersin-adana-gaziantep": "Mersin Limanı, Çukurova ve Gaziantep sanayi koridoru arasındaki liman-sanayi-yük taşımacılığı bağlantısını temsil eder.",
  "demiryolu-zonguldak-karabuk": "Irmak-Karabük-Zonguldak hattı taş kömürü, demir-çelik ve liman-sanayi bağlantısı açısından KPSS'de önemlidir.",
  "demiryolu-samsun-sivas": "Karadeniz kıyısını iç kesimlere bağlayan Samsun-Sivas hattı, liman-hinterland ilişkisini gösterir.",
  "demiryolu-dogu-ekspresi": "Sivas-Erzincan-Erzurum-Kars hattı geleneksel demiryoludur; Doğu Anadolu'da yer şekilleri ve iklim etkisini gösterir.",
  "demiryolu-tatvan": "Sivas-Malatya-Elazığ-Tatvan hattı Van Gölü tren feribotu bağlantısına ulaşan geleneksel demiryolu aksıdır.",
  "demiryolu-diyarbakir": "Malatya-Elazığ-Diyarbakır hattı Doğu Anadolu ile Güneydoğu Anadolu arasındaki geleneksel demiryolu bağlantısını temsil eder.",
  "demiryolu-tatvan-van-feribot": "Tatvan-Van arasında kara demiryolu yerine Van Gölü üzerinden tren feribotu kullanılması KPSS için ayırt edici bilgidir."
};

const ULASIM_ROUTE_DISPLAY_NAMES = {
  "karayolu-marmara-ege": "İstanbul-İzmir Otoyolu",
  "karayolu-canakkale-balikesir": "Marmara Ringi / 1915 Çanakkale Köprüsü Bağlantısı",
  "karayolu-ana-transit": "Edirne-İstanbul-Ankara-Aksaray-Niğde-Çukurova Ana Koridoru",
  "yht-ankara-sivas": "Ankara-Sivas YHT",
  "yht-istanbul-ankara": "İstanbul-Ankara YHT",
  "yht-ankara-konya-karaman": "Ankara-Konya-Karaman YHT",
  "demiryolu-tatvan-van-feribot": "Tatvan-Van Tren Feribotu",
  "demiryolu-zonguldak-karabuk": "Irmak-Karabük-Zonguldak Demiryolu",
  "demiryolu-izmir-aydin-denizli-afyon": "İzmir-Aydın-Denizli-Afyon Demiryolu",
  "demiryolu-mersin-adana-gaziantep": "Mersin-Adana-Gaziantep Demiryolu"
};

function ulasimSegmentKey(route, fromCity, toCity) {
  return `${fromCity} - ${toCity} ${route.type === "Demiryolu" ? (route.railKind === "YHT" ? "YHT" : route.railKind === "Feribot" ? "Tren Feribotu" : "Demiryolu") : "Karayolu"}`;
}

function getUlasimRouteDisplayName(route) {
  return ULASIM_ROUTE_DISPLAY_NAMES[route.id] || route.label;
}

function getUlasimRouteModeText(route) {
  if (route.type === "Demiryolu") {
    if (route.railKind === "YHT") return "Yüksek Hızlı Tren (YHT)";
    if (route.railKind === "Feribot") return "Tren feribotu bağlantısı";
    return "Geleneksel demiryolu";
  }
  return route.dash ? "Tali/yardımcı karayolu bağlantısı" : "Ana karayolu/otoyol koridoru";
}

function getUlasimRouteQuestionPool(route, key, fromCity, toCity) {
  const displayName = getUlasimRouteDisplayName(route);
  const routeChoices = uniqueUlasimValues(ULASIM_ROUTES.map(r => getUlasimRouteDisplayName(r)));
  const cityPath = route.cities.join(" → ");
  const modeText = getUlasimRouteModeText(route);
  const note = ULASIM_ROUTE_KPSS_NOTES[route.id] || "Ulaşım hatlarında yer şekilleri, ekonomik merkezler ve liman-hinterland ilişkisi birlikte düşünülür.";

  const questions = [
    {
      question: `${fromCity} - ${toCity} çizgisi hangi ulaşım hattı/koridoru üzerinde gösterilmiştir?`,
      answer: displayName,
      choices: makeUlasimChoices(displayName, routeChoices, key + "-route")
    },
    {
      question: `${fromCity} - ${toCity} bağlantısı haritada hangi ulaşım türünü temsil eder?`,
      answer: modeText,
      choices: makeUlasimChoices(modeText, ["Ana karayolu/otoyol koridoru", "Tali/yardımcı karayolu bağlantısı", "Yüksek Hızlı Tren (YHT)", "Geleneksel demiryolu", "Tren feribotu bağlantısı"], key + "-mode")
    },
    {
      question: `${displayName} için haritada verilen ana güzergâh aşağıdakilerden hangisidir?`,
      answer: cityPath,
      choices: makeUlasimChoices(cityPath, ULASIM_ROUTES.map(r => r.cities.join(" → ")), key + "-path")
    },
    {
      question: `${fromCity} - ${toCity} hattının KPSS açısından en doğru yorumu aşağıdakilerden hangisidir?`,
      answer: note,
      choices: makeUlasimChoices(note, Object.values(ULASIM_ROUTE_KPSS_NOTES), key + "-note")
    },
    {
      question: `Haritada ${fromCity} ile ${toCity} arasındaki görünmez tıklama çizgisine basıldığında hangi bilgi kartı açılmalıdır?`,
      answer: key,
      choices: makeUlasimChoices(key, Object.keys(kpssUlasimLineData).length ? Object.keys(kpssUlasimLineData) : [key, "Karayolu Ulaşımı", "Demiryolu Ulaşımı", "Havayolu Ulaşımı"], key + "-key")
    }
  ];

  if (route.id === "karayolu-marmara-ege") {
    questions[0] = { question: "Marmara ile Ege'yi bağlayan en önemli otoyol hangisidir?", answer: "İstanbul-İzmir Otoyolu", choices: ["Ankara-Niğde", "İstanbul-İzmir Otoyolu", "Kuzey Marmara", "TEM"] };
    questions[1] = { question: "İzmit Körfezi'ni Osmangazi Köprüsü ile geçen otoyol aksı hangisidir?", answer: "İstanbul-İzmir Otoyolu", choices: ["Kuzey Marmara", "İstanbul-İzmir Otoyolu", "Ankara-Niğde", "İzmir-Aydın"] };
    questions[3] = { question: "İstanbul-İzmir otoyolunun temel ulaşım-coğrafya amacı nedir?", answer: "Lojistik maliyetini ve süresini düşürmek", choices: ["Turizmi bitirmek", "Lojistik maliyetini ve süresini düşürmek", "Tarım alanlarını genişletmek", "Deniz trafiğini artırmak"] };
  }
  if (route.id === "karayolu-canakkale-balikesir") {
    questions[0] = { question: "Marmara Ringi'ni tamamlayan yeni karayolu/boğaz geçişi hangi hatla ilişkilidir?", answer: "1915 Çanakkale Köprüsü hattı", choices: ["TEM", "D-100", "1915 Çanakkale Köprüsü hattı", "Ankara-Niğde"] };
  }
  if (route.id === "yht-ankara-sivas") {
    questions[0] = { question: "Ankara-Sivas YHT hattı hangi il üzerinden geçer?", answer: "Yozgat", choices: ["Kayseri", "Yozgat", "Çorum", "Nevşehir"] };
    questions[1] = { question: "YHT hatlarının geleneksel demiryolundan temel farkı nedir?", answer: "Yüksek hız ve özel hat teknolojisi", choices: ["Daha ucuz olması", "Yüksek hız ve özel hat teknolojisi", "Sadece yük taşıması", "Buharlı olması"] };
  }
  if (route.id === "demiryolu-tatvan-van-feribot") {
    questions[0] = { question: "Tatvan-Van arasında tren feribotu kullanılmasının temel nedeni nedir?", answer: "Van Gölü'nün oluşturduğu doğal engel", choices: ["Van Gölü'nün oluşturduğu doğal engel", "Gölün sığ olması", "Turizm amaçlı olması", "Karayolunun yasak olması"] };
  }
  if (route.id === "demiryolu-zonguldak-karabuk") {
    questions[0] = { question: "Zonguldak-Karabük-Irmak hattının temel işlevi nedir?", answer: "Ağır sanayi ve kömür/demir taşımacılığı", choices: ["Sadece turizm", "Ağır sanayi ve kömür/demir taşımacılığı", "YHT yolcu taşımacılığı", "Havayolu aktarması"] };
  }

  return questions;
}

function buildUlasimLineData() {
  Object.keys(kpssUlasimLineData).forEach(k => delete kpssUlasimLineData[k]);
  ULASIM_ROUTES.forEach(route => {
    for (let i = 0; i < route.cities.length - 1; i++) {
      const fromCity = route.cities[i];
      const toCity = route.cities[i + 1];
      const key = ulasimSegmentKey(route, fromCity, toCity);
      const displayName = getUlasimRouteDisplayName(route);
      const modeText = getUlasimRouteModeText(route);
      const note = ULASIM_ROUTE_KPSS_NOTES[route.id] || "Ulaşım hatlarında yer şekilleri, ekonomik merkezler ve liman-hinterland ilişkisi birlikte düşünülür.";
      kpssUlasimLineData[key] = {
        types: [route.type],
        emoji: route.type === "Demiryolu" ? "🚆" : "🛣️",
        type: `${displayName} / ${modeText}`,
        signature: `${fromCity} - ${toCity} çizgisi, ${displayName} üzerinde yer alan ${modeText.toLowerCase()} bağlantısını temsil eder.`,
        factor: route.type === "Demiryolu" ? "Yer şekilleri, sanayi merkezleri, liman bağlantıları ve maden-taşımacılık ihtiyacı" : "Kapıdan kapıya ulaşım sağlaması, esnek güzergâh ve yaygın yol ağı",
        sectorAnswer: modeText,
        routeId: route.id,
        features: [
          `${fromCity} ile ${toCity} arasındaki çizgi, ${displayName} hattının parçasıdır.`,
          `Haritadaki güzergâh: ${route.cities.join(" → ")}.`,
          `${modeText} olarak okunmalıdır; ana hat, tali hat, YHT ve geleneksel demiryolu ayrımı KPSS'de önemlidir.`,
          `KPSS ipucu: ${note}`
        ],
        questions: getUlasimRouteQuestionPool(route, key, fromCity, toCity)
      };
    }
  });
}

buildUlasimLineData();

window.kpssUlasimData = kpssUlasimData;
window.kpssUlasimConceptData = kpssUlasimConceptData;
window.kpssUlasimLineData = kpssUlasimLineData;

function ulasimSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function ulasimProjectCity(cityName) {
  const coords = ULASIM_CITY_COORDS[cityName];
  if (!coords) return null;
  if (typeof project === "function") return project(coords[0], coords[1]);
  return null;
}

function ulasimFilterMatches(types) {
  const active = window.activeUlasimFilter || "Tümü";
  return active === "Tümü" || (types || []).includes(active);
}

function clearUlasim() {
  const layer = document.getElementById("ulasimLayer");
  if (layer) layer.innerHTML = "";

  const tabs = document.querySelector(".ulasim-filters");
  if (tabs) tabs.remove();

  document.querySelectorAll(".province").forEach(p => {
    p.style.fill = "";
    p.style.stroke = "";
    p.style.strokeWidth = "";
    p.style.opacity = "";
    p.style.pointerEvents = "";
    p.style.cursor = "";
  });

  const climateLayer = document.getElementById("climateLayer");
  if (climateLayer && window.activeTopic === "İklim") climateLayer.style.display = "";

  const svg = document.getElementById("turkeySvg");
  if (svg) svg.querySelectorAll("text.seaSvg").forEach(t => t.style.display = "");
}
window.clearUlasim = clearUlasim;

function initUlasimMenu() {
  const mapBox = document.querySelector(".turkeyMap");
  if (!mapBox) return;

  let tabs = mapBox.querySelector(".ulasim-filters");
  if (!tabs) {
    tabs = document.createElement("div");
    tabs.className = "ulasim-filters";
    tabs.style.display = "flex";
    tabs.style.justifyContent = "center";
    tabs.style.flexWrap = "wrap";
    tabs.style.marginTop = "20px";
    tabs.style.marginBottom = "8px";
    tabs.style.position = "relative";
    tabs.style.top = "34px";
    tabs.style.zIndex = "55";
    tabs.style.width = "100%";
    mapBox.appendChild(tabs);
  }

  const active = window.activeUlasimFilter || "Tümü";
  const btnStyle = "padding: 5px 11px; font-size: 10.5px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.92); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";

  tabs.innerHTML = ULASIM_FILTERS.map(([key, label, color]) => `
    <button data-filter="${key}" style="${btnStyle} background: ${active === key ? color : '#9ca3af'}; transform: ${active === key ? 'scale(1.06)' : 'scale(1)'}; opacity: ${active === key ? '1' : '0.88'};">${label}</button>
  `).join("");

  tabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      window.activeUlasimFilter = e.currentTarget.dataset.filter;
      initUlasimMenu();
      renderUlasimLayer();
      const conceptKey = window.activeUlasimFilter === "Tümü" ? "Karayolu Ulaşımı" : `${window.activeUlasimFilter} Ulaşımı`;
      if (typeof showUlasimCard === "function") showUlasimCard(conceptKey);
    });
  });
}
window.initUlasimMenu = initUlasimMenu;

function applyUlasimProvinceColors() {
  const active = window.activeUlasimFilter || "Tümü";
  document.querySelectorAll(".province").forEach(path => {
    const name = path.dataset.name;
    const info = kpssUlasimData[name];
    const matches = info && ulasimFilterMatches(info.types);

    path.style.pointerEvents = "auto";
    path.style.cursor = info ? "pointer" : "default";

    if (!info) {
      path.style.fill = "#f8fafc";
      path.style.opacity = active === "Tümü" ? "0.74" : "0.26";
      path.style.stroke = "#cbd5e1";
      path.style.strokeWidth = "1";
      return;
    }

    const dominant = active !== "Tümü" && (info.types || []).includes(active) ? active : (info.types || ["Karayolu"])[0];
    path.style.fill = matches ? (ULASIM_TYPE_COLORS[dominant] || "#94a3b8") : "#e2e8f0";
    path.style.opacity = matches ? "0.30" : "0.16";
    path.style.stroke = matches ? "#ffffff" : "#cbd5e1";
    path.style.strokeWidth = matches ? "1.5" : "1";
  });
}

function ulasimRoutePath(route) {
  const points = route.cities.map(ulasimProjectCity).filter(Boolean);
  if (points.length < 2) return "";
  return points.map((p, index) => `${index === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
}

function getRouteVisual(route) {
  if (route.type === "Demiryolu") {
    const style = ULASIM_RAIL_STYLE[route.railKind || "Geleneksel"] || ULASIM_RAIL_STYLE.Geleneksel;
    return { color: style.color, width: route.width || style.width, dash: route.dash !== undefined ? route.dash : style.dash };
  }
  return {
    color: route.color || ULASIM_TYPE_COLORS[route.type] || "#111827",
    width: route.width || 4,
    dash: route.dash || ""
  };
}

function ulasimSegmentPath(fromCity, toCity) {
  const p1 = ulasimProjectCity(fromCity);
  const p2 = ulasimProjectCity(toCity);
  if (!p1 || !p2) return "";
  return `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
}

function drawUlasimRouteSegment(layer, route, fromCity, toCity) {
  const d = ulasimSegmentPath(fromCity, toCity);
  if (!d) return;
  const visual = getRouteVisual(route);
  const key = ulasimSegmentKey(route, fromCity, toCity);

  const path = ulasimSvg("path", {
    d, fill: "none", stroke: visual.color, "stroke-width": visual.width,
    "stroke-linecap": "round", "stroke-linejoin": "round",
    "stroke-opacity": route.type === "Demiryolu" ? "0.96" : "0.90"
  });
  if (visual.dash) path.setAttribute("stroke-dasharray", visual.dash);
  path.style.pointerEvents = "none";
  layer.appendChild(path);

  const hit = ulasimSvg("path", {
    d, fill: "none", stroke: "transparent", "stroke-width": Math.max(26, (visual.width || 4) + 18),
    "stroke-linecap": "round", "stroke-linejoin": "round"
  });
  hit.style.cursor = "pointer";
  hit.style.pointerEvents = "stroke";
  hit.addEventListener("click", (e) => {
    e.stopPropagation();
    if (kpssUlasimLineData[key]) showUlasimCard(key);
    else showUlasimCard(`${route.type} Ulaşımı`);
  });
  layer.appendChild(hit);
}

function drawUlasimRoute(layer, route) {
  if (!ulasimFilterMatches([route.type])) return;
  for (let i = 0; i < route.cities.length - 1; i++) {
    drawUlasimRouteSegment(layer, route, route.cities[i], route.cities[i + 1]);
  }
}
function getNodeLabelOffset(cityName, airport) {
  const custom = {
    "İstanbul": airport ? [8, 16, 0] : [8, -10, 0],
    "Kocaeli": [8, -10, 0],
    "Sakarya": [8, -10, 0],
    "Düzce": [8, -10, 0],
    "Bolu": [8, -10, 0],
    "Kırklareli": [8, -9, -24],
    "Tekirdağ": [8, 14, 0],
    "Çanakkale": [-36, -2, -35],
    "Balıkesir": [8, 14, 0],
    "İzmir": [-25, 4, 0],
    "Aydın": [8, 14, 0],
    "Denizli": [8, 14, 0],
    "Ankara": [8, -10, 0],
    "Aksaray": [-38, 3, 0],
    "Kırşehir": [8, -8, -20],
    "Nevşehir": [8, 13, 0],
    "Niğde": [-30, 4, 0],
    "Konya": [7, 14, 0],
    "Karaman": [7, 14, 0],
    "Mersin": [-35, 7, 0],
    "Çukurova": [7, 16, 0],
    "Adana": [7, -10, 0],
    "Osmaniye": [7, -10, 0],
    "Gaziantep": [7, -10, 0],
    "Şanlıurfa": [7, -10, 0],
    "Hatay": [-26, 9, 0],
    "Ordu-Giresun": [7, 15, 0],
    "Rize-Artvin": [7, 15, 0],
    "Tatvan": [-34, 4, 0],
    "Van": [8, 14, 0],
    "Zonguldak": [7, -9, 0],
    "Karabük": [7, 14, 0],
    "Dalaman": [7, 14, 0],
    "Milas-Bodrum": [7, -9, 0]
  };
  return custom[cityName] || [airport ? 7 : 7, airport ? 13 : -7, 0];
}

function drawUlasimNode(layer, cityName, types, options = {}) {
  if (!ulasimFilterMatches(types)) return;
  const p = ulasimProjectCity(cityName);
  if (!p) return;
  const [x, y] = p;
  const dominant = (window.activeUlasimFilter !== "Tümü" && types.includes(window.activeUlasimFilter))
    ? window.activeUlasimFilter
    : (types[0] || "Karayolu");
  const color = options.color || ULASIM_TYPE_COLORS[dominant] || "#111827";

  const g = ulasimSvg("g");
  g.style.cursor = "pointer";

  const hit = ulasimSvg("circle", { cx: x, cy: y, r: options.airport ? 18 : 13, fill: "transparent" });
  g.appendChild(hit);

  if (options.airport) {
    const halo = ulasimSvg("circle", { cx: x, cy: y, r: 9, fill: "rgba(255,255,255,0.88)", stroke: color, "stroke-width": 1.1 });
    halo.style.pointerEvents = "none";
    g.appendChild(halo);
    const emoji = ulasimSvg("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 900, textContent: "✈️" });
    emoji.style.pointerEvents = "none";
    g.appendChild(emoji);
  } else {
    const dotColor = options.dotColor || (dominant === "Demiryolu" ? "#f97316" : "#ef4444");
    const dot = ulasimSvg("circle", { cx: x, cy: y, r: options.small ? 3.2 : 4.1, fill: dotColor, stroke: "#ffffff", "stroke-width": 1.3 });
    dot.style.pointerEvents = "none";
    g.appendChild(dot);
  }

  const [dx, dy, rotate] = getNodeLabelOffset(cityName, options.airport);
  const label = ulasimSvg("text", {
    x: x + (options.dx ?? dx), y: y + (options.dy ?? dy), fill: "#0f172a", "font-size": options.airport ? 7.3 : 7.1,
    "font-weight": 900, textContent: cityName
  });
  const labelRotate = options.rotate ?? rotate;
  if (labelRotate) label.setAttribute("transform", `rotate(${labelRotate} ${x + (options.dx ?? dx)} ${y + (options.dy ?? dy)})`);
  label.style.textShadow = "0 0 4px #fff, 0 0 4px #fff, 0 0 5px #fff";
  label.style.pointerEvents = "none";
  g.appendChild(label);

  g.addEventListener("click", (e) => {
    e.stopPropagation();
    if (kpssUlasimData[cityName]) showUlasimCard(cityName);
    else showUlasimCard(`${dominant} Ulaşımı`);
  });
  layer.appendChild(g);
}

function appendUlasimLegend(layer) {
  const x = 700, y = 350;
  const box = ulasimSvg("g");
  box.setAttribute("transform", `translate(${x} ${y})`);
  box.style.pointerEvents = "none";

  box.appendChild(ulasimSvg("rect", {
    x: 0, y: 0, width: 250, height: 126, rx: 16,
    fill: "rgba(255,255,255,0.92)", stroke: "rgba(17,24,39,0.12)", "stroke-width": 1.2
  }));
  box.appendChild(ulasimSvg("text", { x: 14, y: 22, fill: "#111827", "font-size": 13, "font-weight": 900, textContent: "Ulaşım Katmanı" }));

  const rows = [
    ["🛣️ Ana/tali karayolu", ULASIM_TYPE_COLORS["Karayolu"], "", 4],
    ["🚄 YHT", ULASIM_RAIL_STYLE.YHT.color, "", 4],
    ["🚆 Geleneksel demiryolu", ULASIM_RAIL_STYLE.Geleneksel.color, ULASIM_RAIL_STYLE.Geleneksel.dash, 3],
    ["⛴️ Tatvan-Van feribot", ULASIM_RAIL_STYLE.Feribot.color, ULASIM_RAIL_STYLE.Feribot.dash, 3],
    ["✈️ Havalimanı merkezi", ULASIM_TYPE_COLORS["Havayolu"], "", 0]
  ];

  rows.forEach((row, idx) => {
    const rowY = 44 + idx * 18;
    if (row[3] !== 0) {
      box.appendChild(ulasimSvg("line", {
        x1: 16, y1: rowY - 4, x2: 42, y2: rowY - 4, stroke: row[1], "stroke-width": row[3],
        "stroke-linecap": "round", "stroke-dasharray": row[2]
      }));
    }
    if (idx === 4) box.appendChild(ulasimSvg("text", { x: 19, y: rowY, "font-size": 13, textContent: "✈️" }));
    box.appendChild(ulasimSvg("text", { x: 52, y: rowY, fill: "#1f2937", "font-size": 10.2, "font-weight": 800, textContent: row[0] }));
  });
  layer.appendChild(box);
}

function renderUlasimLayer() {
  const mapGroup = document.getElementById("mapGroup");
  if (!mapGroup) return;

  let layer = document.getElementById("ulasimLayer");
  if (!layer) {
    layer = ulasimSvg("g", { id: "ulasimLayer" });
    mapGroup.appendChild(layer);
  }
  layer.innerHTML = "";

  const climateLayer = document.getElementById("climateLayer");
  if (climateLayer) climateLayer.style.display = "none";

  mapGroup.querySelectorAll("text.seaSvg").forEach(t => t.style.display = "");

  const selectedCityLayer = document.getElementById("selectedCityLayer");
  if (selectedCityLayer) selectedCityLayer.innerHTML = "";

  applyUlasimProvinceColors();

  ULASIM_ROUTES.forEach(route => drawUlasimRoute(layer, route));

  const active = window.activeUlasimFilter || "Tümü";

  const roadNodeSet = new Set();
  ULASIM_ROUTES.filter(r => r.type === "Karayolu").forEach(route => route.cities.forEach(city => roadNodeSet.add(city)));
  if (active === "Tümü" || active === "Karayolu") {
    roadNodeSet.forEach(city => drawUlasimNode(layer, city, ["Karayolu"], { small: ["Kırşehir", "Nevşehir", "Kırklareli"].includes(city) }));
  }

  const railNodeSet = new Set();
  ULASIM_ROUTES.filter(r => r.type === "Demiryolu").forEach(route => route.cities.forEach(city => railNodeSet.add(city)));
  if (active === "Demiryolu") {
    railNodeSet.forEach(city => drawUlasimNode(layer, city, ["Demiryolu"], { dotColor: "#f97316" }));
  }

  if (active === "Tümü" || active === "Havayolu") {
    ULASIM_AIRPORTS.forEach(city => drawUlasimNode(layer, city, ["Havayolu"], { airport: true }));
  }

  appendUlasimLegend(layer);
}
window.renderUlasimLayer = renderUlasimLayer;

function hashUlasimText(text) {
  let h = 0;
  String(text).split("").forEach(ch => { h = ((h << 5) - h) + ch.charCodeAt(0); h |= 0; });
  return Math.abs(h);
}

function uniqueUlasimValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function makeUlasimChoices(correct, pool, seed) {
  const wrongs = uniqueUlasimValues(pool).filter(v => v !== correct)
    .sort((a, b) => hashUlasimText(seed + a) - hashUlasimText(seed + b))
    .slice(0, 3);
  return uniqueUlasimValues([correct, ...wrongs])
    .sort((a, b) => hashUlasimText(seed + "|" + a) - hashUlasimText(seed + "|" + b));
}

const ULASIM_FACTOR_OPTIONS = [
  "Kapıdan kapıya ulaşım sağlaması, esnek güzergâh ve yaygın yol ağı",
  "Yer şekilleri, sanayi merkezleri, liman bağlantıları ve maden-taşımacılık ihtiyacı",
  "Büyükşehir fonksiyonları, turizm, ticaret ve uzun mesafe yolculuk ihtiyacı",
  "Kıtalararası konum, yoğun nüfus, sanayi, ticaret ve liman-havalimanı bağlantıları",
  "Marmara konumu, limanlar, sanayi ve ana karayolu-demiryolu koridoru",
  "Merkezi konum, başkent fonksiyonu, idari-ticari hareketlilik ve YHT bağlantıları",
  "Geniş hinterland, liman, sanayi, ticaret ve turizm bağlantıları",
  "Turizm, kıyı konumu ve uluslararası yolcu hareketi",
  "Doğu-Batı bağlantısı ve iç kesim geçiş konumu",
  "Liman, Canik Dağlarının görece alçaklığı ve Samsun-Sivas bağlantısı",
  "Karadeniz kıyısında yer darlığı, dağlık yapı ve bölgesel ulaşım ihtiyacı",
  "Van Gölü engeli, feribot bağlantısı ve İran yönlü demiryolu ulaşımı",
  "Ankara-Sivas hızlı demiryolu güzergâhı",
  "İç Anadolu'da kuzey-güney transit geçiş konumu"
];

function getUlasimInfo(key) {
  return kpssUlasimData[key] || kpssUlasimConceptData[key] || kpssUlasimLineData[key] || null;
}

function getUlasimRecords() {
  return [
    ...Object.entries(kpssUlasimData),
    ...Object.entries(kpssUlasimConceptData),
    ...Object.entries(kpssUlasimLineData)
  ].map(([name, info]) => ({
    name,
    signature: info.signature,
    factor: info.factor,
    match: `${name} - ${info.type}`,
    sectorAnswer: info.sectorAnswer
  }));
}

function normalizeUlasimQuestions(list) {
  return (list || []).map(item => ({
    question: item.question || item.q,
    answer: item.answer || item.a,
    choices: item.choices || []
  })).filter(item => item.question && item.answer && item.choices.length);
}

function getUlasimQuestionsData(key) {
  const info = getUlasimInfo(key);
  if (!info) return [];
  if (info.questions && info.questions.length) return normalizeUlasimQuestions(info.questions);

  const records = getUlasimRecords();
  const names = records.map(r => r.name);
  const signatures = records.map(r => r.signature);
  const matches = records.map(r => r.match);
  const sectorAnswers = records.map(r => r.sectorAnswer);
  const matchAnswer = `${key} - ${info.type}`;

  return [
    {
      question: `${key} ulaşım coğrafyasıyla ilgili aşağıdaki yargılardan hangisi KPSS açısından en ayırt edici bilgidir?`,
      answer: info.signature,
      choices: makeUlasimChoices(info.signature, signatures, key + "-signature")
    },
    {
      question: `Aşağıdaki ulaşım merkezi-eşleştirme bilgilerinden hangisi doğrudur?`,
      answer: matchAnswer,
      choices: makeUlasimChoices(matchAnswer, matches, key + "-match")
    },
    {
      question: `${key} için ulaşımın gelişmesinde aşağıdaki faktörlerden hangisi daha belirleyicidir?`,
      answer: info.factor,
      choices: makeUlasimChoices(info.factor, ULASIM_FACTOR_OPTIONS, key + "-factor")
    },
    {
      question: `"${info.signature}" bilgisi aşağıdakilerden hangisiyle eşleştirilir?`,
      answer: key,
      choices: makeUlasimChoices(key, names, key + "-name")
    },
    {
      question: `${key} için KPSS'de birlikte hatırlanması gereken ulaşım türü aşağıdakilerden hangisidir?`,
      answer: info.sectorAnswer,
      choices: makeUlasimChoices(info.sectorAnswer, sectorAnswers, key + "-sector")
    }
  ];
}
window.getUlasimQuestionsData = getUlasimQuestionsData;

function setUlasimPremiumBlock(key, info, mode) {
  const premiumBlock = document.querySelector(".cityPremiumBlock");
  if (!premiumBlock) return;

  if (mode === "question") {
    premiumBlock.innerHTML = `
      <strong>📝 Ulaşım Soruları</strong>
      <p>Seçeneklerden birine dokun. Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır.</p>
    `;
    return;
  }

  const typeLabels = (info.types || []).map(t => `${ULASIM_TYPE_EMOJIS[t] || "🚚"} ${t}`).join("  ");
  const isLineCard = !!info.routeId;
  premiumBlock.innerHTML = `
    <strong>${isLineCard ? "🧭 Seçili Hat" : "🧭 Ulaşım Türleri"}</strong>
    <p>${typeLabels || "🛣️ Karayolu  🚆 Demiryolu  ✈️ Havayolu"}</p>
    <p><b>KPSS mantığı:</b> ${isLineCard ? "Çizgiye tıklayınca hattın adı, geçtiği güzergâh ve temsil ettiği ulaşım ilişkisi öğrenilir." : "Ulaşımda yer şekilleri, geçitler, liman-hinterland ilişkisi, sanayi, turizm ve güncel altyapı birlikte düşünülür."}</p>
  `;
}

function renderUlasimInfoSlide(key) {
  const info = getUlasimInfo(key);
  if (!info) return;

  const cityInfoCard = document.getElementById("cityInfoCard");
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");

  if (eyebrow) eyebrow.textContent = "🛣️ KPSS Ulaşım Coğrafyası";
  if (blockTitle) blockTitle.textContent = "🛣️ Ulaşım Bilgi Kartı";
  if (cityInfoTitle) cityInfoTitle.textContent = key;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "KPSS Ulaşım Merkezi";

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const swipeHint = document.createElement("div");
    swipeHint.className = "citySwipeHint";
    swipeHint.textContent = `${key} ulaşım soruları için kaydır 👉`;
    cityInfoFeatures.appendChild(swipeHint);

    (info.features || []).forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      cityInfoFeatures.appendChild(li);
    });
  }

  setUlasimPremiumBlock(key, info, "info");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}

function fallbackUlasimRenderQuestionBlock(box, q, questionsLength, questionIndex) {
  const progress = document.createElement("div");
  progress.className = "questionProgress";
  progress.textContent = `${questionIndex + 1} / ${questionsLength}`;
  box.appendChild(progress);

  const question = document.createElement("p");
  question.className = "questionText";
  question.textContent = q.question;
  box.appendChild(question);

  const answerElement = document.createElement("p");
  answerElement.className = "questionAnswer";

  q.choices.forEach((choice, index) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "questionChoice";
    row.textContent = `${String.fromCharCode(65 + index)}) ${choice}`;
    row.dataset.correct = choice === q.answer ? "true" : "false";
    row.addEventListener("click", () => {
      if (box.dataset.answered === "true") return;
      box.dataset.answered = "true";
      box.querySelectorAll(".questionChoice").forEach(option => {
        option.disabled = true;
        if (option.dataset.correct === "true") option.classList.add("correct");
      });
      if (row.dataset.correct === "true") {
        row.classList.add("selectedCorrect");
        answerElement.textContent = "Doğru!";
      } else {
        row.classList.add("wrong");
        answerElement.textContent = `Yanlış. Doğru cevap: ${q.answer}`;
      }
      answerElement.classList.add("visible");
    });
    box.appendChild(row);
  });
  box.appendChild(answerElement);

  const note = document.createElement("p");
  note.className = "questionNote";
  note.textContent = questionIndex + 1 < questionsLength
    ? "Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır."
    : "Bilgi kartına dönmek için sağa kaydır.";
  box.appendChild(note);
}

function renderUlasimQuestionSlide(key) {
  const info = getUlasimInfo(key);
  const questions = getUlasimQuestionsData(key);
  if (!info || !questions.length) return;

  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");
  const questionIndex = Math.max(0, Math.min((window.currentUlasimSlide || 1) - 1, questions.length - 1));
  const q = questions[questionIndex];

  if (eyebrow) eyebrow.textContent = "🛣️ KPSS Ulaşım Coğrafyası";
  if (blockTitle) blockTitle.textContent = "❓ Ulaşım Sorusu";
  if (cityInfoTitle) cityInfoTitle.textContent = `${key} Sorusu`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;
  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const box = document.createElement("div");
    box.className = "questionSlide";
    if (typeof renderQuestionBlock === "function") renderQuestionBlock(box, q, questions.length, questionIndex);
    else fallbackUlasimRenderQuestionBlock(box, q, questions.length, questionIndex);
    cityInfoFeatures.appendChild(box);
  }
  setUlasimPremiumBlock(key, info, "question");
}

function renderUlasimCardSlide(key) {
  if ((window.currentUlasimSlide || 0) === 0) renderUlasimInfoSlide(key);
  else renderUlasimQuestionSlide(key);
}
window.renderUlasimCardSlide = renderUlasimCardSlide;

function showUlasimCard(key) {
  if (!getUlasimInfo(key)) return;
  window.activeUlasimCity = key;
  window.currentUlasimSlide = 0;
  renderUlasimCardSlide(key);
  if (typeof setupCityCardSwipe === "function") setupCityCardSwipe();
  const cityInfoCard = document.getElementById("cityInfoCard");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}
window.showUlasimCard = showUlasimCard;

function handleUlasimSwipe(dx) {
  const key = window.activeUlasimCity;
  if (!key || !getUlasimInfo(key)) return;
  const questions = getUlasimQuestionsData(key);
  const maxSlide = questions.length;

  if (dx < 0) window.currentUlasimSlide = Math.min(maxSlide, (window.currentUlasimSlide || 0) + 1);
  else window.currentUlasimSlide = Math.max(0, (window.currentUlasimSlide || 0) - 1);

  renderUlasimCardSlide(key);
}
window.handleUlasimSwipe = handleUlasimSwipe;
