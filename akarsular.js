/* akarsular.js - Yer Şekilleri > Akarsular veri ve çizim dosyası */

const akarsuInfoData = {
  "Akarsular Haritası": {
    type: "Türkiye Akarsuları",
    features: [
      "Mavi çizgiler Türkiye'nin başlıca akarsularını gösterir.",
      "Nehirleri birbirine karıştırmamak ve detaylı bilgi almak için harita etrafındaki oklarla gösterilen İSİM KUTULARINA tıklayabilirsiniz.",
      "Öğrenmeyi kolaylaştırmak için akarsu şablonu temizlenmiş ve işaretli butonlar kullanılmıştır."
    ]
  },
  "Meriç Nehri": { type: "Ege Havzası / Sınır Aşan", features: ["Türkiye-Yunanistan sınırının çok büyük bir bölümünü çizen sınır akarsuyudur.", "Kaynağını Bulgaristan'dan alır, Ergene ile birleşip Saros Körfezi'nden Ege Denizi'ne dökülür.", "Yaz kuraklığına rağmen taşkın riski en yüksek akarsulardandır.", "Havzasında Türkiye'nin en büyük çeltik (pirinç) üretimi yapılır."] },
  "Ergene Nehri": { type: "Meriç'in Kolu / Trakya", features: ["Trakya'nın tam kalbinden geçerek Meriç Nehri'ne dökülen en önemli koldur.", "Yıldız Dağları'ndan doğup Ergene Havzasını sulayarak tarıma can verir.", "Çorlu ve Çerkezköy çevresindeki yoğun tekstil-deri sanayisi nedeniyle Türkiye'nin en kirli akarsularından biridir.", "Geniş yatağında ayçiçeği ve çeltik tarımı çok yoğundur."] },
  "Susurluk Nehri": { type: "Marmara Havzası", features: ["Güney Marmara'nın en büyük akarsuyudur ve Marmara Denizi'ne dökülür.", "Kaynağını İç Batı Anadolu ve Uludağ çevresinden (Nilüfer Çayı vb.) alır.", "Sanayi tesisleri, tarımsal ilaçlar ve jeotermal atıklar nedeniyle kirlilik oranı çok yüksektir.", "Karacabey ovasını sulayarak önemli tarımsal verim sağlar."] },
  "Sakarya Nehri": { type: "Karadeniz Havzası", features: ["İç Batı Anadolu'dan (Afyon-Emirdağ) doğup çok kıvrımlı bir yol izleyerek Karadeniz'e dökülür.", "En önemli ve kirliliği en yüksek kolu Eskişehir'den geçen Porsuk Çayı'dır.", "Adapazarı Ovası'nı (Akova) yararak Karasu ilçesinden denize ulaşır.", "Üzerinde Sarıyar (Hasan Polatkan) ve Gökçekaya gibi önemli barajlar vardır."] },
  "Bartın Nehri": { type: "Karadeniz Havzası", features: ["Küre dağlarından doğup Karadeniz'e dökülen, boyu kısa debisi yüksek bir nehirdir.", "Türkiye'de üzerinde ulaşım ve taşımacılık yapılabilen nadir akarsularımızdandır (ağız kısmında 5-6 km).", "Yıl boyu yağışlı Karadeniz ikliminden dolayı rejimi diğer nehirlerimize göre daha düzenlidir.", "Ağız kısmında liman taşımacılığına elverişli bir yapı sunar."] },
  "Kızılırmak Nehri": { type: "Karadeniz Havzası", features: ["Türkiye sınırları içerisinde doğup yine Türkiye sınırları içinde denize dökülen EN UZUN nehrimizdir.", "Sivas'tan (Kızıldağ) doğar, İç Anadolu'da dev bir yay çizer ve Samsun Bafra Delta Ovası'nı oluşturur.", "Sularında kırmızımsı kil ve Orta Anadolu'nun jips (alçıtaşı) yapısını taşıdığı için tarımsal sulama kalitesi yer yer düşer.", "Üzerinde Hirfanlı, Kesikköprü, Altınkaya ve Derbent gibi devasa barajlar kuruludur."] },
  "Yeşilırmak Nehri": { type: "Karadeniz Havzası", features: ["Sivas-Köse dağlarından doğup Tokat ve Amasya'dan geçerek Samsun Çarşamba Delta Ovası'nı oluşturur.", "Kelkit Çayı bu nehrin en büyük ve en önemli koludur.", "Üzerinde hidroelektrik potansiyeli yüksek olan Almus, Hasan Uğurlu ve Suat Uğurlu barajları bulunur.", "Taşkınları kontrol altına almak için Yeşilırmak Havza Gelişim Projesi (YHGP) geliştirilmiştir."] },
  "Çoruh Nehri": { type: "Karadeniz Havzası / Sınır Aşan", features: ["Mescit dağlarından doğar, Gürcistan (Batum) sınırlarına geçerek Karadeniz'e dökülür.", "Dar ve derin 'V' profilli vadilerden (çentik vadi) aktığı için akış hızı ve aşındırma gücü EN YÜKSEK nehrimizdir.", "Derin kanyonları sayesinde Rafting ve Nehir Sporları turizmi için dünya çapında bir merkezdir.", "Hidroelektrik potansiyeli çok yüksektir; üzerinde Deriner, Yusufeli (Türkiye'nin en yükseği) ve Muratlı barajları bulunur."] },
  "Aras-Kura Çayları": { type: "Hazar Havzası / Kapalı Havza", features: ["Türkiye'den (Doğu Anadolu) doğup sınır dışına çıkan ve Hazar Denizi'ne dökülen Kapalı Havza nehirleridir.", "Aras nehri, Türkiye ile Ermenistan sınırımızın bir kısmını doğal olarak çizer.", "İkisi de sert karasal iklim bölgesinden aktığı için kışın donma yapabilir, ilkbaharda kar erimesiyle taşkın yaparlar.", "Aras havzası üzerinde Iğdır Ovası'nın mikroklima tarımı gerçekleşir."] },
  "Dicle Nehri": { type: "Basra Körfezi Havzası", features: ["Güneydoğu Toroslardan (Hazar Gölü çevresi) doğar, Irak üzerinden Fırat ile birleşip (Şatt'ül Arap) Basra Körfezine dökülür.", "Zap Suyu, Botan, Garzan ve Batman çayları bu nehrin kollarındandır; Zap Suyu en temiz ve akışlı koludur.", "Üzerinde GAP kapsamında yapılan Ilısu (Veysel Eroğlu), Kralkızı ve Batman barajları bulunur.", "Diyarbakır, Batman ve Hasankeyf gibi tarihi/önemli merkezlerin yanından geçer."] },
  "Fırat Nehri": { type: "Basra Körfezi Havzası / Sınır Aşan", features: ["Türkiye'nin en geniş havzasına sahip ve su taşıma kapasitesi (akım) en yüksek nehridir.", "Erzurum'dan doğan Karasu ve Ağrı'dan doğan Murat kollarının Keban'da birleşmesiyle Fırat adını alır.", "Türkiye'den Suriye'ye oradan da Irak'a geçen devasa bir sınır aşan nehirdir.", "Üzerinde GAP'ın kalbi sayılan Atatürk, Keban, Karakaya ve Birecik barajları kuruludur."] },
  "Ceyhan Nehri": { type: "Akdeniz Havzası", features: ["Elbistan Havzasından (Nurhak dağları) doğup Çukurova'nın doğusundan Akdeniz'e dökülür.", "Seyhan nehri ile birlikte alüvyonları birleştirerek Türkiye'nin en büyük deltası olan Çukurova'yı oluşturur.", "Üzerinde Aslantaş, Menzelet ve Sır barajları gibi önemli HES projeleri bulunur.", "Sanayi ve tarım alanlarından geçtiği için kirlilik düzeyi dikkat çekicidir."] },
  "Seyhan Nehri": { type: "Akdeniz Havzası", features: ["Orta Torosların kuzeyindeki Tahtalı dağlarından (Zamantı ve Göksu kollarının birleşmesiyle) doğar.", "Çukurova'nın batı kesimini sulayarak tarımsal verimi (pamuk, mısır, narenciye) patlatan dev can damarıdır.", "Adana şehir merkezinin tam ortasından geçer, üzerinde taşkın koruma ve enerji amaçlı Seyhan Barajı bulunur.", "Akdeniz'e döküldüğü yerde geniş dalyan ve lagün gölleri oluşturur."] },
  "Asi Nehri": { type: "Akdeniz Havzası / Sınır Aşan", features: ["Lübnan'dan (Bekaa Vadisi) doğup, Suriye'den geçerek Hatay'dan (Samandağ) Akdeniz'e dökülür.", "Graben (çöküntü) alanı olan Amik Ovası'nı sulayarak bölgenin tarım potansiyelini yükseltir.", "Güneyden kuzeye doğru aktığı için halk arasında 'Ters Akan Nehir' olarak da bilinir.", "Uluslararası bir su yolu olduğu için Suriye ile zaman zaman su paylaşımı (yaz kuraklığı döneminde) krizleri yaşanmıştır."] },
  "Göksu Nehri": { type: "Akdeniz Havzası", features: ["Taşeli Platosu üzerinden doğan ve Mersin'in Silifke ilçesinden Akdeniz'e dökülen karstik beslenmeli bir nehirdir.", "Akdeniz'e döküldüğü yerde verimli tarım topraklarına sahip Silifke Delta Ovası'nı oluşturur.", "KPSS KRİTİK: 'Mavi Tünel Projesi' ile Göksu'nun sularının bir kısmı Konya Ovası'na (KOP) aktarılmaktadır.", "Kalkerli arazilerden geçtiği için sularında kireç oranı yüksek, yazın kurumaya dirençlidir."] },
  "Manavgat Çayı": { type: "Akdeniz Havzası", features: ["Batı Toroslardan doğan, boyu kısa olmasına rağmen debisi (su taşıma miktarı) yüksek olan bir çaydır.", "Akdeniz bölgesindeki en büyük yeraltı (karstik voklüz) kaynaklarıyla beslendiği için rejimi nispeten daha düzenlidir.", "Turizm (şelaleler), nehir tekne turları ve rafting açısından çok önemlidir.", "Üzerinde Oymapınar ve Manavgat barajları yer alır."] },
  "Aksu Nehri": { type: "Akdeniz Havzası", features: ["Göller Yöresi'nden (Eğirdir gölü çevresi) doğup Antalya Körfezinden Akdeniz'e dökülür.", "Geçtiği güzergahta karstik kaynaklarla beslendiği için yaz aylarında tamamen kurumaz.", "Üzerinde Kovada ve Karacaören I-II gibi elektrik üretimi yapan barajlar kuruludur.", "Antalya Ovası'nın doğusunda seracılık ve turunçgil tarımına hayat verir."] },
  "Eşen Çayı": { type: "Akdeniz Havzası", features: ["Muğla (Fethiye) ve Antalya (Kaş) sınırını doğal olarak çizen sarp akarsudur.", "Akdağlar eteklerinde kireçtaşını (kalker) derinlemesine aşındırarak ünlü Saklıkent Kanyonunu oluşturmuştur.", "Turizm açısından nehir kayağı ve kanyon yürüyüşlerinin ana merkezidir.", "Yaz aylarında debisi azalsa da yeraltı su kaynakları ile hayat bulur."] },
  "Dalaman Çayı": { type: "Ege/Akdeniz Havzası", features: ["Muğla'nın doğusunda, Gölgeli dağlarından doğup Akdeniz ve Ege'nin kesişimine dökülür.", "Rafting turizmi (zorluk derecesi yüksek parkurlar) açısından Türkiye'nin en popüler yerlerindendir.", "Ortaca ve Dalaman ovasını sulayarak narenciye ve pamuk üretimine destek sağlar.", "Sarp vadilerden aktığı için hidroelektrik potansiyeli vardır."] },
  "Büyük Menderes Nehri": { type: "Ege Havzası", features: ["İç Batı Anadolu'dan (Dinar) doğup Ege Denizi'ne dökülen Ege'nin en uzun akarsuyudur.", "Geniş graben (çöküntü) ovasından aktığı için yatak eğimi çok azdır; büyük MENDERESLER ('S' harfi) çizerek akar.", "Ege'ye döküldüğü yerde antik Milet kentinin limanını dolduran devasa Balat Deltası'nı oluşturmuştur.", "Aydın ovasına can vererek Türkiye incir üretiminde zirveye çıkmasını sağlayan mikroklima grabenini sular."] },
  "Küçük Menderes Nehri": { type: "Ege Havzası", features: ["Bozdağlar ile Aydın dağları arasındaki çöküntü havzasından (Ödemiş-Tire grabeni) akar.", "Yana aşındırması fazla, derine aşındırması yoktur, hidroelektrik potansiyeli çok düşüktür.", "Efes antik kentinin deniz limanını yüzyıllar içinde alüvyonlarla doldurarak şehri karada bırakmış olan nehirdir.", "Selçuk deltasını oluşturur; tarımsal sulama kullanımı nedeniyle yazın suyu oldukça azalır."] },
  "Gediz Nehri": { type: "Ege Havzası", features: ["Murat ve Şaphane dağlarından doğup İzmir Körfezinin hemen kuzeyinden denize dökülür.", "Tarihte İzmir Limanı'nı alüvyonlarla doldurup kapatmasın diye yapay yollarla yatağı kuzeye (Menemen'e) kaydırılmıştır.", "Menemen Delta Ovası'nı oluşturur; havzasında Sultaniye üzüm tarımı rekor düzeydedir.", "Manisa ve çevresindeki sanayi tesisleri nedeniyle Marmara'daki Ergene gibi kirlilik sorunu çok büyüktür."] },
  "Bakırçay": { type: "Ege Havzası", features: ["Madra ve Yunt Dağları (horstlar) arasından akan, Ege'nin kuzeydeki önemli graben akarsuyudur.", "Çandarlı Körfezi'ne döküldüğü yerde verimli Dikili Delta Ovası'nı oluşturur.", "Eğim azlığından dolayı menderesler çizer, akış hızı yavaştır.", "Bergama ve Kınık ovalarında pamuk, tütün, zeytin tarımına imkan tanır."] }
};
window.akarsuInfoData = akarsuInfoData;


const AKARSU_HAVZA_TEXTS = [
  { text: "KARADENİZ HAVZASI", x: 450, y: 105, rotate: 0, size: "33px" },
  { text: "EGE HAVZASI", x: 20, y: 310, rotate: 90, size: "33px" },
  { text: "AKDENİZ HAVZASI", x: 350, y: 490, rotate: 5, size: "33px" },
  { text: "Basra Körfezi Havzası", x: 700, y: 440, rotate: -10, size: "27px" },
  { text: "Orta Anadolu Kapalı Havzası", x: 370, y: 280, rotate: 0, size: "24px" },
  { text: "Hazar Gölü Kapalı H.", x: 880, y: 150, rotate: 50, size: "24px" }
];

const AKARSU_LABELS = [
  { name: "Meriç Nehri", lx: 70, ly: 80, tx: 115, ty: 120 },
  { name: "Ergene Nehri", lx: 190, ly: 80, tx: 160, ty: 150 },
  { name: "Susurluk Nehri", lx: 60, ly: 160, tx: 210, ty: 230 },
  { name: "Sakarya Nehri", lx: 320, ly: 80, tx: 290, ty: 180 },
  { name: "Bartın Nehri", lx: 430, ly: 80, tx: 380, ty: 110 },
  { name: "Kızılırmak Nehri", lx: 550, ly: 80, tx: 470, ty: 160 },
  { name: "Yeşilırmak Nehri", lx: 670, ly: 80, tx: 610, ty: 180 },
  { name: "Çoruh Nehri", lx: 800, ly: 80, tx: 810, ty: 140 },
  { name: "Aras-Kura Çayları", lx: 920, ly: 150, tx: 830, ty: 220 },
  { name: "Dicle Nehri", lx: 920, ly: 320, tx: 715, ty: 340 },
  { name: "Fırat Nehri", lx: 800, ly: 520, tx: 620, ty: 395 },
  { name: "Ceyhan Nehri", lx: 570, ly: 520, tx: 530, ty: 390 },
  { name: "Seyhan Nehri", lx: 470, ly: 520, tx: 480, ty: 380 },
  { name: "Asi Nehri", lx: 680, ly: 520, tx: 540, ty: 450 },
  { name: "Göksu Nehri", lx: 380, ly: 520, tx: 420, ty: 420 },
  { name: "Manavgat Çayı", lx: 280, ly: 520, tx: 340, ty: 410 },
  { name: "Aksu Nehri", lx: 190, ly: 520, tx: 310, ty: 390 },
  { name: "Eşen Çayı", lx: 110, ly: 520, tx: 250, ty: 420 },
  { name: "Dalaman Çayı", lx: 60, ly: 460, tx: 230, ty: 410 },
  { name: "Büyük Menderes Nehri", lx: 60, ly: 400, tx: 180, ty: 380 },
  { name: "Küçük Menderes Nehri", lx: 60, ly: 340, tx: 165, ty: 340 },
  { name: "Gediz Nehri", lx: 60, ly: 280, tx: 200, ty: 300 },
  { name: "Bakırçay", lx: 60, ly: 220, tx: 155, ty: 245 }
];

const AKARSU_VERTICAL_TARGET_MARKERS = new Set(["Dalaman Çayı", "Eşen Çayı"]);
const AKARSU_HORIZONTAL_TARGET_MARKERS = new Set(["Küçük Menderes Nehri", "Bakırçay"]);

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function appendAkarsuBaseImage(layer) {
  const akarsuImage = createSvgElement("image", {
    href: "akarsu-cizim-sablonu.png",
    x: "0",
    y: "0",
    width: "1000",
    height: "560",
    preserveAspectRatio: "none",
    "clip-path": "url(#turkeyClimateClip)"
  });
  akarsuImage.setAttributeNS("http://www.w3.org/1999/xlink", "href", "akarsu-cizim-sablonu.png");
  akarsuImage.style.pointerEvents = "none";
  layer.appendChild(akarsuImage);
}

function appendAkarsuArrowMarker(layer) {
  const defs = createSvgElement("defs");
  defs.innerHTML = `
    <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#f39c12" />
    </marker>
  `;
  layer.appendChild(defs);
}

function appendAkarsuHavzaTexts(layer) {
  AKARSU_HAVZA_TEXTS.forEach(ht => {
    const textEl = createSvgElement("text", {
      x: ht.x,
      y: ht.y,
      transform: `rotate(${ht.rotate} ${ht.x} ${ht.y})`,
      fill: "#2c3e50",
      opacity: "0.85",
      stroke: "#ffffff",
      "stroke-width": "4",
      "stroke-linejoin": "round",
      textContent: ht.text
    });
    textEl.style.paintOrder = "stroke";
    textEl.style.fontSize = ht.size;
    textEl.style.fontFamily = "sans-serif";
    textEl.style.fontWeight = "900";
    textEl.style.letterSpacing = "1.5px";
    textEl.style.pointerEvents = "none";
    layer.appendChild(textEl);
  });
}

function appendAkarsuTargetMarker(layer, label) {
  if (!AKARSU_VERTICAL_TARGET_MARKERS.has(label.name) && !AKARSU_HORIZONTAL_TARGET_MARKERS.has(label.name)) return;

  const attrs = AKARSU_VERTICAL_TARGET_MARKERS.has(label.name)
    ? { x1: label.tx, y1: label.ty - 10, x2: label.tx, y2: label.ty + 10 }
    : { x1: label.tx - 10, y1: label.ty, x2: label.tx + 10, y2: label.ty };

  const marker = createSvgElement("line", {
    ...attrs,
    stroke: "#2c3e50",
    "stroke-width": "4",
    "stroke-linecap": "round"
  });
  layer.appendChild(marker);
}

function createAkarsuPointerLine(label) {
  const line = createSvgElement("line", {
    x1: label.lx,
    y1: label.ly,
    x2: label.tx,
    y2: label.ty,
    stroke: "#f39c12",
    "stroke-width": "2",
    "stroke-dasharray": "4,4",
    "marker-end": "url(#arrowhead)"
  });
  line.style.pointerEvents = "none";
  return line;
}

function createAkarsuLabelButton(label, pointerLine) {
  const group = createSvgElement("g");
  group.style.cursor = "pointer";

  const width = label.name.length * 6.5 + 16;
  const height = 22;
  const rect = createSvgElement("rect", {
    x: label.lx - width / 2,
    y: label.ly - height / 2,
    width,
    height,
    rx: "6",
    fill: "#2980b9",
    stroke: "#ffffff",
    "stroke-width": "1.5"
  });

  const text = createSvgElement("text", {
    x: label.lx,
    y: label.ly + 4,
    "text-anchor": "middle",
    fill: "#ffffff",
    textContent: label.name
  });
  text.style.fontSize = "11px";
  text.style.fontWeight = "bold";

  group.appendChild(rect);
  group.appendChild(text);

  group.addEventListener("mouseenter", () => {
    rect.setAttribute("fill", "#e74c3c");
    pointerLine.setAttribute("stroke", "#e74c3c");
    pointerLine.setAttribute("stroke-width", "3");
  });

  group.addEventListener("mouseleave", () => {
    rect.setAttribute("fill", "#2980b9");
    pointerLine.setAttribute("stroke", "#f39c12");
    pointerLine.setAttribute("stroke-width", "2");
  });

  group.addEventListener("click", (event) => {
    event.stopPropagation();
    window.showAkarsuNameCard(label.name);
  });

  return group;
}

function appendAkarsuLabel(layer, label) {
  appendAkarsuTargetMarker(layer, label);
  const pointerLine = createAkarsuPointerLine(label);
  layer.appendChild(pointerLine);
  layer.appendChild(createAkarsuLabelButton(label, pointerLine));
}

function renderAkarsularLayer(layer) {
  appendAkarsuBaseImage(layer);
  appendAkarsuArrowMarker(layer);
  appendAkarsuHavzaTexts(layer);
  AKARSU_LABELS.forEach(label => appendAkarsuLabel(layer, label));
  window.showAkarsuNameCard("Akarsular Haritası");
}
window.renderAkarsularLayer = renderAkarsularLayer;

function showAkarsuNameCard(name) {
  window.activeLandformName = name;
  window.currentLandformSlide = 0;

  const info = (window.akarsuInfoData && window.akarsuInfoData[name]) || window.akarsuInfoData["Akarsular Haritası"];
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");
  const cityInfoEyebrow = document.querySelector(".cityInfoEyebrow");
  const premiumTitle = document.querySelector(".cityPremiumBlock strong");
  const premiumText = document.querySelector(".cityPremiumBlock p");

  if (cityInfoEyebrow) cityInfoEyebrow.textContent = "💧 Akarsu Bilgi Kartı";
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "💧 Akarsu Özellikleri";
  if (cityInfoTitle) cityInfoTitle.textContent = name;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "Akarsular";
  if (premiumTitle) premiumTitle.textContent = "📝 Not";
  if (premiumText) {
    premiumText.textContent = name === "Akarsular Haritası"
      ? "Akarsular birbirine bağlı olduğu için harita dışında butonlara ayrılmıştır. İncelemek istediğiniz akarsuyun butonuna tıklayın."
      : "KPSS çıkmış sorular, deneme testleri ve harita üzerinden soru çözme bölümü sonraki sürümde açılacak.";
  }

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";

    if (name !== "Akarsular Haritası") {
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
window.showAkarsuNameCard = showAkarsuNameCard;
