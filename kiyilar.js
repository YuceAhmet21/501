/* kiyilar.js - Yer Şekilleri > Kıyılar
   KPSS mantığında kıyı tipleri, renkli kıyı haritası ve bilgi kartları. */

const kpssKiyilarData = {
  "Kıyılar Haritası": {
    type: "KPSS Türkiye Kıyı Tipleri Genel Bakış",
    features: [
      "Türkiye kıyılarında kıyı tipi büyük ölçüde dağların uzanışı, akarsu vadilerinin deniz altında kalması ve kıyı birikim şekilleriyle ilgilidir.",
      "Karadeniz ve Akdeniz kıyılarında dağlar kıyıya paralel uzandığı için boyuna kıyılar yaygındır.",
      "Ege kıyılarında dağlar denize dik uzandığı için enine kıyılar yaygındır; girinti-çıkıntı, koy, körfez ve doğal liman fazladır.",
      "Menteşe kıyıları ria; Teke yöresi ise dalmaçya kıyı örneği olarak KPSS'de sık ayırt edilir.",
      "Lagün/limanlı kıyılar, kıyı okları ve kıyı kordonlarının koy veya deniz bağlantısını daraltmasıyla oluşur; Terkos, Büyükçekmece ve Küçükçekmece bu mantıkla öğrenilir."
    ]
  },
  "Karadeniz Boyuna Kıyıları": {
    type: "Boyuna Kıyı",
    group: "Boyuna",
    color: "#f2994a",
    width: 10,
    coords: [[31.1,41.05],[31.8,41.25],[33.0,41.7],[34.7,42.0],[36.2,41.7],[37.7,41.25],[39.0,41.05],[40.4,41.0],[41.5,41.35]],
    label: { text: "BOYUNA", lon: 36.0, lat: 41.55, rot: 0 },
    features: [
      "Karadeniz kıyılarında Kuzey Anadolu Dağları kıyıya paralel uzandığı için boyuna kıyı tipi görülür.",
      "Bu sürümde boyuna kıyı çizgisi batıda Düzce hizasında başlatılmıştır; İstanbul çevresindeki ria ve lagün alanlarıyla karışmaz.",
      "Kıyıda girinti-çıkıntı azdır; doğal liman sayısı Ege'ye göre daha sınırlıdır.",
      "KPSS ipucu: 'Dağlar kıyıya paralel + Karadeniz + girinti çıkıntı az' denirse boyuna kıyı düşünülür."
    ]
  },
  "Akdeniz Boyuna Kıyıları": {
    type: "Boyuna Kıyı",
    group: "Boyuna",
    color: "#f2994a",
    width: 10,
    coords: [[30.25,36.45],[31.2,36.35],[32.5,36.22],[33.8,36.28],[34.7,36.55]],
    label: { text: "BOYUNA", lon: 32.7, lat: 36.65, rot: -6 },
    features: [
      "Akdeniz kıyılarında Toros Dağları kıyıya paralel uzandığı için boyuna kıyı tipi yaygındır.",
      "Çizgi batıda Teke dalmaçya kıyılarına kadar getirilmiş, dalmaçya alanının içine sokulmamıştır.",
      "Doğuda Adana sınırına girmeden bitirilmiştir; Hatay kıyısı ayrı kısa boyuna kıyı parçası olarak gösterilir.",
      "KPSS ipucu: 'Toroslar kıyıya paralel' ifadesi doğrudan boyuna kıyı tipini çağrıştırır."
    ]
  },
  "Ege Enine Kıyıları": {
    type: "Enine Kıyı",
    group: "Enine",
    color: "#27ae60",
    width: 10,
    coords: [[26.55,39.45],[26.8,39.15],[27.0,38.75],[27.0,38.25],[27.25,37.9],[27.45,37.55],[27.45,37.25]],
    label: { text: "ENİNE", lon: 26.95, lat: 38.45, rot: 76 },
    features: [
      "Ege kıyılarında dağlar denize dik uzandığı için enine kıyı tipi görülür.",
      "Çizgi kuzeyde Çanakkale sınırına girmeden başlatılmış, güneyde Muğla/Menteşe sınırına sokulmadan bitirilmiştir.",
      "Kıyı çok girintili çıkıntılıdır; koy, körfez, yarımada ve doğal liman sayısı fazladır.",
      "KPSS ipucu: 'Dağlar denize dik + girinti çıkıntı fazla + doğal liman' denirse Ege enine kıyıları düşünülür."
    ]
  },
  "Menteşe Ria Kıyıları": {
    type: "Ria Kıyı",
    group: "Ria",
    color: "#2f80ed",
    width: 9,
    coords: [[27.55,37.15],[27.75,36.98],[28.0,36.86],[28.25,36.74],[28.55,36.7],[28.8,36.72]],
    label: { text: "RİA", lon: 28.1, lat: 36.95, rot: -14 },
    features: [
      "Ria kıyılar, eski akarsu vadilerinin veya vadili arazilerin deniz suları altında kalmasıyla oluşur.",
      "Menteşe kıyıları Türkiye'de ria kıyı tipi için KPSS'de en sık verilen örneklerdendir.",
      "Kıyıda girinti-çıkıntı, koy ve doğal liman özelliği belirgindir.",
      "KPSS ipucu: 'Menteşe kıyıları + vadilerin deniz altında kalması' denirse ria kıyı tipi aranır."
    ]
  },
  "İstanbul Ria Kıyıları": {
    type: "Ria / Boğazlı Kıyı",
    group: "Ria",
    color: "#2f80ed",
    width: 8,
    coords: [[28.95,41.03],[29.05,41.18]],
    label: { text: "RİA", lon: 29.05, lat: 41.31, rot: -25 },
    features: [
      "İstanbul Boğazı ve Haliç, eski vadilerin deniz tarafından basılması mantığıyla ria/boğazlı kıyı örneği olarak öğretilir.",
      "Bu çizgi kısa tutulmuştur; Terkos, Büyükçekmece ve Küçükçekmece limanlı/lagün noktalarının üstüne bindirilmemiştir.",
      "Boğazlar, Karadeniz-Marmara-Ege bağlantısı nedeniyle ulaşım ve jeopolitik açıdan çok önemlidir.",
      "KPSS ipucu: 'Boğaz, Haliç, eski vadi, deniz basması' ifadeleri ria kıyı tipiyle ilişkilidir."
    ]
  },
  "Çanakkale Ria Kıyıları": {
    type: "Ria / Boğazlı Kıyı",
    group: "Ria",
    color: "#2f80ed",
    width: 8,
    coords: [[26.18,40.05],[26.38,40.22]],
    label: { text: "RİA", lon: 26.33, lat: 40.34, rot: 38 },
    features: [
      "Çanakkale Boğazı, eski vadilerin deniz tarafından basılması mantığıyla ria/boğazlı kıyı örneği olarak gösterilir.",
      "Ege enine kıyı çizgisinden ayrı tutulmuştur; Çanakkale çevresindeki ria özelliği karışmasın diye kısa bir parça olarak çizilmiştir.",
      "Marmara-Ege bağlantısı üzerinde olduğu için ulaşım ve jeopolitik açıdan önemlidir.",
      "KPSS ipucu: 'Çanakkale Boğazı + eski vadi + deniz basması' ifadesi ria kıyı tipine bağlanır."
    ]
  },
  "Teke Dalmaçya Kıyıları": {
    type: "Dalmaçya Kıyı",
    group: "Dalmaçya",
    color: "#eb3bff",
    width: 9,
    coords: [[28.65,36.7],[29.05,36.58],[29.55,36.48],[30.15,36.46]],
    label: { text: "DALMAÇYA", lon: 29.45, lat: 36.28, rot: 0 },
    features: [
      "Dalmaçya kıyıları, kıyıya paralel uzanan dağ sıralarının çökmesi veya deniz altında kalmasıyla oluşan uzun ada ve yarımada dizileriyle tanınır.",
      "Türkiye'de Teke Yarımadası çevresi dalmaçya kıyı tipine örnek gösterilir.",
      "Akdeniz boyuna kıyı çizgisi bu dalmaçya alanına sokulmadan doğuda başlatılmıştır.",
      "KPSS ipucu: 'Teke yöresi + paralel uzanan ada/yarımada dizileri' denirse dalmaçya kıyı tipi düşünülür."
    ]
  },
  "Hatay Boyuna Kıyıları": {
    type: "Boyuna Kıyı",
    group: "Boyuna",
    color: "#f2994a",
    width: 9,
    coords: [[35.85,36.05],[35.92,36.25],[36.0,36.48],[36.05,36.67]],
    label: { text: "BOYUNA", lon: 36.16, lat: 36.37, rot: 82 },
    features: [
      "Hatay kıyısı haritada kuzey-güney yönlü kısa boyuna kıyı çizgisiyle gösterilmiştir.",
      "Bu parça Adana sınırına sokulmadan ayrı tutulmuştur; Doğu Akdeniz kıyılarındaki boyuna özellik karışmasın diye bağımsız çizilmiştir.",
      "KPSS'de esas genelleme Akdeniz'de boyuna kıyıdır; ancak yerel farklılıklar harita üzerinde ayrı işaretlenebilir.",
      "KPSS ipucu: Haritada Hatay kıyısı ayrı dikey turuncu çizgiyle gösterildiğinde boyuna kıyı vurgusu yapılır."
    ]
  },
  "Limanlı / Lagünlü Kıyılar": {
    type: "Limanlı Kıyı / Lagün",
    group: "Limanlı",
    color: "#111827",
    width: 0,
    points: [[28.55,41.25],[28.65,41.02],[28.78,40.99],[35.28,36.62]],
    label: { text: "LİMANLI / LAGÜN", lon: 29.2, lat: 40.72, rot: -8 },
    features: [
      "Limanlı/lagünlü kıyılar, kıyı oku ve kıyı kordonlarının koy veya deniz bağlantısını daraltmasıyla oluşur.",
      "Terkos, Büyükçekmece, Küçükçekmece ve Çukurova'daki Akyatan gibi lagünler bu mantıkla öğrenilir.",
      "Kıyı birikim şekilleri, dalga ve akıntı faaliyetleri bu kıyı tipinde belirleyicidir.",
      "KPSS ipucu: 'kıyı set gölü, lagün, kıyı oku, kıyı kordonu' ifadeleri limanlı/lagünlü kıyıları çağrıştırır."
    ]
  }
};
window.kpssKiyilarData = kpssKiyilarData;

const KIYI_FILTERS = ["Tümü", "Boyuna", "Enine", "Ria", "Dalmaçya", "Limanlı"];
const KIYI_FILTER_COLORS = {
  "Tümü": "#34495e",
  "Boyuna": "#f2994a",
  "Enine": "#27ae60",
  "Ria": "#2f80ed",
  "Dalmaçya": "#eb3bff",
  "Limanlı": "#111827"
};

function kiyiSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function projectKiyiCoords(coords) {
  return coords.map(([lon, lat]) => {
    const [x, y] = typeof project === "function" ? project(lon, lat) : [0, 0];
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

function shouldShowKiyi(item) {
  const active = window.activeKiyiFilter || "Tümü";
  return active === "Tümü" || item.group === active;
}

function appendKiyiPath(layer, name, item) {
  if (!item.coords || !shouldShowKiyi(item)) return;

  const group = kiyiSvg("g");
  group.style.cursor = "pointer";

  const pts = projectKiyiCoords(item.coords);
  const hit = kiyiSvg("polyline", {
    points: pts,
    fill: "none",
    stroke: "transparent",
    "stroke-width": Math.max((item.width || 8) + 18, 26),
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  });
  group.appendChild(hit);

  const base = kiyiSvg("polyline", {
    points: pts,
    fill: "none",
    stroke: "#ffffff",
    "stroke-width": (item.width || 8) + 5,
    "stroke-opacity": "0.88",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  });
  base.style.pointerEvents = "none";
  group.appendChild(base);

  const line = kiyiSvg("polyline", {
    points: pts,
    fill: "none",
    stroke: item.color || "#2f80ed",
    "stroke-width": item.width || 8,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  });
  line.style.pointerEvents = "none";
  group.appendChild(line);

  group.addEventListener("mouseenter", () => {
    line.setAttribute("stroke", "#00d1ff");
    line.setAttribute("stroke-width", String((item.width || 8) + 3));
  });
  group.addEventListener("mouseleave", () => {
    line.setAttribute("stroke", item.color || "#2f80ed");
    line.setAttribute("stroke-width", String(item.width || 8));
  });
  group.addEventListener("click", (event) => {
    event.stopPropagation();
    window.showKiyilarCard(name);
  });

  layer.appendChild(group);
}

function appendKiyiPointGroup(layer, name, item) {
  if (!item.points || !shouldShowKiyi(item)) return;

  const group = kiyiSvg("g");
  group.style.cursor = "pointer";
  item.points.forEach(([lon, lat]) => {
    const [x, y] = typeof project === "function" ? project(lon, lat) : [0, 0];
    group.appendChild(kiyiSvg("circle", { cx: x, cy: y, r: 18, fill: "transparent" }));
    const outer = kiyiSvg("circle", { cx: x, cy: y, r: 8, fill: "#ffffff", stroke: "#111827", "stroke-width": 2 });
    outer.style.pointerEvents = "none";
    group.appendChild(outer);
    const inner = kiyiSvg("circle", { cx: x, cy: y, r: 4.5, fill: item.color || "#111827" });
    inner.style.pointerEvents = "none";
    group.appendChild(inner);
  });

  group.addEventListener("click", (event) => {
    event.stopPropagation();
    window.showKiyilarCard(name);
  });
  layer.appendChild(group);
}

function appendKiyiLabel(layer, name, item) {
  if (!item.label || !shouldShowKiyi(item)) return;
  const [x, y] = typeof project === "function" ? project(item.label.lon, item.label.lat) : [0, 0];
  const text = kiyiSvg("text", {
    x, y,
    transform: `rotate(${item.label.rot || 0} ${x} ${y})`,
    "text-anchor": "middle",
    fill: item.color || "#16324f",
    stroke: "#ffffff",
    "stroke-width": "4",
    textContent: item.label.text
  });
  text.style.paintOrder = "stroke";
  text.style.fontSize = item.group === "Limanlı" ? "14px" : "16px";
  text.style.fontFamily = "sans-serif";
  text.style.fontWeight = "950";
  text.style.letterSpacing = "0.8px";
  text.style.pointerEvents = "none";
  layer.appendChild(text);
}

function appendKiyiLegend(layer) {
  const legend = kiyiSvg("g", { transform: "translate(690, 352)" });
  const bg = kiyiSvg("rect", { x: 0, y: 0, width: 240, height: 118, rx: 12, fill: "#ffffff", "fill-opacity": "0.86", stroke: "#ffd7a3", "stroke-width": 1.5 });
  legend.appendChild(bg);

  const title = kiyiSvg("text", { x: 12, y: 22, fill: "#4a2a00", textContent: "🏖️ Kıyı Tipleri" });
  title.style.fontSize = "14px";
  title.style.fontWeight = "900";
  legend.appendChild(title);

  const rows = [
    ["Boyuna", "Boyuna"],
    ["Enine", "Enine"],
    ["Ria", "Ria"],
    ["Dalmaçya", "Dalmaçya"],
    ["Limanlı / Lagün", "Limanlı"]
  ];
  rows.forEach(([label, key], i) => {
    const y = 44 + i * 15;
    legend.appendChild(kiyiSvg("line", { x1: 14, y1: y - 4, x2: 34, y2: y - 4, stroke: KIYI_FILTER_COLORS[key], "stroke-width": key === "Limanlı" ? 5 : 8, "stroke-linecap": "round" }));
    const txt = kiyiSvg("text", { x: 43, y, fill: "#1f2937", textContent: label });
    txt.style.fontSize = "11px";
    txt.style.fontWeight = "800";
    legend.appendChild(txt);
  });
  legend.style.pointerEvents = "none";
  layer.appendChild(legend);
}

function renderKiyilarLayer(layer) {
  appendKiyiLegend(layer);
  Object.entries(window.kpssKiyilarData || {}).forEach(([name, item]) => {
    if (name === "Kıyılar Haritası") return;
    appendKiyiPath(layer, name, item);
    appendKiyiPointGroup(layer, name, item);
  });
  Object.entries(window.kpssKiyilarData || {}).forEach(([name, item]) => {
    if (name === "Kıyılar Haritası") return;
    appendKiyiLabel(layer, name, item);
  });
  window.showKiyilarCard("Kıyılar Haritası");
}
window.renderKiyilarLayer = renderKiyilarLayer;

function showKiyilarCard(name) {
  window.activeLandformName = name;
  window.currentLandformSlide = 0;

  const info = (window.kpssKiyilarData && window.kpssKiyilarData[name]) || window.kpssKiyilarData["Kıyılar Haritası"];
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");
  const cityInfoEyebrow = document.querySelector(".cityInfoEyebrow");
  const premiumTitle = document.querySelector(".cityPremiumBlock strong");
  const premiumText = document.querySelector(".cityPremiumBlock p");

  if (cityInfoEyebrow) cityInfoEyebrow.textContent = "🏖️ Kıyı Bilgi Kartı";
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "🏖️ KPSS Kıyı Özellikleri";
  if (cityInfoTitle) cityInfoTitle.textContent = name;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "Türkiye Kıyıları";
  if (premiumTitle) premiumTitle.textContent = "📝 Not";
  if (premiumText) {
    premiumText.textContent = name === "Kıyılar Haritası"
      ? "Kıyı tipleri renkli şeritlerle gösterildi. Üstteki filtrelerden kıyı tiplerini tek tek açıp kapatabilirsiniz."
      : "Kıyılar soruları sonraki aşamada eklenecek. Şimdilik bilgi kartı KPSS mantığını öğretmek için hazırlandı.";
  }

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    cityInfoFeatures.style.maxHeight = "230px";
    cityInfoFeatures.style.overflowY = "auto";
    cityInfoFeatures.style.paddingRight = "6px";

    if (name !== "Kıyılar Haritası") {
      const swipeHint = document.createElement("div");
      swipeHint.className = "citySwipeHint";
      swipeHint.innerHTML = `Soru çözmek için sola kaydır 👉`;
      cityInfoFeatures.appendChild(swipeHint);
    }

    (info.features || [name]).forEach(feat => {
      const li = document.createElement("li");
      li.textContent = feat;
      li.style.color = "#f3f8ff";
      li.style.marginBottom = "6px";
      li.style.fontSize = "13px";
      li.style.fontWeight = "650";
      cityInfoFeatures.appendChild(li);
    });
  }

  const cityInfoCard = document.getElementById("cityInfoCard");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}
window.showKiyilarCard = showKiyilarCard;
