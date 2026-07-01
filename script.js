/* script.js */

// ==========================================
// 1. DOM ELEMANLARI VE DEĞİŞKENLER
// ==========================================
const svg = document.getElementById("turkeySvg");
const mapGroup = document.getElementById("mapGroup");
const provinceLayer = document.getElementById("provinceLayer");
const selectedCityLayer = document.getElementById("selectedCityLayer");
const turkeyClimateClip = document.getElementById("turkeyClimateClip");
const cityInfoCard = document.getElementById("cityInfoCard");
const cityInfoTitle = document.getElementById("cityInfoTitle");
const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
const cityInfoFeatures = document.getElementById("cityInfoFeatures");
const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");

let mapState = { scale: 1.16, tx: 0, ty: 10 };
let selectedProvince = null;
let geoBounds = null;
let provinceFeaturesCache = [];
let activeTopic = "İklim";

const TURKEY_GEOJSON_LOCAL_URL = "tr-cities.json";
const TURKEY_GEOJSON_REMOTE_URL = "https://cdn.jsdelivr.net/gh/alpers/Turkey-Maps-GeoJSON@master/tr-cities.json";
const TURKEY_GEOJSON_CACHE_KEY = "cografya.trCitiesGeoJson.v1";

const CLIMATE_BOTTOM_CARD_ITEMS = [
  "🌦 İklim Tipleri",
  "🌧 Yağış",
  "💨 Rüzgarlar",
  "🌊 Denizellik - Karasallık",
  "🏔 Bakı Etkisi",
  "⛰ Yükselti Etkisi"
];

function renderBottomCards(topic) {
  const bottomCards = document.querySelector(".bottomCards");
  if (!bottomCards) return;

  if (topic !== "İklim") {
    bottomCards.style.display = "none";
    return;
  }

  bottomCards.style.display = "grid";
  bottomCards.innerHTML = CLIMATE_BOTTOM_CARD_ITEMS
    .map(label => `<button type="button">${label}</button>`)
    .join("");
}

function readCachedTurkeyGeoJson() {
  try {
    const raw = localStorage.getItem(TURKEY_GEOJSON_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function cacheTurkeyGeoJson(data) {
  try {
    localStorage.setItem(TURKEY_GEOJSON_CACHE_KEY, JSON.stringify(data));
  } catch (error) {
    // Tarayıcı depolama kapalıysa uygulama yine çalışsın.
  }
}

function normalizeTurkeyGeoJson(data) {
  if (!data || !Array.isArray(data.features)) {
    throw new Error("Harita verisi geçersiz.");
  }
  return data;
}

function fetchJson(url) {
  return fetch(url).then(response => {
    if (!response.ok) throw new Error(`Harita verisi alınamadı: ${url}`);
    return response.json();
  }).then(normalizeTurkeyGeoJson);
}

function loadTurkeyGeoJson() {
  if (window.embeddedTurkeyGeoJson) {
    return Promise.resolve(normalizeTurkeyGeoJson(window.embeddedTurkeyGeoJson));
  }

  return fetchJson(TURKEY_GEOJSON_LOCAL_URL)
    .catch(() => {
      const cached = readCachedTurkeyGeoJson();
      if (cached) {
        try {
          return normalizeTurkeyGeoJson(cached);
        } catch (error) {
          // Eski/bozuk önbellek varsa uzak kaynakla yenile.
        }
      }
      return fetchJson(TURKEY_GEOJSON_REMOTE_URL).then(data => {
        cacheTurkeyGeoJson(data);
        return data;
      });
    });
}

let pointerState = {
  isDragging: false, lastX: 0, lastY: 0, 
  touches: new Map(), lastTouchDistance: null, lastTouchCenter: null
};

let cityCardSlide = 0;
let activeCityName = "İstanbul";
let cityCardSwipe = { startX: 0, startY: 0, active: false };

// Tarım Bölge Atlası Değişkenleri
let activeAgricultureRegion = "Marmara";
let regionAtlasEl = null;
let regionAtlasSvgEl = null;
let regionAtlasContentEl = null;
let regionAtlasState = { scale: 1.7, tx: -350, ty: -185 };
let regionAtlasPointerState = {
  isDragging: false, lastX: 0, lastY: 0, 
  touches: new Map(), lastTouchDistance: null, lastTouchCenter: null
};

// ==========================================
// 2. TARIM ATLASI (REGION ATLAS) MOTORU
// ==========================================
function ensureRegionAtlas() {
  if (regionAtlasEl) return regionAtlasEl;
  const mapBox = document.querySelector(".turkeyMap");
  regionAtlasEl = document.createElement("div");
  regionAtlasEl.className = "regionAtlas";
  regionAtlasEl.style.display = "none";
  regionAtlasEl.innerHTML = `
    <div class="regionTabs" role="tablist" aria-label="Tarım bölgeleri"></div>
    <svg id="regionAtlasSvg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" aria-label="Büyük bölge tarım haritası"></svg>`;
  if (mapBox) mapBox.appendChild(regionAtlasEl);

  regionAtlasSvgEl = regionAtlasEl.querySelector("#regionAtlasSvg");
  setupRegionAtlasInteractions();

  const tabs = regionAtlasEl.querySelector(".regionTabs");
  if (typeof agricultureRegions !== "undefined") {
    Object.keys(agricultureRegions).forEach(region => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = region;
      btn.dataset.region = region;
      btn.addEventListener("click", () => {
        activeAgricultureRegion = region;
        renderRegionAtlas(region);
      });
      tabs.appendChild(btn);
    });
  }
  return regionAtlasEl;
}

function resetRegionAtlasView() {
  if (activeAgricultureRegion === "Ege") regionAtlasState = { scale: 1.5, tx: -245, ty: -125 };
  else if (activeAgricultureRegion === "Akdeniz") regionAtlasState = { scale: 1.48, tx: -235, ty: -135 };
  else if (activeAgricultureRegion === "İç Anadolu") regionAtlasState = { scale: 1.42, tx: -205, ty: -120 };
  else if (activeAgricultureRegion === "Doğu Anadolu") regionAtlasState = { scale: 1.42, tx: -210, ty: -120 };
  else if (activeAgricultureRegion === "Karadeniz") regionAtlasState = { scale: 1.52, tx: -260, ty: -135 };
  else if (activeAgricultureRegion === "Güneydoğu") regionAtlasState = { scale: 1.55, tx: -260, ty: -145 };
  else regionAtlasState = { scale: 1.7, tx: -350, ty: -185 };
  applyRegionAtlasTransform();
}

function clampRegionAtlasScale(value) { return Math.min(3.2, Math.max(0.82, value)); }

function clampRegionAtlasState() {
  const scale = regionAtlasState.scale;
  const extraX = Math.max(0, (1000 * scale - 1000) / 2) + 460;
  const extraY = Math.max(0, (560 * scale - 560) / 2) + 260;
  regionAtlasState.tx = Math.min(extraX, Math.max(-extraX, regionAtlasState.tx));
  regionAtlasState.ty = Math.min(extraY, Math.max(-extraY, regionAtlasState.ty));
}

function applyRegionAtlasTransform() {
  if (!regionAtlasContentEl) return;
  clampRegionAtlasState();
  regionAtlasContentEl.setAttribute(
    "transform",
    `translate(${regionAtlasState.tx.toFixed(2)} ${regionAtlasState.ty.toFixed(2)}) scale(${regionAtlasState.scale.toFixed(3)})`
  );
}

function getRegionSvgPoint(clientX, clientY) {
  const target = regionAtlasSvgEl || (regionAtlasEl && regionAtlasEl.querySelector("#regionAtlasSvg"));
  if (!target) return { x: 0, y: 0 };
  const rect = target.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1000,
    y: ((clientY - rect.top) / rect.height) * 560
  };
}

function setupRegionAtlasInteractions() {
  const target = regionAtlasSvgEl || (regionAtlasEl && regionAtlasEl.querySelector("#regionAtlasSvg"));
  if (!target || target.dataset.panReady === "true") return;
  target.dataset.panReady = "true";

  target.addEventListener("pointerdown", (event) => {
    const p = getRegionSvgPoint(event.clientX, event.clientY);
    regionAtlasPointerState.touches.set(event.pointerId, p);
    if (regionAtlasPointerState.touches.size === 1) {
      regionAtlasPointerState.isDragging = true;
      regionAtlasPointerState.lastX = p.x;
      regionAtlasPointerState.lastY = p.y;
    }
    if (regionAtlasPointerState.touches.size === 2) {
      const pts = [...regionAtlasPointerState.touches.values()];
      regionAtlasPointerState.lastTouchDistance = distance(pts[0], pts[1]);
      regionAtlasPointerState.lastTouchCenter = center(pts[0], pts[1]);
    }
  });

  target.addEventListener("pointermove", (event) => {
    if (!regionAtlasPointerState.touches.has(event.pointerId)) return;
    const p = getRegionSvgPoint(event.clientX, event.clientY);
    regionAtlasPointerState.touches.set(event.pointerId, p);

    if (regionAtlasPointerState.touches.size === 1 && regionAtlasPointerState.isDragging) {
      regionAtlasState.tx += p.x - regionAtlasPointerState.lastX;
      regionAtlasState.ty += p.y - regionAtlasPointerState.lastY;
      regionAtlasPointerState.lastX = p.x;
      regionAtlasPointerState.lastY = p.y;
      applyRegionAtlasTransform();
    }

    if (regionAtlasPointerState.touches.size === 2) {
      const pts = [...regionAtlasPointerState.touches.values()];
      const newDistance = distance(pts[0], pts[1]);
      const newCenter = center(pts[0], pts[1]);

      if (regionAtlasPointerState.lastTouchDistance) {
        const scaleRatio = newDistance / regionAtlasPointerState.lastTouchDistance;
        regionAtlasState.scale = clampRegionAtlasScale(regionAtlasState.scale * scaleRatio);
        if (regionAtlasPointerState.lastTouchCenter) {
          regionAtlasState.tx += newCenter.x - regionAtlasPointerState.lastTouchCenter.x;
          regionAtlasState.ty += newCenter.y - regionAtlasPointerState.lastTouchCenter.y;
        }
        applyRegionAtlasTransform();
      }
      regionAtlasPointerState.lastTouchDistance = newDistance;
      regionAtlasPointerState.lastTouchCenter = newCenter;
    }
  });

  const end = (event) => {
    regionAtlasPointerState.touches.delete(event.pointerId);
    regionAtlasPointerState.isDragging = false;
    if (regionAtlasPointerState.touches.size === 1) {
      const p = [...regionAtlasPointerState.touches.values()][0];
      regionAtlasPointerState.isDragging = true;
      regionAtlasPointerState.lastX = p.x;
      regionAtlasPointerState.lastY = p.y;
    }
    if (regionAtlasPointerState.touches.size < 2) {
      regionAtlasPointerState.lastTouchDistance = null;
      regionAtlasPointerState.lastTouchCenter = null;
    }
  };

  target.addEventListener("pointerup", end);
  target.addEventListener("pointercancel", end);
  target.addEventListener("wheel", (event) => {
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.10 : 0.10;
    regionAtlasState.scale = clampRegionAtlasScale(regionAtlasState.scale + delta);
    applyRegionAtlasTransform();
  }, { passive: false });
}

function calculateFeatureBounds(features) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach(feature => flattenCoordinates(feature.geometry).forEach(([lon, lat]) => {
    minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
  }));
  return { minLon, maxLon, minLat, maxLat };
}

function projectInBounds(lon, lat, bounds) {
  const padX = 66, padY = 62, usableW = 1000 - padX * 2, usableH = 560 - padY * 2;
  const x = padX + ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * usableW;
  const y = padY + ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * usableH;
  return [x, y];
}

function regionRingPath(ring, bounds) {
  return ring.map(([lon, lat], index) => {
    const [x, y] = projectInBounds(lon, lat, bounds);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ") + " Z";
}

function regionGeometryPath(geometry, bounds) {
  if (geometry.type === "Polygon") return geometry.coordinates.map(ring => regionRingPath(ring, bounds)).join(" ");
  if (geometry.type === "MultiPolygon") return geometry.coordinates.flatMap(poly => poly.map(ring => regionRingPath(ring, bounds))).join(" ");
  return "";
}

function centroidInBounds(feature, bounds) {
  const coords = flattenCoordinates(feature.geometry);
  let sx = 0, sy = 0;
  coords.forEach(([lon, lat]) => {
    const [x, y] = projectInBounds(lon, lat, bounds);
    sx += x; sy += y;
  });
  return [sx / coords.length, sy / coords.length];
}

function renderRegionAtlas(region = "Marmara") {
  const atlas = ensureRegionAtlas();
  const svgAtlas = atlas.querySelector("#regionAtlasSvg");
  if (!svgAtlas || !provinceFeaturesCache.length) return;
  atlas.querySelectorAll(".regionTabs button").forEach(btn => btn.classList.toggle("active", btn.dataset.region === region));

  const names = (typeof agricultureRegions !== "undefined" && agricultureRegions[region]) ? agricultureRegions[region] : [];
  const features = provinceFeaturesCache.filter(feature => names.includes(provinceName(feature)));
  if (!features.length) {
    svgAtlas.innerHTML = `
      <rect x="0" y="0" width="1000" height="560" class="regionAtlasSea"></rect>
      <text x="500" y="250" class="regionAtlasTitle">${region} Bölgesi</text>
      <text x="500" y="285" class="regionAtlasSub">Bu bölge verileri tarım dosyasından yüklenemedi.</text>`;
    return;
  }

  const bounds = calculateFeatureBounds(features);
  svgAtlas.innerHTML = `
    <defs><filter id="regionSoftShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000000" flood-opacity="0.28"/></filter></defs>
    <rect x="0" y="0" width="1000" height="560" class="regionAtlasSea"></rect>
    <g id="regionAtlasContent"></g>`;

  regionAtlasContentEl = svgAtlas.querySelector("#regionAtlasContent");

  features.forEach(feature => {
    const name = provinceName(feature);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", regionGeometryPath(feature.geometry, bounds));
    path.setAttribute("class", "regionProvince");
    path.dataset.name = name;
    path.addEventListener("click", () => showAgricultureInfoCard(name));
    regionAtlasContentEl.appendChild(path);
  });

  features.forEach(feature => {
    const name = provinceName(feature);
    const products = typeof getAgricultureProducts === "function" ? getAgricultureProducts(name, region) : [];
    const [cx0, cy0] = centroidInBounds(feature, bounds);
    const [ox, oy] = typeof getLabelOffset === "function" ? getLabelOffset(name, region) : [0, 0];
    const cx = cx0 + ox, cy = cy0 + oy;
    const label = products.join("");
    const w = Math.max(42, products.length * 28 + 10);

    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "regionProductLabel");
    g.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)})`);

    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("x", -w / 2); bg.setAttribute("y", -18);
    bg.setAttribute("width", w); bg.setAttribute("height", 36);
    bg.setAttribute("rx", 15); bg.setAttribute("class", "regionProductBg");

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", 0); text.setAttribute("y", 0);
    text.setAttribute("class", "regionProductText");
    text.textContent = label;

    const cityNameText = document.createElementNS("http://www.w3.org/2000/svg", "text");
    cityNameText.setAttribute("x", 0); cityNameText.setAttribute("y", 33);
    cityNameText.setAttribute("class", "regionCityNameText");
    cityNameText.textContent = name;

    g.appendChild(bg); g.appendChild(text); g.appendChild(cityNameText);
    g.addEventListener("click", () => showAgricultureInfoCard(name));
    regionAtlasContentEl.appendChild(g);
  });

  resetRegionAtlasView();
  if (features.length) showAgricultureInfoCard(region);
}

// ==========================================
// 3. KART GÖRÜNÜMÜ VE KONTROLLER
// ==========================================
function appendAgricultureSection(title, lines) {
  const header = document.createElement("li");
  header.className = "agriSectionTitle";
  header.textContent = title;
  cityInfoFeatures.appendChild(header);

  lines.forEach(item => {
    const li = document.createElement("li");
    li.className = "agriInfoLine";
    li.textContent = item;
    cityInfoFeatures.appendChild(li);
  });
}

function getAgricultureQuestionsData(cityName) {
  if (typeof getAgricultureQuestions === "function") {
    return getAgricultureQuestions(cityName);
  }
  return [{ question: "Soru bankası yüklenemedi.", answer: "-", choices: ["-"] }];
}

function renderAgricultureInfoSlide(cityName) {
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "🌾 Tarım ve Hayvancılık Özellikleri";
  const cityRegion = typeof agricultureRegionOfCity === "function" ? agricultureRegionOfCity(cityName) || activeAgricultureRegion : activeAgricultureRegion;
  const info = typeof getAgricultureInfo === "function" ? getAgricultureInfo(cityName, cityRegion) : null;
  const emojiProducts = typeof getAgricultureProducts === "function" ? getAgricultureProducts(cityName, cityRegion) : [];
  const cityProducts = info ? info.products : emojiProducts.map(p => `${p} Yetişir.`);
  
  const regionText = typeof getRegionalAgricultureText === "function" ? getRegionalAgricultureText(cityRegion) : {};
  let regionalLines = ["Bölgesel bilgi bulunamadı."];
  if (Array.isArray(regionText)) {
      regionalLines = regionText;
  } else if (regionText && typeof regionText === 'object') {
      regionalLines = regionText[(info && info.zone) || "genel"] || regionText.genel || ["Bölgesel bilgi eklenmemiş."];
  }

  cityInfoTitle.textContent = `${cityName} Tarım`;
  cityInfoSubtitle.textContent = emojiProducts.join(" ");
  cityInfoFeatures.innerHTML = "";

  const swipeHint = document.createElement("div");
  swipeHint.className = "citySwipeHint";
  swipeHint.textContent = `${cityName} tarım ve hayvancılık soruları için kaydır 👉`;
  cityInfoFeatures.appendChild(swipeHint);

  appendAgricultureSection("Şehir Tarımı", cityProducts);
  appendAgricultureSection("Bölge Tarımı", regionalLines);
}

function renderQuestionBlock(box, q, questionsLength, questionIndex) {
  const progress = document.createElement("div");
  progress.className = "questionProgress";
  progress.textContent = `${questionIndex + 1} / ${questionsLength}`;
  box.appendChild(progress);

  const question = document.createElement("p");
  question.className = "questionText";
  question.textContent = q.question || q.q;
  box.appendChild(question);

  const choices = q.choices || q.c || [];
  const answerValue = q.answer || q.a;
  const answerElement = document.createElement("p");
  answerElement.className = "questionAnswer";
  answerElement.textContent = "";

  choices.forEach((choice, index) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "questionChoice";
    row.textContent = `${String.fromCharCode(65 + index)}) ${choice}`;
    row.dataset.correct = choice === answerValue ? "true" : "false";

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
        answerElement.textContent = `Yanlış. Doğru cevap: ${answerValue}`;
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

function renderAgricultureQuestionSlide(cityName) {
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "❓ Tarım ve Hayvancılık Sorusu";
  const questions = getAgricultureQuestionsData(cityName);
  const questionIndex = Math.max(0, Math.min(cityCardSlide - 1, questions.length - 1));
  const q = questions[questionIndex];

  cityInfoTitle.textContent = `${cityName} Tarım Sorusu`;
  cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;
  cityInfoFeatures.innerHTML = "";

  const box = document.createElement("div");
  box.className = "questionSlide";
  renderQuestionBlock(box, q, questions.length, questionIndex);
  cityInfoFeatures.appendChild(box);
}

function renderAgricultureCardSlide(cityName) {
  if (cityCardSlide === 0) {
    renderAgricultureInfoSlide(cityName);
  } else {
    renderAgricultureQuestionSlide(cityName);
  }
}

function showAgricultureInfoCard(cityName) {
  if (!cityInfoCard) return;
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "🌾 Tarım ve Hayvancılık Özellikleri";

  const isRegionName = typeof agricultureRegions !== "undefined" && Object.prototype.hasOwnProperty.call(agricultureRegions, cityName);
  if (isRegionName) {
    const regionText = typeof getRegionalAgricultureText === "function" ? getRegionalAgricultureText(cityName) : {};
    cityInfoTitle.textContent = `${cityName} Tarım`;
    cityInfoSubtitle.textContent = "Bölge Tarımı";
    cityInfoFeatures.innerHTML = "";

    let generalText = ["Bölge bilgisi yükleniyor..."];
    if (Array.isArray(regionText)) generalText = regionText;
    else if (regionText && typeof regionText === 'object') generalText = regionText.genel || ["Bölgesel bilgi eklenmemiş."];

    appendAgricultureSection("Bölge Tarımı", generalText);
    cityInfoCard.classList.add("active");
    return;
  }

  activeCityName = cityName;
  cityCardSlide = 0;
  renderAgricultureCardSlide(cityName);
  setupCityCardSwipe();
  cityInfoCard.classList.add("active");
}

function renderCityInfoSlide(info) {
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "🌦 İklim Özellikleri";
  cityInfoTitle.textContent = info.title;
  cityInfoSubtitle.textContent = info.subtitle;
  cityInfoFeatures.innerHTML = "";

  const swipeHint = document.createElement("div");
  swipeHint.className = "citySwipeHint";
  swipeHint.textContent = `${info.title} iklim soruları için kaydır 👉`;
  cityInfoFeatures.appendChild(swipeHint);

  info.features.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    cityInfoFeatures.appendChild(li);
  });
}

function renderCityQuestionSlide(info) {
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "❓ İklim Sorusu";
  const questions = typeof generateClimateQuestions === "function" ? generateClimateQuestions(info.title, info) : [];
  if (!questions.length) return;

  const questionIndex = Math.max(0, Math.min(cityCardSlide - 1, questions.length - 1));
  const q = questions[questionIndex];

  cityInfoTitle.textContent = `${info.title} İklim Sorusu`;
  cityInfoSubtitle.textContent = `${questionIndex + 1}. Soru`;
  cityInfoFeatures.innerHTML = "";

  const box = document.createElement("div");
  box.className = "questionSlide";
  renderQuestionBlock(box, q, questions.length, questionIndex);
  cityInfoFeatures.appendChild(box);
}

function renderCityCardSlide(info) {
  if (cityCardSlide === 0) {
    renderCityInfoSlide(info);
  } else {
    renderCityQuestionSlide(info);
  }
}

function setupCityCardSwipe() {
  if (!cityInfoCard || cityInfoCard.dataset.swipeReady === "true") return;
  cityInfoCard.dataset.swipeReady = "true";

  cityInfoCard.addEventListener("pointerdown", (event) => {
    if (
      event.target.closest("button") || 
      event.target.classList.contains("questionChoice") ||
      event.target.closest("svg") ||
      event.target.closest(".province")
    ) {
      cityCardSwipe.active = false;
      return;
    }
    cityCardSwipe.active = true;
    cityCardSwipe.startX = event.clientX;
    cityCardSwipe.startY = event.clientY;
  });

  cityInfoCard.addEventListener("pointerup", (event) => {
    if (!cityCardSwipe.active) return;
    const dx = event.clientX - cityCardSwipe.startX;
    const dy = event.clientY - cityCardSwipe.startY;
    cityCardSwipe.active = false;

    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
    event.preventDefault();

    // YENİ: Yer Şekilleri Modu Kaydırması
    if (activeTopic === "Yer Şekilleri") {
      if (typeof handleYerSekilleriSwipe === "function") {
         handleYerSekilleriSwipe(dx);
      }
      return;
    }

    if (activeTopic === "Sanayi") {
      if (typeof handleSanayiSwipe === "function") {
        handleSanayiSwipe(dx);
      }
      return;
    }

    if (activeTopic === "Enerji") {
      if (typeof handleEnerjiSwipe === "function") {
        handleEnerjiSwipe(dx);
      }
      return;
    }

    if (activeTopic === "Nüfus") {
      if (typeof handleNufusSwipe === "function") {
        handleNufusSwipe(dx);
      }
      return;
    }

    if (activeTopic === "Ulaşım") {
      if (typeof handleUlasimSwipe === "function") {
        handleUlasimSwipe(dx);
      }
      return;
    }

    if (activeTopic === "Tarım") {
      const cityRegion = typeof agricultureRegionOfCity === "function" ? agricultureRegionOfCity(activeCityName) : null;
      if (!cityRegion) return;

      const questions = getAgricultureQuestionsData(activeCityName);
      const maxSlide = questions.length;

      if (dx < 0) {
        cityCardSlide = Math.min(maxSlide, cityCardSlide + 1);
      } else {
        cityCardSlide = Math.max(0, cityCardSlide - 1);
      }
      renderAgricultureCardSlide(activeCityName);
      return;
    }

    const info = (typeof cityInfoCards !== "undefined") ? cityInfoCards[activeCityName] : null;
    if (!info) return;

    const questions = typeof generateClimateQuestions === "function" ? generateClimateQuestions(activeCityName, info) : [];
    const maxSlide = questions.length;

    if (dx < 0) {
      cityCardSlide = Math.min(maxSlide, cityCardSlide + 1);
    } else {
      cityCardSlide = Math.max(0, cityCardSlide - 1);
    }
    renderCityCardSlide(info);
  });
}

function showCityInfoCard(cityName) {
  const info = (typeof cityInfoCards !== "undefined" && cityInfoCards[cityName]) ? cityInfoCards[cityName] : {
    title: cityName,
    subtitle: "İklim bilgisi eklenecek",
    region: `${cityName} için konum bilgisi eklenecek.`,
    features: [
      "İklim özellikleri veri tabanına eklendikçe burada görünecek.",
      "Harita tıklaması ve şehir seçimi aktif çalışıyor."
    ]
  };
  if (!cityInfoCard) return;

  activeCityName = cityName;
  cityCardSlide = 0;
  renderCityCardSlide(info);
  setupCityCardSwipe();

  cityInfoCard.classList.add("active");
}

function applyTopicMode(topic) {
  activeTopic = topic;
  document.body.classList.toggle("topic-iklim", topic === "İklim");
  document.body.classList.toggle("topic-tarim", topic === "Tarım");
  document.body.classList.toggle("topic-yersekilleri", topic === "Yer Şekilleri");
  document.body.classList.toggle("topic-sanayi", topic === "Sanayi");
  document.body.classList.toggle("topic-enerji", topic === "Enerji");
  document.body.classList.toggle("topic-nufus", topic === "Nüfus");
  document.body.classList.toggle("topic-ulasim", topic === "Ulaşım");
  window.activeTopic = topic;

  const atlas = ensureRegionAtlas();
  const climateLegend = document.querySelector(".climateLegend");
  const zoomBox = document.querySelector(".zoom");
  const climateLayer = document.getElementById("climateLayer");

  if (svg) svg.style.display = topic === "Tarım" ? "none" : "";
  if (atlas) atlas.style.display = topic === "Tarım" ? "flex" : "none";
  if (climateLegend) climateLegend.style.display = topic === "İklim" ? "grid" : "none";
  if (zoomBox) zoomBox.style.display = topic === "Tarım" ? "none" : "";
  if (climateLayer) climateLayer.style.display = topic === "İklim" ? "" : "none";

  renderBottomCards(topic);

  if (typeof clearYerSekilleri === "function" && topic !== "Yer Şekilleri") {
    clearYerSekilleri();
  }

  if (typeof clearSanayi === "function" && topic !== "Sanayi") {
    clearSanayi();
  }

  if (typeof clearEnerji === "function" && topic !== "Enerji") {
    clearEnerji();
  }

  if (typeof clearNufus === "function" && topic !== "Nüfus") {
    clearNufus();
  }

  if (typeof clearUlasim === "function" && topic !== "Ulaşım") {
    clearUlasim();
  }

  if (topic === "Tarım") {
    renderRegionAtlas(activeAgricultureRegion);
    return;
  }

  if (topic === "Yer Şekilleri") {
    if (typeof initYerSekilleriMenu === "function") initYerSekilleriMenu();
    if (typeof renderYerSekilleri === "function") {
      renderYerSekilleri(typeof activeYerSekliCategory !== "undefined" ? activeYerSekliCategory : "daglar");
    }
    return;
  }

  if (topic === "Sanayi") {
    if (typeof initSanayiMenu === "function") initSanayiMenu();
    if (typeof renderSanayiLayer === "function") renderSanayiLayer();
    if (typeof showSanayiCard === "function") showSanayiCard("İstanbul");
    return;
  }

  if (topic === "Enerji") {
    if (typeof initEnerjiMenu === "function") initEnerjiMenu();
    if (typeof renderEnerjiLayer === "function") renderEnerjiLayer();
    if (typeof showEnerjiCard === "function") showEnerjiCard("Elazığ");
    return;
  }

  if (topic === "Nüfus") {
    if (typeof initNufusMenu === "function") initNufusMenu();
    if (typeof renderNufusLayer === "function") renderNufusLayer();
    if (typeof showNufusCard === "function") showNufusCard("İstanbul");
    return;
  }

  if (topic === "Ulaşım") {
    if (typeof initUlasimMenu === "function") initUlasimMenu();
    if (typeof renderUlasimLayer === "function") renderUlasimLayer();
    if (typeof showUlasimCard === "function") showUlasimCard("Karayolu Ulaşımı");
    return;
  }

  if (provinceFeaturesCache.length) {
    showCityInfoCard(activeCityName || "İstanbul");
  }
}

function setTopic(topic) {
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.topic === topic));
  const topicSelect = document.getElementById("topicSelect");
  if (topicSelect && topicSelect.value !== topic) topicSelect.value = topic;
  applyTopicMode(topic);
}


// ==========================================
// 4. HARİTA (GEOJSON) VE KAYDIRMA MOTORU
// ==========================================
function provinceName(feature) {
  const p = feature.properties || {};
  return p.name || p.NAME_1 || p.Name || p.il_adi || p.province || p.city || "İl";
}

function flattenCoordinates(geometry) {
  const coords = [];
  const walk = (arr) => {
    if (!Array.isArray(arr)) return;
    if (typeof arr[0] === "number" && typeof arr[1] === "number") coords.push(arr);
    else arr.forEach(walk);
  };
  walk(geometry.coordinates);
  return coords;
}

function calculateBounds(features) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach(feature => {
    flattenCoordinates(feature.geometry).forEach(([lon, lat]) => {
      minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
    });
  });
  return { minLon, maxLon, minLat, maxLat };
}

// Bu 'project' fonksiyonu yersekilleri.js tarafından da kullanılıyor
function project(lon, lat) {
  const w = 1000, h = 560, padX = 78, padY = 84;
  const usableW = w - padX * 2, usableH = h - padY * 2;
  const x = padX + ((lon - geoBounds.minLon) / (geoBounds.maxLon - geoBounds.minLon)) * usableW;
  const y = padY + ((geoBounds.maxLat - lat) / (geoBounds.maxLat - geoBounds.minLat)) * usableH;
  return [x, y];
}

function ringPath(ring) {
  return ring.map(([lon, lat], index) => {
    const [x, y] = project(lon, lat);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ") + " Z";
}

function geometryPath(geometry) {
  if (geometry.type === "Polygon") return geometry.coordinates.map(ringPath).join(" ");
  if (geometry.type === "MultiPolygon") return geometry.coordinates.flatMap(poly => poly.map(ringPath)).join(" ");
  return "";
}

function centroidOfFeature(feature) {
  const coords = flattenCoordinates(feature.geometry);
  let sx = 0, sy = 0;
  coords.forEach(([lon, lat]) => {
    const [x, y] = project(lon, lat);
    sx += x; sy += y;
  });
  return [sx / coords.length, sy / coords.length];
}

function applyTransform() {
  clampMapState();
  mapGroup.setAttribute(
    "transform",
    `translate(${mapState.tx.toFixed(2)} ${mapState.ty.toFixed(2)}) scale(${mapState.scale.toFixed(3)})`
  );
}

function clampScale(value) { return Math.min(3.15, Math.max(0.78, value)); }

function clampMapState() {
  const maxRight = 85, maxLeft = 175, maxY = 55;
  mapState.tx = Math.min(maxRight, Math.max(-maxLeft, mapState.tx));
  mapState.ty = Math.min(10 + maxY, Math.max(10 - maxY, mapState.ty));
}

function clearSelectedCityLabel() { selectedCityLayer.innerHTML = ""; }

function showClickedCityName(cityName, x, y) {
  clearSelectedCityLabel();
  const width = Math.max(82, cityName.length * 12 + 24);
  const height = 30;
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("transform", `translate(${x} ${y - 22})`);

  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", -width / 2); rect.setAttribute("y", -height / 2);
  rect.setAttribute("rx", 15); rect.setAttribute("ry", 15);
  rect.setAttribute("width", width); rect.setAttribute("height", height);
  rect.setAttribute("class", "clicked-city-label-bg");

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("x", 0); text.setAttribute("y", 1);
  text.setAttribute("class", "clicked-city-label-text");
  text.textContent = cityName;

  g.appendChild(rect); g.appendChild(text);
  selectedCityLayer.appendChild(g);
}

function selectProvince(path, feature) {
  // Eğer "Yer Şekilleri" modundaysak illere tıklanmasını kapat
  if (activeTopic === "Yer Şekilleri") return;

  const name = provinceName(feature);

  if (activeTopic === "Sanayi") {
    if (window.kpssSanayiData && window.kpssSanayiData[name] && typeof showSanayiCard === "function") {
      if (selectedProvince) selectedProvince.classList.remove("selected");
      selectedProvince = path;
      selectedProvince.classList.add("selected");
      const [x, y] = centroidOfFeature(feature);
      showClickedCityName(name, x, y);
      showSanayiCard(name);
    }
    return;
  }

  if (activeTopic === "Enerji") {
    if (window.kpssEnerjiData && window.kpssEnerjiData[name] && typeof showEnerjiCard === "function") {
      if (selectedProvince) selectedProvince.classList.remove("selected");
      selectedProvince = path;
      selectedProvince.classList.add("selected");
      const [x, y] = centroidOfFeature(feature);
      showClickedCityName(name, x, y);
      showEnerjiCard(name);
    }
    return;
  }

  if (activeTopic === "Nüfus") {
    if (window.kpssNufusData && window.kpssNufusData[name] && typeof showNufusCard === "function") {
      if (selectedProvince) selectedProvince.classList.remove("selected");
      selectedProvince = path;
      selectedProvince.classList.add("selected");
      const [x, y] = centroidOfFeature(feature);
      showClickedCityName(name, x, y);
      showNufusCard(name);
    }
    return;
  }

  if (activeTopic === "Ulaşım") {
    if (window.kpssUlasimData && window.kpssUlasimData[name] && typeof showUlasimCard === "function") {
      if (selectedProvince) selectedProvince.classList.remove("selected");
      selectedProvince = path;
      selectedProvince.classList.add("selected");
      const [x, y] = centroidOfFeature(feature);
      showClickedCityName(name, x, y);
      showUlasimCard(name);
    }
    return;
  }

  if (selectedProvince) selectedProvince.classList.remove("selected");
  selectedProvince = path;
  selectedProvince.classList.add("selected");
  const [x, y] = centroidOfFeature(feature);
  showClickedCityName(name, x, y);
  showCityInfoCard(name);
}

function renderTurkey(features) {
  provinceFeaturesCache = features;
  provinceLayer.innerHTML = "";
  if (turkeyClimateClip) turkeyClimateClip.innerHTML = "";
  geoBounds = calculateBounds(features);

  features.forEach(feature => {
    const d = geometryPath(feature.geometry);
    if (turkeyClimateClip) {
      const clipPart = document.createElementNS("http://www.w3.org/2000/svg", "path");
      clipPart.setAttribute("d", d);
      turkeyClimateClip.appendChild(clipPart);
    }
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const name = provinceName(feature);
    path.setAttribute("class", "province");
    path.dataset.name = name;
    path.addEventListener("click", (event) => {
      event.stopPropagation();
      selectProvince(path, feature);
    });
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = name;
    path.appendChild(title);
    provinceLayer.appendChild(path);
  });

  applyTransform();

  const istanbulPath = [...provinceLayer.querySelectorAll(".province")].find(path => path.dataset.name === "İstanbul");
  const istanbulFeature = features.find(feature => provinceName(feature) === "İstanbul");
  if (istanbulPath && istanbulFeature && !selectedProvince) {
    selectProvince(istanbulPath, istanbulFeature);
  } else {
    showCityInfoCard("İstanbul");
  }
  applyTopicMode(activeTopic);
}

function initTurkeyMap() {
  loadTurkeyGeoJson()
    .then(data => renderTurkey(data.features))
    .catch(() => {
      const hint = document.querySelector(".hint");
      if (hint) hint.textContent = "Türkiye il haritası yüklenemedi.";
      console.warn("Türkiye il haritası yüklenemedi. Yerel tr-cities.json, önbellek ve uzak kaynak kontrol edildi.");
    });
}

function getSvgPoint(clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1000,
    y: ((clientY - rect.top) / rect.height) * 560
  };
}

function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function center(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

svg.addEventListener("pointerdown", (event) => {
  const p = getSvgPoint(event.clientX, event.clientY);
  pointerState.touches.set(event.pointerId, p);

  if (pointerState.touches.size === 1) {
    pointerState.isDragging = true;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
  }
  if (pointerState.touches.size === 2) {
    const pts = [...pointerState.touches.values()];
    pointerState.lastTouchDistance = distance(pts[0], pts[1]);
    pointerState.lastTouchCenter = center(pts[0], pts[1]);
  }
});

svg.addEventListener("pointermove", (event) => {
  if (!pointerState.touches.has(event.pointerId)) return;
  const p = getSvgPoint(event.clientX, event.clientY);
  pointerState.touches.set(event.pointerId, p);

  if (pointerState.touches.size === 1 && pointerState.isDragging) {
    mapState.tx += p.x - pointerState.lastX;
    mapState.ty += p.y - pointerState.lastY;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
    applyTransform();
  }

  if (pointerState.touches.size === 2) {
    const pts = [...pointerState.touches.values()];
    const newDistance = distance(pts[0], pts[1]);
    const newCenter = center(pts[0], pts[1]);

    if (pointerState.lastTouchDistance) {
      const scaleRatio = newDistance / pointerState.lastTouchDistance;
      mapState.scale = clampScale(mapState.scale * scaleRatio);
      if (pointerState.lastTouchCenter) {
        mapState.tx += newCenter.x - pointerState.lastTouchCenter.x;
        mapState.ty += newCenter.y - pointerState.lastTouchCenter.y;
      }
      applyTransform();
    }
    pointerState.lastTouchDistance = newDistance;
    pointerState.lastTouchCenter = newCenter;
  }
});

function pointerEnd(event) {
  pointerState.touches.delete(event.pointerId);
  pointerState.isDragging = false;
  if (pointerState.touches.size === 1) {
    const p = [...pointerState.touches.values()][0];
    pointerState.isDragging = true;
    pointerState.lastX = p.x;
    pointerState.lastY = p.y;
  }
  if (pointerState.touches.size < 2) {
    pointerState.lastTouchDistance = null;
    pointerState.lastTouchCenter = null;
  }
}

svg.addEventListener("pointerup", pointerEnd);
svg.addEventListener("pointercancel", pointerEnd);
svg.addEventListener("wheel", (event) => {
  event.preventDefault();
  const delta = event.deltaY > 0 ? -0.08 : 0.08;
  mapState.scale = clampScale(mapState.scale + delta);
  applyTransform();
}, { passive: false });

document.getElementById("zoomInBtn").addEventListener("click", () => {
  mapState.scale = clampScale(mapState.scale + 0.14);
  applyTransform();
});
document.getElementById("zoomOutBtn").addEventListener("click", () => {
  mapState.scale = clampScale(mapState.scale - 0.14);
  applyTransform();
});
document.getElementById("resetMapBtn").addEventListener("click", () => {
  mapState = { scale: 1.16, tx: 0, ty: 10 };
  applyTransform();
});

document.querySelectorAll(".nav[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    setTopic(button.dataset.topic);
  });
});
const topicSelectElement = document.getElementById("topicSelect");
if (topicSelectElement) {
  topicSelectElement.addEventListener("change", (event) => {
    setTopic(event.target.value);
  });
}

document.getElementById("quizBtn").addEventListener("click", () => {
  alert("Soru aklımızda duruyor ortak. Bunu sonra ekleyeceğiz.");
});
const bottomCardsContainer = document.querySelector(".bottomCards");
if (bottomCardsContainer) {
  bottomCardsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !bottomCardsContainer.contains(button)) return;
    alert("Bu alt başlığı sonraki adımda temiz harita üzerinde konu katmanı olarak açacağız.");
  });
}

initTurkeyMap();
applyTopicMode("İklim");