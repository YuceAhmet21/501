/* sanayi.js - KPSS Türkiye Sanayi Haritası
   Sanayi yoğunluğu, sektör emojileri, filtreler ve bilgi kartları. */

window.activeSanayiFilter = window.activeSanayiFilter || "Tümü";

const SANAYI_FILTERS = [
  ["Tümü", "TÜMÜ", "#34495e"],
  ["Genel", "GENEL SANAYİ", "#4b5563"],
  ["Otomotiv", "OTOMOTİV", "#2563eb"],
  ["Tekstil", "TEKSTİL", "#db2777"],
  ["Demir-Çelik", "DEMİR-ÇELİK", "#111827"],
  ["Petrokimya", "PETROKİMYA", "#7c3aed"],
  ["Gıda", "GIDA", "#16a34a"],
  ["Mobilya", "MOBİLYA", "#b45309"],
  ["Makine", "MAKİNE", "#0f766e"],
  ["Liman", "LİMAN SANAYİ", "#0284c7"]
];

const SANAYI_INTENSITY_COLORS = {
  3: "#3f4652", // çok gelişmiş
  2: "#747d8c", // gelişmiş
  1: "#aeb6c2"  // belirgin sanayi
};

const SANAYI_SECTOR_EMOJIS = {
  "Genel": "🏭",
  "Otomotiv": "🚗",
  "Tekstil": "🧵",
  "Demir-Çelik": "⚒️",
  "Petrokimya": "🛢️",
  "Gıda": "🥫",
  "Mobilya": "🛋️",
  "Makine": "⚙️",
  "Liman": "⚓",
  "Savunma": "🛡️",
  "Elektronik": "🔌",
  "Seramik": "🏺",
  "Cam": "🧪"
};

const kpssSanayiData = {
  "İstanbul": {
    intensity: 3,
    coords: [28.98, 41.03],
    sectors: ["Genel", "Tekstil", "Makine", "Liman"],
    emoji: "🏭🧵⚙️",
    type: "Çok Gelişmiş Sanayi Merkezi",
    features: [
      "Türkiye'nin en büyük sanayi, ticaret, finans ve hizmet merkezidir.",
      "Tekstil, hazır giyim, gıda, makine, kimya, elektronik ve liman bağlantılı sanayi gelişmiştir.",
      "Nüfus, pazar, ulaşım, sermaye ve iş gücü avantajı sanayiyi güçlendirmiştir.",
      "KPSS ipucu: İstanbul = çok yönlü sanayi + pazar + ulaşım + liman avantajı."
    ]
  },
  "Kocaeli": {
    intensity: 3,
    coords: [29.92, 40.82],
    sectors: ["Genel", "Otomotiv", "Petrokimya", "Makine", "Liman"],
    emoji: "🏭🚗🛢️",
    type: "Ağır Sanayi ve Petrokimya Merkezi",
    features: [
      "İzmit Körfezi çevresinde ağır sanayi, otomotiv, petrokimya ve makine sanayisi gelişmiştir.",
      "TÜPRAŞ ve liman bağlantıları Kocaeli'nin sanayi gücünü artırır.",
      "İstanbul'a yakınlık, ulaşım ve pazar avantajı belirleyicidir.",
      "KPSS ipucu: Kocaeli = petrokimya + otomotiv + ağır sanayi."
    ]
  },
  "Bursa": {
    intensity: 3,
    coords: [29.06, 40.18],
    sectors: ["Genel", "Otomotiv", "Tekstil", "Makine"],
    emoji: "🚗🧵🏭",
    type: "Otomotiv ve Tekstil Merkezi",
    features: [
      "Türkiye'nin önemli otomotiv ve tekstil merkezlerindendir.",
      "Makine, metal eşya ve gıda sanayisi de gelişmiştir.",
      "Marmara Bölgesi'nin İstanbul-Kocaeli dışındaki güçlü sanayi merkezlerinden biridir.",
      "KPSS ipucu: Bursa = otomotiv + tekstil."
    ]
  },
  "İzmir": {
    intensity: 3,
    coords: [27.14, 38.42],
    sectors: ["Genel", "Petrokimya", "Gıda", "Tekstil", "Liman"],
    emoji: "🏭🛢️⚓",
    type: "Liman ve Petrokimya Sanayi Merkezi",
    features: [
      "Ege Bölgesi'nin en gelişmiş sanayi ve liman kentidir.",
      "Aliağa çevresinde petrokimya ve rafineri; gıda, tekstil ve makine sanayisi gelişmiştir.",
      "Liman, dış ticaret ve ulaşım olanakları sanayiyi destekler.",
      "KPSS ipucu: İzmir = Ege'nin sanayi merkezi + liman + Aliağa petrokimya."
    ]
  },
  "Ankara": {
    intensity: 3,
    coords: [32.86, 39.93],
    sectors: ["Genel", "Makine", "Savunma", "Gıda"],
    emoji: "🏭⚙️🛡️",
    type: "Makine ve Savunma Sanayi Merkezi",
    features: [
      "Başkent olması, ulaşım ve pazar olanakları Ankara'da sanayiyi geliştirmiştir.",
      "Makine, savunma, gıda, mobilya ve metal sanayisi önemlidir.",
      "İç Anadolu'nun en güçlü sanayi merkezlerinden biridir.",
      "KPSS ipucu: Ankara = savunma + makine + başkent etkisi."
    ]
  },
  "Gaziantep": {
    intensity: 3,
    coords: [37.38, 37.07],
    sectors: ["Genel", "Tekstil", "Gıda", "Makine"],
    emoji: "🧵🥫🏭",
    type: "Tekstil ve Gıda Sanayi Merkezi",
    features: [
      "Güneydoğu Anadolu'nun en önemli sanayi merkezlerinden biridir.",
      "Tekstil, halı, gıda, plastik ve makine sanayisi gelişmiştir.",
      "Organize sanayi bölgeleri ve girişimcilik kültürü sanayiyi güçlendirmiştir.",
      "KPSS ipucu: Gaziantep = halı/tekstil + gıda + Güneydoğu sanayi merkezi."
    ]
  },
  "Adana": {
    intensity: 2,
    coords: [35.32, 37.00],
    sectors: ["Genel", "Tekstil", "Gıda", "Makine"],
    emoji: "🧵🥫🏭",
    type: "Pamuk, Tekstil ve Gıda Sanayi Merkezi",
    features: [
      "Çukurova'nın tarımsal hammaddesi Adana'da tekstil ve gıda sanayisini desteklemiştir.",
      "Pamuklu dokuma, gıda, makine ve kimya sanayisi gelişmiştir.",
      "Ulaşım ve limanlara yakınlık sanayiyi destekleyen faktörlerdir.",
      "KPSS ipucu: Adana = Çukurova + pamuk + tekstil/gıda."
    ]
  },
  "Manisa": {
    intensity: 2,
    coords: [27.43, 38.61],
    sectors: ["Genel", "Elektronik", "Gıda", "Makine"],
    emoji: "🏭🔌🥫",
    type: "Elektronik ve Gıda Sanayi Merkezi",
    features: [
      "İzmir'e yakınlığı Manisa sanayisinin gelişmesini kolaylaştırmıştır.",
      "Elektronik, beyaz eşya, gıda ve makine sanayisi önemlidir.",
      "Organize sanayi bölgeleri güçlüdür.",
      "KPSS ipucu: Manisa = İzmir etkisi + elektronik/beyaz eşya + gıda."
    ]
  },
  "Denizli": {
    intensity: 2,
    coords: [29.09, 37.78],
    sectors: ["Genel", "Tekstil"],
    emoji: "🧵🏭",
    type: "Tekstil Sanayi Merkezi",
    features: [
      "Denizli özellikle tekstil ve havlu-bornoz üretimiyle tanınır.",
      "İhracata dönük sanayi gelişmiştir.",
      "Ege'nin iç kesimlerinde sanayileşmiş merkezlerden biridir.",
      "KPSS ipucu: Denizli = tekstil/havlu-bornoz."
    ]
  },
  "Kayseri": {
    intensity: 2,
    coords: [35.48, 38.72],
    sectors: ["Genel", "Mobilya", "Gıda", "Makine"],
    emoji: "🛋️🏭🥫",
    type: "Mobilya ve Gıda Sanayi Merkezi",
    features: [
      "Kayseri, İç Anadolu'da sanayisi gelişmiş önemli merkezlerden biridir.",
      "Mobilya, gıda, tekstil ve makine sanayisi öne çıkar.",
      "Ticaret geleneği ve organize sanayi bölgeleri gelişmeyi desteklemiştir.",
      "KPSS ipucu: Kayseri = mobilya + İç Anadolu sanayi merkezi."
    ]
  },
  "Konya": {
    intensity: 2,
    coords: [32.49, 37.87],
    sectors: ["Genel", "Makine", "Gıda"],
    emoji: "⚙️🥫🏭",
    type: "Makine ve Tarıma Dayalı Sanayi Merkezi",
    features: [
      "Konya'da tarım makineleri, gıda, otomotiv yan sanayi ve makine sanayisi gelişmiştir.",
      "Geniş tarım alanları gıda ve tarım makineleri sanayisini destekler.",
      "İç Anadolu'nun önemli üretim ve sanayi merkezlerindendir.",
      "KPSS ipucu: Konya = tarım makineleri + gıda + makine."
    ]
  },
  "Sakarya": {
    intensity: 2,
    coords: [30.40, 40.78],
    sectors: ["Genel", "Otomotiv", "Makine"],
    emoji: "🚗🏭",
    type: "Otomotiv Sanayi Merkezi",
    features: [
      "Sakarya otomotiv ve yan sanayi bakımından önemlidir.",
      "Marmara sanayi kuşağının doğu uzantısında yer alır.",
      "İstanbul-Kocaeli-Bursa hattına yakınlık avantaj sağlar.",
      "KPSS ipucu: Sakarya = otomotiv + Marmara sanayi kuşağı."
    ]
  },
  "Eskişehir": {
    intensity: 2,
    coords: [30.52, 39.78],
    sectors: ["Genel", "Makine", "Savunma", "Seramik"],
    emoji: "⚙️🏭🛡️",
    type: "Makine, Havacılık ve Seramik Merkezi",
    features: [
      "Eskişehir'de makine, havacılık, savunma ve seramik sanayisi gelişmiştir.",
      "Ulaşım bağlantıları ve nitelikli iş gücü sanayiyi destekler.",
      "İç Batı Anadolu'nun önemli sanayi merkezlerindendir.",
      "KPSS ipucu: Eskişehir = havacılık/savunma + seramik + makine."
    ]
  },
  "Tekirdağ": {
    intensity: 2,
    coords: [27.51, 41.00],
    sectors: ["Genel", "Tekstil", "Gıda", "Liman"],
    emoji: "🧵⚓🏭",
    type: "Trakya Sanayi Merkezi",
    features: [
      "Tekirdağ, İstanbul'a yakınlığı ve liman bağlantılarıyla sanayileşmiştir.",
      "Tekstil, gıda, kimya ve liman bağlantılı sanayi gelişmiştir.",
      "Çorlu-Çerkezköy çevresi sanayi yoğunluğu bakımından önemlidir.",
      "KPSS ipucu: Tekirdağ = Trakya sanayi kuşağı + tekstil + liman."
    ]
  },
  "Mersin": {
    intensity: 2,
    coords: [34.64, 36.81],
    sectors: ["Genel", "Gıda", "Liman", "Petrokimya"],
    emoji: "⚓🥫🏭",
    type: "Liman ve Gıda Sanayi Merkezi",
    features: [
      "Mersin Limanı, kentin sanayi ve ticaret gücünü artırır.",
      "Gıda, kimya, lojistik ve liman bağlantılı sanayi gelişmiştir.",
      "Çukurova'nın tarımsal ürünleri gıda sanayisini destekler.",
      "KPSS ipucu: Mersin = liman + gıda + lojistik."
    ]
  },
  "Hatay": {
    intensity: 2,
    coords: [36.20, 36.40],
    sectors: ["Genel", "Demir-Çelik", "Liman"],
    emoji: "⚒️⚓🏭",
    type: "İskenderun Demir-Çelik ve Liman Sanayi",
    features: [
      "İskenderun çevresi demir-çelik ve liman sanayisi bakımından önemlidir.",
      "Ağır sanayi ve dış ticaret bağlantısı gelişmiştir.",
      "Doğu Akdeniz'de stratejik sanayi ve liman merkezidir.",
      "KPSS ipucu: Hatay/İskenderun = demir-çelik + liman."
    ]
  },
  "Zonguldak": {
    intensity: 1,
    coords: [31.79, 41.45],
    sectors: ["Demir-Çelik", "Genel", "Liman"],
    emoji: "⚒️🏭",
    type: "Taşkömürü ve Demir-Çelik Sanayi",
    features: [
      "Zonguldak taşkömürü havzası ile tanınır.",
      "Ereğli çevresinde demir-çelik sanayisi gelişmiştir.",
      "Maden kaynakları sanayi kuruluşlarının yer seçiminde etkili olmuştur.",
      "KPSS ipucu: Zonguldak/Ereğli = taşkömürü + demir-çelik."
    ]
  },
  "Karabük": {
    intensity: 1,
    coords: [32.63, 41.20],
    sectors: ["Demir-Çelik", "Genel"],
    emoji: "⚒️🏭",
    type: "Demir-Çelik Sanayi Merkezi",
    features: [
      "Karabük, Türkiye'de demir-çelik sanayisinin klasik merkezlerinden biridir.",
      "Kardemir sanayi kimliği açısından ayırt edicidir.",
      "Hammadde ve enerji kaynaklarına yakınlık kuruluşta etkili olmuştur.",
      "KPSS ipucu: Karabük = Kardemir + demir-çelik."
    ]
  },
  "Kırıkkale": {
    intensity: 1,
    coords: [33.52, 39.85],
    sectors: ["Savunma", "Petrokimya", "Makine", "Genel"],
    emoji: "🛡️🛢️",
    type: "Savunma ve Rafineri Sanayi",
    features: [
      "Kırıkkale savunma sanayi ve rafineri faaliyetleriyle öne çıkar.",
      "Ankara'ya yakınlığı ve ulaşım bağlantıları sanayiyi destekler.",
      "Makine, metal ve kimya sanayisi de önemlidir.",
      "KPSS ipucu: Kırıkkale = MKE/savunma + rafineri."
    ]
  },
  "Balıkesir": {
    intensity: 1,
    coords: [27.89, 39.65],
    sectors: ["Gıda", "Genel", "Liman"],
    emoji: "🥫🏭",
    type: "Gıda ve Tarıma Dayalı Sanayi",
    features: [
      "Balıkesir'de gıda, yem, süt ürünleri ve tarıma dayalı sanayi gelişmiştir.",
      "Marmara ve Ege arasında ulaşım bağlantıları güçlüdür.",
      "Bandırma çevresi liman ve sanayi faaliyetleriyle önemlidir.",
      "KPSS ipucu: Balıkesir = gıda + Bandırma liman/sanayi."
    ]
  },
  "Bilecik": {
    intensity: 1,
    coords: [29.98, 40.15],
    sectors: ["Seramik", "Genel"],
    emoji: "🏺🏭",
    type: "Seramik Sanayi Merkezi",
    features: [
      "Bilecik-Bozüyük çevresi seramik sanayisiyle tanınır.",
      "Hammadde, ulaşım ve Marmara'ya yakınlık sanayiyi destekler.",
      "Marmara sanayi kuşağının iç kesime uzanan merkezlerindendir.",
      "KPSS ipucu: Bilecik/Bozüyük = seramik."
    ]
  },
  "Kütahya": {
    intensity: 1,
    coords: [29.98, 39.42],
    sectors: ["Seramik", "Cam", "Genel"],
    emoji: "🏺🧪",
    type: "Seramik ve Porselen Sanayi",
    features: [
      "Kütahya seramik, çini ve porselen sanayisiyle öne çıkar.",
      "Yerel hammadde kaynakları sanayinin gelişmesinde etkilidir.",
      "İç Batı Anadolu'nun geleneksel sanayi merkezlerindendir.",
      "KPSS ipucu: Kütahya = çini/seramik/porselen."
    ]
  },
  "Afyon": {
    intensity: 1,
    coords: [30.54, 38.76],
    sectors: ["Gıda", "Genel"],
    emoji: "🥫🏭",
    type: "Gıda ve Mermer İşleme Sanayi",
    features: [
      "Afyon'da gıda, mermer işleme ve tarıma dayalı sanayi önemlidir.",
      "Sucuk, kaymak ve mermer ekonomik kimlikte öne çıkar.",
      "Ulaşım kavşağı olması sanayi ve ticareti destekler.",
      "KPSS ipucu: Afyon = gıda + mermer işleme."
    ]
  },
  "Samsun": {
    intensity: 1,
    coords: [36.33, 41.29],
    sectors: ["Gıda", "Liman", "Genel"],
    emoji: "⚓🥫",
    type: "Karadeniz Liman ve Gıda Sanayi Merkezi",
    features: [
      "Samsun, Orta Karadeniz'in önemli liman ve sanayi kentidir.",
      "Gıda, tütün, makine ve liman bağlantılı sanayi gelişmiştir.",
      "Karadeniz kıyısında ulaşım ve ticaret bakımından önemlidir.",
      "KPSS ipucu: Samsun = Karadeniz liman + gıda/tütün."
    ]
  }
};
window.kpssSanayiData = kpssSanayiData;

function sanayiSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function sanayiFilterMatches(info) {
  const active = window.activeSanayiFilter || "Tümü";
  return active === "Tümü" || info.sectors.includes(active);
}

function clearSanayi() {
  const layer = document.getElementById("sanayiLayer");
  if (layer) layer.innerHTML = "";

  const tabs = document.querySelector(".sanayi-filters");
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
window.clearSanayi = clearSanayi;

function initSanayiMenu() {
  const mapBox = document.querySelector(".turkeyMap");
  if (!mapBox) return;

  let tabs = mapBox.querySelector(".sanayi-filters");
  if (!tabs) {
    tabs = document.createElement("div");
    tabs.className = "sanayi-filters";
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

  const active = window.activeSanayiFilter || "Tümü";
  const btnStyle = "padding: 5px 12px; font-size: 11px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.92); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";

  tabs.innerHTML = SANAYI_FILTERS.map(([key, label, color]) => `
    <button data-filter="${key}" style="${btnStyle} background: ${active === key ? color : '#9ca3af'}; transform: ${active === key ? 'scale(1.06)' : 'scale(1)'}; opacity: ${active === key ? '1' : '0.88'};">${label}</button>
  `).join("");

  tabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      window.activeSanayiFilter = e.currentTarget.dataset.filter;
      initSanayiMenu();
      renderSanayiLayer();
    });
  });
}
window.initSanayiMenu = initSanayiMenu;

function applySanayiProvinceColors() {
  const active = window.activeSanayiFilter || "Tümü";
  document.querySelectorAll(".province").forEach(path => {
    const name = path.dataset.name;
    const info = kpssSanayiData[name];

    path.style.pointerEvents = "auto";
    path.style.cursor = info ? "pointer" : "default";

    if (!info) {
      // Sanayi modunda iklim arka planı görünmesin diye tüm illere temiz açık taban veriyoruz.
      path.style.fill = "#f4f7fb";
      path.style.opacity = active === "Tümü" ? "0.72" : "0.30";
      path.style.stroke = "#cbd5e1";
      path.style.strokeWidth = "1";
      return;
    }

    const matches = sanayiFilterMatches(info);
    path.style.fill = SANAYI_INTENSITY_COLORS[info.intensity] || "#aeb6c2";
    path.style.opacity = matches ? "1" : "0.28";
    path.style.stroke = matches ? "#ffffff" : "#cbd5e1";
    path.style.strokeWidth = matches ? "1.6" : "1";
  });
}

function appendSanayiLegend(layer) {
  const x = 735, y = 382;
  const box = sanayiSvg("g");
  box.setAttribute("transform", `translate(${x} ${y})`);
  box.style.pointerEvents = "none";

  const bg = sanayiSvg("rect", {
    x: 0, y: 0, width: 218, height: 98, rx: 16,
    fill: "rgba(255,255,255,0.92)", stroke: "rgba(17,24,39,0.12)", "stroke-width": 1.2
  });
  box.appendChild(bg);

  const title = sanayiSvg("text", { x: 14, y: 22, fill: "#111827", "font-size": 13, "font-weight": 900, textContent: "Sanayi Yoğunluğu" });
  box.appendChild(title);

  const rows = [
    ["Çok gelişmiş", SANAYI_INTENSITY_COLORS[3]],
    ["Gelişmiş", SANAYI_INTENSITY_COLORS[2]],
    ["Belirgin sanayi", SANAYI_INTENSITY_COLORS[1]]
  ];
  rows.forEach((row, idx) => {
    box.appendChild(sanayiSvg("rect", { x: 16, y: 36 + idx * 18, width: 24, height: 10, rx: 4, fill: row[1] }));
    box.appendChild(sanayiSvg("text", { x: 48, y: 46 + idx * 18, fill: "#1f2937", "font-size": 11, "font-weight": 800, textContent: row[0] }));
  });
  layer.appendChild(box);
}

function renderSanayiLayer() {
  const mapGroup = document.getElementById("mapGroup");
  if (!mapGroup) return;

  let layer = document.getElementById("sanayiLayer");
  if (!layer) {
    layer = sanayiSvg("g", { id: "sanayiLayer" });
    mapGroup.appendChild(layer);
  }
  layer.innerHTML = "";

  const climateLayer = document.getElementById("climateLayer");
  if (climateLayer) climateLayer.style.display = "none";

  const baseSeaTexts = mapGroup.querySelectorAll("text.seaSvg");
  baseSeaTexts.forEach(t => t.style.display = "");

  if (document.getElementById("selectedCityLayer")) {
    document.getElementById("selectedCityLayer").innerHTML = "";
  }

  applySanayiProvinceColors();
  appendSanayiLegend(layer);

  Object.entries(kpssSanayiData).forEach(([name, info]) => {
    if (!sanayiFilterMatches(info)) return;
    const [x, y] = typeof project === "function" ? project(info.coords[0], info.coords[1]) : [0, 0];

    const group = sanayiSvg("g");
    group.style.cursor = "pointer";

    const hit = sanayiSvg("circle", { cx: x, cy: y, r: 20, fill: "transparent" });
    group.appendChild(hit);

    const halo = sanayiSvg("circle", {
      cx: x, cy: y, r: 8 + info.intensity,
      fill: "rgba(255,255,255,0.78)", stroke: "rgba(17,24,39,0.18)", "stroke-width": 0.8
    });
    halo.style.pointerEvents = "none";
    group.appendChild(halo);

    const emoji = sanayiSvg("text", {
      x, y: y + 4, "text-anchor": "middle", "font-size": info.intensity === 3 ? 12 : 11,
      "font-weight": 900, textContent: info.emoji || "🏭"
    });
    emoji.style.pointerEvents = "none";
    group.appendChild(emoji);

    const label = sanayiSvg("text", {
      x, y: y - 12, "text-anchor": "middle", fill: "#111827", "font-size": 7.5,
      "font-weight": 900, textContent: name
    });
    label.style.textShadow = "0 0 4px #fff, 0 0 4px #fff, 0 0 5px #fff";
    label.style.pointerEvents = "none";
    group.appendChild(label);

    group.addEventListener("click", (e) => {
      e.stopPropagation();
      showSanayiCard(name);
    });

    layer.appendChild(group);
  });
}
window.renderSanayiLayer = renderSanayiLayer;

function showSanayiCard(cityName) {
  const info = kpssSanayiData[cityName];
  if (!info) return;

  const cityInfoCard = document.getElementById("cityInfoCard");
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const eyebrow = document.querySelector(".cityInfoEyebrow");
  const premiumBlock = document.querySelector(".cityPremiumBlock");

  if (eyebrow) eyebrow.textContent = "🏭 Sanayi Bilgi Kartı";
  if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Sanayisi`;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "KPSS Sanayi Merkezi";

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    info.features.forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      cityInfoFeatures.appendChild(li);
    });
  }

  if (premiumBlock) {
    const sectorLabels = info.sectors.map(s => `${SANAYI_SECTOR_EMOJIS[s] || "🏭"} ${s}`).join("  ");
    premiumBlock.innerHTML = `
      <strong>🏭 Öne Çıkan Sanayi Kolları</strong>
      <p>${sectorLabels}</p>
      <p><b>Harita notu:</b> Renk koyulaştıkça sanayi yoğunluğu artar. Emoji, KPSS'de o şehirle birlikte hatırlanacak sanayi kolunu gösterir.</p>
    `;
  }

  if (cityInfoCard) cityInfoCard.classList.add("active");
}
window.showSanayiCard = showSanayiCard;

/* ==========================================================
   SANAYİ BİLGİ KARTI + KPSS TARZI SORU MOTORU
   Gemini metnindeki faydalı KPSS notları ayıklandı; uygulamanın
   mevcut kart/soru mimarisi bozulmadan sanayi moduna bağlandı.
   ========================================================== */
(function enhanceSanayiCardsAndQuestions(){
  const data = window.kpssSanayiData;
  if (!data) return;

  // Haritada zaten Hatay olarak işaretlediğimiz İskenderun bilgisi ve
  // KPSS'de sık geçen Batman rafineri bilgisi dahil edildi.
  if (!data["Batman"]) {
    data["Batman"] = {
      intensity: 1,
      coords: [41.14, 37.88],
      sectors: ["Petrokimya", "Genel"],
      emoji: "🛢️🏭",
      type: "Petrol Rafinerisi ve Hammaddeye Dayalı Sanayi",
      features: [
        "Batman, Türkiye'de petrol çıkarımı ve rafineri faaliyetleriyle öne çıkan merkezlerdendir.",
        "Raman ve Garzan çevresindeki petrol sahaları sanayinin gelişmesinde etkili olmuştur.",
        "Sanayinin yer seçiminde hammaddeye yakınlık belirleyici faktördür.",
        "KPSS ipucu: Batman = yerli petrol + rafineri + hammaddeye yakınlık."
      ]
    };
  }

  const metaOverrides = {
    "İstanbul": {
      signature: "Çok yönlü sanayi; hammadde değil pazar, sermaye, ulaşım ve iş gücü avantajı belirleyicidir.",
      factor: "Pazar, sermaye, ulaşım ve iş gücü",
      match: "çok yönlü sanayi, pazar ve liman avantajı",
      sectorAnswer: "Tekstil, makine, kimya, gıda ve liman bağlantılı sanayi"
    },
    "Kocaeli": {
      signature: "TÜPRAŞ İzmit, petrokimya, otomotiv ve ağır sanayiyle öne çıkar.",
      factor: "Liman, ulaşım ve İstanbul pazarına yakınlık",
      match: "petrokimya, otomotiv ve ağır sanayi",
      sectorAnswer: "Petrokimya, otomotiv ve ağır sanayi"
    },
    "Bursa": {
      signature: "Otomotiv ve tekstil sanayisiyle öne çıkan Marmara sanayi merkezidir.",
      factor: "Ulaşım, pazar, iş gücü ve sanayi birikimi",
      match: "otomotiv ve tekstil",
      sectorAnswer: "Otomotiv ve tekstil"
    },
    "İzmir": {
      signature: "Aliağa çevresindeki rafineri/petrokimya ve liman bağlantılı sanayiyle öne çıkar.",
      factor: "Liman, dış ticaret ve geniş hinterland",
      match: "Ege'nin liman, petrokimya ve sanayi merkezi",
      sectorAnswer: "Petrokimya, gıda, tekstil ve liman sanayisi"
    },
    "Ankara": {
      signature: "Başkent etkisiyle savunma, makine ve metal sanayisi gelişmiştir.",
      factor: "Başkent, pazar, ulaşım ve nitelikli iş gücü",
      match: "savunma ve makine sanayisi",
      sectorAnswer: "Savunma ve makine sanayisi"
    },
    "Gaziantep": {
      signature: "Halı, tekstil, gıda ve plastik sanayisiyle Güneydoğu'nun güçlü sanayi merkezidir.",
      factor: "Organize sanayi, girişimcilik ve bölgesel pazar",
      match: "halı, tekstil ve gıda sanayisi",
      sectorAnswer: "Tekstil, halı ve gıda sanayisi"
    },
    "Adana": {
      signature: "Çukurova'nın pamuk ve tarımsal hammaddesi tekstil ile gıda sanayisini geliştirmiştir.",
      factor: "Tarımsal hammadde ve ulaşım",
      match: "Çukurova pamuk, tekstil ve gıda sanayisi",
      sectorAnswer: "Pamuklu dokuma, gıda ve makine sanayisi"
    },
    "Manisa": {
      signature: "İzmir'e yakınlığı, organize sanayisi ve elektronik/beyaz eşya üretimiyle öne çıkar.",
      factor: "İzmir'e yakınlık, ulaşım ve organize sanayi",
      match: "elektronik, beyaz eşya ve gıda sanayisi",
      sectorAnswer: "Elektronik, beyaz eşya ve gıda sanayisi"
    },
    "Denizli": {
      signature: "Tekstil, havlu ve bornoz üretimiyle tanınan Ege iç kesim sanayi merkezidir.",
      factor: "Sanayi birikimi, girişimcilik ve ihracat bağlantısı",
      match: "tekstil, havlu ve bornoz",
      sectorAnswer: "Tekstil ve dokuma sanayisi"
    },
    "Kayseri": {
      signature: "Mobilya, gıda, tekstil ve makine sanayisiyle İç Anadolu'nun önemli merkezidir.",
      factor: "Ticaret geleneği, ulaşım ve organize sanayi",
      match: "mobilya ve gıda sanayisi",
      sectorAnswer: "Mobilya, gıda ve makine sanayisi"
    },
    "Konya": {
      signature: "Tarım makineleri, gıda ve makine sanayisi geniş tarım alanlarıyla ilişkilidir.",
      factor: "Tarımsal hammadde, geniş pazar ve ulaşım",
      match: "tarım makineleri, gıda ve makine sanayisi",
      sectorAnswer: "Tarım makineleri, gıda ve makine sanayisi"
    },
    "Sakarya": {
      signature: "Marmara sanayi kuşağında otomotiv ve yan sanayiyle öne çıkar.",
      factor: "Marmara sanayi kuşağına ve pazara yakınlık",
      match: "otomotiv ve yan sanayi",
      sectorAnswer: "Otomotiv ve yan sanayi"
    },
    "Eskişehir": {
      signature: "Makine, havacılık, savunma ve seramik sanayisiyle İç Batı Anadolu'da öne çıkar.",
      factor: "Ulaşım, nitelikli iş gücü ve sanayi birikimi",
      match: "havacılık, savunma, makine ve seramik",
      sectorAnswer: "Makine, havacılık, savunma ve seramik sanayisi"
    },
    "Tekirdağ": {
      signature: "Çorlu-Çerkezköy çevresiyle Trakya sanayi kuşağının önemli merkezidir.",
      factor: "İstanbul'a yakınlık, ulaşım ve liman bağlantısı",
      match: "Trakya sanayi kuşağı, tekstil ve gıda",
      sectorAnswer: "Tekstil, gıda, kimya ve liman bağlantılı sanayi"
    },
    "Mersin": {
      signature: "Mersin Limanı, gıda, lojistik ve liman bağlantılı sanayiyi geliştirmiştir.",
      factor: "Liman, lojistik ve Çukurova tarımsal hammaddesi",
      match: "liman, lojistik ve gıda sanayisi",
      sectorAnswer: "Liman, gıda ve lojistik sanayisi"
    },
    "Hatay": {
      signature: "İskenderun çevresi demir-çelik ve liman sanayisiyle öne çıkar.",
      factor: "Liman, ithalat-ihracat ve ulaşım avantajı",
      match: "İskenderun demir-çelik ve liman sanayisi",
      sectorAnswer: "Demir-çelik ve liman sanayisi"
    },
    "Zonguldak": {
      signature: "Taşkömürü havzası ve Ereğli demir-çelik sanayisiyle ayırt edilir.",
      factor: "Enerji kaynağına ve limana yakınlık",
      match: "taşkömürü ve Ereğli demir-çelik",
      sectorAnswer: "Taşkömürü, demir-çelik ve liman sanayisi"
    },
    "Karabük": {
      signature: "Kardemir ile tanınır; kuruluşta Zonguldak taşkömürüne yakınlık etkili olmuştur.",
      factor: "Enerji kaynağına yakınlık ve demiryolu bağlantısı",
      match: "Kardemir ve demir-çelik",
      sectorAnswer: "Demir-çelik sanayisi"
    },
    "Kırıkkale": {
      signature: "MKE savunma sanayi ve deniz kıyısında olmayan rafineriyle öne çıkar.",
      factor: "Stratejik konum, Ankara'ya yakınlık ve boru hattı bağlantısı",
      match: "MKE, savunma sanayi ve Orta Anadolu Rafinerisi",
      sectorAnswer: "Savunma, makine ve rafineri sanayisi"
    },
    "Balıkesir": {
      signature: "Gıda, yem, süt ürünleri ve Bandırma çevresindeki liman-sanayi faaliyetleriyle öne çıkar.",
      factor: "Tarımsal hammadde, ulaşım ve liman bağlantısı",
      match: "gıda ve Bandırma liman/sanayi",
      sectorAnswer: "Gıda, yem, süt ürünleri ve liman sanayisi"
    },
    "Bilecik": {
      signature: "Bozüyük çevresinde seramik ve sanayi faaliyetleriyle Marmara kuşağına bağlanır.",
      factor: "Hammadde, ulaşım ve Marmara'ya yakınlık",
      match: "Bozüyük seramik sanayisi",
      sectorAnswer: "Seramik sanayisi"
    },
    "Kütahya": {
      signature: "Çini, seramik ve porselen sanayisiyle tanınır.",
      factor: "Yerel hammadde ve geleneksel üretim birikimi",
      match: "çini, seramik ve porselen",
      sectorAnswer: "Seramik, çini ve porselen sanayisi"
    },
    "Afyon": {
      signature: "Gıda, mermer işleme ve ulaşım kavşağı kimliğiyle öne çıkar.",
      factor: "Tarımsal hammadde, mermer kaynakları ve ulaşım",
      match: "gıda ve mermer işleme",
      sectorAnswer: "Gıda ve mermer işleme sanayisi"
    },
    "Samsun": {
      signature: "Orta Karadeniz'in liman, gıda, tütün ve klasik bakır işletmeleri merkezidir.",
      factor: "Liman, ulaşım ve geniş hinterland",
      match: "Karadeniz limanı, gıda/tütün ve bakır işletmeleri",
      sectorAnswer: "Gıda, tütün, liman ve bakır işletmeleri"
    },
    "Batman": {
      signature: "Raman-Garzan petrol sahalarına yakınlık rafineri sanayisini geliştirmiştir.",
      factor: "Hammaddeye yakınlık",
      match: "yerli petrol ve rafineri",
      sectorAnswer: "Petrol rafinerisi ve petrole dayalı sanayi"
    }
  };

  Object.entries(data).forEach(([city, info]) => {
    const meta = metaOverrides[city] || {};
    info.signature = meta.signature || info.features?.[3] || info.features?.[0] || info.type;
    info.factor = meta.factor || "Ulaşım, pazar ve hammadde bağlantısı";
    info.match = meta.match || info.type || "sanayi merkezi";
    info.sectorAnswer = meta.sectorAnswer || (info.sectors || ["Genel"]).join(", ");
  });

  // Yanlış/eksik kalabilecek kritik kartları KPSS notlarıyla netleştiriyoruz.
  if (data["İstanbul"]) {
    data["İstanbul"].features = [
      "Türkiye'nin en büyük sanayi, ticaret, finans ve pazar merkezidir.",
      "Sanayinin gelişmesinde hammaddeye yakınlık değil; pazar, sermaye, ulaşım, liman ve iş gücü etkilidir.",
      "Tekstil, hazır giyim, gıda, makine, kimya, elektronik ve liman bağlantılı sanayi gelişmiştir.",
      "KPSS ipucu: İstanbul = çok yönlü sanayi + pazar/sermaye/ulaşım üstünlüğü."
    ];
  }
  if (data["Karabük"]) {
    data["Karabük"].features = [
      "Türkiye'nin klasik demir-çelik merkezlerinden biridir; Kardemir ile tanınır.",
      "KPSS'de önemli nokta: Karabük'te demir madeni çıkarıldığı için değil, Zonguldak taşkömürüne yakınlık ve ulaşım nedeniyle gelişmiştir.",
      "Ağır sanayi, makine ve metal endüstrisi şehrin sanayi kimliğini oluşturur.",
      "KPSS ipucu: Karabük = Kardemir + demir-çelik + enerji kaynağına yakınlık."
    ];
  }
  if (data["Zonguldak"]) {
    data["Zonguldak"].features = [
      "Taşkömürü havzası Türkiye sanayi coğrafyasında Zonguldak'ı özel kılar.",
      "Ereğli çevresinde demir-çelik sanayisi gelişmiştir.",
      "Taşkömürü, ağır sanayi ve termik enerji faaliyetleri için temel avantaj sağlamıştır.",
      "KPSS ipucu: Zonguldak/Ereğli = taşkömürü + demir-çelik."
    ];
  }
  if (data["Samsun"]) {
    data["Samsun"].features = [
      "Orta Karadeniz'in en önemli liman ve sanayi kentlerinden biridir.",
      "Gıda, tütün, makine ve liman bağlantılı sanayi gelişmiştir.",
      "KPSS klasik bilgi: Bakır işletmeleri için liman ve ulaşım avantajı önemlidir; bakır her zaman fabrika ilinde çıkarılmak zorunda değildir.",
      "KPSS ipucu: Samsun = Karadeniz limanı + gıda/tütün + geniş hinterland."
    ];
  }
  if (data["Kırıkkale"]) {
    data["Kırıkkale"].features = [
      "Makine ve Kimya Endüstrisi geleneğiyle savunma sanayisinde öne çıkar.",
      "Orta Anadolu Rafinerisi, deniz kıyısında olmadan boru hattı ve stratejik konumla açıklanır.",
      "Ankara'ya yakınlık ve ulaşım bağlantıları sanayiyi destekler.",
      "KPSS ipucu: Kırıkkale = MKE/savunma + rafineri + stratejik konum."
    ];
  }
  if (data["Hatay"]) {
    data["Hatay"].features = [
      "İskenderun çevresi demir-çelik ve liman sanayisiyle öne çıkar.",
      "Demir-çelik tesislerinin yer seçiminde liman, ithalat-ihracat ve ulaşım avantajı belirleyicidir.",
      "Doğu Akdeniz'de ağır sanayi ve dış ticaret bağlantısı güçlüdür.",
      "KPSS ipucu: Hatay/İskenderun = demir-çelik + liman."
    ];
  }

  function hashText(text) {
    let h = 0;
    String(text).split("").forEach(ch => { h = ((h << 5) - h) + ch.charCodeAt(0); h |= 0; });
    return Math.abs(h);
  }

  function uniqueValues(values) {
    return [...new Set(values.filter(Boolean))];
  }

  function makeChoices(correct, pool, seed) {
    const wrongs = uniqueValues(pool).filter(v => v !== correct)
      .sort((a, b) => hashText(seed + a) - hashText(seed + b))
      .slice(0, 3);
    const choices = uniqueValues([correct, ...wrongs]);
    // Cevap sürekli A şıkkı olmasın diye deterministik karıştırma.
    return choices.sort((a, b) => hashText(seed + "|" + a) - hashText(seed + "|" + b));
  }

  const FACTOR_OPTIONS = [
    "Pazar, sermaye, ulaşım ve iş gücü",
    "Liman, ulaşım ve İstanbul pazarına yakınlık",
    "Ulaşım, pazar, iş gücü ve sanayi birikimi",
    "Liman, dış ticaret ve geniş hinterland",
    "Başkent, pazar, ulaşım ve nitelikli iş gücü",
    "Tarımsal hammadde ve ulaşım",
    "Organize sanayi, girişimcilik ve bölgesel pazar",
    "Hammaddeye yakınlık",
    "Enerji kaynağına yakınlık ve demiryolu bağlantısı",
    "Liman, ithalat-ihracat ve ulaşım avantajı",
    "Stratejik konum, Ankara'ya yakınlık ve boru hattı bağlantısı",
    "Yerel hammadde ve geleneksel üretim birikimi"
  ];

  function getAllSanayiRecords() {
    return Object.entries(data).map(([city, info]) => ({
      city,
      signature: info.signature,
      factor: info.factor,
      match: `${city} - ${info.match}`,
      sectorAnswer: info.sectorAnswer
    }));
  }

  function getSanayiQuestionsData(cityName) {
    const info = data[cityName];
    if (!info) return [];

    const records = getAllSanayiRecords();
    const cityNames = records.map(r => r.city);
    const signatures = records.map(r => r.signature);
    const matches = records.map(r => r.match);
    const sectorAnswers = records.map(r => r.sectorAnswer);
    const matchAnswer = `${cityName} - ${info.match}`;

    return [
      {
        question: `${cityName} sanayisiyle ilgili aşağıdaki yargılardan hangisi KPSS açısından en ayırt edici bilgidir?`,
        answer: info.signature,
        choices: makeChoices(info.signature, signatures, cityName + "-signature")
      },
      {
        question: `Aşağıdaki sanayi merkezi-eşleştirme bilgilerinden hangisi doğrudur?`,
        answer: matchAnswer,
        choices: makeChoices(matchAnswer, matches, cityName + "-match")
      },
      {
        question: `${cityName}'de sanayinin gelişmesinde aşağıdaki faktörlerden hangisi daha belirleyicidir?`,
        answer: info.factor,
        choices: makeChoices(info.factor, FACTOR_OPTIONS, cityName + "-factor")
      },
      {
        question: `"${info.signature}" bilgisi aşağıdaki illerden hangisiyle eşleştirilir?`,
        answer: cityName,
        choices: makeChoices(cityName, cityNames, cityName + "-city")
      },
      {
        question: `${cityName} için KPSS'de birlikte hatırlanması gereken sanayi kolu aşağıdakilerden hangisidir?`,
        answer: info.sectorAnswer,
        choices: makeChoices(info.sectorAnswer, sectorAnswers, cityName + "-sector")
      }
    ];
  }

  function setSanayiPremiumBlock(cityName, info, mode) {
    const premiumBlock = document.querySelector(".cityPremiumBlock");
    if (!premiumBlock) return;

    if (mode === "question") {
      premiumBlock.innerHTML = `
        <strong>📝 Sanayi Soruları</strong>
        <p>Seçeneklerden birine dokun. Sonraki soru için sola, bilgi kartına dönmek için sağa kaydır.</p>
      `;
      return;
    }

    const sectorLabels = (info.sectors || []).map(s => `${SANAYI_SECTOR_EMOJIS[s] || "🏭"} ${s}`).join("  ");
    premiumBlock.innerHTML = `
      <strong>🏭 Öne Çıkan Sanayi Kolları</strong>
      <p>${sectorLabels}</p>
      <p><b>KPSS mantığı:</b> Sanayi kuruluşlarında hammadde, enerji, ulaşım, pazar, sermaye ve liman etkisini birlikte düşün.</p>
    `;
  }

  function renderSanayiInfoSlide(cityName) {
    const info = data[cityName];
    if (!info) return;

    const cityInfoCard = document.getElementById("cityInfoCard");
    const cityInfoTitle = document.getElementById("cityInfoTitle");
    const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
    const cityInfoFeatures = document.getElementById("cityInfoFeatures");
    const eyebrow = document.querySelector(".cityInfoEyebrow");
    const blockTitle = document.querySelector(".cityInfoBlock strong");

    if (eyebrow) eyebrow.textContent = "🏭 KPSS Sanayi Coğrafyası";
    if (blockTitle) blockTitle.textContent = "🏭 Sanayi Bilgi Kartı";
    if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Sanayisi`;
    if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "KPSS Sanayi Merkezi";

    if (cityInfoFeatures) {
      cityInfoFeatures.innerHTML = "";
      const swipeHint = document.createElement("div");
      swipeHint.className = "citySwipeHint";
      swipeHint.textContent = `${cityName} sanayi soruları için kaydır 👉`;
      cityInfoFeatures.appendChild(swipeHint);

      (info.features || []).forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        cityInfoFeatures.appendChild(li);
      });
    }

    setSanayiPremiumBlock(cityName, info, "info");
    if (cityInfoCard) cityInfoCard.classList.add("active");
  }

  function fallbackRenderQuestionBlock(box, q, questionsLength, questionIndex) {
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

  function renderSanayiQuestionSlide(cityName) {
    const info = data[cityName];
    const questions = getSanayiQuestionsData(cityName);
    if (!info || !questions.length) return;

    const cityInfoTitle = document.getElementById("cityInfoTitle");
    const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
    const cityInfoFeatures = document.getElementById("cityInfoFeatures");
    const eyebrow = document.querySelector(".cityInfoEyebrow");
    const blockTitle = document.querySelector(".cityInfoBlock strong");
    const questionIndex = Math.max(0, Math.min((window.currentSanayiSlide || 1) - 1, questions.length - 1));
    const q = questions[questionIndex];

    if (eyebrow) eyebrow.textContent = "🏭 KPSS Sanayi Coğrafyası";
    if (blockTitle) blockTitle.textContent = "❓ Sanayi Sorusu";
    if (cityInfoTitle) cityInfoTitle.textContent = `${cityName} Sanayi Sorusu`;
    if (cityInfoSubtitle) cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;
    if (cityInfoFeatures) {
      cityInfoFeatures.innerHTML = "";
      const box = document.createElement("div");
      box.className = "questionSlide";
      if (typeof renderQuestionBlock === "function") renderQuestionBlock(box, q, questions.length, questionIndex);
      else fallbackRenderQuestionBlock(box, q, questions.length, questionIndex);
      cityInfoFeatures.appendChild(box);
    }
    setSanayiPremiumBlock(cityName, info, "question");
  }

  function renderSanayiCardSlide(cityName) {
    if ((window.currentSanayiSlide || 0) === 0) renderSanayiInfoSlide(cityName);
    else renderSanayiQuestionSlide(cityName);
  }

  window.getSanayiQuestionsData = getSanayiQuestionsData;
  window.renderSanayiCardSlide = renderSanayiCardSlide;

  window.showSanayiCard = function(cityName) {
    if (!data[cityName]) return;
    window.activeSanayiCity = cityName;
    window.currentSanayiSlide = 0;
    renderSanayiCardSlide(cityName);
    if (typeof setupCityCardSwipe === "function") setupCityCardSwipe();
    const cityInfoCard = document.getElementById("cityInfoCard");
    if (cityInfoCard) cityInfoCard.classList.add("active");
  };

  window.handleSanayiSwipe = function(dx) {
    const cityName = window.activeSanayiCity;
    if (!cityName || !data[cityName]) return;
    const questions = getSanayiQuestionsData(cityName);
    const maxSlide = questions.length;

    if (dx < 0) window.currentSanayiSlide = Math.min(maxSlide, (window.currentSanayiSlide || 0) + 1);
    else window.currentSanayiSlide = Math.max(0, (window.currentSanayiSlide || 0) - 1);

    renderSanayiCardSlide(cityName);
  };

  try { showSanayiCard = window.showSanayiCard; } catch (e) {}
})();
