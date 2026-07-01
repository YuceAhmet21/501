/* goller.js - Yer Şekilleri > Göller
   KPSS mantığında önemli doğal göller, oluşum türleri ve harita çizim sistemi. */

const kpssGollerData = {
  "Göller Haritası": {
    type: "KPSS Türkiye Gölleri Genel Bakış",
    features: [
      "Türkiye'de göllerin çoğu kapalı havza, tektonik çukurluk veya setleşme sonucunda oluşmuştur.",
      "KPSS'de göller en çok oluşumlarına göre; tektonik, volkanik set, heyelan set, karstik, alüvyal set ve kıyı set gölleri şeklinde sorulur.",
      "Tuz Gölü, Van Gölü, Beyşehir, Eğirdir, Burdur, Sapanca, İznik, Ulubat, Manyas, Tortum, Abant, Salda ve lagün gölleri en sık ayırt edilmesi gereken örneklerdir.",
      "Haritadaki göl işaretlerine dokunarak bilgi kartını açabilirsiniz; küçük göller için dokunma alanları özellikle geniş bırakılmıştır."
    ]
  },

  "Van Gölü": {
    type: "Volkanik Set / Kapalı Havza",
    coords: [43.02, 38.62], rx: 42, ry: 18, rot: -8, major: true,
    features: [
      "Türkiye'nin en büyük gölüdür; suları sodalı ve tuzludur, dışa akışı olmadığı için kapalı havza özelliği gösterir.",
      "Nemrut volkanından çıkan lavların eski akarsu vadisini kapatmasıyla oluşan volkanik set gölüdür.",
      "Tatvan, Ahlat, Erciş ve Van çevresinde ulaşım, turizm ve mikroklima etkisi bakımından önemlidir.",
      "KPSS'de 'en büyük göl', 'sodalı su', 'kapalı havza' ve 'volkanik set' kavramlarıyla birlikte düşünülür."
    ]
  },
  "Tuz Gölü": {
    type: "Tektonik / Kapalı Havza",
    coords: [33.35, 38.78], rx: 34, ry: 16, rot: -18, major: true,
    features: [
      "Türkiye'nin yüz ölçümü bakımından büyük göllerindendir; sığ, tuzlu ve kapalı havza karakterlidir.",
      "İç Anadolu'da tektonik çöküntü alanında yer alır; buharlaşma fazla olduğu için tuzluluk oranı yüksektir.",
      "Türkiye'nin tuz üretiminde en bilinen doğal kaynaklarından biridir.",
      "KPSS'de 'kapalı havza, tuzluluk, buharlaşma ve İç Anadolu kuraklığı' ilişkisiyle sorulur."
    ]
  },

  "Göller Yöresi": {
    type: "KPSS Göller Yöresi / Toplu Bilgi Kartı",
    coords: [30.75, 37.70], rx: 78, ry: 25, rot: -8, major: true, specialLabel: "GÖLLER YÖRESİ", filterTags: ["Tektonik-Karstik", "Tektonik", "Karstik"],
    features: [
      "Göller Yöresi; başta Isparta, Burdur, Antalya ve Konya çevresinde yoğunlaşan göller topluluğudur.",
      "Başlıca göller: Beyşehir, Eğirdir, Burdur, Acıgöl, Salda, Kovada, Suğla ve Kestel çevresi gölleridir.",
      "Beyşehir ve Eğirdir tatlı su özellikleriyle; Burdur ve Acıgöl kapalı havza/acı-tuzlu özellikleriyle; Salda karstik yapısı ve beyaz kıyılarıyla ayırt edilir.",
      "KPSS'de bu alan en çok 'Göller Yöresi', 'tektonik-karstik göller', 'karstik göller', 'tatlı su gölleri' ve 'kapalı havza' mantığıyla sorulur.",
      "Beyşehir: Türkiye'nin en büyük tatlı su göllerindendir; Konya çevresinde sulama ve Göller Yöresi bağlantısıyla bilinir.",
      "Eğirdir: Isparta çevresinde yer alır; tatlı su, sulama, balıkçılık ve turizm açısından önemlidir.",
      "Burdur: Tektonik ve kapalı havza karakterlidir; acı-tuzlu su ve seviye azalmasıyla dikkat çeker.",
      "Acıgöl: Denizli-Afyon çevresinde, tuzlu/acı karakterli sığ tektonik göldür.",
      "Salda: Burdur-Yeşilova çevresinde, karstik özellikleri ve beyaz kıyılarıyla tanınır.",
      "Kovada, Suğla ve Kestel: Göller Yöresi'nin küçük ama oluşum türü açısından KPSS'de sınıflama mantığına hizmet eden örnekleridir."
    ]
  },
  "Beyşehir Gölü": {
    type: "Tektonik-Karstik / Tatlı Su",
    coords: [31.55, 37.78], rx: 27, ry: 12, rot: -12, major: true,
    features: [
      "Türkiye'nin en büyük tatlı su göllerindendir ve Göller Yöresi'nin en önemli doğal göllerinden biridir.",
      "Tektonik çukurluğun karstik süreçlerle şekillenmesi sonucu oluşmuştur; suları tatlıdır.",
      "Konya Ovası ve çevresinde tarımsal sulama açısından önem taşır.",
      "KPSS'de 'en büyük tatlı su gölü' ve 'Göller Yöresi' ipuçlarıyla ayırt edilir."
    ]
  },
  "Eğirdir Gölü": {
    type: "Tektonik-Karstik / Tatlı Su",
    coords: [30.84, 38.02], rx: 19, ry: 9, rot: 28, major: true,
    features: [
      "Isparta çevresinde yer alan, Göller Yöresi'nin önemli tatlı su göllerindendir.",
      "Tektonik çukurluk ve karstik arazinin birlikte etkisiyle gelişmiştir.",
      "Sulama, balıkçılık ve turizm bakımından önemlidir; Kovada Gölü ile aynı yörede anılır.",
      "KPSS'de Beyşehir ile birlikte 'Göller Yöresi' ve 'tatlı su' kavramlarıyla sık karşılaştırılır."
    ]
  },
  "Burdur Gölü": {
    type: "Tektonik / Kapalı Havza",
    coords: [30.18, 37.75], rx: 17, ry: 8, rot: 12,
    features: [
      "Göller Yöresi'nde yer alan tektonik kökenli ve kapalı havza karakterli bir göldür.",
      "Suları acı-tuzlu özellik gösterebilir; dışa akışı olmadığı için seviye değişimleri belirgindir.",
      "Kuraklık ve buharlaşma etkisiyle su seviyesi azalma eğilimi gösteren göllerden biridir.",
      "KPSS'de 'kapalı havza, tektonik göl ve Göller Yöresi' başlıklarıyla sorulur."
    ]
  },
  "Acıgöl": {
    type: "Tektonik / Tuzlu-Acı Göl",
    coords: [29.85, 37.82], rx: 13, ry: 6, rot: -8,
    features: [
      "Denizli-Afyon çevresinde yer alan sığ ve tuzlu/acı karakterli bir tektonik göldür.",
      "Kapalı havza koşulları ve yüksek buharlaşma tuzluluğu artırır.",
      "Sodyum sülfat gibi mineral kaynakları bakımından bilinir.",
      "KPSS'de Tuz Gölü ile birlikte 'tuzlu/acı kapalı havza gölleri' arasında düşünülür."
    ]
  },
  "Salda Gölü": {
    type: "Karstik / Tektonik Etkili",
    coords: [29.68, 37.55], rx: 11, ry: 7, rot: -10,
    features: [
      "Burdur'un Yeşilova ilçesinde yer alan, karstik özellikleri ve beyaz kıyı kumullarıyla tanınan göldür.",
      "Suları temiz ve derindir; çevresi turizm ve doğal miras açısından önemlidir.",
      "Göller Yöresi içinde KPSS'de ayırt edici örneklerden biridir.",
      "KPSS'de 'karstik göl, Burdur çevresi ve beyaz kıyılar' ipuçlarıyla akılda tutulur."
    ]
  },
  "Kovada Gölü": {
    type: "Karstik / Göller Yöresi",
    coords: [30.86, 37.63], rx: 9, ry: 5, rot: 8,
    features: [
      "Eğirdir Gölü'nün güneyinde yer alan karstik kökenli küçük bir göldür.",
      "Milli park alanı içinde doğal yaşam, orman ve göl ekosistemi bakımından önemlidir.",
      "Göller Yöresi'ndeki karstik göl örneklerinden biridir.",
      "KPSS'de Eğirdir ile yakınlığı ve karstik yapı bağlantısıyla sorulabilir."
    ]
  },
  "Suğla Gölü": {
    type: "Karstik / Göller Yöresi",
    coords: [31.85, 37.37], rx: 14, ry: 6, rot: -8,
    features: [
      "Konya'nın güneybatısında, Beyşehir-Seydişehir çevresinde yer alan karstik karakterli göldür.",
      "Göl alanı dönemsel olarak büyüyüp küçülebilir; sulama ve taşkın kontrolüyle bağlantılıdır.",
      "Göller Yöresi ile İç Anadolu geçişinde yer alır.",
      "KPSS'de 'karstik göl' ve 'Konya-Seydişehir çevresi' bilgisiyle ayrılır."
    ]
  },
  "Kestel Gölü": {
    type: "Karstik / Göller Yöresi",
    coords: [30.25, 37.43], rx: 9, ry: 5, rot: 0,
    features: [
      "Burdur-Antalya iç kesimleri arasında, karstik alanlarla ilişkili küçük göl/ova sistemidir.",
      "Karstik çukurluklarda su birikmesiyle oluşan göl örnekleri içinde değerlendirilir.",
      "Göller Yöresi'nin küçük ama KPSS'de sınıflama mantığı için önemli örneklerindendir.",
      "KPSS'de büyük göllerden çok 'oluşum türü' üzerinden sorulma ihtimali vardır."
    ]
  },
  "Sapanca Gölü": {
    type: "Tektonik / Tatlı Su",
    coords: [30.25, 40.70], rx: 18, ry: 6, rot: -8, major: true,
    features: [
      "Marmara Bölgesi'nde, Kuzey Anadolu Fay hattı çevresinde gelişmiş tektonik kökenli bir göldür.",
      "Tatlı su kaynağıdır; Sakarya-Kocaeli-İstanbul çevresi için içme ve kullanma suyu açısından önemlidir.",
      "Dar ve uzun şekli tektonik çukurlukla ilişkisini gösterir.",
      "KPSS'de 'Marmara tektonik gölleri' denince Sapanca, İznik, Ulubat ve Manyas birlikte düşünülür."
    ]
  },
  "İznik Gölü": {
    type: "Tektonik / Tatlı Su",
    coords: [29.52, 40.43], rx: 23, ry: 8, rot: -5, major: true,
    features: [
      "Bursa sınırlarında yer alan, Marmara'nın önemli tektonik göllerinden biridir.",
      "Doğu-batı uzanışlı çukurlukta yer alması tektonik kökenini gösterir.",
      "Zeytin tarımı, balıkçılık ve yerleşme açısından çevresinde ekonomik faaliyetler gelişmiştir.",
      "KPSS'de Marmara Bölgesi'nin tektonik gölleri arasında sık anılır."
    ]
  },
  "Ulubat Gölü": {
    type: "Tektonik / Sığ Göl",
    coords: [28.60, 40.18], rx: 18, ry: 7, rot: 0,
    features: [
      "Bursa'nın batısında yer alan sığ ve tektonik kökenli Marmara gölüdür.",
      "Kuş yaşamı ve sulak alan ekosistemi bakımından önemlidir.",
      "Manyas ile birlikte Marmara'nın sığ tektonik göllerinden biri olarak değerlendirilir.",
      "KPSS'de 'Marmara, tektonik, kuş yaşamı/sulak alan' ilişkisiyle sorulabilir."
    ]
  },
  "Manyas Gölü": {
    type: "Tektonik / Kuş Gölü",
    coords: [27.72, 40.18], rx: 17, ry: 7, rot: -5, hitRxPad: 28, hitRyPad: 18,
    features: [
      "Balıkesir çevresinde yer alan, Kuş Cenneti ile tanınan sığ tektonik göldür.",
      "Sulak alan ve kuş göç yolları açısından Türkiye'nin en bilinen göllerindendir.",
      "Marmara Bölgesi'ndeki tektonik göller arasında yer alır.",
      "KPSS'de 'Kuş Cenneti' ipucu çoğunlukla Manyas Gölü'nü verir."
    ]
  },
  "Çıldır Gölü": {
    type: "Volkanik Set / Doğu Anadolu",
    coords: [43.25, 41.05], rx: 16, ry: 8, rot: -10,
    features: [
      "Ardahan-Kars çevresinde yer alan, Doğu Anadolu'nun önemli yüksek plato göllerindendir.",
      "Volkanik faaliyetler ve setleşme sonucunda oluşmuş göller arasında değerlendirilir.",
      "Kışın donması ve buz üzerinde ulaşım/etkinliklerle tanınır.",
      "KPSS'de 'Doğu Anadolu, volkanik set, yüksek rakım ve donma' ipuçlarıyla akılda tutulur."
    ]
  },
  "Nazik Gölü": {
    type: "Volkanik Set / Doğu Anadolu",
    coords: [42.25, 39.03], rx: 12, ry: 6, rot: -5,
    features: [
      "Bitlis çevresinde, Van Gölü'nün batısında yer alan volkanik set gölüdür.",
      "Doğu Anadolu'daki volkanik arazi ve lav setleriyle ilişkilidir.",
      "Van Gölü havzasına yakın konumu nedeniyle aynı coğrafi kuşakta anılır.",
      "KPSS'de 'volkanik set gölleri' listesinde Van, Çıldır, Nazik, Erçek ve Balık ile birlikte düşünülür."
    ]
  },
  "Erçek Gölü": {
    type: "Volkanik Set / Doğu Anadolu",
    coords: [43.82, 38.65], rx: 12, ry: 7, rot: 5,
    features: [
      "Van ilinin doğusunda yer alan, Van Gölü havzasına yakın volkanik set gölüdür.",
      "Kapalı havza karakteri ve tuzlu-sodalı su özellikleri gösterebilir.",
      "Doğu Anadolu'daki volkanik göllerin küçük ama ayırt edici örneklerindendir.",
      "KPSS'de Van Gölü çevresindeki volkanik set gölleri arasında sorulabilir."
    ]
  },
  "Balık Gölü": {
    type: "Volkanik Set / Doğu Anadolu",
    coords: [43.60, 39.80], rx: 12, ry: 6, rot: 0,
    features: [
      "Ağrı çevresinde yüksek plato alanında yer alan volkanik set göllerinden biridir.",
      "Doğu Anadolu'nun volkanik arazi yapısıyla ilişkilidir.",
      "Yüksek rakım nedeniyle iklim koşulları serttir ve don olayları görülebilir.",
      "KPSS'de 'volkanik set gölleri' sınıflamasında Çıldır, Nazik, Erçek ve Van ile birlikte öğrenilir."
    ]
  },
  "Tortum Gölü": {
    type: "Heyelan Set Gölü",
    coords: [41.65, 40.65], rx: 14, ry: 6, rot: 20,
    features: [
      "Erzurum'un kuzeyinde, heyelan kütlesinin vadinin önünü kapatmasıyla oluşmuştur.",
      "Tortum Şelalesi ile birlikte anılır ve Türkiye'nin klasik heyelan set gölü örneklerindendir.",
      "Doğu Karadeniz'e geçiş sahasında eğim ve kütle hareketleri oluşumda etkilidir.",
      "KPSS'de 'heyelan set gölü' denince ilk akla gelen örneklerden biridir."
    ]
  },
  "Sera Gölü": {
    type: "Heyelan Set Gölü",
    coords: [39.65, 40.98], rx: 10, ry: 5, rot: -8,
    features: [
      "Trabzon yakınlarında, heyelan sonucu oluşmuş küçük bir set gölüdür.",
      "Karadeniz'de yağış, eğim ve heyelan olaylarının göl oluşumundaki etkisini gösterir.",
      "Turizm ve rekreasyon açısından bilinir.",
      "KPSS'de 'Karadeniz + heyelan set gölü' ipucu Sera Gölü'nü çağrıştırır."
    ]
  },
  "Abant Gölü": {
    type: "Heyelan Set Gölü",
    coords: [31.28, 40.61], rx: 10, ry: 5, rot: 0,
    features: [
      "Bolu çevresinde yer alan, heyelan setleşmesiyle oluşmuş doğal göldür.",
      "Batı Karadeniz dağlık alanında turizm ve doğal peyzaj bakımından önemlidir.",
      "Yedigöller ile birlikte Bolu çevresinin heyelan/orman gölleri arasında anılır.",
      "KPSS'de 'Bolu, heyelan set gölü ve turizm' ipuçlarıyla sorulabilir."
    ]
  },
  "Yedigöller": {
    type: "Heyelan Set Gölleri",
    coords: [31.75, 40.94], rx: 11, ry: 5, rot: 0,
    features: [
      "Bolu'da, heyelan kütlelerinin vadileri kapatmasıyla oluşan küçük göller topluluğudur.",
      "Milli park özelliği ve orman ekosistemiyle bilinir.",
      "Tek bir büyük gölden çok, heyelan set gölleri topluluğu olarak değerlendirilir.",
      "KPSS'de 'heyelan set gölleri' başlığında Abant ve Tortum ile birlikte öğrenilir."
    ]
  },
  "Köyceğiz Gölü": {
    type: "Alüvyal Set Gölü",
    coords: [28.68, 36.90], rx: 14, ry: 7, rot: 10,
    features: [
      "Muğla'da Dalyan çevresinde yer alan, alüvyal setleşme ve kıyı süreçleriyle ilişkili göldür.",
      "Dalyan kanalı ve İztuzu kıyılarıyla bağlantılı doğal sistem içinde bulunur.",
      "Turizm, sazlık alanlar ve su ürünleri açısından önemlidir.",
      "KPSS'de 'alüvyal set gölü' örneği olarak Köyceğiz sık kullanılır."
    ]
  },

  "Eymir - Mogan Gölleri": {
    type: "Alüvyal Set / Ankara Gölbaşı",
    coords: [32.83, 39.81], rx: 22, ry: 8, rot: -8, specialLabel: "EYMİR - MOGAN",
    features: [
      "Ankara'nın Gölbaşı çevresinde yer alan Eymir ve Mogan gölleri aynı sulak alan sistemi içinde birlikte öğrenilmelidir.",
      "Oluşumları alüvyal setleşme ve akarsu birikimiyle ilişkilendirilir; sığ göl karakteri gösterirler.",
      "Başkent çevresinde rekreasyon, kuş gözlemi, doğal yaşam ve sulak alan değeri açısından önem taşırlar.",
      "KPSS'de 'Ankara çevresi alüvyal set gölleri' denince Eymir ve Mogan birlikte düşünülür."
    ]
  },
  "Mogan Gölü": {
    type: "Alüvyal Set / Ankara",
    coords: [32.80, 39.78], rx: 10, ry: 5, rot: -8,
    features: [
      "Ankara-Gölbaşı çevresinde yer alan alüvyal setleşme etkili sığ göldür.",
      "Eymir Gölü ile aynı havza içinde değerlendirilir.",
      "Başkent çevresinde rekreasyon, kuş gözlemi ve sulak alan açısından önemlidir.",
      "KPSS'de 'Ankara çevresi alüvyal set gölleri' denince Mogan ve Eymir birlikte düşünülür."
    ]
  },
  "Eymir Gölü": {
    type: "Alüvyal Set / Ankara",
    coords: [32.86, 39.83], rx: 8, ry: 4, rot: -8,
    features: [
      "Ankara-Gölbaşı çevresinde, Mogan Gölü ile aynı sulak alan sistemi içinde yer alır.",
      "Alüvyal setleşme ve akarsu birikimiyle ilişkilendirilen küçük göllerden biridir.",
      "Rekreasyon ve doğal yaşam bakımından Ankara'nın önemli alanlarındandır.",
      "KPSS'de Mogan ile birlikte 'Ankara'daki alüvyal set gölleri' şeklinde sorulabilir."
    ]
  },
  "Terkos Gölü": {
    type: "Kıyı Set / Lagün",
    coords: [28.61, 41.32], rx: 15, ry: 6, rot: -12,
    features: [
      "İstanbul'un Karadeniz kıyısında yer alan kıyı set/lagün gölüdür.",
      "Kıyı kordonunun denizle bağlantıyı kapatması sonucu oluşmuştur.",
      "İstanbul'un su kaynakları arasında tarihsel öneme sahiptir.",
      "KPSS'de 'kıyı set gölü, lagün ve İstanbul' ipuçları Terkos'u verir."
    ]
  },
  "Büyükçekmece - Küçükçekmece Gölleri": {
    type: "Kıyı Set / Lagün",
    coords: [28.66, 41.01], rx: 25, ry: 9, rot: -6, major: true, specialLabel: "ÇEKMECE GÖLLERİ",
    hitRxPad: 26, hitRyPad: 18,
    features: [
      "İstanbul'un batısında yer alan Büyükçekmece ve Küçükçekmece gölleri, KPSS'de birlikte öğrenilmesi gereken kıyı set/lagün gölleridir.",
      "Kıyı oku, kıyı kordonu ve alüvyal birikim süreçleri denizle bağlantıyı daraltmış; göller lagün karakteri kazanmıştır.",
      "Büyükçekmece daha çok su temini ve yerleşme baskısıyla; Küçükçekmece ise lagün/kıyı set örneği olarak ayırt edilir.",
      "KPSS ipucu: 'İstanbul + Marmara kıyısı + lagün/kıyı set' denildiğinde Terkos ile birlikte Çekmece gölleri akla gelmelidir."
    ]
  },
  "Küçükçekmece Gölü": {
    type: "Kıyı Set / Lagün",
    coords: [28.77, 40.99], rx: 12, ry: 5, rot: -8,
    features: [
      "İstanbul'un batısında yer alan kıyı set/lagün göllerinden biridir.",
      "Kıyı oku ve setleşme süreçleriyle deniz bağlantısı daralmıştır.",
      "Büyükçekmece ile birlikte Marmara kıyı set gölleri içinde değerlendirilir.",
      "KPSS'de 'lagün, kıyı set ve İstanbul' başlığında sorulabilir."
    ]
  },
  "Büyükçekmece Gölü": {
    type: "Kıyı Set / Lagün",
    coords: [28.55, 41.02], rx: 13, ry: 5, rot: -5,
    features: [
      "İstanbul'un batısında, Marmara kıyısındaki kıyı set göllerindendir.",
      "Kıyı kordonları ve alüvyal birikimlerin denizle bağlantıyı sınırlamasıyla oluşmuştur.",
      "İstanbul'un su temini ve yerleşme alanları açısından önemlidir.",
      "KPSS'de Küçükçekmece ile birlikte 'İstanbul lagünleri/kıyı set gölleri' olarak akılda tutulur."
    ]
  },
  "Akyatan Gölü": {
    type: "Kıyı Set / Lagün",
    coords: [35.28, 36.61], rx: 18, ry: 7, rot: -8,
    features: [
      "Adana'da Çukurova kıyısında yer alan önemli kıyı set/lagün gölüdür.",
      "Delta kıyılarında kumul ve kıyı kordonlarının etkisiyle oluşmuştur.",
      "Kuş göç yolları, sulak alan ve biyolojik çeşitlilik bakımından çok önemlidir.",
      "KPSS'de 'Çukurova, lagün, kıyı set ve sulak alan' ipuçlarıyla ayırt edilir."
    ]
  },
  "Hazar Gölü": {
    type: "Tektonik / Doğu Anadolu",
    coords: [39.43, 38.51], rx: 15, ry: 6, rot: -12,
    features: [
      "Elazığ çevresinde, Doğu Anadolu Fay zonu üzerinde yer alan tektonik kökenli göldür.",
      "Tektonik çukurlukta gelişmiş olması oluşumunu belirleyen temel etkendir.",
      "Turizm, rekreasyon ve yerel iklim etkisi bakımından önemlidir.",
      "KPSS'de 'Elazığ, tektonik göl ve fay hattı' ipuçlarıyla sorulabilir."
    ]
  },
  "Seyfe Gölü": {
    type: "Tektonik / Kapalı Havza",
    coords: [34.23, 39.20], rx: 13, ry: 6, rot: -8,
    features: [
      "Kırşehir çevresinde yer alan sığ, tuzlu ve kapalı havza karakterli göldür.",
      "Kuş göç yolları ve sulak alan ekosistemi bakımından önem taşır.",
      "İç Anadolu'da kuraklık ve buharlaşmanın göl seviyesine etkisini gösterir.",
      "KPSS'de Tuz Gölü ile birlikte 'İç Anadolu kapalı havza gölleri' mantığıyla sorulabilir."
    ]
  }
};
window.kpssGollerData = kpssGollerData;

const GOL_TYPE_STYLES = {
  "Tektonik": { fill: "#2f80ed", stroke: "#0f4c81" },
  "Tektonik-Karstik": { fill: "#56ccf2", stroke: "#1a7ea2" },
  "Volkanik": { fill: "#9b51e0", stroke: "#5d2c91" },
  "Heyelan": { fill: "#27ae60", stroke: "#176a3a" },
  "Karstik": { fill: "#f2c94c", stroke: "#a17600" },
  "Alüvyal": { fill: "#f2994a", stroke: "#a94f00" },
  "Kıyı": { fill: "#eb5757", stroke: "#9b1b30" },
  "default": { fill: "#2d9cdb", stroke: "#11618a" }
};

function golSvg(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "textContent") el.textContent = value;
    else if (key === "className") el.setAttribute("class", value);
    else el.setAttribute(key, value);
  });
  return el;
}

function getGolStyle(type) {
  if (!type) return GOL_TYPE_STYLES.default;
  if (type.includes("Tektonik-Karstik")) return GOL_TYPE_STYLES["Tektonik-Karstik"];
  if (type.includes("Tektonik")) return GOL_TYPE_STYLES["Tektonik"];
  if (type.includes("Volkanik")) return GOL_TYPE_STYLES["Volkanik"];
  if (type.includes("Heyelan")) return GOL_TYPE_STYLES["Heyelan"];
  if (type.includes("Karstik")) return GOL_TYPE_STYLES["Karstik"];
  if (type.includes("Alüvyal")) return GOL_TYPE_STYLES["Alüvyal"];
  if (type.includes("Kıyı")) return GOL_TYPE_STYLES["Kıyı"];
  return GOL_TYPE_STYLES.default;
}

function appendGollerLegend(layer) {
  const legend = golSvg("g", { transform: "translate(690, 340)" });
  const bg = golSvg("rect", { x: 0, y: 0, width: 245, height: 132, rx: 12, fill: "#ffffff", "fill-opacity": "0.84", stroke: "#b7d8ef", "stroke-width": 1.5 });
  legend.appendChild(bg);

  const title = golSvg("text", { x: 12, y: 21, fill: "#16324f", textContent: "🌊 Göl Oluşum Türleri" });
  title.style.fontSize = "14px";
  title.style.fontWeight = "900";
  legend.appendChild(title);

  const rows = [
    ["Tektonik", "Tektonik"],
    ["Tektonik-Karstik", "Tektonik-Karstik"],
    ["Volkanik set", "Volkanik"],
    ["Heyelan set", "Heyelan"],
    ["Karstik", "Karstik"],
    ["Alüvyal / kıyı set", "Alüvyal"]
  ];

  rows.forEach((row, i) => {
    const [label, key] = row;
    const st = GOL_TYPE_STYLES[key];
    const y = 42 + i * 14;
    legend.appendChild(golSvg("ellipse", { cx: 16, cy: y - 4, rx: 8, ry: 4, fill: st.fill, stroke: st.stroke, "stroke-width": 1 }));
    const txt = golSvg("text", { x: 30, y, fill: "#1f2937", textContent: label });
    txt.style.fontSize = "11px";
    txt.style.fontWeight = "800";
    legend.appendChild(txt);
  });

  legend.style.pointerEvents = "none";
  layer.appendChild(legend);
}

function appendGollerRegionHints(layer) {
  const hints = [
    { text: "MARMARA TEKTONİK GÖLLERİ", lon: 29.1, lat: 40.05, size: "18px", rot: -5 },
    { text: "LAGÜN / KIYI SET", lon: 29.0, lat: 41.45, size: "16px", rot: -6 },
    { text: "VAN GÖLÜ HAVZASI", lon: 42.6, lat: 38.25, size: "20px", rot: -8 }
  ];

  hints.forEach(h => {
    const [x, y] = typeof project === "function" ? project(h.lon, h.lat) : [0, 0];
    const t = golSvg("text", { x, y, transform: `rotate(${h.rot} ${x} ${y})`, fill: "#16324f", stroke: "#ffffff", "stroke-width": "4", textContent: h.text });
    t.style.paintOrder = "stroke";
    t.style.fontSize = h.size;
    t.style.fontFamily = "sans-serif";
    t.style.fontWeight = "900";
    t.style.letterSpacing = "1px";
    t.style.opacity = "0.75";
    t.style.pointerEvents = "none";
    layer.appendChild(t);
  });
}

function getGolFilterKeys(item) {
  if (!item) return ["default"];
  if (Array.isArray(item.filterTags)) return item.filterTags;
  const type = item.type || "";
  if (type.includes("Tektonik-Karstik")) return ["Tektonik-Karstik"];
  if (type.includes("Volkanik")) return ["Volkanik"];
  if (type.includes("Heyelan")) return ["Heyelan"];
  if (type.includes("Alüvyal")) return ["Alüvyal"];
  if (type.includes("Kıyı")) return ["Kıyı"];
  if (type.includes("Karstik")) return ["Karstik"];
  if (type.includes("Tektonik")) return ["Tektonik"];
  return ["default"];
}

function shouldShowGolByFilter(item) {
  const active = window.activeGolFilter || "Tümü";
  if (active === "Tümü") return true;
  return getGolFilterKeys(item).includes(active);
}

function appendGolShape(layer, name, item) {
  if (!item.coords) return;

  const [x, y] = typeof project === "function" ? project(item.coords[0], item.coords[1]) : [0, 0];
  const st = getGolStyle(item.type);
  const group = golSvg("g");
  group.style.cursor = "pointer";

  const hit = golSvg("ellipse", {
    cx: x, cy: y,
    rx: Math.max((item.rx || 12) + (item.hitRxPad || 20), 28),
    ry: Math.max((item.ry || 6) + (item.hitRyPad || 15), 22),
    fill: "transparent",
    transform: `rotate(${item.rot || 0} ${x} ${y})`
  });
  group.appendChild(hit);

  const glow = golSvg("ellipse", {
    cx: x, cy: y,
    rx: (item.rx || 12) + 5,
    ry: (item.ry || 6) + 4,
    fill: "#ffffff",
    "fill-opacity": "0.9",
    transform: `rotate(${item.rot || 0} ${x} ${y})`
  });
  glow.style.pointerEvents = "none";
  group.appendChild(glow);

  const lake = golSvg("ellipse", {
    cx: x, cy: y,
    rx: item.rx || 12,
    ry: item.ry || 6,
    fill: st.fill,
    stroke: st.stroke,
    "stroke-width": item.major ? 2.5 : 1.8,
    transform: `rotate(${item.rot || 0} ${x} ${y})`
  });
  lake.style.pointerEvents = "none";
  group.appendChild(lake);

  const shine = golSvg("ellipse", {
    cx: x - (item.rx || 12) * 0.18,
    cy: y - (item.ry || 6) * 0.26,
    rx: Math.max(4, (item.rx || 12) * 0.45),
    ry: Math.max(2, (item.ry || 6) * 0.28),
    fill: "#ffffff",
    "fill-opacity": "0.26",
    transform: `rotate(${item.rot || 0} ${x} ${y})`
  });
  shine.style.pointerEvents = "none";
  group.appendChild(shine);

  const displayName = item.specialLabel || name.replace(" Gölü", "").replace(" Gölleri", "");
  const label = golSvg("text", {
    x,
    y: y - (item.ry || 6) - (item.major ? 8 : 6),
    "text-anchor": "middle",
    fill: "#102a43",
    stroke: "#ffffff",
    "stroke-width": "3",
    textContent: displayName
  });
  label.style.paintOrder = "stroke";
  label.style.fontSize = item.major ? "12px" : "10px";
  label.style.fontWeight = "900";
  label.style.pointerEvents = "none";
  group.appendChild(label);

  group.addEventListener("mouseenter", () => {
    lake.setAttribute("fill", "#00c2ff");
    lake.setAttribute("stroke", "#003d66");
    lake.setAttribute("stroke-width", "3");
  });
  group.addEventListener("mouseleave", () => {
    lake.setAttribute("fill", st.fill);
    lake.setAttribute("stroke", st.stroke);
    lake.setAttribute("stroke-width", item.major ? "2.5" : "1.8");
  });
  group.addEventListener("click", (event) => {
    event.stopPropagation();
    window.showGollerCard(name);
  });

  layer.appendChild(group);
}

function renderGollerLayer(layer) {
  appendGollerRegionHints(layer);

  const groupedLakeNames = new Set([
    "Beyşehir Gölü", "Eğirdir Gölü", "Burdur Gölü", "Acıgöl", "Salda Gölü", "Kovada Gölü", "Suğla Gölü", "Kestel Gölü",
    "Mogan Gölü", "Eymir Gölü", "Küçükçekmece Gölü", "Büyükçekmece Gölü"
  ]);

  Object.entries(window.kpssGollerData || {}).forEach(([name, item]) => {
    if (name === "Göller Haritası") return;
    if (groupedLakeNames.has(name)) return;
    if (!shouldShowGolByFilter(item)) return;
    appendGolShape(layer, name, item);
  });

  window.showGollerCard("Göller Haritası");
}
window.renderGollerLayer = renderGollerLayer;

function showGollerCard(name) {
  window.activeLandformName = name;
  window.currentLandformSlide = 0;

  const info = (window.kpssGollerData && window.kpssGollerData[name]) || window.kpssGollerData["Göller Haritası"];
  const cityInfoTitle = document.getElementById("cityInfoTitle");
  const cityInfoSubtitle = document.getElementById("cityInfoSubtitle");
  const cityInfoFeatures = document.getElementById("cityInfoFeatures");
  const cityInfoBlockTitle = document.querySelector(".cityInfoBlock strong");
  const cityInfoEyebrow = document.querySelector(".cityInfoEyebrow");
  const premiumTitle = document.querySelector(".cityPremiumBlock strong");
  const premiumText = document.querySelector(".cityPremiumBlock p");

  if (cityInfoEyebrow) cityInfoEyebrow.textContent = "🌊 Göl Bilgi Kartı";
  if (cityInfoBlockTitle) cityInfoBlockTitle.textContent = "🌊 KPSS Göl Özellikleri";
  if (cityInfoTitle) cityInfoTitle.textContent = name;
  if (cityInfoSubtitle) cityInfoSubtitle.textContent = info.type || "Türkiye Gölleri";
  if (premiumTitle) premiumTitle.textContent = "📝 Not";
  if (premiumText) {
    premiumText.textContent = name === "Göller Haritası"
      ? "Göller oluşum türlerine göre renklendirildi. Haritadaki göllere dokunarak KPSS bilgi kartını açabilirsiniz."
      : "Göller soruları için bilgi kartını sola kaydırabilirsiniz. Özgün KPSS tarzı sorular sonraki aşamada güçlendirilecek.";
  }

  if (cityInfoFeatures) {
    cityInfoFeatures.innerHTML = "";
    cityInfoFeatures.style.maxHeight = name === "Göller Yöresi" ? "260px" : "";
    cityInfoFeatures.style.overflowY = name === "Göller Yöresi" ? "auto" : "";
    cityInfoFeatures.style.paddingRight = name === "Göller Yöresi" ? "6px" : "";

    if (name !== "Göller Haritası") {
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
window.showGollerCard = showGollerCard;
