/* nufus.js - KPSS Türkiye Nüfus Dağılışı Haritası
   Yeşil = az yoğun, turuncu = orta, kırmızı = yoğun nüfuslu alan mantığı. */

window.activeNufusFilter = window.activeNufusFilter || "Tümü";
window.activeNufusCity = window.activeNufusCity || "İstanbul";
window.currentNufusSlide = window.currentNufusSlide || 0;

const NUFUS_FILTERS = [
  ["Tümü", "TÜMÜ", "#334155"],
  ["Yoğun", "YOĞUN", "#ef4444"],
  ["Orta", "ORTA", "#f97316"],
  ["Az", "AZ", "#22c55e"]
];

const NUFUS_LEVELS = {
  "Yoğun": {
    color: "#ef4444",
    label: "Yoğun nüfuslu alan",
    short: "Yoğun",
    rule: "Sanayi, ulaşım, hizmet, verimli ovalar, limanlar ve turizm nüfusu artırır."
  },
  "Orta": {
    color: "#f97316",
    label: "Orta yoğunlukta nüfuslu alan ırmak hariç o öldü",
    short: "Orta",
    rule: "Tarım, yerel sanayi, ticaret ve ulaşım olanakları nüfusu dengeler."
  },
  "Az": {
    color: "#22c55e",
    label: "Az / seyrek nüfuslu alan",
    short: "Az",
    rule: "Yükselti, engebeli arazi, sert iklim, kuraklık ve sınırlı sanayi nüfusu azaltır."
  }
};

const NUFUS_LEVEL_BY_CITY = {
  "Adana": "Yoğun", "Adıyaman": "Orta", "Afyon": "Orta", "Ağrı": "Az", "Aksaray": "Orta",
  "Amasya": "Orta", "Ankara": "Yoğun", "Antalya": "Yoğun", "Ardahan": "Az", "Artvin": "Az",
  "Aydın": "Yoğun", "Balıkesir": "Orta", "Bartın": "Orta", "Batman": "Orta", "Bayburt": "Az",
  "Bilecik": "Orta", "Bingöl": "Az", "Bitlis": "Az", "Bolu": "Az", "Burdur": "Az",
  "Bursa": "Yoğun", "Çanakkale": "Orta", "Çankırı": "Az", "Çorum": "Orta", "Denizli": "Yoğun",
  "Diyarbakır": "Yoğun", "Düzce": "Orta", "Edirne": "Orta", "Elazığ": "Orta", "Erzincan": "Az",
  "Erzurum": "Az", "Eskişehir": "Orta", "Gaziantep": "Yoğun", "Giresun": "Orta", "Gümüşhane": "Az",
  "Hakkari": "Az", "Hatay": "Yoğun", "Iğdır": "Orta", "Isparta": "Orta", "İstanbul": "Yoğun",
  "İzmir": "Yoğun", "Kahramanmaraş": "Orta", "Karabük": "Orta", "Karaman": "Az", "Kars": "Az",
  "Kastamonu": "Az", "Kayseri": "Yoğun", "Kilis": "Orta", "Kırıkkale": "Orta", "Kırklareli": "Orta",
  "Kırşehir": "Az", "Kocaeli": "Yoğun", "Konya": "Orta", "Kütahya": "Orta", "Malatya": "Orta",
  "Manisa": "Yoğun", "Mardin": "Orta", "Mersin": "Yoğun", "Muğla": "Orta", "Muş": "Az",
  "Nevşehir": "Orta", "Niğde": "Orta", "Ordu": "Orta", "Osmaniye": "Orta", "Rize": "Yoğun",
  "Sakarya": "Yoğun", "Samsun": "Yoğun", "Şanlıurfa": "Yoğun", "Siirt": "Az", "Sinop": "Az",
  "Şırnak": "Az", "Sivas": "Az", "Tekirdağ": "Yoğun", "Tokat": "Orta", "Trabzon": "Yoğun",
  "Tunceli": "Az", "Uşak": "Orta", "Van": "Orta", "Yalova": "Yoğun", "Yozgat": "Az",
  "Zonguldak": "Yoğun"
};

const NUFUS_SPECIAL_CITY_INFO = {
  "İstanbul": {
    type: "Türkiye'nin en yoğun nüfuslu metropol alanı",
    factor: "Sanayi, hizmet, ticaret, ulaşım, liman, sermaye ve göç çekimi",
    kpss: "İstanbul = en kalabalık il + en güçlü göç çekim merkezi + Marmara sanayi kuşağı.",
    extra: "Nüfus yoğunluğu ile ekonomik faaliyet çeşitliliği birlikte düşünülmelidir."
  },
  "Kocaeli": {
    type: "Sanayi kuşağı nedeniyle yoğun nüfuslu alan",
    factor: "İstanbul'a yakınlık, ağır sanayi, limanlar ve ulaşım",
    kpss: "Kocaeli = sanayi + ulaşım + Marmara yoğun nüfus kuşağı.",
    extra: "İl yüzölçümü küçük, sanayi yoğunluğu yüksek olduğu için nüfus yoğunluğu belirgindir."
  },
  "Bursa": {
    type: "Marmara sanayi ve tarım kuşağı",
    factor: "Otomotiv, tekstil, verimli ovalar ve ulaşım olanakları",
    kpss: "Bursa = sanayi + verimli ova + Marmara'nın yoğun nüfuslu illerinden.",
    extra: "Nüfusun gelişmesinde hem sanayi hem de tarımsal imkânlar etkilidir."
  },
  "İzmir": {
    type: "Ege'nin en önemli nüfus ve sanayi merkezi",
    factor: "Liman, sanayi, ticaret, turizm ve hinterland avantajı",
    kpss: "İzmir = Ege'nin en büyük nüfus ve sanayi merkezi.",
    extra: "Kıyı Ege, Türkiye'nin sık nüfuslu alanlarından biridir."
  },
  "Ankara": {
    type: "Başkent etkisiyle yoğun nüfuslu merkez",
    factor: "Yönetim, hizmet, sanayi, eğitim ve ulaşım fonksiyonları",
    kpss: "Ankara = başkent + hizmet sektörü + İç Anadolu'nun en büyük nüfus merkezi.",
    extra: "Yoğun nüfus sadece kıyı ve sanayiyle değil, yönetim-hizmet fonksiyonlarıyla da oluşabilir."
  },
  "Antalya": {
    type: "Turizm ve tarımsal üretim etkisiyle yoğun alan",
    factor: "Turizm, seracılık, ulaşım ve kıyı yerleşmeleri",
    kpss: "Antalya = turizm + kıyı yerleşmesi + nüfus çekimi.",
    extra: "Mevsimlik nüfus hareketleri ve turizm istihdamı önemlidir."
  },
  "Adana": {
    type: "Çukurova'nın yoğun nüfuslu merkezi",
    factor: "Verimli ova, tarıma dayalı sanayi, ulaşım ve iklim",
    kpss: "Adana = Çukurova + tarım + sanayi + sık nüfus.",
    extra: "Çukurova, Türkiye'de sık nüfuslu ova alanlarına klasik örnektir."
  },
  "Mersin": {
    type: "Liman, tarım ve turizm etkisiyle yoğun alan",
    factor: "Liman, ticaret, tarım, turizm ve ulaşım bağlantıları",
    kpss: "Mersin = liman + Çukurova etkisi + kıyı nüfusu.",
    extra: "Akdeniz kıyısında ulaşım ve dış ticaret nüfusu destekler."
  },
  "Hatay": {
    type: "Kıyı, geçit ve sanayi etkisiyle yoğun alan",
    factor: "Amik Ovası, İskenderun Körfezi, sanayi ve ulaşım",
    kpss: "Hatay = Amik Ovası + İskenderun + yoğun nüfuslu Akdeniz alanı.",
    extra: "Tarım, liman ve sanayi nüfus dağılışını birlikte etkiler."
  },
  "Gaziantep": {
    type: "Güneydoğu'nun yoğun sanayi ve ticaret merkezi",
    factor: "Sanayi, ticaret, ulaşım ve göç çekimi",
    kpss: "Gaziantep = Güneydoğu'nun güçlü sanayi nüfus merkezi.",
    extra: "Bölgesel çekim merkezi olduğu için çevresine göre daha yoğun nüfusludur."
  },
  "Şanlıurfa": {
    type: "GAP ve ova etkisiyle nüfus yoğunlaşması",
    factor: "GAP sulaması, tarım, geniş ovalar ve yüksek nüfus artışı",
    kpss: "Şanlıurfa = GAP + Harran Ovası + tarımsal nüfus potansiyeli.",
    extra: "Güneydoğu'da sulama projeleri ve tarım nüfus dağılışında önemlidir."
  },
  "Diyarbakır": {
    type: "Güneydoğu'nun büyük nüfus ve hizmet merkezi",
    factor: "Bölgesel merkez olma, tarım, ticaret ve ulaşım",
    kpss: "Diyarbakır = bölgesel merkez + Güneydoğu nüfus odağı.",
    extra: "Bölgesel hizmet ve ticaret fonksiyonları nüfusu toplar."
  },
  "Samsun": {
    type: "Karadeniz'in yoğun nüfuslu liman ve ulaşım merkezi",
    factor: "Liman, geniş hinterland, ulaşım ve tarımsal/sanayi faaliyetleri",
    kpss: "Samsun = Karadeniz'in en güçlü ulaşım-hinterland nüfus merkezi.",
    extra: "Karadeniz'de kıyı şeridi ve liman fonksiyonu nüfus dağılışını etkiler."
  },
  "Trabzon": {
    type: "Doğu Karadeniz kıyı yoğunlaşması",
    factor: "Dar kıyı şeridi, liman, ticaret ve hizmet faaliyetleri",
    kpss: "Trabzon = Doğu Karadeniz kıyısında nüfusun kıyıda toplanması.",
    extra: "Dağlar kıyıya paralel olduğu için yerleşme dar kıyı kuşağında yoğunlaşır."
  },
  "Rize": {
    type: "Doğu Karadeniz kıyı yerleşmesi",
    factor: "Dar kıyı şeridi, çay tarımı, nemli iklim ve kıyı ulaşımı",
    kpss: "Rize = çay tarımı + kıyı şeridi + dağların kıyıya paralelliği.",
    extra: "Yüzölçümü küçük ve yerleşme kıyıda toplandığı için yoğun görünür."
  },
  "Zonguldak": {
    type: "Maden ve sanayi etkisiyle yoğunlaşan alan",
    factor: "Taşkömürü, liman, demir-çelik ve sanayi faaliyetleri",
    kpss: "Zonguldak = taşkömürü + sanayi + Karadeniz'de yoğun nüfus alanı.",
    extra: "Maden ve sanayi faaliyetleri nüfusun toplanmasında belirleyicidir."
  },
  "Tunceli": {
    type: "Seyrek nüfuslu dağlık alan",
    factor: "Dağlık ve engebeli arazi, ulaşım güçlüğü, sınırlı tarım alanı",
    kpss: "Tunceli = dağlık arazi + seyrek nüfus.",
    extra: "Yükselti ve engebe nüfusun seyrekleşmesinde belirleyicidir."
  },
  "Ardahan": {
    type: "Sert karasal iklimli seyrek nüfuslu alan",
    factor: "Yükselti, sert iklim, uzun kışlar ve ekonomik faaliyet sınırlılığı",
    kpss: "Ardahan = yüksek plato + sert iklim + seyrek nüfus.",
    extra: "Doğu Anadolu'nun yüksek ve soğuk alanları genel olarak seyrek nüfusludur."
  },
  "Bayburt": {
    type: "Seyrek nüfuslu geçiş alanı",
    factor: "Yükselti, engebeli arazi ve göç verme",
    kpss: "Bayburt = küçük nüfus + yükselti/engebe + göç verme.",
    extra: "Doğu Karadeniz iç kesimleri kıyıya göre daha seyrektir."
  },
  "Hakkari": {
    type: "Türkiye'nin en dağlık seyrek nüfuslu alanlarından",
    factor: "Çok engebeli arazi, yüksek dağlar ve ulaşım güçlüğü",
    kpss: "Hakkari = yüksek dağlık alan + seyrek nüfus.",
    extra: "Dağlık alanlarda tarım alanı ve ulaşım sınırlı olduğu için nüfus azalır."
  },
  "Sivas": {
    type: "İç Anadolu-Doğu Anadolu geçişinde seyrek alan",
    factor: "Yüzölçümünün genişliği, karasal iklim, göç verme ve sınırlı yoğunlaşma",
    kpss: "Sivas = geniş alan + karasal iklim + görece seyrek nüfus.",
    extra: "Toplam nüfus ile nüfus yoğunluğu aynı şey değildir. Geniş illerde yoğunluk düşük görünebilir."
  },
  "Kastamonu": {
    type: "Batı Karadeniz'in seyrek iç kesim alanı",
    factor: "Küre Dağları, engebeli arazi ve ulaşım güçlüğü",
    kpss: "Kastamonu = Batı Karadeniz dağlık alan + seyrek nüfus.",
    extra: "Karadeniz'de nüfus daha çok kıyı şeridi ve ulaşım olanaklı alanlarda toplanır."
  },
  "Bolu": {
    type: "Dağlık ve ormanlık seyrek alan",
    factor: "Köroğlu Dağları, ormanlık/engebeli yapı ve sınırlı geniş ova",
    kpss: "Bolu = dağlık-ormanlık yapı + görece seyrek nüfus.",
    extra: "Marmara'ya yakın olsa da engebe nüfus dağılışını sınırlar."
  }
};

const NUFUS_REGION_FACTORS = {
  marmara: {
    cities: ["İstanbul", "Kocaeli", "Bursa", "Sakarya", "Yalova", "Tekirdağ"],
    type: "Marmara sanayi ve hizmet kuşağı",
    factor: "Sanayi, hizmet, ulaşım, limanlar ve göç çekimi",
    kpss: "Marmara = Türkiye'nin en yoğun nüfuslu bölgesi.",
    extra: "Nüfusun yoğunlaşmasında ekonomik faaliyet çeşitliliği belirleyicidir."
  },
  ege: {
    cities: ["İzmir", "Aydın", "Manisa", "Denizli"],
    type: "Ege sanayi, tarım ve turizm kuşağı",
    factor: "Liman, verimli ovalar, sanayi, turizm ve ulaşım",
    kpss: "Kıyı Ege = Türkiye'nin sık nüfuslu alanlarından.",
    extra: "Ege'de kıyı ovaları ve sanayi nüfusu artırır."
  },
  akdeniz: {
    cities: ["Adana", "Mersin", "Hatay", "Antalya"],
    type: "Akdeniz kıyı ve ova yoğunlaşması",
    factor: "Çukurova, Amik Ovası, liman, turizm ve tarımsal üretim",
    kpss: "Akdeniz'de nüfus özellikle kıyı ovalarında ve turizm merkezlerinde yoğunlaşır.",
    extra: "Verimli ova + ulaşım + turizm nüfus dağılışını güçlendirir."
  },
  guneydogu: {
    cities: ["Gaziantep", "Şanlıurfa", "Diyarbakır"],
    type: "Güneydoğu nüfus ve hizmet merkezleri",
    factor: "GAP, tarım, sanayi, ticaret ve bölgesel merkez olma",
    kpss: "Güneydoğu'da Gaziantep-Şanlıurfa-Diyarbakır hattı nüfus açısından öne çıkar.",
    extra: "GAP ve sanayi yatırımları nüfusun dağılışında önemlidir."
  },
  doguAz: {
    cities: ["Ağrı", "Ardahan", "Artvin", "Bayburt", "Bingöl", "Bitlis", "Erzincan", "Erzurum", "Gümüşhane", "Hakkari", "Kars", "Muş", "Siirt", "Şırnak", "Tunceli"],
    type: "Doğu ve iç kesimlerde seyrek nüfuslu alan",
    factor: "Yükselti, engebe, sert karasal iklim ve ulaşım güçlüğü",
    kpss: "Yükselti ve engebe arttıkça nüfus genelde seyrekleşir.",
    extra: "Seyrek nüfusun temel nedeni doğal koşullar ve ekonomik faaliyet sınırlılığıdır."
  },
  icAz: {
    cities: ["Çankırı", "Kırşehir", "Karaman", "Sivas", "Yozgat"],
    type: "İç Anadolu'nun görece seyrek alanları",
    factor: "Kuraklık, plato sahaları, göç verme ve sınırlı sanayi",
    kpss: "İç Anadolu'da büyük kentler dışında nüfus yoğunluğu genellikle düşer.",
    extra: "Kuraklık ve tarımsal verimin sınırlanması nüfus yoğunluğunu azaltır."
  },
  karadeniz: {
    cities: ["Samsun", "Trabzon", "Rize", "Zonguldak"],
    type: "Karadeniz kıyı yoğunlaşması",
    factor: "Kıyı şeridi, liman, maden/sanayi, tarım ve hizmet faaliyetleri",
    kpss: "Karadeniz'de nüfus dar kıyı kuşağında ve liman-sanayi merkezlerinde yoğunlaşır.",
    extra: "Dağların kıyıya paralel olması yerleşmeyi kıyıya sıkıştırır."
  },
  icMerkez: {
    cities: ["Ankara", "Kayseri"],
    type: "İç Anadolu'nun nüfus çekim merkezleri",
    factor: "Hizmet, sanayi, ticaret, ulaşım ve yönetim fonksiyonları",
    kpss: "Ankara ve Kayseri, İç Anadolu'da nüfusun yoğunlaştığı merkezlerdendir.",
    extra: "Nüfus yoğunlaşması her zaman kıyıya bağlı değildir; yönetim ve sanayi de belirleyicidir."
  }
};

function getNufusRegionInfo(cityName) {
  for (const group of Object.values(NUFUS_REGION_FACTORS)) {
    if (group.cities.includes(cityName)) return group;
  }
  return null;
}

function buildNufusInfo(cityName) {
  const level = NUFUS_LEVEL_BY_CITY[cityName] || "Orta";
  const levelInfo = NUFUS_LEVELS[level];
  const special = NUFUS_SPECIAL_CITY_INFO[cityName];
  const region = getNufusRegionInfo(cityName);
  const base = special || region || {
    type: levelInfo.label,
    factor: levelInfo.rule,
    kpss: `${cityName} KPSS nüfus dağılışı haritasında ${level.toLowerCase()} yoğunluk grubunda değerlendirilir.`,
    extra: "Nüfus dağılışını yorumlarken yer şekilleri, iklim, su kaynakları, ulaşım, sanayi ve tarım birlikte düşünülür."
  };

  const features = [
    `${cityName}, bu haritada ${levelInfo.label.toLowerCase()} grubunda gösterilir.`,
    `Temel açıklama: ${base.factor}`,
    `${base.kpss}`,
    `${base.extra}`,
    `KPSS ipucu: Nüfus yoğunluğu, sadece toplam nüfus değil; yüzölçümü, doğal koşullar ve ekonomik faaliyetlerle birlikte yorumlanır.`
  ];

  return {
    level,
    levelLabel: levelInfo.label,
    color: levelInfo.color,
    type: base.type || levelInfo.label,
    factor: base.factor,
    kpss: base.kpss,
    extra: base.extra,
    features
  };
}

const kpssNufusData = Object.keys(NUFUS_LEVEL_BY_CITY).reduce((acc, city) => {
  acc[city] = buildNufusInfo(city);
  return acc;
}, {});
window.kpssNufusData = kpssNufusData;

function nufusSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function nufusFilterMatches(info) {
  const active = window.activeNufusFilter || "Tümü";
  return active === "Tümü" || info.level === active;
}

function clearNufus() {
  const layer = document.getElementById("nufusLayer");
  if (layer) layer.innerHTML = "";

  const tabs = document.querySelector(".nufus-filters");
  if (tabs) tabs.remove();

  document.querySelectorAll(".province").forEach(p => {
    p.style.fill = "";
    p.style.stroke = "";
    p.style.strokeWidth = "";
    p.style.opacity = "";
    p.style.pointerEvents = "";
    p.style.cursor = "";
  });

  const svg = document.getElementById("turkeySvg");
  if (svg) svg.querySelectorAll("text.seaSvg").forEach(t => t.style.display = "");
}
window.clearNufus = clearNufus;

function initNufusMenu() {
  const mapBox = document.querySelector(".turkeyMap");
  if (!mapBox) return;

  let tabs = mapBox.querySelector(".nufus-filters");
  if (!tabs) {
    tabs = document.createElement("div");
    tabs.className = "nufus-filters";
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

  const active = window.activeNufusFilter || "Tümü";
  const btnStyle = "padding: 5px 13px; font-size: 10.5px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.92); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";

  tabs.innerHTML = NUFUS_FILTERS.map(([key, label, color]) => `
    <button data-filter="${key}" style="${btnStyle} background: ${active === key ? color : '#9ca3af'}; transform: ${active === key ? 'scale(1.06)' : 'scale(1)'}; opacity: ${active === key ? '1' : '0.88'};">${label}</button>
  `).join("");

  tabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      window.activeNufusFilter = e.currentTarget.dataset.filter;
      initNufusMenu();
      renderNufusLayer();
    });
  });
}
window.initNufusMenu = initNufusMenu;

function applyNufusProvinceColors() {
  const active = window.activeNufusFilter || "Tümü";
  document.querySelectorAll(".province").forEach(path => {
    const name = path.dataset.name;
    const info = kpssNufusData[name];

    path.style.pointerEvents = "auto";
    path.style.cursor = info ? "pointer" : "default";

    if (!info) {
      path.style.fill = "#f8fafc";
      path.style.opacity = "0.7";
      path.style.stroke = "#cbd5e1";
      path.style.strokeWidth = "1";
      return;
    }

    const matches = nufusFilterMatches(info);
    path.style.fill = info.color;
    path.style.opacity = matches ? "0.84" : (active === "Tümü" ? "0.84" : "0.18");
    path.style.stroke = matches ? "#ffffff" : "#cbd5e1";
    path.style.strokeWidth = matches ? "1.45" : "1";
  });
}

function appendNufusLegend(layer) {
  const box = nufusSvg("g");
  box.setAttribute("transform", "translate(716 372)");
  box.style.pointerEvents = "none";

  box.appendChild(nufusSvg("rect", {
    x: 0, y: 0, width: 238, height: 105, rx: 16,
    fill: "rgba(255,255,255,0.92)", stroke: "rgba(17,24,39,0.12)", "stroke-width": 1.2
  }));
  box.appendChild(nufusSvg("text", { x: 14, y: 23, fill: "#111827", "font-size": 13, "font-weight": 900, textContent: "Nüfus Yoğunluğu" }));

  const rows = [
    ["Yoğun nüfuslu", NUFUS_LEVELS["Yoğun"].color],
    ["Orta yoğunluk", NUFUS_LEVELS["Orta"].color],
    ["Az / seyrek nüfuslu", NUFUS_LEVELS["Az"].color]
  ];

  rows.forEach((row, idx) => {
    const y = 45 + idx * 20;
    box.appendChild(nufusSvg("rect", { x: 16, y: y - 10, width: 16, height: 12, rx: 4, fill: row[1] }));
    box.appendChild(nufusSvg("text", { x: 42, y: y, fill: "#1f2937", "font-size": 11, "font-weight": 800, textContent: row[0] }));
  });

  layer.appendChild(box);
}

function renderNufusLayer() {
  const mapGroup = document.getElementById("mapGroup");
  if (!mapGroup) return;

  let layer = document.getElementById("nufusLayer");
  if (!layer) {
    layer = nufusSvg("g", { id: "nufusLayer" });
    mapGroup.appendChild(layer);
  }
  layer.innerHTML = "";

  const climateLayer = document.getElementById("climateLayer");
  if (climateLayer) climateLayer.style.display = "none";

  mapGroup.querySelectorAll("text.seaSvg").forEach(t => t.style.display = "");

  const selectedCityLayer = document.getElementById("selectedCityLayer");
  if (selectedCityLayer) selectedCityLayer.innerHTML = "";

  applyNufusProvinceColors();
  appendNufusLegend(layer);
}
window.renderNufusLayer = renderNufusLayer;

function hashNufusText(text) {
  let h = 0;
  String(text).split("").forEach(ch => { h = ((h << 5) - h) + ch.charCodeAt(0); h |= 0; });
  return Math.abs(h);
}

function uniqueNufusValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function makeNufusChoices(correct, pool, seed) {
  const wrongs = uniqueNufusValues(pool).filter(v => v !== correct)
    .sort((a, b) => hashNufusText(seed + a) - hashNufusText(seed + b))
    .slice(0, 3);
  return uniqueNufusValues([correct, ...wrongs])
    .sort((a, b) => hashNufusText(seed + "|" + a) - hashNufusText(seed + "|" + b));
}

function getNufusRecords() {
  return Object.entries(kpssNufusData).map(([city, info]) => ({
    city,
    level: info.level,
    levelLabel: info.levelLabel,
    factor: info.factor,
    kpss: info.kpss,
    match: `${city} - ${info.levelLabel}`
  }));
}

function getNufusQuestionsData(cityName) {
  const info = kpssNufusData[cityName];
  if (!info) return [];

  const records = getNufusRecords();
  const cities = records.map(r => r.city);
  const matches = records.map(r => r.match);
  const factors = uniqueNufusValues(records.map(r => r.factor)).concat([
    "Yükselti ve engebeli arazi nüfusu azaltır.",
    "Sanayi, ulaşım ve hizmet sektörü nüfusu artırır.",
    "Verimli ovalar tarımsal nüfus yoğunlaşmasını destekler.",
    "Kuraklık ve su kaynaklarının sınırlılığı nüfus yoğunluğunu azaltır."
  ]);
  const levelOptions = ["Yoğun", "Orta", "Az"];
  const matchAnswer = `${cityName} - ${info.levelLabel}`;

  return [
    {
      question: `${cityName} nüfus dağılışı haritasında hangi yoğunluk grubunda gösterilir?`,
      answer: info.level,
      choices: makeNufusChoices(info.level, levelOptions, cityName + "-level")
    },
    {
      question: `${cityName} için nüfusun dağılışını açıklayan temel faktör aşağıdakilerden hangisidir?`,
      answer: info.factor,
      choices: makeNufusChoices(info.factor, factors, cityName + "-factor")
    },
    {
      question: `Aşağıdaki il-nüfus yoğunluğu eşleştirmelerinden hangisi doğrudur?`,
      answer: matchAnswer,
      choices: makeNufusChoices(matchAnswer, matches, cityName + "-match")
    },
    {
      question: `"${info.kpss}" bilgisi aşağıdaki illerden hangisiyle daha doğrudan ilişkilidir?`,
      answer: cityName,
      choices: makeNufusChoices(cityName, cities, cityName + "-city")
    },
    {
      question: `KPSS'de nüfus yoğunluğu yorumlanırken ${cityName} örneği için aşağıdaki sonuçlardan hangisi çıkarılır?`,
      answer: info.extra,
      choices: makeNufusChoices(info.extra, Object.values(kpssNufusData).map(d => d.extra), cityName + "-rule")
    }
  ];
}
window.getNufusQuestionsData = getNufusQuestionsData;

function setNufusPremiumBlock(cityName, info, mode) {
  const premiumBlock = document.querySelector(".cityPremiumBlock");
  if (!premiumBlock) return;

  if (mode === "question") {
    premiumBlock.innerHTML = `
      <strong>📝 Nüfus Soruları</strong>
      <p>Seçeneklerden birine dokun. Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır.</p>
    `;
    return;
  }

  premiumBlock.innerHTML = `
    <strong>👥 Renk Mantığı</strong>
    <p><b style="color:#ef4444">Kırmızı:</b> yoğun nüfuslu, <b style="color:#f97316">turuncu:</b> orta, <b style="color:#22c55e">yeşil:</b> az/seyrek nüfuslu alan.</p>
    <p><b>KPSS mantığı:</b> Nüfus dağılışında yer şekilleri, iklim, su, sanayi, ulaşım, tarım ve turizm birlikte yorumlanır.</p>
  `;
}

function renderNufusInfoSlide(cityName) {
  const info = kpssNufusData[cityName];
  if (!info) return;

  const cityInfoCard = document.getElementById("cityInfoCard");
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");

  if (eyebrow) eyebrow.textContent = "👥 KPSS Nüfus Coğrafyası";
  if (blockTitle) blockTitle.textContent = "👥 Nüfus Bilgi Kartı";
  if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Nüfus`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = `${info.levelLabel} · ${info.type}`;

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const swipeHint = document.createElement("div");
    swipeHint.className = "citySwipeHint";
    swipeHint.textContent = `${cityName} nüfus soruları için kaydır 👉`;
    cityInfoFeatures.appendChild(swipeHint);

    (info.features || []).forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      cityInfoFeatures.appendChild(li);
    });
  }

  setNufusPremiumBlock(cityName, info, "info");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}

function renderNufusQuestionSlide(cityName) {
  const info = kpssNufusData[cityName];
  const questions = getNufusQuestionsData(cityName);
  if (!info || !questions.length) return;

  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const blockTitle = document.querySelector(".cityInfoBlock strong");
  const questionIndex = Math.max(0, Math.min((window.currentNufusSlide || 1) - 1, questions.length - 1));
  const q = questions[questionIndex];

  if (eyebrow) eyebrow.textContent = "👥 KPSS Nüfus Coğrafyası";
  if (blockTitle) blockTitle.textContent = "❓ Nüfus Sorusu";
  if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Nüfus Sorusu`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    const box = document.createElement("div");
    box.className = "questionSlide";
    if (typeof renderQuestionBlock === "function") renderQuestionBlock(box, q, questions.length, questionIndex);
    cityInfoFeatures.appendChild(box);
  }

  setNufusPremiumBlock(cityName, info, "question");
}

function renderNufusCardSlide(cityName) {
  if ((window.currentNufusSlide || 0) === 0) renderNufusInfoSlide(cityName);
  else renderNufusQuestionSlide(cityName);
}
window.renderNufusCardSlide = renderNufusCardSlide;

function showNufusCard(cityName) {
  if (!kpssNufusData[cityName]) return;
  window.activeNufusCity = cityName;
  window.currentNufusSlide = 0;
  renderNufusCardSlide(cityName);
  if (typeof setupCityCardSwipe === "function") setupCityCardSwipe();
  const cityInfoCard = document.getElementById("cityInfoCard");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}
window.showNufusCard = showNufusCard;

function handleNufusSwipe(dx) {
  const cityName = window.activeNufusCity;
  if (!cityName || !kpssNufusData[cityName]) return;
  const questions = getNufusQuestionsData(cityName);
  const maxSlide = questions.length;

  if (dx < 0) window.currentNufusSlide = Math.min(maxSlide, (window.currentNufusSlide || 0) + 1);
  else window.currentNufusSlide = Math.max(0, (window.currentNufusSlide || 0) - 1);

  renderNufusCardSlide(cityName);
}
window.handleNufusSwipe = handleNufusSwipe;
