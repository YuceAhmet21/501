/* yersekilleri.js - KPSS Yer Şekilleri Ana Motoru
   İçerik/veri dosyaları ayrı tutulur: daglar.js, ovalar.js, platolar.js, akarsular.js, goller.js, kiyilar.js */

window.activeYerSekliCategory = window.activeYerSekliCategory || "daglar";
window.activeOvaFilter = window.activeOvaFilter || "Tümü";
window.activePlatoFilter = window.activePlatoFilter || "Tümü";
window.activeGolFilter = window.activeGolFilter || "Tümü";
window.activeKiyiFilter = window.activeKiyiFilter || "Tümü";
window.currentLandformSlide = window.currentLandformSlide || 0;
window.activeLandformName = window.activeLandformName || "";

window.kpssYerSekilleriData = {
  daglar: window.kpssDaglarData || {},
  ovalar: window.kpssOvalarData || {},
  platolar: window.kpssPlatolarData || {},
  akarsular: window.akarsuInfoData || {},
  goller: window.kpssGollerData || {},
  kiyilar: window.kpssKiyilarData || {}
};


// 2. MOTOR BAŞLATMA
// script.js artık Yer Şekilleri modunu doğrudan çağırıyor; sonradan applyTopicMode override edilmiyor.
window.renderYerSekilleri = renderKpssYerSekilleri;

function initYerSekilleriMenu() {
  const mapBox = document.querySelector(".turkeyMap");
  if (!mapBox) return;

  const svg = document.getElementById("turkeySvg");
  if(svg) {
    const baseTexts = svg.querySelectorAll("text.seaSvg");
    baseTexts.forEach(t => t.style.display = "none");
  }

  let ysTabs = mapBox.querySelector(".ys-tabs");
  if (!ysTabs) {
    ysTabs = document.createElement("div");
    ysTabs.className = "regionTabs ys-tabs"; 
    mapBox.appendChild(ysTabs);
  }
  ysTabs.style.display = "flex";
  ysTabs.style.justifyContent = "center";
  ysTabs.style.flexWrap = "wrap";
  ysTabs.style.marginBottom = "26px";

  const btnStyle = "padding: 9px 36px; min-width: 140px; font-size: 13px; margin: 3px;";

  ysTabs.innerHTML = `
    <button data-ys="daglar" class="${window.activeYerSekliCategory === 'daglar' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #eb5757, #9b1b30);">🏔️ Dağlar</button>
    <button data-ys="ovalar" class="${window.activeYerSekliCategory === 'ovalar' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #219653, #6fcf97);">🏞️ Ovalar</button>
    <button data-ys="platolar" class="${window.activeYerSekliCategory === 'platolar' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #f2c94c, #b38600);">⛰️ Platolar</button>
    <button data-ys="akarsular" class="${window.activeYerSekliCategory === 'akarsular' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #2f80ed, #56ccf2);">💧 Akarsular</button>
    <button data-ys="goller" class="${window.activeYerSekliCategory === 'goller' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #9b51e0, #bb6bd9);">🌊 Göller</button>
    <button data-ys="kiyilar" class="${window.activeYerSekliCategory === 'kiyilar' ? 'active' : ''}" style="${btnStyle} background: linear-gradient(135deg, #f2994a, #c45f0b);">🏖️ Kıyılar</button>
  `;

  ysTabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      window.activeYerSekliCategory = e.target.dataset.ys;
      initYerSekilleriMenu(); 
      renderKpssYerSekilleri(window.activeYerSekliCategory);
    });
  });

  // OVALAR İÇİN ALT FİLTRE MENÜSÜ
  if (window.activeYerSekliCategory === 'ovalar') {
    let filterTabs = mapBox.querySelector(".ova-filters");
    if (!filterTabs) {
        filterTabs = document.createElement("div");
        filterTabs.className = "ova-filters";
        filterTabs.style.display = "flex";
        filterTabs.style.justifyContent = "center";
        filterTabs.style.flexWrap = "wrap";
        filterTabs.style.marginTop = "22px";
        filterTabs.style.marginBottom = "8px";
        filterTabs.style.position = "relative";
        filterTabs.style.top = "34px";
        filterTabs.style.zIndex = "50";
        filterTabs.style.width = "100%";
        mapBox.appendChild(filterTabs);
    }

    const filterBtnStyle = "padding: 5px 18px; font-size: 13px; margin: 3px; border-radius: 20px; cursor: pointer; font-weight: bold; border: 2px solid; transition: all 0.3s;";

    filterTabs.innerHTML = `
        <button data-filter="Tümü" style="${filterBtnStyle} background: ${window.activeOvaFilter === 'Tümü' ? '#34495e' : '#fff'}; color: ${window.activeOvaFilter === 'Tümü' ? '#fff' : '#34495e'}; border-color: #34495e;">Tümü</button>
        <button data-filter="Tektonik" style="${filterBtnStyle} background: ${window.activeOvaFilter === 'Tektonik' ? '#e74c3c' : '#fff'}; color: ${window.activeOvaFilter === 'Tektonik' ? '#fff' : '#e74c3c'}; border-color: #e74c3c;">Tektonik Ovalar</button>
        <button data-filter="Delta" style="${filterBtnStyle} background: ${window.activeOvaFilter === 'Delta' ? '#27ae60' : '#fff'}; color: ${window.activeOvaFilter === 'Delta' ? '#fff' : '#27ae60'}; border-color: #27ae60;">Delta Ovaları</button>
        <button data-filter="Karstik" style="${filterBtnStyle} background: ${window.activeOvaFilter === 'Karstik' ? '#7f8c8d' : '#fff'}; color: ${window.activeOvaFilter === 'Karstik' ? '#fff' : '#7f8c8d'}; border-color: #7f8c8d;">Karstik Ovalar</button>
    `;

    filterTabs.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            window.activeOvaFilter = e.target.dataset.filter;
            initYerSekilleriMenu(); 
            renderKpssYerSekilleri(window.activeYerSekliCategory);
        });
    });
  } else {
    const filterTabs = mapBox.querySelector(".ova-filters");
    if (filterTabs) filterTabs.remove();
  }

  // PLATOLAR İÇİN RENK AÇIKLAMALI FİLTRE MENÜSÜ
  if (window.activeYerSekliCategory === 'platolar') {
    let platoFilterTabs = mapBox.querySelector(".plato-filters");
    if (!platoFilterTabs) {
        platoFilterTabs = document.createElement("div");
        platoFilterTabs.className = "plato-filters";
        platoFilterTabs.style.display = "flex";
        platoFilterTabs.style.justifyContent = "center";
        platoFilterTabs.style.flexWrap = "wrap";
        platoFilterTabs.style.marginTop = "22px";
        platoFilterTabs.style.marginBottom = "8px";
        platoFilterTabs.style.position = "relative";
        platoFilterTabs.style.top = "34px";
        platoFilterTabs.style.zIndex = "50";
        platoFilterTabs.style.width = "100%";
        mapBox.appendChild(platoFilterTabs);
    }

    const pBtnStyle = "padding: 5px 14px; font-size: 12px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.9); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";
    const isAll = window.activePlatoFilter === 'Tümü';
    const lavActive = window.activePlatoFilter === 'Lav';
    const karstikActive = window.activePlatoFilter === 'Karstik';
    const asinimActive = window.activePlatoFilter === 'Aşınım';
    const tabakaActive = window.activePlatoFilter === 'Tabaka';

    platoFilterTabs.innerHTML = `
        <button data-filter="Tümü" style="${pBtnStyle} background: ${isAll ? '#34495e' : '#7f8c8d'}; transform: ${isAll ? 'scale(1.05)' : 'scale(1)'};">TÜMÜ</button>
        <button data-filter="Lav" style="${pBtnStyle} background: #f47b20; transform: ${lavActive ? 'scale(1.05)' : 'scale(1)'};">LAV PLATOLARI</button>
        <button data-filter="Karstik" style="${pBtnStyle} background: #19b85a; transform: ${karstikActive ? 'scale(1.05)' : 'scale(1)'};">KARSTİK PLATOLAR</button>
        <button data-filter="Aşınım" style="${pBtnStyle} background: #e41e26; transform: ${asinimActive ? 'scale(1.05)' : 'scale(1)'};">AŞINIM PLATOLARI</button>
        <button data-filter="Tabaka" style="${pBtnStyle} background: #3347c7; transform: ${tabakaActive ? 'scale(1.05)' : 'scale(1)'};">TABAKA DÜZLÜĞÜ PLATOLARI</button>
    `;

    platoFilterTabs.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            window.activePlatoFilter = e.target.dataset.filter;
            initYerSekilleriMenu(); 
            renderKpssYerSekilleri(window.activeYerSekliCategory);
        });
    });
  } else {
    const platoFilterTabs = mapBox.querySelector(".plato-filters");
    if (platoFilterTabs) platoFilterTabs.remove();
  }

  // GÖLLER İÇİN OLUŞUM TÜRÜ FİLTRE MENÜSÜ
  if (window.activeYerSekliCategory === 'goller') {
    let golFilterTabs = mapBox.querySelector(".gol-filters");
    if (!golFilterTabs) {
        golFilterTabs = document.createElement("div");
        golFilterTabs.className = "gol-filters";
        golFilterTabs.style.display = "flex";
        golFilterTabs.style.justifyContent = "center";
        golFilterTabs.style.flexWrap = "wrap";
        golFilterTabs.style.marginTop = "20px";
        golFilterTabs.style.marginBottom = "8px";
        golFilterTabs.style.position = "relative";
        golFilterTabs.style.top = "34px";
        golFilterTabs.style.zIndex = "50";
        golFilterTabs.style.width = "100%";
        mapBox.appendChild(golFilterTabs);
    }

    const gBtnStyle = "padding: 5px 12px; font-size: 11px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.9); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";
    const gActive = window.activeGolFilter || 'Tümü';
    const scale = (key) => gActive === key ? 'scale(1.06)' : 'scale(1)';

    golFilterTabs.innerHTML = `
        <button data-filter="Tümü" style="${gBtnStyle} background: ${gActive === 'Tümü' ? '#34495e' : '#7f8c8d'}; transform: ${scale('Tümü')};">TÜMÜ</button>
        <button data-filter="Tektonik" style="${gBtnStyle} background: #2f80ed; transform: ${scale('Tektonik')};">TEKTONİK</button>
        <button data-filter="Tektonik-Karstik" style="${gBtnStyle} background: #56ccf2; transform: ${scale('Tektonik-Karstik')};">TEKTONİK-KARSTİK</button>
        <button data-filter="Volkanik" style="${gBtnStyle} background: #9b51e0; transform: ${scale('Volkanik')};">VOLKANİK SET</button>
        <button data-filter="Heyelan" style="${gBtnStyle} background: #27ae60; transform: ${scale('Heyelan')};">HEYELAN SET</button>
        <button data-filter="Karstik" style="${gBtnStyle} background: #f2c94c; color: #3b2f00; transform: ${scale('Karstik')};">KARSTİK</button>
        <button data-filter="Alüvyal" style="${gBtnStyle} background: #f2994a; transform: ${scale('Alüvyal')};">ALÜVYAL SET</button>
        <button data-filter="Kıyı" style="${gBtnStyle} background: #eb5757; transform: ${scale('Kıyı')};">KIYI SET / LAGÜN</button>
    `;

    golFilterTabs.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            window.activeGolFilter = e.target.dataset.filter;
            initYerSekilleriMenu();
            renderKpssYerSekilleri(window.activeYerSekliCategory);
        });
    });
  } else {
    const golFilterTabs = mapBox.querySelector(".gol-filters");
    if (golFilterTabs) golFilterTabs.remove();
  }

  // KIYILAR İÇİN KIYI TİPİ FİLTRE MENÜSÜ
  if (window.activeYerSekliCategory === 'kiyilar') {
    let kiyiFilterTabs = mapBox.querySelector(".kiyi-filters");
    if (!kiyiFilterTabs) {
        kiyiFilterTabs = document.createElement("div");
        kiyiFilterTabs.className = "kiyi-filters";
        kiyiFilterTabs.style.display = "flex";
        kiyiFilterTabs.style.justifyContent = "center";
        kiyiFilterTabs.style.flexWrap = "wrap";
        kiyiFilterTabs.style.marginTop = "20px";
        kiyiFilterTabs.style.marginBottom = "8px";
        kiyiFilterTabs.style.position = "relative";
        kiyiFilterTabs.style.top = "34px";
        kiyiFilterTabs.style.zIndex = "50";
        kiyiFilterTabs.style.width = "100%";
        mapBox.appendChild(kiyiFilterTabs);
    }

    const kBtnStyle = "padding: 5px 14px; font-size: 11px; margin: 3px; border-radius: 8px; cursor: pointer; font-weight: 900; border: 2px solid rgba(255,255,255,0.9); color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.18); transition: all 0.25s;";
    const kActive = window.activeKiyiFilter || 'Tümü';
    const kScale = (key) => kActive === key ? 'scale(1.06)' : 'scale(1)';

    kiyiFilterTabs.innerHTML = `
        <button data-filter="Tümü" style="${kBtnStyle} background: ${kActive === 'Tümü' ? '#34495e' : '#7f8c8d'}; transform: ${kScale('Tümü')};">TÜMÜ</button>
        <button data-filter="Boyuna" style="${kBtnStyle} background: #f2994a; transform: ${kScale('Boyuna')};">BOYUNA</button>
        <button data-filter="Enine" style="${kBtnStyle} background: #27ae60; transform: ${kScale('Enine')};">ENİNE</button>
        <button data-filter="Ria" style="${kBtnStyle} background: #2f80ed; transform: ${kScale('Ria')};">RİA</button>
        <button data-filter="Dalmaçya" style="${kBtnStyle} background: #eb3bff; transform: ${kScale('Dalmaçya')};">DALMAÇYA</button>
        <button data-filter="Limanlı" style="${kBtnStyle} background: #111827; transform: ${kScale('Limanlı')};">LİMANLI / LAGÜN</button>
    `;

    kiyiFilterTabs.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            window.activeKiyiFilter = e.target.dataset.filter;
            initYerSekilleriMenu();
            renderKpssYerSekilleri(window.activeYerSekliCategory);
        });
    });
  } else {
    const kiyiFilterTabs = mapBox.querySelector(".kiyi-filters");
    if (kiyiFilterTabs) kiyiFilterTabs.remove();
  }

  const bottomCards = document.querySelector(".bottomCards");
  if (bottomCards) bottomCards.style.display = "none";
}

function clearYerSekilleri() {
  const layer = document.getElementById("yerSekilleriLayer");
  if (layer) layer.innerHTML = "";

  document.querySelectorAll(".province").forEach(p => {
    p.style.fill = ""; 
    p.style.stroke = ""; 
    p.style.pointerEvents = ""; 
  });
  
  const ysTabs = document.querySelector(".ys-tabs");
  if (ysTabs) ysTabs.style.display = "none";
  
  const filterTabs = document.querySelector(".ova-filters");
  if (filterTabs) filterTabs.remove();

  const platoFilterTabs = document.querySelector(".plato-filters");
  if (platoFilterTabs) platoFilterTabs.remove();

  const golFilterTabs = document.querySelector(".gol-filters");
  if (golFilterTabs) golFilterTabs.remove();

  const kiyiFilterTabs = document.querySelector(".kiyi-filters");
  if (kiyiFilterTabs) kiyiFilterTabs.remove();

  const svg = document.getElementById("turkeySvg");
  if(svg) {
    const baseTexts = svg.querySelectorAll("text.seaSvg");
    baseTexts.forEach(t => t.style.display = "");
  }
}
window.clearYerSekilleri = clearYerSekilleri;

// 3. YER ŞEKİLLERİNİ ÇİZME (Harita Motoru)
function renderKpssYerSekilleri(category) {
  const mapGroup = document.getElementById("mapGroup");
  if (!mapGroup) return;

  let layer = document.getElementById("yerSekilleriLayer");
  if (!layer) {
    layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    layer.id = "yerSekilleriLayer";
    mapGroup.appendChild(layer);
  }
  layer.innerHTML = "";

  const baseSeaTexts = mapGroup.querySelectorAll("text.seaSvg");
  baseSeaTexts.forEach(t => {
    t.style.display = (category === "akarsular" || category === "goller" || category === "kiyilar") ? "" : "none";
  });

  const provinceColor = category === "ovalar" ? "#fff2cc" : (category === "platolar" ? "#ead694" : (category === "akarsular" ? "#eef7ff" : (category === "goller" ? "#ecf8ff" : (category === "kiyilar" ? "#fff7e8" : "#f0f4f8"))));
  
  document.querySelectorAll(".province").forEach(p => {
    p.style.fill = provinceColor; 
    p.style.stroke = category === "akarsular" ? "transparent" : (category === "goller" ? "#d7e7f0" : (category === "kiyilar" ? "#f2d7aa" : "#cdd6e0")); 
    p.style.pointerEvents = "none"; 
  });
  
  if(document.getElementById("selectedCityLayer")) {
     document.getElementById("selectedCityLayer").innerHTML = "";
  }

  // === AKARSULAR İÇİN YENİ BUTON VE OK SİSTEMİ ===
  if (category === "akarsular") {
    if (typeof window.renderAkarsularLayer === "function") {
      window.renderAkarsularLayer(layer);
    }
    return;
  }

  // === GÖLLER İÇİN TEMİZ HARİTA SİSTEMİ ===
  if (category === "goller") {
    if (typeof window.renderGollerLayer === "function") {
      window.renderGollerLayer(layer);
    }
    return;
  }

  // === KIYILAR İÇİN TEMİZ HARİTA SİSTEMİ ===
  if (category === "kiyilar") {
    if (typeof window.renderKiyilarLayer === "function") {
      window.renderKiyilarLayer(layer);
    }
    return;
  }

  const data = window.kpssYerSekilleriData[category];
  if (!data) return;

  // Diğer (Ovalar, Platolar, Dağlar) Filtreleme ve Çizim İşlemleri
  let itemsToRender = {};
  if (category === "ovalar" && window.activeOvaFilter !== "Tümü") {
      Object.keys(data).forEach(k => {
          if (data[k].type.includes(window.activeOvaFilter)) {
              itemsToRender[k] = data[k];
          }
      });
  } else if (category === "platolar" && window.activePlatoFilter !== "Tümü") {
      Object.keys(data).forEach(k => {
          if (data[k].type.includes(window.activePlatoFilter)) {
              itemsToRender[k] = data[k];
          }
      });
  } else {
      itemsToRender = data;
  }

  Object.keys(itemsToRender).forEach(name => {
    const item = itemsToRender[name];
    if (!item.coords) return;
    
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.style.cursor = "pointer";

    // === OVALAR İÇİN YUVARLAK (DAİRE) ÇİZİMİ ===
    if (category === "ovalar") {
      let cx = 0, cy = 0;
      item.coords.forEach(c => {
        const [px, py] = typeof project === "function" ? project(c[0], c[1]) : [0,0];
        cx += px; cy += py;
      });
      cx /= item.coords.length;
      cy /= item.coords.length;

      const isDelta = item.type.includes("Delta");
      const isKarstik = item.type.includes("Karstik");
      
      let fillColor = "#e74c3c"; // Tektonik (Kırmızı)
      if (isDelta) fillColor = "#27ae60"; // Delta (Yeşil)
      else if (isKarstik) fillColor = "#ffffff"; // Karstik (Beyaz)

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", cx);
      circle.setAttribute("cy", cy);
      circle.setAttribute("r", "7"); 
      circle.setAttribute("fill", fillColor);
      circle.setAttribute("stroke", "#2c3e50");
      circle.setAttribute("stroke-width", "2");
      if(isKarstik) circle.style.filter = "drop-shadow(0px 0px 3px #7f8c8d)";

      const hitBoxCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      hitBoxCircle.setAttribute("cx", cx);
      hitBoxCircle.setAttribute("cy", cy);
      hitBoxCircle.setAttribute("r", "20"); 
      hitBoxCircle.setAttribute("fill", "transparent");

      g.appendChild(circle);
      g.appendChild(hitBoxCircle);

      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", cx);
      text.setAttribute("y", cy - 12);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("fill", "#1a252f");
      text.className = "ys-label"; 
      text.style.fontSize = "13px";
      text.style.fontWeight = "bold";
      text.style.textShadow = "0px 0px 4px #ffffff, 0px 0px 4px #ffffff, 0px 0px 4px #ffffff";
      text.style.pointerEvents = "none";
      text.textContent = name;
      g.appendChild(text);

    } 
    // === DAĞLAR (VOLKANİK/PÜSKÜRÜK) ÇİZİMİ ===
    else if (item.type.includes("Volkanik") || item.type.includes("Püskürük")) {
      const [vx, vy] = typeof project === "function" ? project(item.coords[0][0], item.coords[0][1]) : [0,0];
      
      const wheel = document.createElementNS("http://www.w3.org/2000/svg", "g");
      wheel.setAttribute("transform", `translate(${vx}, ${vy})`);
      
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", "8");
      circle.setAttribute("fill", "transparent");
      circle.setAttribute("stroke", "#2c3e50");
      circle.setAttribute("stroke-width", "2");
      wheel.appendChild(circle);

      for (let i = 0; i < 4; i++) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", "-8"); line.setAttribute("y1", "0");
        line.setAttribute("x2", "8"); line.setAttribute("y2", "0");
        line.setAttribute("stroke", "#2c3e50");
        line.setAttribute("stroke-width", "1.5");
        line.setAttribute("transform", `rotate(${i * 45})`);
        wheel.appendChild(line);
      }

      const hitBoxCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      hitBoxCircle.setAttribute("r", "28"); 
      hitBoxCircle.setAttribute("fill", "transparent");
      wheel.appendChild(hitBoxCircle);

      g.appendChild(wheel);

      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", vx);
      text.setAttribute("y", vy - 15);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("fill", "#1a252f");
      text.className = "ys-label"; 
      text.style.fontSize = "12px";
      text.style.fontWeight = "bold";
      text.style.textShadow = "0px 0px 4px #ffffff, 0px 0px 4px #ffffff";
      text.textContent = name;
      g.appendChild(text);

    } 
    // === PLATOLAR ÇİZİMİ ===
    else if (category === "platolar") {
      const defaultVisual = { fill: "#3347c7", rx: 24, ry: 11, rotation: 0 };

      item.coords.forEach((coord, coordIndex) => {
        const [cx, cy] = typeof project === "function" ? project(coord[0], coord[1]) : [0, 0];
        const visualSource = (item.visuals && item.visuals[coordIndex]) ? item.visuals[coordIndex] : (item.visual || {});
        const visual = Object.assign({}, defaultVisual, visualSource);

        const hitEllipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        hitEllipse.setAttribute("cx", cx);
        hitEllipse.setAttribute("cy", cy);
        hitEllipse.setAttribute("rx", String(visual.rx + 15));
        hitEllipse.setAttribute("ry", String(visual.ry + 13));
        hitEllipse.setAttribute("fill", "transparent");
        hitEllipse.setAttribute("transform", `rotate(${visual.rotation} ${cx} ${cy})`);
        g.appendChild(hitEllipse);

        const edgeEllipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        edgeEllipse.setAttribute("cx", cx);
        edgeEllipse.setAttribute("cy", cy);
        edgeEllipse.setAttribute("rx", String(visual.rx + 3));
        edgeEllipse.setAttribute("ry", String(visual.ry + 3));
        edgeEllipse.setAttribute("fill", "#ffffff");
        edgeEllipse.setAttribute("fill-opacity", "0.9");
        edgeEllipse.setAttribute("transform", `rotate(${visual.rotation} ${cx} ${cy})`);
        edgeEllipse.style.pointerEvents = "none";
        g.appendChild(edgeEllipse);

        const plateauEllipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        plateauEllipse.setAttribute("cx", cx);
        plateauEllipse.setAttribute("cy", cy);
        plateauEllipse.setAttribute("rx", String(visual.rx));
        plateauEllipse.setAttribute("ry", String(visual.ry));
        plateauEllipse.setAttribute("fill", visual.fill);
        plateauEllipse.setAttribute("stroke", "#1f2937");
        plateauEllipse.setAttribute("stroke-opacity", "0.28");
        plateauEllipse.setAttribute("stroke-width", "1.5");
        plateauEllipse.setAttribute("transform", `rotate(${visual.rotation} ${cx} ${cy})`);
        plateauEllipse.style.pointerEvents = "none";
        g.appendChild(plateauEllipse);

        const shineEllipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        shineEllipse.setAttribute("cx", cx - visual.rx * 0.18);
        shineEllipse.setAttribute("cy", cy - visual.ry * 0.25);
        shineEllipse.setAttribute("rx", String(Math.max(5, visual.rx * 0.58)));
        shineEllipse.setAttribute("ry", String(Math.max(3, visual.ry * 0.32)));
        shineEllipse.setAttribute("fill", "#ffffff");
        shineEllipse.setAttribute("fill-opacity", "0.18");
        shineEllipse.setAttribute("transform", `rotate(${visual.rotation} ${cx} ${cy})`);
        shineEllipse.style.pointerEvents = "none";
        g.appendChild(shineEllipse);

        const labelText = (item.labels && item.labels[coordIndex])
          ? item.labels[coordIndex]
          : (item.label || name.replace(/\s*Platosu$/i, ""));

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", cx);
        text.setAttribute("y", cy - visual.ry - 6);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "#111827");
        text.className = "ys-label";
        text.style.fontSize = "10px";
        text.style.fontWeight = "900";
        text.style.letterSpacing = "0.1px";
        text.style.textShadow = "0px 0px 4px #ffffff, 0px 0px 4px #ffffff, 0px 0px 4px #ffffff";
        text.style.pointerEvents = "none";
        text.textContent = labelText;
        g.appendChild(text);
      });
    }
    // === DAĞLAR (ÇİZGİSEL) ÇİZİMİ ===
    else {
      const isKirik = item.type && item.type.includes("Kırık");
      let lineColor = isKirik ? "#c0392b" : "#1a252f"; 

      const pathStr = item.coords.map((c, i) => {
        const [px, py] = typeof project === "function" ? project(c[0], c[1]) : [0,0];
        return (i === 0 ? "M" : "L") + `${px},${py}`;
      }).join(" ");

      const hitBoxPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      hitBoxPath.setAttribute("d", pathStr);
      hitBoxPath.setAttribute("fill", "none");
      hitBoxPath.setAttribute("stroke", "transparent");
      hitBoxPath.setAttribute("stroke-width", "35"); 
      hitBoxPath.setAttribute("stroke-linecap", "round");
      hitBoxPath.setAttribute("stroke-linejoin", "round");
      g.appendChild(hitBoxPath);

      const visiblePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      visiblePath.setAttribute("d", pathStr);
      visiblePath.setAttribute("fill", "none");
      visiblePath.setAttribute("stroke", lineColor);
      visiblePath.setAttribute("stroke-width", "4"); 
      visiblePath.setAttribute("stroke-linecap", "round");
      visiblePath.setAttribute("stroke-linejoin", "round");
      visiblePath.style.pointerEvents = "none";
      g.appendChild(visiblePath);

      const midIndex = Math.floor(item.coords.length / 2);
      const [mx, my] = typeof project === "function" ? project(item.coords[midIndex][0], item.coords[midIndex][1]) : [0,0];
      
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", mx);
      text.setAttribute("y", my - 10);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("fill", lineColor);
      text.className = "ys-label"; 
      text.style.fontSize = "12px";
      text.style.fontWeight = "bold";
      text.style.textShadow = "0px 0px 4px #ffffff, 0px 0px 4px #ffffff, 0px 0px 4px #ffffff";
      text.style.pointerEvents = "none";
      text.textContent = name;
      g.appendChild(text);
    }

    g.addEventListener("click", (e) => {
      e.stopPropagation();
      showLandformCard(name, item, category);
    });

    layer.appendChild(g);
  });
  
  const firstItemName = Object.keys(itemsToRender)[0];
  if (firstItemName) {
     showLandformCard(firstItemName, itemsToRender[firstItemName], category);
  }
}

// 4. BİLGİ KARTI GÜNCELLEME
// Akarsu kartları akarsular.js içinde; dağ/ova/plato kartları aşağıdaki ortak fonksiyonla çalışır.


function showLandformCard(name, item, category) {
  window.activeLandformName = name;
  window.currentLandformSlide = 0; 
  
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");
  const cityInfoEyebrow = document.querySelector(".cityInfoEyebrow");
  const premiumTitle = document.querySelector(".cityPremiumBlock strong");
  const premiumText = document.querySelector(".cityPremiumBlock p");

  if (cityInfoEyebrow) cityInfoEyebrow.textContent = "📍 Yer Şekilleri Bilgi Kartı";
  if (premiumTitle) premiumTitle.textContent = "👑 Premium";
  if (premiumText) premiumText.textContent = "KPSS çıkmış sorular, deneme testleri ve harita üzerinden soru çözme bölümü sonraki sürümde açılacak.";
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "📍 Yer Şekli Özellikleri";
  cityInfoTitle.textContent = name;
  cityInfoSubtitle.textContent = item.type;
  cityInfoFeatures.innerHTML = "";

  const swipeHint = document.createElement("div");
  swipeHint.className = "citySwipeHint";
  swipeHint.innerHTML = `Soru çözmek için sola kaydır 👉`; 
  cityInfoFeatures.appendChild(swipeHint);

  item.features.forEach(feat => {
    const li = document.createElement("li");
    li.textContent = feat;
    li.style.color = "#f3f8ff";
    li.style.marginBottom = "6px";
    li.style.fontSize = "13px";
    cityInfoFeatures.appendChild(li);
  });
  
  const cityInfoCard = document.getElementById("cityInfoCard");
  if (cityInfoCard) cityInfoCard.classList.add("active");
}

// 5. KART ÜZERİNDE KAYDIRMA İŞLEMİ (SWIPE - Akarsulara Entegre)
window.handleYerSekilleriSwipe = function(dx) {
  let data, item;
  
  if (window.activeYerSekliCategory === "akarsular") {
    if (window.activeLandformName === "Akarsular Haritası") return; // Harita açıklamasında soru yok
    data = window.akarsuInfoData;
  } else {
    data = window.kpssYerSekilleriData[window.activeYerSekliCategory];
  }
  
  if (!data) return;
  item = data[window.activeLandformName];
  if (!item) return;

  const maxSlides = 5;

  if (dx < 0) {
    window.currentLandformSlide++;
    if (window.currentLandformSlide > maxSlides) window.currentLandformSlide = maxSlides;
  } else {
    window.currentLandformSlide--;
    if (window.currentLandformSlide < 0) window.currentLandformSlide = 0;
  }

  if (window.currentLandformSlide === 0) {
    if (window.activeYerSekliCategory === "akarsular") {
      window.showAkarsuNameCard(window.activeLandformName);
    } else if (window.activeYerSekliCategory === "goller" && typeof window.showGollerCard === "function") {
      window.showGollerCard(window.activeLandformName);
    } else {
      showLandformCard(window.activeLandformName, item, window.activeYerSekliCategory);
    }
  } else {
    showLandformQuestion(window.activeLandformName, item, window.currentLandformSlide);
  }
};

// 6. DİNAMİK 5 SORULUK KPSS DENEME MOTORU (AKARSULAR İÇİN GÜNCELLENDİ)
function showLandformQuestion(name, item, slideIndex) {
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");

  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = `📝 Soru ${slideIndex}`;
  cityInfoTitle.textContent = name;
  cityInfoSubtitle.textContent = item.type;
  
  cityInfoFeatures.innerHTML = "";

  // Data kaynağını dinamik belirle (Akarsu mu, Dağ/Ova mı?)
  const data = window.activeYerSekliCategory === "akarsular" 
               ? window.akarsuInfoData 
               : window.kpssYerSekilleriData[window.activeYerSekliCategory];
               
  let q = { question: "", answer: "", choices: [] };

  function getWrong(arr, count) {
      return [...arr].sort(() => 0.5 - Math.random()).slice(0, count);
  }

  if (slideIndex === 1) {
      q.question = `Aşağıdakilerden hangisi ${name} ile ilgili doğru bir coğrafi bilgidir?`;
      q.answer = item.features[0] || "Belirgin özellik bilinmiyor.";
      let w = [];
      Object.keys(data).forEach(k => { if(k !== name && k !== "Akarsular Haritası" && data[k].features[0]) w.push(data[k].features[0]); });
      q.choices = getWrong([q.answer, ...getWrong(w, 3)], 4);
  } else if (slideIndex === 2) {
      q.question = `KPSS Deneme: "${item.features[1] || item.features[0]}"\nYukarıda temel özelliği verilen Türkiye'nin önemli yer şekli/göl/akarsu aşağıdakilerden hangisidir?`;
      q.answer = name;
      let w = Object.keys(data).filter(k => k !== name && k !== "Akarsular Haritası");
      q.choices = getWrong([q.answer, ...getWrong(w, 3)], 4);
  } else if (slideIndex === 3) {
      q.question = `${name} adlı yer şeklinin/gölün/akarsuyun jeolojik oluşum kökeni (havzası/türü) aşağıdakilerden hangisidir?`;
      q.answer = item.type;
      let w = [];
      Object.keys(data).forEach(k => { if(!w.includes(data[k].type) && data[k].type !== item.type && k !== "Akarsular Haritası") w.push(data[k].type); });
      if(w.length < 3) w.push("Buzul Dağı", "Ria Tipi Kıyı", "Volkanik Set Gölü"); // Doldurucu şıklar
      q.choices = getWrong([q.answer, ...getWrong(w, 3)], 4);
  } else if (slideIndex === 4) {
      let featText = (item.features[2] || item.features[0]).toLowerCase();
      q.question = `Türkiye coğrafyası düşünüldüğünde; '${featText}' özelliği hangi yer şekliyle doğrudan ilişkilidir?`;
      q.answer = name;
      let w = Object.keys(data).filter(k => k !== name && k !== "Akarsular Haritası");
      q.choices = getWrong([q.answer, ...getWrong(w, 3)], 4);
  } else if (slideIndex === 5) {
      q.question = `${name} (${item.type}) için yapılan aşağıdaki değerlendirmelerden hangisi coğrafi olarak doğrudur?`;
      // Akarsular genelde 4 madde olduğu için features[3] kullanılır, olmazsa 0'a düşer.
      q.answer = item.features[3] || item.features[0];
      let w = [];
      Object.keys(data).forEach(k => { if(k !== name && k !== "Akarsular Haritası" && data[k].features[3]) w.push(data[k].features[3]); });
      q.choices = getWrong([q.answer, ...getWrong(w, 3)], 4);
  }

  const box = document.createElement("div");
  box.className = "questionSlide";

  const progress = document.createElement("div");
  progress.className = "questionProgress";
  progress.textContent = `${slideIndex} / 5`;
  box.appendChild(progress);

  const questionEl = document.createElement("p");
  questionEl.className = "questionText";
  questionEl.textContent = q.question;
  box.appendChild(questionEl);

  const answerElement = document.createElement("p");
  answerElement.className = "questionAnswer";
  answerElement.textContent = "";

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
  note.textContent = slideIndex < 5
    ? "Sonraki soru için sola, önceki adım için sağa kaydır."
    : "Bilgi kartına dönmek için sağa kaydır.";
  box.appendChild(note);

  cityInfoFeatures.appendChild(box);
}
window.initYerSekilleriMenu = initYerSekilleriMenu;
window.renderYerSekilleri = renderKpssYerSekilleri;
window.showLandformCard = showLandformCard;
