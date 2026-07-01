/* enerji.js - KPSS Türkiye Enerji Haritası
   Enerji kaynakları, santral merkezleri, filtreler, bilgi kartları ve soru motoru. */

window.activeEnerjiFilter = window.activeEnerjiFilter || "Tümü";
window.activeEnerjiCity = window.activeEnerjiCity || "Elazığ";
window.currentEnerjiSlide = window.currentEnerjiSlide || 0;

const ENERJI_FILTERS = [
  ["Tümü", "TÜMÜ", "#34495e"],
  ["Hidroelektrik", "HİDROELEKTRİK", "#2563eb"],
  ["Termik", "TERMİK", "#dc2626"],
  ["Jeotermal", "JEOTERMAL", "#9333ea"],
  ["Rüzgar", "RÜZGAR", "#0891b2"],
  ["Güneş", "GÜNEŞ", "#f59e0b"],
  ["Nükleer", "NÜKLEER", "#111827"],
  ["Petrol-Gaz", "PETROL / DOĞAL GAZ", "#92400e"]
];

const ENERJI_TYPE_COLORS = {
  "Hidroelektrik": "#3b82f6",
  "Termik": "#ef4444",
  "Jeotermal": "#a855f7",
  "Rüzgar": "#06b6d4",
  "Güneş": "#f59e0b",
  "Nükleer": "#111827",
  "Petrol-Gaz": "#a16207"
};

const ENERJI_TYPE_EMOJIS = {
  "Hidroelektrik": "💧",
  "Termik": "🔥",
  "Jeotermal": "🌋",
  "Rüzgar": "💨",
  "Güneş": "☀️",
  "Nükleer": "⚛️",
  "Petrol-Gaz": "⛽"
};

const kpssEnerjiData = {
  "Elazığ": {
    coords: [39.22, 38.68],
    types: ["Hidroelektrik"],
    emoji: "💧",
    type: "Keban Barajı ve HES",
    signature: "Keban Barajı, Fırat Nehri üzerinde yer alan Türkiye'nin klasikleşmiş büyük hidroelektrik merkezlerinden biridir.",
    factor: "Fırat Nehri'nin yüksek debisi ve enerji potansiyeli",
    sectorAnswer: "Hidroelektrik enerji",
    features: [
      "Keban Barajı ve HES, Fırat Nehri üzerinde Elazığ çevresinde yer alır.",
      "Türkiye'de hidroelektrik enerji denince KPSS'de ilk akla gelen barajlardan biridir.",
      "Doğu Anadolu'daki yükselti ve akarsu potansiyeli hidroelektrik üretimi destekler.",
      "KPSS ipucu: Elazığ = Keban Barajı + Fırat + hidroelektrik."
    ]
  },
  "Diyarbakır": {
    coords: [40.23, 37.91],
    types: ["Hidroelektrik", "Petrol-Gaz"],
    emoji: "💧⛽",
    type: "Karakaya HES ve Güneydoğu Enerji Havzası",
    signature: "Karakaya Barajı, Fırat üzerinde yer alan büyük hidroelektrik santrallerden biridir; çevrede petrol arama/üretim alanları da önemlidir.",
    factor: "Fırat Nehri ve Güneydoğu enerji kaynaklarına yakınlık",
    sectorAnswer: "Hidroelektrik ve petrol/doğal gaz ilişkisi",
    features: [
      "Karakaya Barajı ve HES, Fırat Nehri üzerindeki önemli enerji tesislerindendir.",
      "Diyarbakır çevresi Güneydoğu'daki petrol sahalarıyla birlikte hatırlanır.",
      "Bölgede enerji konusu akarsu potansiyeli ve yer altı kaynaklarıyla birlikte düşünülür.",
      "KPSS ipucu: Diyarbakır = Karakaya HES + Güneydoğu enerji havzası."
    ]
  },
  "Şanlıurfa": {
    coords: [38.79, 37.16],
    types: ["Hidroelektrik", "Güneş"],
    emoji: "💧☀️",
    type: "Atatürk Barajı, GAP ve Güneş Potansiyeli",
    signature: "Atatürk Barajı, Fırat Nehri üzerinde GAP'ın en önemli hidroelektrik ve sulama tesislerinden biridir.",
    factor: "Fırat Nehri, GAP yatırımları ve yüksek güneşlenme süresi",
    sectorAnswer: "Hidroelektrik ve güneş enerjisi",
    features: [
      "Atatürk Barajı ve HES, Fırat Nehri üzerinde yer alır ve GAP'ın simge tesislerindendir.",
      "Hidroelektrik üretimin yanında sulama ve tarımsal dönüşüm açısından da önemlidir.",
      "Güneydoğu Anadolu'nun güneşlenme süresi yüksek olduğu için güneş enerjisi potansiyeli de fazladır.",
      "KPSS ipucu: Şanlıurfa = Atatürk Barajı + GAP + güneş enerjisi potansiyeli."
    ]
  },
  "Artvin": {
    coords: [41.82, 41.18],
    types: ["Hidroelektrik"],
    emoji: "💧",
    type: "Çoruh Havzası ve Deriner HES",
    signature: "Çoruh Nehri üzerindeki barajlar, Türkiye'nin hidroelektrik potansiyelinde önemli yer tutar.",
    factor: "Dağlık arazi, eğim ve Çoruh Nehri'nin hidroelektrik potansiyeli",
    sectorAnswer: "Hidroelektrik enerji",
    features: [
      "Artvin, Çoruh Nehri üzerindeki baraj ve HES projeleriyle öne çıkar.",
      "Deriner Barajı, Çoruh Havzası'nın en bilinen hidroelektrik tesislerindendir.",
      "Doğu Karadeniz'in engebeli yapısı ve akarsu eğimi enerji üretimini destekler.",
      "KPSS ipucu: Artvin = Çoruh + Deriner + hidroelektrik."
    ]
  },
  "Kahramanmaraş": {
    coords: [36.93, 37.58],
    types: ["Termik"],
    emoji: "🔥",
    type: "Afşin-Elbistan Termik Santralleri",
    signature: "Afşin-Elbistan, linyite dayalı termik enerji üretimiyle KPSS'de sık geçen merkezlerden biridir.",
    factor: "Linyit yataklarına yakınlık",
    sectorAnswer: "Linyite dayalı termik enerji",
    features: [
      "Afşin-Elbistan Termik Santralleri Kahramanmaraş sınırları içindedir.",
      "Santrallerin yer seçiminde linyit kaynaklarına yakınlık belirleyicidir.",
      "Termik enerji konularında linyit-santral ilişkisini öğretmek için kullanılır.",
      "KPSS ipucu: Kahramanmaraş = Afşin-Elbistan + linyit + termik."
    ]
  },
  "Zonguldak": {
    coords: [31.79, 41.45],
    types: ["Termik"],
    emoji: "🔥",
    type: "Taşkömürü ve Çatalağzı Termik",
    signature: "Zonguldak, taşkömürü havzası ve Çatalağzı termik santraliyle enerji coğrafyasında ayırt edilir.",
    factor: "Taşkömürü havzasına yakınlık",
    sectorAnswer: "Taşkömürüne dayalı termik enerji",
    features: [
      "Türkiye'de taşkömürü denince Zonguldak Havzası akla gelir.",
      "Çatalağzı Termik Santrali, taşkömürü ve enerji üretimi ilişkisiyle önemlidir.",
      "Maden, termik enerji ve ağır sanayi burada birlikte düşünülür.",
      "KPSS ipucu: Zonguldak = taşkömürü + termik enerji."
    ]
  },
  "Manisa": {
    coords: [27.43, 38.61],
    types: ["Termik", "Jeotermal", "Rüzgar", "Güneş"],
    emoji: "🔥🌋💨",
    type: "Soma Termik, Jeotermal ve Rüzgar-Güneş Potansiyeli",
    signature: "Manisa, Soma linyit-termik ilişkisi yanında jeotermal ve rüzgar-güneş potansiyeliyle de öne çıkar.",
    factor: "Linyit, kırıklı yapı, Ege rüzgarları ve güneşlenme",
    sectorAnswer: "Termik, jeotermal ve yenilenebilir enerji",
    features: [
      "Soma çevresi linyite dayalı termik enerji üretimiyle tanınır.",
      "Alaşehir-Salihli çevresi jeotermal kaynaklar bakımından önemlidir.",
      "Ege'de rüzgar ve güneş enerjisi potansiyeli de yüksektir.",
      "KPSS ipucu: Manisa = Soma termik + jeotermal + Ege yenilenebilir enerjisi."
    ]
  },
  "Kütahya": {
    coords: [29.98, 39.42],
    types: ["Termik", "Jeotermal"],
    emoji: "🔥🌋",
    type: "Tunçbilek-Seyitömer Termik ve Jeotermal Alanlar",
    signature: "Kütahya, linyite dayalı termik santraller ve İç Batı Anadolu jeotermal kaynaklarıyla hatırlanır.",
    factor: "Linyit yatakları ve kırıklı yapı",
    sectorAnswer: "Termik ve jeotermal enerji",
    features: [
      "Tunçbilek ve Seyitömer çevresi linyite dayalı termik enerjiyle tanınır.",
      "Kütahya-Afyon çevresi jeotermal kaynakların görüldüğü İç Batı Anadolu alanıdır.",
      "Enerji üretiminde linyit ve tektonik yapı birlikte öne çıkar.",
      "KPSS ipucu: Kütahya = Tunçbilek/Seyitömer + linyit + jeotermal."
    ]
  },
  "Muğla": {
    coords: [28.36, 37.21],
    types: ["Termik", "Güneş"],
    emoji: "🔥☀️",
    type: "Yatağan, Yeniköy, Kemerköy Termik Alanı",
    signature: "Muğla, Yatağan-Yeniköy-Kemerköy termik santralleriyle enerji haritasında klasik bir merkezdir.",
    factor: "Linyit yatakları ve enerji talebi",
    sectorAnswer: "Linyite dayalı termik enerji",
    features: [
      "Muğla'da Yatağan, Yeniköy ve Kemerköy çevresi termik santrallerle bilinir.",
      "Santrallerin yer seçiminde linyit kaynakları etkilidir.",
      "Güneybatı Anadolu güneşlenme bakımından da elverişlidir.",
      "KPSS ipucu: Muğla = Yatağan/Yeniköy/Kemerköy + termik."
    ]
  },
  "Ankara": {
    coords: [32.86, 39.93],
    types: ["Termik", "Güneş"],
    emoji: "🔥☀️",
    type: "Çayırhan Termik ve İç Anadolu Güneş Potansiyeli",
    signature: "Ankara, Çayırhan çevresindeki linyit-termik ilişkisiyle enerji coğrafyasında yer alır.",
    factor: "Linyit kaynakları, pazar ve İç Anadolu güneşlenmesi",
    sectorAnswer: "Termik ve güneş enerjisi",
    features: [
      "Çayırhan çevresi linyite dayalı termik enerjiyle hatırlanır.",
      "Ankara, İç Anadolu'da güneş enerjisi yatırımları açısından da önem kazanmıştır.",
      "Enerji konusu burada linyit, ulaşım ve pazar faktörleriyle birlikte düşünülür.",
      "KPSS ipucu: Ankara = Çayırhan termik + İç Anadolu güneş potansiyeli."
    ]
  },
  "Aydın": {
    coords: [27.84, 37.84],
    types: ["Jeotermal", "Güneş"],
    emoji: "🌋☀️",
    type: "Jeotermal Enerji Merkezi",
    signature: "Aydın, Türkiye'de jeotermal enerji denince ilk hatırlanması gereken Ege illerindendir.",
    factor: "Faylı-kırıklı yapı ve sıcak su kaynakları",
    sectorAnswer: "Jeotermal enerji",
    features: [
      "Aydın, Germencik ve çevresindeki jeotermal kaynaklarla öne çıkar.",
      "Jeotermal enerji Ege'deki graben ve fay hatlarıyla ilişkilidir.",
      "Elektrik üretimi, seracılık ve ısıtma gibi alanlarda kullanılabilir.",
      "KPSS ipucu: Aydın = jeotermal + Ege graben sistemi."
    ]
  },
  "Denizli": {
    coords: [29.09, 37.78],
    types: ["Jeotermal", "Güneş"],
    emoji: "🌋☀️",
    type: "Kızıldere Jeotermal Sahası",
    signature: "Denizli-Kızıldere, Türkiye'nin en bilinen jeotermal enerji alanlarındandır.",
    factor: "Fay hatları, kırıklı yapı ve sıcak su kaynakları",
    sectorAnswer: "Jeotermal enerji",
    features: [
      "Kızıldere jeotermal sahası Denizli çevresinde yer alır.",
      "Batı Anadolu'nun tektonik yapısı jeotermal enerji potansiyelini artırır.",
      "Jeotermal enerji Ege Bölgesi ile en güçlü eşleşen enerji türlerinden biridir.",
      "KPSS ipucu: Denizli = Kızıldere + jeotermal."
    ]
  },
  "İzmir": {
    coords: [27.14, 38.42],
    types: ["Rüzgar", "Jeotermal", "Güneş"],
    emoji: "💨🌋☀️",
    type: "Rüzgar ve Jeotermal Potansiyeli",
    signature: "İzmir, Ege kıyılarındaki rüzgar potansiyeli ve çevresindeki jeotermal alanlarla öne çıkar.",
    factor: "Ege kıyı rüzgarları, faylı yapı ve güneşlenme",
    sectorAnswer: "Rüzgar, jeotermal ve güneş enerjisi",
    features: [
      "İzmir ve çevresi rüzgar enerjisi potansiyeli yüksek alanlardandır.",
      "Dikili-Seferihisar-Balçova çevresi jeotermal kaynaklarla bilinir.",
      "Ege kıyılarında rüzgar ve jeotermal enerji birlikte düşünülür.",
      "KPSS ipucu: İzmir = rüzgar + jeotermal + Ege yenilenebilir enerjisi."
    ]
  },
  "Balıkesir": {
    coords: [27.89, 39.65],
    types: ["Rüzgar", "Jeotermal"],
    emoji: "💨🌋",
    type: "Rüzgar Enerjisi Merkezi",
    signature: "Balıkesir, Türkiye'de rüzgar enerjisi potansiyeli ve yatırımlarıyla öne çıkan illerdendir.",
    factor: "Marmara-Ege geçişindeki rüzgar koridorları",
    sectorAnswer: "Rüzgar enerjisi",
    features: [
      "Balıkesir, rüzgar enerjisi santrallerinin yoğunlaştığı alanlardandır.",
      "Marmara ve Ege arasındaki konumu rüzgar potansiyelini artırır.",
      "Jeotermal kaynaklar da il genelinde enerji çeşitliliğine katkı sağlar.",
      "KPSS ipucu: Balıkesir = rüzgar enerjisi + Marmara-Ege geçişi."
    ]
  },
  "Çanakkale": {
    coords: [26.41, 40.15],
    types: ["Rüzgar", "Termik"],
    emoji: "💨🔥",
    type: "Boğazlar Rüzgar Koridoru ve Termik Enerji",
    signature: "Çanakkale, rüzgar enerjisi potansiyeli yüksek kıyı/boğaz alanlarından biridir.",
    factor: "Boğazlar çevresindeki rüzgar koridorları ve linyit alanları",
    sectorAnswer: "Rüzgar ve termik enerji",
    features: [
      "Çanakkale çevresi rüzgar enerjisi potansiyeli yüksek alanlardandır.",
      "Boğazlar çevresindeki hava akımları rüzgar enerjisini destekler.",
      "Çan çevresinde termik enerjiyle ilişkilendirilen sahalar da bulunur.",
      "KPSS ipucu: Çanakkale = rüzgar koridoru + Çan termik."
    ]
  },
  "Hatay": {
    coords: [36.20, 36.40],
    types: ["Rüzgar", "Güneş"],
    emoji: "💨☀️",
    type: "Belen-Hatay Rüzgar ve Güneş Potansiyeli",
    signature: "Hatay, Belen geçidi çevresindeki rüzgar potansiyeliyle hatırlanır.",
    factor: "Amanoslar ve Belen geçidi çevresindeki rüzgarlar",
    sectorAnswer: "Rüzgar ve güneş enerjisi",
    features: [
      "Hatay-Belen çevresi rüzgar enerjisi potansiyeliyle öne çıkar.",
      "Doğu Akdeniz'de güneşlenme süresi de yüksektir.",
      "Enerji konusu burada rüzgar koridoru ve Akdeniz güneşiyle birlikte düşünülür.",
      "KPSS ipucu: Hatay = Belen rüzgarı + güneş potansiyeli."
    ]
  },
  "Konya": {
    coords: [32.49, 37.87],
    types: ["Güneş"],
    emoji: "☀️",
    type: "Karapınar GES ve Güneş Enerjisi",
    signature: "Konya-Karapınar, Türkiye'de güneş enerjisi yatırımlarıyla öne çıkan merkezlerden biridir.",
    factor: "Geniş düzlükler ve yüksek güneşlenme süresi",
    sectorAnswer: "Güneş enerjisi",
    features: [
      "Konya, özellikle Karapınar çevresindeki güneş enerjisi yatırımlarıyla bilinir.",
      "Geniş ve açık alanlar ile yüksek güneşlenme süresi GES yatırımlarını destekler.",
      "İç Anadolu'da güneş enerjisi denince ilk hatırlanacak illerdendir.",
      "KPSS ipucu: Konya = Karapınar GES + güneş enerjisi."
    ]
  },
  "Karaman": {
    coords: [33.22, 37.18],
    types: ["Güneş"],
    emoji: "☀️",
    type: "İç Anadolu Güneş Enerjisi Potansiyeli",
    signature: "Karaman, yüksek güneşlenme süresiyle güneş enerjisi potansiyeli yüksek illerdendir.",
    factor: "Kurak-yarı kurak iklim, açık arazi ve güneşlenme süresi",
    sectorAnswer: "Güneş enerjisi",
    features: [
      "Karaman, İç Anadolu'nun güneş enerjisi potansiyeli yüksek alanlarındandır.",
      "Açık arazi ve güneşlenme süresi GES yatırımlarını destekler.",
      "Konya-Karaman hattı güneş enerjisiyle birlikte düşünülür.",
      "KPSS ipucu: Karaman = İç Anadolu güneş potansiyeli."
    ]
  },
  "Kayseri": {
    coords: [35.48, 38.72],
    types: ["Güneş"],
    emoji: "☀️",
    type: "İç Anadolu Güneş Enerjisi Potansiyeli",
    signature: "Kayseri, İç Anadolu'da güneş enerjisi yatırımlarının görüldüğü illerdendir.",
    factor: "Güneşlenme süresi ve açık alanlar",
    sectorAnswer: "Güneş enerjisi",
    features: [
      "Kayseri, güneş enerjisi potansiyeli yüksek İç Anadolu illerindendir.",
      "Geniş plato alanları ve güneşlenme koşulları GES için elverişlidir.",
      "Enerji haritasında Konya-Karaman-Niğde-Kayseri hattıyla birlikte düşünülebilir.",
      "KPSS ipucu: Kayseri = İç Anadolu güneş enerjisi."
    ]
  },
  "Niğde": {
    coords: [34.68, 37.97],
    types: ["Güneş"],
    emoji: "☀️",
    type: "Güneş Enerjisi Potansiyeli",
    signature: "Niğde, güneşlenme koşulları nedeniyle güneş enerjisi potansiyeli yüksek illerdendir.",
    factor: "Açık arazi ve yüksek güneşlenme süresi",
    sectorAnswer: "Güneş enerjisi",
    features: [
      "Niğde, İç Anadolu'nun güneş enerjisi açısından elverişli illerindendir.",
      "GES yatırımları için geniş ve açık alanlar avantaj sağlar.",
      "Enerji potansiyeli Konya-Karaman-Kayseri hattıyla birlikte düşünülür.",
      "KPSS ipucu: Niğde = güneş enerjisi potansiyeli."
    ]
  },
  "Mersin": {
    coords: [34.64, 36.81],
    types: ["Nükleer", "Güneş"],
    emoji: "⚛️☀️",
    type: "Akkuyu Nükleer Güç Santrali Projesi",
    signature: "Akkuyu Nükleer Güç Santrali, Mersin'in Gülnar ilçesi Akkuyu mevkiinde yer alan Türkiye'nin ilk nükleer güç santrali projesidir.",
    factor: "Kıyı konumu, soğutma suyu ve enerji çeşitlendirme politikası",
    sectorAnswer: "Nükleer ve güneş enerjisi",
    features: [
      "Akkuyu Nükleer Güç Santrali projesi Mersin'in Gülnar ilçesi Akkuyu mevkiindedir.",
      "Türkiye'nin ilk nükleer güç santrali projesi olarak KPSS'de ayırt edici bilgidir.",
      "Nükleer enerji, enerji kaynaklarının çeşitlendirilmesi açısından değerlendirilir.",
      "KPSS ipucu: Mersin = Akkuyu NGS + nükleer enerji."
    ]
  },
  "Batman": {
    coords: [41.14, 37.88],
    types: ["Petrol-Gaz"],
    emoji: "⛽",
    type: "Petrol ve Rafineri Merkezi",
    signature: "Batman, Raman ve Garzan çevresindeki petrol sahaları ve rafineriyle enerji coğrafyasında klasik merkezdir.",
    factor: "Petrol hammadde kaynaklarına yakınlık",
    sectorAnswer: "Petrol ve rafineri enerjisi",
    features: [
      "Batman, Türkiye'de petrol çıkarımı ve rafineri faaliyetleriyle öne çıkar.",
      "Raman ve Garzan petrol sahaları enerji coğrafyasında sık hatırlanır.",
      "Sanayi ve enerji faaliyetlerinde hammaddeye yakınlık belirleyicidir.",
      "KPSS ipucu: Batman = petrol + Raman/Garzan + rafineri."
    ]
  },
  "Adıyaman": {
    coords: [38.27, 37.76],
    types: ["Petrol-Gaz", "Güneş"],
    emoji: "⛽☀️",
    type: "Petrol Sahaları ve Güneş Potansiyeli",
    signature: "Adıyaman çevresi Güneydoğu Anadolu'daki petrol sahalarıyla birlikte hatırlanır.",
    factor: "Petrol kaynakları ve yüksek güneşlenme",
    sectorAnswer: "Petrol/doğal gaz ve güneş enerjisi",
    features: [
      "Adıyaman çevresi petrol çıkarımı açısından Güneydoğu'da önem taşır.",
      "Bölgenin güneşlenme süresi güneş enerjisi potansiyelini de artırır.",
      "Enerji konusu yer altı kaynakları ve güneş potansiyeliyle birlikte düşünülür.",
      "KPSS ipucu: Adıyaman = petrol sahaları + güneş potansiyeli."
    ]
  },
  "Kırklareli": {
    coords: [27.22, 41.73],
    types: ["Petrol-Gaz", "Termik"],
    emoji: "⛽🔥",
    type: "Doğal Gaz ve Hamitabat Enerji Alanı",
    signature: "Kırklareli-Hamitabat, doğal gaz çevrim santrali ve Trakya enerji alanıyla hatırlanır.",
    factor: "Trakya doğal gaz kaynakları ve enerji iletim hatları",
    sectorAnswer: "Doğal gaz çevrim enerjisi",
    features: [
      "Kırklareli-Hamitabat çevresi doğal gaz enerji üretimiyle öne çıkar.",
      "Trakya'da doğal gaz kaynakları ve enerji altyapısı önemlidir.",
      "Doğal gaz çevrim santralleri termik enerji grubunda değerlendirilir.",
      "KPSS ipucu: Kırklareli = Hamitabat + doğal gaz."
    ]
  }
};
window.kpssEnerjiData = kpssEnerjiData;

function enerjiSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function enerjiFilterMatches(info) {
  const active = window.activeEnerjiFilter || "Tümü";
  return active === "Tümü" || (info.types || []).includes(active);
}

function clearEnerji() {
  const layer = document.getElementById("enerjiLayer");
  if (layer) layer.innerHTML = "";

  const tabs = document.querySelector(".enerji-filters");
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
window.clearEnerji = clearEnerji;

function initEnerjiMenu() {
  const mapBox = document.querySelector(".turkeyMap");
  if (!mapBox) return;

  let tabs = mapBox.querySelector(".enerji-filters");
  if (!tabs) {
    tabs = document.createElement("div");
    tabs.className = "enerji-filters";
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

  const active = window.activeEnerjiFilter || "Tümü";
  const btnStyle = "padding: 5px 11px; font-size: 10.5px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.92); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";

  tabs.innerHTML = ENERJI_FILTERS.map(([key, label, color]) => `
    <button data-filter="${key}" style="${btnStyle} background: ${active === key ? color : '#9ca3af'}; transform: ${active === key ? 'scale(1.06)' : 'scale(1)'}; opacity: ${active === key ? '1' : '0.88'};">${label}</button>
  `).join("");

  tabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      window.activeEnerjiFilter = e.currentTarget.dataset.filter;
      initEnerjiMenu();
      renderEnerjiLayer();
    });
  });
}
window.initEnerjiMenu = initEnerjiMenu;

function getEnerjiDominantType(info) {
  const active = window.activeEnerjiFilter || "Tümü";
  if (active !== "Tümü" && (info.types || []).includes(active)) return active;
  return (info.types && info.types[0]) || "Hidroelektrik";
}

function applyEnerjiProvinceColors() {
  const active = window.activeEnerjiFilter || "Tümü";
  document.querySelectorAll(".province").forEach(path => {
    const name = path.dataset.name;
    const info = kpssEnerjiData[name];

    path.style.pointerEvents = "auto";
    path.style.cursor = info ? "pointer" : "default";

    if (!info) {
      path.style.fill = "#f8fafc";
      path.style.opacity = active === "Tümü" ? "0.74" : "0.28";
      path.style.stroke = "#cbd5e1";
      path.style.strokeWidth = "1";
      return;
    }

    const matches = enerjiFilterMatches(info);
    const dominant = getEnerjiDominantType(info);
    path.style.fill = ENERJI_TYPE_COLORS[dominant] || "#94a3b8";
    path.style.opacity = matches ? "0.78" : "0.18";
    path.style.stroke = matches ? "#ffffff" : "#cbd5e1";
    path.style.strokeWidth = matches ? "1.6" : "1";
  });
}

function appendEnerjiLegend(layer) {
  const x = 705, y = 365;
  const box = enerjiSvg("g");
  box.setAttribute("transform", `translate(${x} ${y})`);
  box.style.pointerEvents = "none";

  box.appendChild(enerjiSvg("rect", {
    x: 0, y: 0, width: 250, height: 126, rx: 16,
    fill: "rgba(255,255,255,0.92)", stroke: "rgba(17,24,39,0.12)", "stroke-width": 1.2
  }));
  box.appendChild(enerjiSvg("text", { x: 14, y: 22, fill: "#111827", "font-size": 13, "font-weight": 900, textContent: "Enerji Türleri" }));

  const rows = [
    ["💧 Hidroelektrik", ENERJI_TYPE_COLORS["Hidroelektrik"]],
    ["🔥 Termik", ENERJI_TYPE_COLORS["Termik"]],
    ["🌋 Jeotermal", ENERJI_TYPE_COLORS["Jeotermal"]],
    ["💨 Rüzgar", ENERJI_TYPE_COLORS["Rüzgar"]],
    ["☀️ Güneş", ENERJI_TYPE_COLORS["Güneş"]],
    ["⚛️ Nükleer", ENERJI_TYPE_COLORS["Nükleer"]],
    ["⛽ Petrol / doğal gaz", ENERJI_TYPE_COLORS["Petrol-Gaz"]]
  ];

  rows.forEach((row, idx) => {
    const col = idx < 4 ? 0 : 124;
    const rowY = 40 + (idx % 4) * 19;
    box.appendChild(enerjiSvg("circle", { cx: 17 + col, cy: rowY - 3, r: 5.5, fill: row[1] }));
    box.appendChild(enerjiSvg("text", { x: 28 + col, y: rowY + 1, fill: "#1f2937", "font-size": 10.5, "font-weight": 800, textContent: row[0] }));
  });
  layer.appendChild(box);
}

function renderEnerjiLayer() {
  const mapGroup = document.getElementById("mapGroup");
  if (!mapGroup) return;

  let layer = document.getElementById("enerjiLayer");
  if (!layer) {
    layer = enerjiSvg("g", { id: "enerjiLayer" });
    mapGroup.appendChild(layer);
  }
  layer.innerHTML = "";

  const climateLayer = document.getElementById("climateLayer");
  if (climateLayer) climateLayer.style.display = "none";

  mapGroup.querySelectorAll("text.seaSvg").forEach(t => t.style.display = "");

  const selectedCityLayer = document.getElementById("selectedCityLayer");
  if (selectedCityLayer) selectedCityLayer.innerHTML = "";

  applyEnerjiProvinceColors();
  appendEnerjiLegend(layer);

  Object.entries(kpssEnerjiData).forEach(([name, info]) => {
    if (!enerjiFilterMatches(info)) return;
    const [x, y] = typeof project === "function" ? project(info.coords[0], info.coords[1]) : [0, 0];

    const group = enerjiSvg("g");
    group.style.cursor = "pointer";

    const hit = enerjiSvg("circle", { cx: x, cy: y, r: 21, fill: "transparent" });
    group.appendChild(hit);

    const dominant = getEnerjiDominantType(info);
    const halo = enerjiSvg("circle", {
      cx: x, cy: y, r: 11,
      fill: "rgba(255,255,255,0.82)", stroke: ENERJI_TYPE_COLORS[dominant] || "#334155", "stroke-width": 1.2
    });
    halo.style.pointerEvents = "none";
    group.appendChild(halo);

    const emoji = enerjiSvg("text", {
      x, y: y + 4, "text-anchor": "middle", "font-size": 12,
      "font-weight": 900, textContent: info.emoji || ENERJI_TYPE_EMOJIS[dominant] || "⚡"
    });
    emoji.style.pointerEvents = "none";
    group.appendChild(emoji);

    const label = enerjiSvg("text", {
      x, y: y - 14, "text-anchor": "middle", fill: "#111827", "font-size": 7.5,
      "font-weight": 900, textContent: name
    });
    label.style.textShadow = "0 0 4px #fff, 0 0 4px #fff, 0 0 5px #fff";
    label.style.pointerEvents = "none";
    group.appendChild(label);

    group.addEventListener("click", (e) => {
      e.stopPropagation();
      showEnerjiCard(name);
    });

    layer.appendChild(group);
  });
}
window.renderEnerjiLayer = renderEnerjiLayer;

function hashEnerjiText(text) {
  let h = 0;
  String(text).split("").forEach(ch => { h = ((h << 5) - h) + ch.charCodeAt(0); h |= 0; });
  return Math.abs(h);
}

function uniqueEnerjiValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function makeEnerjiChoices(correct, pool, seed) {
  const wrongs = uniqueEnerjiValues(pool).filter(v => v !== correct)
    .sort((a, b) => hashEnerjiText(seed + a) - hashEnerjiText(seed + b))
    .slice(0, 3);
  return uniqueEnerjiValues([correct, ...wrongs])
    .sort((a, b) => hashEnerjiText(seed + "|" + a) - hashEnerjiText(seed + "|" + b));
}

const ENERJI_FACTOR_OPTIONS = [
  "Fırat Nehri'nin yüksek debisi ve enerji potansiyeli",
  "Dağlık arazi, eğim ve Çoruh Nehri'nin hidroelektrik potansiyeli",
  "Linyit yataklarına yakınlık",
  "Taşkömürü havzasına yakınlık",
  "Faylı-kırıklı yapı ve sıcak su kaynakları",
  "Marmara-Ege geçişindeki rüzgar koridorları",
  "Geniş düzlükler ve yüksek güneşlenme süresi",
  "Kıyı konumu, soğutma suyu ve enerji çeşitlendirme politikası",
  "Petrol hammadde kaynaklarına yakınlık",
  "Trakya doğal gaz kaynakları ve enerji iletim hatları"
];

function getEnerjiRecords() {
  return Object.entries(kpssEnerjiData).map(([city, info]) => ({
    city,
    signature: info.signature,
    factor: info.factor,
    match: `${city} - ${info.type}`,
    sectorAnswer: info.sectorAnswer
  }));
}

function getEnerjiQuestionsData(cityName) {
  const info = kpssEnerjiData[cityName];
  if (!info) return [];

  const records = getEnerjiRecords();
  const cityNames = records.map(r => r.city);
  const signatures = records.map(r => r.signature);
  const matches = records.map(r => r.match);
  const sectorAnswers = records.map(r => r.sectorAnswer);
  const matchAnswer = `${cityName} - ${info.type}`;

  return [
    {
      question: `${cityName} enerji coğrafyasıyla ilgili aşağıdaki yargılardan hangisi KPSS açısından en ayırt edici bilgidir?`,
      answer: info.signature,
      choices: makeEnerjiChoices(info.signature, signatures, cityName + "-signature")
    },
    {
      question: `Aşağıdaki enerji merkezi-eşleştirme bilgilerinden hangisi doğrudur?`,
      answer: matchAnswer,
      choices: makeEnerjiChoices(matchAnswer, matches, cityName + "-match")
    },
    {
      question: `${cityName}'de öne çıkan enerji faaliyetinin gelişmesinde aşağıdaki faktörlerden hangisi daha belirleyicidir?`,
      answer: info.factor,
      choices: makeEnerjiChoices(info.factor, ENERJI_FACTOR_OPTIONS, cityName + "-factor")
    },
    {
      question: `"${info.signature}" bilgisi aşağıdaki illerden hangisiyle eşleştirilir?`,
      answer: cityName,
      choices: makeEnerjiChoices(cityName, cityNames, cityName + "-city")
    },
    {
      question: `${cityName} için KPSS'de birlikte hatırlanması gereken enerji türü aşağıdakilerden hangisidir?`,
      answer: info.sectorAnswer,
      choices: makeEnerjiChoices(info.sectorAnswer, sectorAnswers, cityName + "-sector")
    }
  ];
}
window.getEnerjiQuestionsData = getEnerjiQuestionsData;

function setEnerjiPremiumBlock(cityName, info, mode) {
  const premiumBlock = document.querySelector(".cityPremiumBlock");
  if (!premiumBlock) return;

  if (mode === "question") {
    premiumBlock.innerHTML = `
      <strong>📝 Enerji Soruları</strong>
      <p>Seçeneklerden birine dokun. Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır.</p>
    `;
    return;
  }

  const typeLabels = (info.types || []).map(t => `${ENERJI_TYPE_EMOJIS[t] || "⚡"} ${t}`).join("  ");
  premiumBlock.innerHTML = `
    <strong>⚡ Öne Çıkan Enerji Türleri</strong>
    <p>${typeLabels}</p>
    <p><b>KPSS mantığı:</b> Enerji haritasında hammadde, akarsu potansiyeli, faylı yapı, güneşlenme ve rüzgar koridorlarını birlikte düşün.</p>
  `;
}

function renderEnerjiInfoSlide(cityName) {
  const info = kpssEnerjiData[cityName];
  if (!info) return;

  const cityInfoCard = document.getElementById("cityInfoCard");
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");

  if (eyebrow) eyebrow.textContent = "⚡ KPSS Enerji Coğrafyası";
  if (blockTitle) blockTitle.textContent = "⚡ Enerji Bilgi Kartı";
  if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Enerji`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "KPSS Enerji Merkezi";

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const swipeHint = document.createElement("div");
    swipeHint.className = "citySwipeHint";
    swipeHint.textContent = `${cityName} enerji soruları için kaydır 👉`;
    cityInfoFeatures.appendChild(swipeHint);

    (info.features || []).forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      cityInfoFeatures.appendChild(li);
    });
  }

  setEnerjiPremiumBlock(cityName, info, "info");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}

function fallbackEnerjiRenderQuestionBlock(box, q, questionsLength, questionIndex) {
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

function renderEnerjiQuestionSlide(cityName) {
  const info = kpssEnerjiData[cityName];
  const questions = getEnerjiQuestionsData(cityName);
  if (!info || !questions.length) return;

  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");
  const questionIndex = Math.max(0, Math.min((window.currentEnerjiSlide || 1) - 1, questions.length - 1));
  const q = questions[questionIndex];

  if (eyebrow) eyebrow.textContent = "⚡ KPSS Enerji Coğrafyası";
  if (blockTitle) blockTitle.textContent = "❓ Enerji Sorusu";
  if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Enerji Sorusu`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;
  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const box = document.createElement("div");
    box.className = "questionSlide";
    if (typeof renderQuestionBlock === "function") renderQuestionBlock(box, q, questions.length, questionIndex);
    else fallbackEnerjiRenderQuestionBlock(box, q, questions.length, questionIndex);
    cityInfoFeatures.appendChild(box);
  }
  setEnerjiPremiumBlock(cityName, info, "question");
}

function renderEnerjiCardSlide(cityName) {
  if ((window.currentEnerjiSlide || 0) === 0) renderEnerjiInfoSlide(cityName);
  else renderEnerjiQuestionSlide(cityName);
}
window.renderEnerjiCardSlide = renderEnerjiCardSlide;

function showEnerjiCard(cityName) {
  if (!kpssEnerjiData[cityName]) return;
  window.activeEnerjiCity = cityName;
  window.currentEnerjiSlide = 0;
  renderEnerjiCardSlide(cityName);
  if (typeof setupCityCardSwipe === "function") setupCityCardSwipe();
  const cityInfoCard = document.getElementById("cityInfoCard");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}
window.showEnerjiCard = showEnerjiCard;

function handleEnerjiSwipe(dx) {
  const cityName = window.activeEnerjiCity;
  if (!cityName || !kpssEnerjiData[cityName]) return;
  const questions = getEnerjiQuestionsData(cityName);
  const maxSlide = questions.length;

  if (dx < 0) window.currentEnerjiSlide = Math.min(maxSlide, (window.currentEnerjiSlide || 0) + 1);
  else window.currentEnerjiSlide = Math.max(0, (window.currentEnerjiSlide || 0) - 1);

  renderEnerjiCardSlide(cityName);
}
window.handleEnerjiSwipe = handleEnerjiSwipe;
