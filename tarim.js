/* tarim.js - Tüm Tarım, Emoji ve Soru Verileri */

const agricultureQuestions = {
  "İstanbul": [
    {
      question: "İstanbul çevresinde sebzeciliğin gelişmesinde aşağıdakilerden hangisi daha belirleyicidir?",
      answer: "Büyük tüketim pazarı ve ulaşım olanakları",
      choices: ["Büyük tüketim pazarı ve ulaşım olanakları", "Sert karasal iklim koşulları", "Geniş çayır alanlarının varlığı", "Pamuk tarımına elverişli sıcaklık"]
    },
    {
      question: "Marmara Bölgesi'nin genel tarım yapısı içinde İstanbul için aşağıdakilerden hangisi daha doğru bir değerlendirmedir?",
      answer: "Tarım alanları sınırlı olsa da sebze ve tahıl üretimi görülür",
      choices: ["Tarım alanları sınırlı olsa da sebze ve tahıl üretimi görülür", "Türkiye'nin en önemli çay üretim merkezidir", "Muz ve turunçgil üretiminde ilk sıradadır", "Sert karasal koşullar nedeniyle tarım yapılamaz"]
    },
    {
      question: "İstanbul'un Marmara Denizi ve Karadeniz'e kıyısı olması aşağıdaki faaliyetlerden hangisini destekler?",
      answer: "Balıkçılık",
      choices: ["Balıkçılık", "İpek böcekçiliği", "Tiftik keçisi yetiştiriciliği", "Çay tarımı"]
    },
    {
      question: "İstanbul çevresinde ayçiçeği ve buğday tarımının görülmesi aşağıdaki bölümlerden hangisiyle daha çok ilişkilidir?",
      answer: "Trakya ve Marmara geçiş alanları",
      choices: ["Trakya ve Marmara geçiş alanları", "Doğu Karadeniz kıyıları", "Çukurova deltası", "Hakkari yöresi"]
    },
    {
      question: "İstanbul'da tarımsal üretimin sınırlanmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Kentleşme ve sanayi alanlarının genişlemesi",
      choices: ["Kentleşme ve sanayi alanlarının genişlemesi", "Yıl boyunca don olaylarının görülmesi", "Toprakların sürekli buzullarla kaplı olması", "Yağışın tamamen kesilmesi"]
    }
  ],
  "Edirne": [
    {
      question: "Edirne ve çevresi için KPSS'de en ayırt edici yağ bitkisi aşağıdakilerden hangisidir?",
      answer: "Ayçiçeği",
      choices: ["Ayçiçeği", "Çay", "Fındık", "Muz"]
    },
    {
      question: "Meriç ve Ergene çevresindeki sulak alanlar Edirne'de aşağıdaki ürünlerden hangisinin üretimini destekler?",
      answer: "Çeltik",
      choices: ["Çeltik", "Turunçgil", "Antep fıstığı", "Muz"]
    },
    {
      question: "Trakya'da geniş düzlüklerin bulunması Edirne'de hangi tarımsal faaliyetin yaygınlaşmasını kolaylaştırır?",
      answer: "Buğday tarımı",
      choices: ["Buğday tarımı", "Çay tarımı", "Muz üretimi", "Fındık bahçeleri"]
    },
    {
      question: "Edirne çevresinde küçükbaş hayvancılığın görülmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Mera alanları ve yarı kurak iç kesim özellikleri",
      choices: ["Mera alanları ve yarı kurak iç kesim özellikleri", "Tropikal yağmur ormanları", "Yıl boyu kar örtüsü", "Yoğun çay plantasyonları"]
    },
    {
      question: "Aşağıdakilerden hangisi Edirne için doğru bir tarım eşleştirmesidir?",
      answer: "Ayçiçeği - Buğday - Çeltik",
      choices: ["Ayçiçeği - Buğday - Çeltik", "Çay - Fındık - Kivi", "Muz - Turunçgil - Pamuk", "Kayısı - Antep fıstığı - Mercimek"]
    }
  ],
  "Kırklareli": [
    {
      question: "Kırklareli'nin Trakya tarımındaki ayırt edici ürünlerinden biri aşağıdakilerden hangisidir?",
      answer: "Ayçiçeği",
      choices: ["Ayçiçeği", "Muz", "Çay", "Antep fıstığı"]
    },
    {
      question: "Kırklareli çevresinde bağcılık faaliyetlerinin görülmesi hangi ürünle ilişkilidir?",
      answer: "Üzüm",
      choices: ["Üzüm", "Fındık", "Pamuk", "Kivi"]
    },
    {
      question: "Kırklareli ve çevresindeki düzlük alanlarda yaygın olarak yapılan tahıl tarımı aşağıdakilerden hangisidir?",
      answer: "Buğday",
      choices: ["Buğday", "Çeltik", "Çay", "Turunçgil"]
    },
    {
      question: "Kırklareli çevresinde hayvancılık faaliyetlerinin sürmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Mera alanları ve geçiş iklimi koşulları",
      choices: ["Mera alanları ve geçiş iklimi koşulları", "Yıl boyu sıcak tropikal iklim", "Sürekli kar ve buz örtüsü", "Çöl koşulları"]
    },
    {
      question: "KPSS düzeyinde Kırklareli için doğru ürün grubu aşağıdakilerden hangisidir?",
      answer: "Ayçiçeği - Üzüm - Buğday",
      choices: ["Ayçiçeği - Üzüm - Buğday", "Çay - Fındık - Kivi", "Pamuk - Muz - Turunçgil", "Mercimek - Antep fıstığı - Pamuk"]
    }
  ],
  "Tekirdağ": [
    {
      question: "Tekirdağ'ın Trakya tarımında öne çıkmasını sağlayan yağ bitkisi aşağıdakilerden hangisidir?",
      answer: "Ayçiçeği",
      choices: ["Ayçiçeği", "Çay", "Fındık", "Muz"]
    },
    {
      question: "Tekirdağ çevresinde bağcılığın gelişmesi aşağıdaki ürünlerden hangisiyle ilişkilidir?",
      answer: "Üzüm",
      choices: ["Üzüm", "Pirinç", "Çay", "Kivi"]
    },
    {
      question: "Tekirdağ'da buğday tarımının yaygın olmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Geniş düzlükler ve tarıma elverişli topraklar",
      choices: ["Geniş düzlükler ve tarıma elverişli topraklar", "Yıl boyu tropikal yağışlar", "Dağlık ve buzullu arazi", "Çay tarımına uygun nemlilik"]
    },
    {
      question: "Tekirdağ çevresinde küçükbaş hayvancılığın görülmesi hangi koşulla daha çok ilişkilidir?",
      answer: "Trakya'daki mera alanları",
      choices: ["Trakya'daki mera alanları", "Muz plantasyonları", "Çay bahçeleri", "Sürekli donlu alanlar"]
    },
    {
      question: "Aşağıdaki eşleştirmelerden hangisi Tekirdağ için daha uygundur?",
      answer: "Ayçiçeği - Üzüm - Buğday",
      choices: ["Ayçiçeği - Üzüm - Buğday", "Fındık - Çay - Kivi", "Muz - Turunçgil - Pamuk", "Kayısı - Mercimek - Antep fıstığı"]
    }
  ],
  "Çanakkale": [
    {
      question: "Çanakkale kıyılarında Akdeniz etkisinin görülmesi aşağıdaki ürünlerden hangisinin yetişmesini kolaylaştırır?",
      answer: "Zeytin",
      choices: ["Zeytin", "Çay", "Fındık", "Antep fıstığı"]
    },
    {
      question: "Çanakkale'de sebze üretimi içinde öne çıkan ürünlerden biri aşağıdakilerden hangisidir?",
      answer: "Domates",
      choices: ["Domates", "Muz", "Çay", "Kivi"]
    },
    {
      question: "Çanakkale çevresinde buğday tarımının görülmesi hangi özellik ile daha çok ilişkilidir?",
      answer: "Marmara'nın geçiş iklimi ve tarıma uygun ovaları",
      choices: ["Marmara'nın geçiş iklimi ve tarıma uygun ovaları", "Doğu Karadeniz'in aşırı nemli yamaçları", "Tundra koşulları", "Çöl iklimi"]
    },
    {
      question: "Çanakkale Boğazı ve çevresi aşağıdaki ekonomik faaliyetlerden hangisini destekler?",
      answer: "Balıkçılık",
      choices: ["Balıkçılık", "Çay tarımı", "Tiftik keçisi yetiştiriciliği", "İpek böcekçiliği"]
    },
    {
      question: "Çanakkale için doğru tarım-hayvancılık yorumu aşağıdakilerden hangisidir?",
      answer: "Zeytin, sebzecilik ve balıkçılık birlikte görülür",
      choices: ["Zeytin, sebzecilik ve balıkçılık birlikte görülür", "Çay ve fındık temel ürünlerdir", "Muz üretimi en baskın faaliyettir", "Tarım tamamen yapılamaz"]
    }
  ],
  "Balıkesir": [
    {
      question: "Balıkesir'in Marmara ve Ege etkileri arasında yer alması en çok hangi sonucu doğurur?",
      answer: "Tarım ürünleri çeşitliliğinin artması",
      choices: ["Tarım ürünleri çeşitliliğinin artması", "Çay tarımının yaygınlaşması", "Yıl boyu don olaylarının artması", "Tarımsal üretimin tamamen bitmesi"]
    },
    {
      question: "Balıkesir'de özellikle kıyı kesimlerde öne çıkan ürün aşağıdakilerden hangisidir?",
      answer: "Zeytin",
      choices: ["Zeytin", "Çay", "Muz", "Fındık"]
    },
    {
      question: "Balıkesir çevresinde ayçiçeği ve buğday üretiminin görülmesi hangi bölgesel özellikle ilişkilidir?",
      answer: "Marmara'nın geçiş iklimi ve geniş tarım alanları",
      choices: ["Marmara'nın geçiş iklimi ve geniş tarım alanları", "Doğu Karadeniz'in eğimli arazileri", "Sert kutup koşulları", "Tropikal ormanlar"]
    },
    {
      question: "Balıkesir, KPSS'de hayvancılık bakımından aşağıdaki faaliyetlerden hangisiyle de öne çıkar?",
      answer: "Kümes hayvancılığı ve süt ürünleri",
      choices: ["Kümes hayvancılığı ve süt ürünleri", "Tiftik keçisi yetiştiriciliği", "İpek böcekçiliği", "Deve yetiştiriciliği"]
    },
    {
      question: "Aşağıdakilerden hangisi Balıkesir için daha uygun bir ekonomik faaliyet grubudur?",
      answer: "Zeytin - Ayçiçeği - Kümes hayvancılığı",
      choices: ["Zeytin - Ayçiçeği - Kümes hayvancılığı", "Çay - Fındık - Kivi", "Muz - Pamuk - Turunçgil", "Mercimek - Antep fıstığı - Pamuk"]
    }
  ],
  "Bursa": [
    {
      question: "Bursa'nın Güney Marmara'da tarımsal açıdan öne çıkmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Verimli ovalar ve geçiş iklimi",
      choices: ["Verimli ovalar ve geçiş iklimi", "Sürekli don olayları", "Çöl koşulları", "Tarıma kapalı dağlık yapı"]
    },
    {
      question: "Bursa için KPSS'de ayırt edici meyvecilik ürünü aşağıdakilerden hangisidir?",
      answer: "Şeftali",
      choices: ["Şeftali", "Çay", "Muz", "Antep fıstığı"]
    },
    {
      question: "Bursa'nın Gemlik çevresinde öne çıkan ürün aşağıdakilerden hangisidir?",
      answer: "Zeytin",
      choices: ["Zeytin", "Fındık", "Pamuk", "Kivi"]
    },
    {
      question: "Bursa çevresinde sebzecilik ve meyveciliğin gelişmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Ilıman iklim ve verimli tarım alanları",
      choices: ["Ilıman iklim ve verimli tarım alanları", "Yıl boyu sert don", "Tropikal muson koşulları", "Toprakların buzulla kaplı olması"]
    },
    {
      question: "Bursa için doğru tarımsal eşleştirme aşağıdakilerden hangisidir?",
      answer: "Şeftali - Zeytin - Sebzecilik",
      choices: ["Şeftali - Zeytin - Sebzecilik", "Çay - Fındık - Kivi", "Muz - Pamuk - Turunçgil", "Buğday - Mercimek - Antep fıstığı"]
    }
  ],
  "Bilecik": [
    {
      question: "Bilecik'in Marmara ile İç Anadolu arasında geçiş alanında yer alması tarımı nasıl etkiler?",
      answer: "Tahıl ve meyvecilik faaliyetlerinin birlikte görülmesini sağlar",
      choices: ["Tahıl ve meyvecilik faaliyetlerinin birlikte görülmesini sağlar", "Çay tarımını Türkiye'de ilk sıraya çıkarır", "Muz üretimini zorunlu kılar", "Tarımı tamamen ortadan kaldırır"]
    },
    {
      question: "Bilecik çevresinde yaygın tarım ürünlerinden biri aşağıdakilerden hangisidir?",
      answer: "Buğday",
      choices: ["Buğday", "Çay", "Muz", "Fındık"]
    },
    {
      question: "Bilecik'te meyvecilik yapılabilmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Geçiş iklimi ve uygun vadi alanları",
      choices: ["Geçiş iklimi ve uygun vadi alanları", "Sürekli buz örtüsü", "Çöl koşulları", "Aşırı tuzlu göl yüzeyleri"]
    },
    {
      question: "Bilecik için KPSS düzeyinde doğru yorum aşağıdakilerden hangisidir?",
      answer: "Marmara'nın iç kesimlerinde tarımsal geçiş özelliği gösterir",
      choices: ["Marmara'nın iç kesimlerinde tarımsal geçiş özelliği gösterir", "Doğu Karadeniz'in çay merkezidir", "Çukurova'nın pamuk merkezidir", "Güneydoğu'nun fıstık merkezidir"]
    },
    {
      question: "Bilecik çevresinde hayvancılık faaliyetlerinin görülmesinde aşağıdakilerden hangisi etkili olabilir?",
      answer: "Mera alanları ve iç kesim özellikleri",
      choices: ["Mera alanları ve iç kesim özellikleri", "Tropikal yağmur ormanları", "Yıl boyu deniz buzları", "Muz plantasyonları"]
    }
  ],
  "Kocaeli": [
    {
      question: "Kocaeli'nde tarımsal alanların sınırlı olmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Sanayi ve kentleşmenin yoğun olması",
      choices: ["Sanayi ve kentleşmenin yoğun olması", "Yıl boyu don olayları", "Çölleşmenin çok ileri olması", "Toprakların tamamen buzulla kaplı olması"]
    },
    {
      question: "Kocaeli çevresinde görülen sebzecilik faaliyeti hangi koşulla daha çok ilişkilidir?",
      answer: "Yakın pazar ve nemli geçiş iklimi",
      choices: ["Yakın pazar ve nemli geçiş iklimi", "Sert karasal iklim", "Tropikal sıcaklık", "Yıl boyu kuraklık"]
    },
    {
      question: "Kocaeli ve Sakarya çevresinde öne çıkan tarla ürünlerinden biri aşağıdakilerden hangisidir?",
      answer: "Mısır",
      choices: ["Mısır", "Çay", "Muz", "Antep fıstığı"]
    },
    {
      question: "Kocaeli çevresinde kümes hayvancılığının gelişmesine aşağıdakilerden hangisi katkı sağlar?",
      answer: "Büyük tüketim merkezlerine yakınlık",
      choices: ["Büyük tüketim merkezlerine yakınlık", "Yıl boyu buz örtüsü", "Çay plantasyonları", "Çölleşmiş arazi"]
    },
    {
      question: "Kocaeli için doğru tarım-hayvancılık yorumu aşağıdakilerden hangisidir?",
      answer: "Sebzecilik, mısır ve kümes hayvancılığı öne çıkar",
      choices: ["Sebzecilik, mısır ve kümes hayvancılığı öne çıkar", "Çay, fındık ve kivi temel ürünlerdir", "Muz ve turunçgil üretimi baskındır", "Tarım tamamen yapılmaz"]
    }
  ],
  "Sakarya": [
    {
      question: "Sakarya Ovası'nın varlığı aşağıdaki faaliyetlerden hangisini destekler?",
      answer: "Tarımsal üretim ve sebzecilik",
      choices: ["Tarımsal üretim ve sebzecilik", "Çay tarımı", "Muz plantasyonları", "Tiftik keçisi yetiştiriciliği"]
    },
    {
      question: "Sakarya çevresinde nemli iklim koşulları ve ova alanları hangi ürünün üretimini destekler?",
      answer: "Mısır",
      choices: ["Mısır", "Antep fıstığı", "Muz", "Çay"]
    },
    {
      question: "Sakarya'da sebzeciliğin gelişmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Verimli ova alanları ve pazara yakınlık",
      choices: ["Verimli ova alanları ve pazara yakınlık", "Sürekli don olayları", "Çöl koşulları", "Aşırı yükselti"]
    },
    {
      question: "Sakarya çevresinde kümes hayvancılığının gelişmesinde aşağıdakilerden hangisi daha belirleyicidir?",
      answer: "Büyük pazarlara yakınlık ve ulaşım kolaylığı",
      choices: ["Büyük pazarlara yakınlık ve ulaşım kolaylığı", "Yıl boyu kar örtüsü", "Tropikal ormanlar", "Çay bahçeleri"]
    },
    {
      question: "Sakarya için doğru faaliyet grubu aşağıdakilerden hangisidir?",
      answer: "Mısır - Sebzecilik - Kümes hayvancılığı",
      choices: ["Mısır - Sebzecilik - Kümes hayvancılığı", "Çay - Fındık - Kivi", "Muz - Pamuk - Turunçgil", "Mercimek - Antep fıstığı - Pamuk"]
    }
  ],
  "Yalova": [
    {
      question: "Yalova'da tarım alanları sınırlı olsa da aşağıdaki faaliyetlerden hangisi öne çıkar?",
      answer: "Sebzecilik ve meyvecilik",
      choices: ["Sebzecilik ve meyvecilik", "Çay tarımı", "Antep fıstığı üretimi", "Muz plantasyonları"]
    },
    {
      question: "Yalova'da seracılık ve sebzeciliğin gelişmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Ilıman iklim ve büyük pazarlara yakınlık",
      choices: ["Ilıman iklim ve büyük pazarlara yakınlık", "Sert karasal iklim", "Yıl boyu don", "Çöl koşulları"]
    },
    {
      question: "Yalova çevresinde meyvecilik yapılabilmesi hangi özellik ile daha çok ilişkilidir?",
      answer: "Denizellik etkisi ve ılıman koşullar",
      choices: ["Denizellik etkisi ve ılıman koşullar", "Sürekli buz örtüsü", "Kurak çöl iklimi", "Aşırı yükselti"]
    },
    {
      question: "Yalova için KPSS düzeyinde doğru yorum aşağıdakilerden hangisidir?",
      answer: "Güney Marmara'da sebze ve meyvecilikle öne çıkar",
      choices: ["Güney Marmara'da sebze ve meyvecilikle öne çıkar", "Doğu Karadeniz'in çay merkezidir", "Güneydoğu'nun fıstık merkezidir", "Çukurova'nın pamuk merkezidir"]
    },
    {
      question: "Yalova'nın Marmara'daki konumu aşağıdaki sonuçlardan hangisini doğurur?",
      answer: "Tarımsal ürünlerin büyük pazarlara kolay ulaşmasını sağlar",
      choices: ["Tarımsal ürünlerin büyük pazarlara kolay ulaşmasını sağlar", "Tarımı tamamen ortadan kaldırır", "Tropikal ürünleri zorunlu kılar", "Yıl boyu don olayını artırır"]
    }
  ],
  "İzmir": [
    {
      question: "İzmir çevresinde Akdeniz iklimi etkisinin belirgin olması aşağıdaki ürünlerden hangisinin yaygınlaşmasını kolaylaştırır?",
      answer: "Zeytin",
      choices: ["Zeytin", "Çay", "Fındık", "Antep fıstığı"]
    },
    {
      question: "İzmir ve çevresinde bağcılık faaliyetleri aşağıdaki ürünlerden hangisiyle ilişkilidir?",
      answer: "Üzüm",
      choices: ["Üzüm", "Muz", "Çeltik", "Kivi"]
    },
    {
      question: "Kıyı Ege'de eskiden önemli bir sanayi bitkisi olarak bilinen ve İzmir çevresinde de görülen ürün hangisidir?",
      answer: "Tütün",
      choices: ["Tütün", "Şeker pancarı", "Çay", "Mercimek"]
    },
    {
      question: "İzmir'de tarımsal ürünlerin pazara kolay ulaşmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Liman, ulaşım ve büyük tüketim merkezlerine yakınlık",
      choices: ["Liman, ulaşım ve büyük tüketim merkezlerine yakınlık", "Yıl boyu don olaylarının görülmesi", "Sert karasal iklimin baskın olması", "Yükseltinin çok fazla olması"]
    },
    {
      question: "İzmir için KPSS düzeyinde doğru tarımsal eşleştirme aşağıdakilerden hangisidir?",
      answer: "Zeytin - Üzüm - Tütün",
      choices: ["Zeytin - Üzüm - Tütün", "Çay - Fındık - Kivi", "Muz - Pamuk - Turunçgil", "Mercimek - Antep fıstığı - Pamuk"]
    }
  ],
  "Aydın": [
    {
      question: "Aydın'ın Türkiye tarımında en ayırt edici ürünü aşağıdakilerden hangisidir?",
      answer: "İncir",
      choices: ["İncir", "Çay", "Fındık", "Muz"]
    },
    {
      question: "Büyük Menderes Ovası'nın varlığı Aydın'da aşağıdaki faaliyetlerden hangisini destekler?",
      answer: "Pamuk tarımı",
      choices: ["Pamuk tarımı", "Tiftik keçisi yetiştiriciliği", "Çay tarımı", "Kars tipi büyükbaş hayvancılık"]
    },
    {
      question: "Aydın kıyı ve ova kesimlerinde zeytin tarımının gelişmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Yazları sıcak ve kurak geçen Akdeniz iklimi",
      choices: ["Yazları sıcak ve kurak geçen Akdeniz iklimi", "Yıl boyu kar örtüsü", "Tundra koşulları", "Sert karasal iklim"]
    },
    {
      question: "Aydın'da ürün çeşitliliğinin fazla olmasında aşağıdakilerden hangisi belirleyicidir?",
      answer: "Verimli ova alanları ve ılıman iklim koşulları",
      choices: ["Verimli ova alanları ve ılıman iklim koşulları", "Toprakların sürekli donmuş olması", "Tarım alanlarının tamamen çölleşmesi", "Yükseltinin her yerde çok fazla olması"]
    },
    {
      question: "Aydın için doğru tarımsal eşleştirme aşağıdakilerden hangisidir?",
      answer: "İncir - Zeytin - Pamuk",
      choices: ["İncir - Zeytin - Pamuk", "Çay - Fındık - Kivi", "Buğday - Şeker pancarı - Arpa", "Kayısı - Antep fıstığı - Mercimek"]
    }
  ],
  "Manisa": [
    {
      question: "Manisa'nın KPSS'de en çok ayırt edilen tarım ürünü aşağıdakilerden hangisidir?",
      answer: "Üzüm",
      choices: ["Üzüm", "Çay", "Muz", "Fındık"]
    },
    {
      question: "Gediz Ovası'nın varlığı Manisa'da aşağıdaki ürünlerden hangisinin üretimini destekler?",
      answer: "Pamuk ve üzüm",
      choices: ["Pamuk ve üzüm", "Çay ve fındık", "Muz ve kivi", "Mercimek ve Antep fıstığı"]
    },
    {
      question: "Manisa çevresinde tütün tarımının görülmesi aşağıdaki bölgelerden hangisinin tarımsal özelliğiyle uyumludur?",
      answer: "Kıyı Ege",
      choices: ["Kıyı Ege", "Doğu Karadeniz", "Erzurum-Kars Platosu", "Güneydoğu Anadolu'nun kurak platoları"]
    },
    {
      question: "Manisa'da zeytin ve üzüm tarımının birlikte görülmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Akdeniz iklimi ve verimli ova koşulları",
      choices: ["Akdeniz iklimi ve verimli ova koşulları", "Sürekli don olayları", "Yüksek dağ çayırları", "Çay plantasyonları"]
    },
    {
      question: "Manisa için doğru tarım grubu aşağıdakilerden hangisidir?",
      answer: "Üzüm - Tütün - Zeytin",
      choices: ["Üzüm - Tütün - Zeytin", "Çay - Fındık - Kivi", "Muz - Turunçgil - Yer fıstığı", "Tahıl - Haşhaş - Patates"]
    }
  ],
  "Muğla": [
    {
      question: "Muğla kıyılarında zeytin tarımının yaygın olmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Akdeniz iklimi ve yaz kuraklığına uyum",
      choices: ["Akdeniz iklimi ve yaz kuraklığına uyum", "Sert karasal iklim", "Yıl boyu don olayları", "Çay tarımına uygun aşırı nem"]
    },
    {
      question: "Muğla'nın kıyı kesimlerinde turunçgil yetişebilmesi hangi koşulla daha çok ilgilidir?",
      answer: "Kışların ılık geçmesi",
      choices: ["Kışların ılık geçmesi", "Yıl boyu kar örtüsü", "Toprakların donmuş olması", "Yağışın tamamen kesilmesi"]
    },
    {
      question: "Muğla çevresinde arıcılığın gelişmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Zengin bitki örtüsü ve çam balı alanları",
      choices: ["Zengin bitki örtüsü ve çam balı alanları", "Tundra bitki örtüsü", "Çay plantasyonları", "Sürekli buzullar"]
    },
    {
      question: "Muğla'da seracılık ve sebzeciliğin görülmesi hangi özellik ile daha çok ilişkilidir?",
      answer: "Ilıman kıyı iklimi",
      choices: ["Ilıman kıyı iklimi", "Sert kış koşulları", "Yüksek plato iklimi", "Kurak çöl koşulları"]
    },
    {
      question: "Muğla için doğru tarım-hayvancılık yorumu aşağıdakilerden hangisidir?",
      answer: "Zeytin, turunçgil, seracılık ve arıcılık öne çıkar",
      choices: ["Zeytin, turunçgil, seracılık ve arıcılık öne çıkar", "Çay ve fındık temel ürünlerdir", "Haşhaş ve patates tek başına baskındır", "Büyükbaş hayvancılık Türkiye'de ilk sıradadır"]
    }
  ],
  "Denizli": [
    {
      question: "Denizli'nin Ege ile İç Anadolu arasında geçiş alanında yer alması tarımı nasıl etkiler?",
      answer: "Kıyı ve iç kesim ürünlerinin birlikte görülmesini sağlar",
      choices: ["Kıyı ve iç kesim ürünlerinin birlikte görülmesini sağlar", "Çay tarımını zorunlu kılar", "Muz üretimini tüm ilde yaygınlaştırır", "Tarımı tamamen ortadan kaldırır"]
    },
    {
      question: "Denizli çevresinde bağcılığın gelişmesi aşağıdaki ürünlerden hangisiyle ilişkilidir?",
      answer: "Üzüm",
      choices: ["Üzüm", "Çay", "Fındık", "Kivi"]
    },
    {
      question: "Denizli'de pamuk tarımının görüldüğü alanlarda aşağıdakilerden hangisi daha etkilidir?",
      answer: "Sıcaklık ve sulama olanakları",
      choices: ["Sıcaklık ve sulama olanakları", "Yıl boyu kar örtüsü", "Tundra koşulları", "Aşırı yükselti"]
    },
    {
      question: "Denizli çevresinde tütün tarımının görülmesi hangi bölgesel tarım özelliğiyle uyumludur?",
      answer: "Ege Bölgesi'nin sanayi bitkileri çeşitliliği",
      choices: ["Ege Bölgesi'nin sanayi bitkileri çeşitliliği", "Doğu Karadeniz'in çay alanları", "Erzurum-Kars çayırları", "Güneydoğu'nun fıstık alanları"]
    },
    {
      question: "Denizli için doğru tarımsal eşleştirme aşağıdakilerden hangisidir?",
      answer: "Üzüm - Pamuk - Tütün",
      choices: ["Üzüm - Pamuk - Tütün", "Çay - Fındık - Kivi", "Muz - Turunçgil - Yer fıstığı", "Haşhaş - Patates - Tahıl"]
    }
  ],
  "Uşak": [
    {
      question: "Uşak'ın İç Batı Anadolu'da yer alması aşağıdaki ürünlerden hangisinin öne çıkmasını sağlar?",
      answer: "Tahıl",
      choices: ["Tahıl", "Çay", "Muz", "Fındık"]
    },
    {
      question: "Uşak çevresinde KPSS'de ayırt edici ürünlerden biri aşağıdakilerden hangisidir?",
      answer: "Haşhaş",
      choices: ["Haşhaş", "İncir", "Çay", "Kivi"]
    },
    {
      question: "Uşak'ta patates tarımının görülmesi hangi koşulla daha çok ilişkilidir?",
      answer: "İç kesimlerin karasal ve yükselti etkili koşulları",
      choices: ["İç kesimlerin karasal ve yükselti etkili koşulları", "Tropikal iklim", "Yıl boyu denizellik", "Çay tarımına uygun aşırı nem"]
    },
    {
      question: "Uşak ve çevresinde hayvancılık faaliyetlerinin görülmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Mera alanları ve iç kesim özellikleri",
      choices: ["Mera alanları ve iç kesim özellikleri", "Muz plantasyonları", "Çay bahçeleri", "Sürekli buz örtüsü"]
    },
    {
      question: "Uşak için doğru tarım-hayvancılık eşleştirmesi aşağıdakilerden hangisidir?",
      answer: "Tahıl - Haşhaş - Patates",
      choices: ["Tahıl - Haşhaş - Patates", "Zeytin - İncir - Pamuk", "Çay - Fındık - Kivi", "Turunçgil - Muz - Seracılık"]
    }
  ],
  "Kütahya": [
    {
      question: "Kütahya'da tarım ürünlerinin kıyı Ege'ye göre farklılaşmasında aşağıdakilerden hangisi daha etkilidir?",
      answer: "Karasallık ve yükselti",
      choices: ["Karasallık ve yükselti", "Denizellik etkisinin çok güçlü olması", "Tropikal iklim koşulları", "Yıl boyu aşırı nem"]
    },
    {
      question: "Kütahya çevresinde yaygın olarak görülen tarımsal faaliyet aşağıdakilerden hangisidir?",
      answer: "Tahıl tarımı",
      choices: ["Tahıl tarımı", "Çay tarımı", "Muz üretimi", "Kivi tarımı"]
    },
    {
      question: "Kütahya ve İç Batı Anadolu için KPSS'de ayırt edici ürünlerden biri hangisidir?",
      answer: "Haşhaş",
      choices: ["Haşhaş", "Fındık", "Çay", "Antep fıstığı"]
    },
    {
      question: "Kütahya çevresinde patates üretiminin görülmesi hangi bölgesel koşulla ilişkilidir?",
      answer: "İç Batı Anadolu'nun karasal geçiş özellikleri",
      choices: ["İç Batı Anadolu'nun karasal geçiş özellikleri", "Doğu Karadeniz'in nemli kıyıları", "Çukurova'nın pamuk alanları", "Güneydoğu'nun fıstık alanları"]
    },
    {
      question: "Kütahya için doğru tarım grubu aşağıdakilerden hangisidir?",
      answer: "Tahıl - Haşhaş - Patates",
      choices: ["Tahıl - Haşhaş - Patates", "İncir - Zeytin - Pamuk", "Çay - Fındık - Kivi", "Muz - Turunçgil - Seracılık"]
    }
  ],
  "Afyonkarahisar": [
    {
      question: "Afyonkarahisar'ın KPSS'de en ayırt edici tarım ürünü aşağıdakilerden hangisidir?",
      answer: "Haşhaş",
      choices: ["Haşhaş", "Çay", "Fındık", "Muz"]
    },
    {
      question: "Afyonkarahisar çevresinde patates tarımının görülmesi hangi özellik ile daha çok ilişkilidir?",
      answer: "Yükselti ve karasal iklim koşulları",
      choices: ["Yükselti ve karasal iklim koşulları", "Tropikal yağışlar", "Kıyı denizelliği", "Çay tarımına uygun nemlilik"]
    },
    {
      question: "Afyonkarahisar'da buğday ve arpa tarımının yaygın olması aşağıdakilerden hangisiyle açıklanır?",
      answer: "Karasal iklime uyumlu tahılların yetişebilmesi",
      choices: ["Karasal iklime uyumlu tahılların yetişebilmesi", "Yıl boyu bol yağış ve orman örtüsü", "Muz üretimine uygun sıcaklık", "Çay plantasyonlarının varlığı"]
    },
    {
      question: "Afyonkarahisar çevresinde hayvancılığın görülmesinde aşağıdakilerden hangisi daha etkilidir?",
      answer: "Mera alanları ve iç kesim özellikleri",
      choices: ["Mera alanları ve iç kesim özellikleri", "Tropikal ormanlar", "Sürekli deniz etkisi", "Çay bahçeleri"]
    },
    {
      question: "Afyonkarahisar için doğru tarım-hayvancılık yorumu aşağıdakilerden hangisidir?",
      answer: "Haşhaş, patates, tahıl ve hayvancılık öne çıkar",
      choices: ["Haşhaş, patates, tahıl ve hayvancılık öne çıkar", "Çay, fındık ve kivi temel ürünlerdir", "Muz ve turunçgil tarımı baskındır", "Pamuk ve Antep fıstığı tek başına belirleyicidir"]
    }
  ]
};

const agricultureRegions = {
  "Marmara": ["İstanbul", "Edirne", "Kırklareli", "Tekirdağ", "Çanakkale", "Balıkesir", "Bursa", "Bilecik", "Kocaeli", "Sakarya", "Yalova"],
  "Ege": ["İzmir", "Aydın", "Manisa", "Muğla", "Denizli", "Uşak", "Kütahya", "Afyonkarahisar"],
  "Akdeniz": ["Antalya","Mersin","Adana","Hatay","Osmaniye","Kahramanmaraş","Isparta","Burdur"], 
  "İç Anadolu": ["Ankara","Konya","Eskişehir","Kayseri","Sivas","Yozgat","Kırıkkale","Kırşehir","Aksaray","Niğde","Nevşehir","Çankırı","Karaman"], 
  "Karadeniz": ["Düzce", "Zonguldak", "Bartın", "Karabük", "Kastamonu", "Sinop", "Samsun", "Ordu", "Giresun", "Trabzon", "Rize", "Artvin", "Bolu", "Amasya", "Tokat", "Çorum", "Gümüşhane", "Bayburt"], 
  "Doğu Anadolu": ["Erzurum","Erzincan","Kars","Ardahan","Ağrı","Iğdır","Van","Bitlis","Muş","Bingöl","Elazığ","Malatya","Tunceli","Hakkari"], 
  "Güneydoğu": ["Gaziantep","Şanlıurfa","Diyarbakır","Mardin","Batman","Siirt","Şırnak","Kilis","Adıyaman"]
};

const marmaraAgricultureProducts = {
  "İstanbul": ["🥬", "🌻"], "Edirne": ["🌾", "🌻", "🍚"], "Kırklareli": ["🌻", "🍇", "🌾"],
  "Tekirdağ": ["🌻", "🍇", "🌾"], "Çanakkale": ["🫒", "🍅", "🌾"], "Balıkesir": ["🫒", "🌻", "🌾"],
  "Bursa": ["🍑", "🫒", "🥬"], "Bilecik": ["🍑", "🌾"], "Kocaeli": ["🥬", "🌽"],
  "Sakarya": ["🌽", "🥬"], "Yalova": ["🥬", "🍑"]
};

const marmaraAgricultureInfo = {
  "İstanbul": { products: ["🥬 Sebzecilik yapılır.", "🌻 Ayçiçeği yetişir.", "🌾 Buğday yetişir."], zone: "kuzey" },
  "Edirne": { products: ["🌾 Buğday yetişir.", "🌻 Ayçiçeği yetişir.", "🍚 Çeltik yetişir."], zone: "trakya" },
  "Kırklareli": { products: ["🌻 Ayçiçeği yetişir.", "🍇 Üzüm yetişir.", "🌾 Buğday yetişir."], zone: "trakya" },
  "Tekirdağ": { products: ["🌻 Ayçiçeği yetişir.", "🍇 Üzüm yetişir.", "🌾 Buğday yetişir."], zone: "trakya" },
  "Çanakkale": { products: ["🫒 Zeytin yetişir.", "🍅 Domates yetişir.", "🌾 Buğday yetişir."], zone: "guney" },
  "Balıkesir": { products: ["🫒 Zeytin yetişir.", "🌻 Ayçiçeği yetişir.", "🌾 Buğday yetişir."], zone: "guney" },
  "Bursa": { products: ["🍑 Şeftali yetişir.", "🫒 Zeytin yetişir.", "🥬 Sebzecilik yapılır."], zone: "guney" },
  "Bilecik": { products: ["🍑 Meyvecilik yapılır.", "🌾 Buğday yetişir."], zone: "gecis" },
  "Kocaeli": { products: ["🥬 Sebzecilik yapılır.", "🌽 Mısır yetişir."], zone: "kuzey" },
  "Sakarya": { products: ["🌽 Mısır yetişir.", "🥬 Sebzecilik yapılır."], zone: "kuzey" },
  "Yalova": { products: ["🥬 Sebzecilik yapılır.", "🍑 Meyvecilik yapılır."], zone: "guney" }
};

const marmaraRegionalAgricultureText = {
  trakya: [
    "Trakya’da buğday, ayçiçeği ve çeltik tarımı öne çıkar.",
    "Ergene Havzası ve Meriç çevresi tarımsal üretimi destekler.",
    "KPSS’de Trakya için ayçiçeği ve çeltik özellikle akılda tutulur."
  ],
  guney: [
    "Güney Marmara’da zeytin, sebzecilik ve meyvecilik gelişmiştir.",
    "Bursa, Balıkesir, Çanakkale ve Yalova çevresinde ürün çeşitliliği fazladır.",
    "Denizellik ve geçiş iklimi tarımsal çeşitliliği artırır."
  ],
  kuzey: [
    "Kuzey Marmara’da sebzecilik, mısır ve ayçiçeği tarımı öne çıkar.",
    "İstanbul, Kocaeli ve Sakarya çevresinde sanayiye rağmen tarımsal üretim sürer.",
    "Karadeniz etkisi nemliliği artırarak sebze ve mısır üretimini destekler."
  ],
  gecis: [
    "Marmara’nın iç kesimlerinde tahıl tarımı ve meyvecilik görülür.",
    "Geçiş iklimi sayesinde kıyı ve iç kesim ürünleri birlikte yetişebilir.",
    "Bilecik çevresi Marmara ile İç Anadolu arasında tarımsal geçiş alanıdır."
  ],
  genel: [
    "Marmara Bölgesi’nde ayçiçeği, buğday, çeltik, zeytin, üzüm, sebze ve meyvecilik öne çıkar.",
    "Trakya’da ayçiçeği, buğday ve çeltik; Güney Marmara’da zeytin, sebze ve meyvecilik önemlidir.",
    "Bölgenin geçiş iklimi ürün çeşitliliğini artırır."
  ]
};

const icAnadoluAgricultureProducts = {
  "Ankara":["🌾","🌻"],"Konya":["🌾","🍬","🌻"],"Eskişehir":["🌾","🍬"],"Kayseri":["🌾","🌻"],
  "Sivas":["🌾"],"Yozgat":["🌾","🌻"],"Kırıkkale":["🌾"],"Kırşehir":["🌾","🌻"],
  "Aksaray":["🌾","🍬"],"Niğde":["🥔","🍎"],"Nevşehir":["🍇","🥔"],"Çankırı":["🌾"],"Karaman":["🌾","🍎"]
};

const doguAnadoluAgricultureProducts = {
  "Erzurum":["🌾","🐄"],"Erzincan":["🌾","🍇"],"Kars":["🌾","🧀"],"Ardahan":["🐄","🌾"],
  "Ağrı":["🌾","🐄"],"Iğdır":["🍑","🍎"],"Van":["🌾","🐄"],"Bitlis":["🌾","🍇"],
  "Muş":["🌾","🐄"],"Bingöl":["🐄","🌾"],"Elazığ":["🍇","🌾"],"Malatya":["🍑","🍇"],
  "Tunceli":["🐄","🍇"],"Hakkari":["🐄","🌾"]
};

const akdenizAgricultureProducts = {
  "Antalya":["🍊","🍌","🥬"], "Mersin":["🍊","🍌","☁️"], "Adana":["☁️","🌽","🍊"],
  "Hatay":["☁️","🍊","🫒"], "Osmaniye":["🌽","🫒","🍊"], "Kahramanmaraş":["🌶️","🌾","🍇"],
  "Isparta":["🌹","🍎","🌾"], "Burdur":["🌹","🌾","🍎"]
};

const icAnadoluAgricultureInfo = {
  "Ankara": { products:["🌾 Buğday ve arpa yetişir.","🌻 Ayçiçeği yetişir."], zone:"kuzeybati" },
  "Konya": { products:["🌾 Buğday yetişir.","🍬 Şeker pancarı yetişir.","🌻 Ayçiçeği yetişir."], zone:"konya" },
  "Eskişehir": { products:["🌾 Tahıl yetişir.","🍬 Şeker pancarı yetişir."], zone:"kuzeybati" },
  "Kayseri": { products:["🌾 Tahıl yetişir.","🌻 Ayçiçeği yetişir."], zone:"dogu" },
  "Sivas": { products:["🌾 Tahıl yetişir.","🐄 Büyükbaş hayvancılık yapılır."], zone:"dogu" },
  "Yozgat": { products:["🌾 Tahıl yetişir.","🌻 Ayçiçeği yetişir."], zone:"dogu" },
  "Kırıkkale": { products:["🌾 Buğday ve arpa yetişir."], zone:"kuzeybati" },
  "Kırşehir": { products:["🌾 Tahıl yetişir.","🌻 Ayçiçeği yetişir."], zone:"orta" },
  "Aksaray": { products:["🌾 Tahıl yetişir.","🍬 Şeker pancarı yetişir."], zone:"konya" },
  "Niğde": { products:["🥔 Patates yetişir.","🍎 Elma yetişir."], zone:"guney" },
  "Nevşehir": { products:["🍇 Üzüm yetişir.","🥔 Patates yetişir."], zone:"orta" },
  "Çankırı": { products:["🌾 Tahıl yetişir."], zone:"kuzeybati" },
  "Karaman": { products:["🌾 Tahıl yetişir.","🍎 Elma yetişir."], zone:"guney" }
};

const icAnadoluRegionalAgricultureText = {
  kuzeybati:["İç Anadolu'nun kuzeybatısında tahıl ve şeker pancarı öne çıkar.","Karasal iklim nedeniyle kuraklığa dayanıklı ürünler yaygındır.","KPSS'de Ankara, Eskişehir ve Kırıkkale için tahıl tarımı akılda tutulur."],
  konya:["Konya Ovası çevresinde buğday, arpa, şeker pancarı ve ayçiçeği öne çıkar.","Sulama imkânı olan alanlarda ürün çeşitliliği artar.","KPSS'de Konya tahıl ambarı ve şeker pancarıyla ayırt edilir."],
  orta:["Orta İç Anadolu'da tahıl, ayçiçeği, patates ve bağcılık görülür.","Karasal iklim ve bozkır koşulları tarımı sınırlar.","Nevşehir bağcılık ve patates; Kırşehir tahıl-ayçiçeği ile hatırlanır."],
  guney:["Güney İç Anadolu'da tahıl, patates, elma ve şeker pancarı görülür.","Niğde patates ve elma; Karaman tahıl ve elma ile öne çıkar.","Yükselti ve karasallık ürün desenini belirler."],
  dogu:["Doğu İç Anadolu'da tahıl tarımı ve hayvancılık öne çıkar.","Sivas, Kayseri ve Yozgat çevresinde karasal şartlar belirgindir.","KPSS'de bu kesimde tahıl ve bozkır-hayvancılık ilişkisi önemlidir."],
  genel:["İç Anadolu Bölgesi'nde buğday, arpa, şeker pancarı, ayçiçeği, patates ve elma öne çıkar.","Kuraklık ve karasal iklim nedeniyle tahıl tarımı yaygındır.","Sulama yapılan alanlarda şeker pancarı, patates ve ayçiçeği üretimi artar."]
};

const doguAnadoluAgricultureInfo = {
  "Erzurum": { products:["🌾 Tahıl yetişir.","🐄 Büyükbaş hayvancılık yapılır."], zone:"yuksek" },
  "Erzincan": { products:["🌾 Tahıl yetişir.","🍇 Üzüm yetişir."], zone:"vadi" },
  "Kars": { products:["🌾 Tahıl yetişir.","🧀 Büyükbaş hayvancılık ve süt ürünleri öne çıkar."], zone:"yuksek" },
  "Ardahan": { products:["🐄 Büyükbaş hayvancılık yapılır.","🌾 Tahıl yetişir."], zone:"yuksek" },
  "Ağrı": { products:["🌾 Tahıl yetişir.","🐄 Hayvancılık yapılır."], zone:"yuksek" },
  "Iğdır": { products:["🍑 Meyvecilik yapılır.","🍎 Elma yetişir."], zone:"mikro" },
  "Van": { products:["🌾 Tahıl yetişir.","🐄 Hayvancılık yapılır."], zone:"gol" },
  "Bitlis": { products:["🌾 Tahıl yetişir.","🍇 Üzüm yetişir."], zone:"gol" },
  "Muş": { products:["🌾 Tahıl yetişir.","🐄 Hayvancılık yapılır."], zone:"yuksek" },
  "Bingöl": { products:["🐄 Hayvancılık yapılır.","🌾 Tahıl yetişir."], zone:"yuksek" },
  "Elazığ": { products:["🍇 Üzüm yetişir.","🌾 Tahıl yetişir."], zone:"vadi" },
  "Malatya": { products:["🍑 Kayısı yetişir.","🍇 Üzüm yetişir."], zone:"vadi" },
  "Tunceli": { products:["🐄 Hayvancılık yapılır.","🍇 Üzüm yetişir."], zone:"vadi" },
  "Hakkari": { products:["🐄 Hayvancılık yapılır.","🌾 Sınırlı tahıl tarımı yapılır."], zone:"yuksek" }
};

const doguAnadoluRegionalAgricultureText = {
  yuksek:["Yüksek platolarda kısa yaz dönemi nedeniyle tahıl ve hayvancılık öne çıkar.","Çayır alanları büyükbaş hayvancılığı destekler.","KPSS'de Erzurum-Kars-Ardahan hattı büyükbaş hayvancılıkla ayırt edilir."],
  vadi:["Doğu Anadolu'nun vadi ve alçak ovalarında meyvecilik ve bağcılık gelişir.","Malatya kayısı; Elazığ-Erzincan üzümle öne çıkar.","Yer şekilleri ve mikroklima tarımsal çeşitliliği artırır."],
  mikro:["Iğdır çevresi Doğu Anadolu'da mikroklima özelliği gösterir.","Çevresine göre daha ılıman koşullar meyveciliği destekler.","KPSS'de Iğdır pamuk ve meyvecilik yapılabilmesiyle ayırt edilir."],
  gol:["Van Gölü çevresinde iklim kısmen yumuşar, tahıl ve hayvancılık görülür.","Bitlis ve Van çevresinde tarım vadilerde yoğunlaşır.","Yükselti tarımı sınırlandırır, hayvancılığı öne çıkarır."],
  genel:["Doğu Anadolu Bölgesi'nde tahıl tarımı, büyükbaş hayvancılık, kayısı, üzüm ve sınırlı meyvecilik öne çıkar.","Yükselti ve sert karasal iklim tarımı sınırlandırır.","Malatya kayısı, Iğdır mikroklima, Erzurum-Kars büyükbaş hayvancılıkla KPSS'de öne çıkar."]
};

const akdenizAgricultureInfo = {
  "Antalya": { products:["🍊 Turunçgil yetişir.","🍌 Muz yetişir.","🥬 Seracılık yapılır."], zone:"kiyi" },
  "Mersin": { products:["🍊 Turunçgil yetişir.","🍌 Muz yetişir.","☁️ Pamuk yetişir."], zone:"kiyi" },
  "Adana": { products:["☁️ Pamuk yetişir.","🌽 Mısır yetişir.","🍊 Turunçgil yetişir."], zone:"cukurova" },
  "Hatay": { products:["☁️ Pamuk yetişir.","🍊 Turunçgil yetişir.","🫒 Zeytin yetişir."], zone:"cukurova" },
  "Osmaniye": { products:["🌽 Mısır yetişir.","🫒 Zeytin yetişir.","🍊 Turunçgil yetişir."], zone:"cukurova" },
  "Kahramanmaraş": { products:["🌶️ Biber yetişir.","🌾 Tahıl yetişir.","🍇 Üzüm yetişir."], zone:"ic" },
  "Isparta": { products:["🌹 Gül yetişir.","🍎 Elma yetişir.","🌾 Tahıl yetişir."], zone:"gol" },
  "Burdur": { products:["🌹 Gül yetişir.","🌾 Tahıl yetişir.","🍎 Elma yetişir."], zone:"gol" }
};

const akdenizRegionalAgricultureText = {
  kiyi:["Akdeniz kıyılarında turunçgil, muz ve seracılık öne çıkar.","Yıl boyu sıcaklık tarım çeşitliliğini artırır.","KPSS'de Antalya ve Mersin muz-seracılık ile bilinir."],
  cukurova:["Çukurova Türkiye'nin en verimli tarım ovalarındandır.","Pamuk, mısır ve turunçgil üretimi öne çıkar.","Adana, Hatay ve Osmaniye çevresi tarımsal üretimde güçlüdür."],
  gol:["Göller Yöresi'nde gül, elma ve tahıl yetiştirilir.","Karasallık kıyıya göre daha fazladır.","Isparta gül üretimiyle KPSS'de öne çıkar."],
  ic:["Akdeniz'in iç kesimlerinde tahıl, üzüm ve biber yetiştirilir.","Karasal iklim etkisi kıyıya göre daha belirgindir.","Kahramanmaraş biberiyle bilinir."],
  genel:["Akdeniz Bölgesi'nde turunçgil, muz, pamuk, mısır, gül, zeytin ve seracılık öne çıkar.","Kıyı ve iç kesimler arasında ürün farklılığı görülür.","Çukurova pamuk-mısır-turunçgil; Antalya-Mersin muz-seracılık; Isparta gül ile ayırt edilir."]
};

const marmaraLabelOffsets = {
  "İstanbul": [0, -26], "Kocaeli": [28, -10], "Sakarya": [44, 14], "Yalova": [-16, 36],
  "Bursa": [8, 20], "Bilecik": [46, 34], "Tekirdağ": [-16, -14], "Edirne": [-16, -8],
  "Kırklareli": [8, -24], "Çanakkale": [-20, 22], "Balıkesir": [-8, 20]
};

const egeAgricultureProducts = {
  "İzmir": ["🫒", "🍇", "🌿"],
  "Aydın": ["🟣", "🫒", "☁️"],
  "Manisa": ["🍇", "🌿", "🫒"],
  "Muğla": ["🫒", "🍊", "🥬"],
  "Denizli": ["🍇", "☁️", "🌿"],
  "Uşak": ["🌾", "🌺", "🥔"],
  "Kütahya": ["🌾", "🌺", "🥔"],
  "Afyonkarahisar": ["🌺", "🥔", "🌾"]
};

const egeAgricultureInfo = {
  "İzmir": { products: ["🫒 Zeytin yetişir.", "🍇 Üzüm yetişir.", "🌿 Tütün yetişir."], zone: "kiyi" },
  "Aydın": { products: ["🟣 İncir yetişir.", "🫒 Zeytin yetişir.", "☁️ Pamuk yetişir."], zone: "kiyi" },
  "Manisa": { products: ["🍇 Üzüm yetişir.", "🌿 Tütün yetişir.", "🫒 Zeytin yetişir."], zone: "kiyi" },
  "Muğla": { products: ["🫒 Zeytin yetişir.", "🍊 Turunçgil yetişir.", "🥬 Seracılık ve sebzecilik yapılır."], zone: "kiyi" },
  "Denizli": { products: ["🍇 Üzüm yetişir.", "☁️ Pamuk yetişir.", "🌿 Tütün yetişir."], zone: "gecis" },
  "Uşak": { products: ["🌾 Tahıl yetişir.", "🌺 Haşhaş yetişir.", "🥔 Patates yetişir."], zone: "icbati" },
  "Kütahya": { products: ["🌾 Tahıl yetişir.", "🌺 Haşhaş yetişir.", "🥔 Patates yetişir."], zone: "icbati" },
  "Afyonkarahisar": { products: ["🌺 Haşhaş yetişir.", "🥔 Patates yetişir.", "🌾 Buğday ve arpa yetişir."], zone: "icbati" }
};

const egeRegionalAgricultureText = {
  kiyi: [
    "Kıyı Ege’de zeytin, üzüm, incir, tütün ve pamuk tarımı öne çıkar.",
    "Akdeniz iklimi yaz kuraklığına dayanıklı ürünleri destekler.",
    "KPSS’de Aydın incir; Manisa üzüm; İzmir zeytin, üzüm ve tütünle ayırt edilir."
  ],
  gecis: [
    "İç Ege geçiş alanlarında üzüm, pamuk, tütün ve tahıl birlikte görülebilir.",
    "Kıyıdan iç kesimlere gidildikçe karasallık artar.",
    "Denizli çevresi Ege ile iç kesimler arasında tarımsal geçiş özelliği taşır."
  ],
  icbati: [
    "İç Batı Anadolu’da tahıl, haşhaş, patates ve hayvancılık öne çıkar.",
    "Yükselti ve karasallık kıyı Ege ürünlerinin azalmasına neden olur.",
    "KPSS’de Afyonkarahisar haşhaş ve patates; Kütahya-Uşak tahıl ve haşhaşla akılda tutulur."
  ],
  genel: [
    "Ege Bölgesi’nde zeytin, üzüm, incir, tütün, pamuk, haşhaş, patates ve tahıl öne çıkar.",
    "Kıyı Ege’de Akdeniz iklimi; İç Batı Anadolu’da karasal etki tarım ürünlerini değiştirir.",
    "Bölgede ürün çeşitliliği fazladır; kıyıdan iç kesimlere gidildikçe karasallık artar."
  ]
};

const egeLabelOffsets = {
  "İzmir": [-18, -4], "Aydın": [-8, 18], "Manisa": [20, -18], "Muğla": [-8, 26],
  "Denizli": [34, 8], "Uşak": [40, -18], "Kütahya": [38, -22], "Afyonkarahisar": [50, 10]
};

const akdenizLabelOffsets = {
  "Antalya": [-28, 18], "Mersin": [10, 18], "Adana": [20, 4], "Hatay": [18, 28],
  "Osmaniye": [22, -8], "Kahramanmaraş": [36, -16], "Isparta": [-14, -18], "Burdur": [-20, 10]
};

const icAnadoluLabelOffsets = {
  "Ankara": [-18, -8], "Konya": [-16, 18], "Eskişehir": [-28, -10], "Kayseri": [34, -4],
  "Sivas": [44, -16], "Yozgat": [18, -20], "Kırıkkale": [8, -18], "Kırşehir": [12, 8],
  "Aksaray": [-6, 26], "Niğde": [18, 26], "Nevşehir": [22, 8], "Çankırı": [4, -28], "Karaman": [-4, 32]
};

const doguAnadoluLabelOffsets = {
  "Erzurum": [8, -18], "Erzincan": [-22, -8], "Kars": [28, -18], "Ardahan": [32, -28],
  "Ağrı": [28, 2], "Iğdır": [40, 8], "Van": [26, 24], "Bitlis": [0, 24],
  "Muş": [-8, 8], "Bingöl": [-28, 8], "Elazığ": [-36, 22], "Malatya": [-46, 30],
  "Tunceli": [-28, -12], "Hakkari": [34, 36]
};

const karadenizAgricultureProducts = {
  "Düzce": ["🌰", "🌽", "🥬"], "Zonguldak": ["🌽", "🥬", "🌰"], "Bartın": ["🌽", "🥬", "🌰"],
  "Karabük": ["🌾", "🍎", "🌽"], "Kastamonu": ["🌾", "🌽", "🍎"], "Sinop": ["🌽", "🌾", "🥬"],
  "Samsun": ["🌿", "🌽", "🍚"], "Ordu": ["🌰", "🌽", "🥬"], "Giresun": ["🌰", "🍵", "🌽"],
  "Trabzon": ["🍵", "🌰", "🌽"], "Rize": ["🍵", "🌽", "🥝"], "Artvin": ["🍵", "🌰", "🍎"],
  "Bolu": ["🌾", "🍎", "🥔"], "Amasya": ["🍎", "🌾", "🌽"], "Tokat": ["🌿", "🍇", "🌾"],
  "Çorum": ["🌾", "🌽", "🍎"], "Gümüşhane": ["🍎", "🌾", "🌰"], "Bayburt": ["🌾", "🥔", "🍎"]
};

const karadenizAgricultureInfo = {
  "Düzce": { products: ["🌰 Fındık yetişir.", "🌽 Mısır yetişir.", "🥬 Sebzecilik yapılır."], zone: "bati" },
  "Zonguldak": { products: ["🌽 Mısır yetişir.", "🥬 Sebzecilik yapılır.", "🌰 Fındık yetişir."], zone: "bati" },
  "Bartın": { products: ["🌽 Mısır yetişir.", "🥬 Sebzecilik yapılır.", "🌰 Fındık yetişir."], zone: "bati" },
  "Karabük": { products: ["🌾 Tahıl yetişir.", "🍎 Meyvecilik yapılır.", "🌽 Mısır yetişir."], zone: "ic" },
  "Kastamonu": { products: ["🌾 Tahıl yetişir.", "🌽 Mısır yetişir.", "🍎 Meyvecilik yapılır."], zone: "bati" },
  "Sinop": { products: ["🌽 Mısır yetişir.", "🌾 Tahıl yetişir.", "🥬 Sebzecilik yapılır."], zone: "bati" },
  "Samsun": { products: ["🌿 Tütün yetişir.", "🌽 Mısır yetişir.", "🍚 Çeltik yetişir."], zone: "orta" },
  "Ordu": { products: ["🌰 Fındık yetişir.", "🌽 Mısır yetişir.", "🥬 Sebzecilik yapılır."], zone: "dogu" },
  "Giresun": { products: ["🌰 Fındık yetişir.", "🍵 Çay yetişir.", "🌽 Mısır yetişir."], zone: "dogu" },
  "Trabzon": { products: ["🍵 Çay yetişir.", "🌰 Fındık yetişir.", "🌽 Mısır yetişir."], zone: "dogu" },
  "Rize": { products: ["🍵 Çay yetişir.", "🌽 Mısır yetişir.", "🥝 Kivi yetişir."], zone: "dogu" },
  "Artvin": { products: ["🍵 Çay yetişir.", "🌰 Fındık yetişir.", "🍎 Meyvecilik yapılır."], zone: "dogu" },
  "Bolu": { products: ["🌾 Tahıl yetişir.", "🍎 Meyvecilik yapılır.", "🥔 Patates yetişir."], zone: "ic" },
  "Amasya": { products: ["🍎 Elma yetişir.", "🌾 Tahıl yetişir.", "🌽 Mısır yetişir."], zone: "ic" },
  "Tokat": { products: ["🌿 Tütün yetişir.", "🍇 Üzüm yetişir.", "🌾 Tahıl yetişir."], zone: "ic" },
  "Çorum": { products: ["🌾 Tahıl yetişir.", "🌽 Mısır yetişir.", "🍎 Meyvecilik yapılır."], zone: "ic" },
  "Gümüşhane": { products: ["🍎 Meyvecilik yapılır.", "🌾 Tahıl yetişir.", "🌰 Fındık yetişir."], zone: "ic" },
  "Bayburt": { products: ["🌾 Tahıl yetişir.", "🥔 Patates yetişir.", "🍎 Meyvecilik yapılır."], zone: "ic" }
};

const karadenizRegionalAgricultureText = {
  bati: [
    "Batı Karadeniz’de mısır, fındık, sebzecilik ve tahıl tarımı görülür.",
    "Kıyıda nemli iklim mısır ve sebzeciliği destekler; iç kesimlerde tahıl artar.",
    "KPSS’de Batı Karadeniz için mısır, fındık ve orman-nem ilişkisi akılda tutulur."
  ],
  orta: [
    "Orta Karadeniz’de Samsun çevresinde tütün, mısır ve çeltik öne çıkar.",
    "Bafra ve Çarşamba ovaları tarımsal üretimi artırır.",
    "KPSS’de Samsun için tütün, mısır ve delta ovalarında çeltik bilgisi önemlidir."
  ],
  dogu: [
    "Doğu Karadeniz’de çay, fındık ve mısır tarımı öne çıkar.",
    "Bol yağış ve nem çay ile fındık üretimini destekler.",
    "KPSS’de Rize çay; Ordu-Giresun fındık; Trabzon çay ve fındıkla ayırt edilir."
  ],
  ic: [
    "Karadeniz’in iç kesimlerinde tahıl, elma, patates ve tütün gibi ürünler görülür.",
    "Kıyıdan iç kesimlere gidildikçe karasallık artar, ürün deseni değişir.",
    "KPSS’de Amasya elma; Tokat tütün ve üzüm; Bayburt-Gümüşhane tahıl ve meyvecilikle hatırlanır."
  ],
  genel: [
    "Karadeniz Bölgesi’nde çay, fındık, mısır, tütün, çeltik, elma ve tahıl öne çıkar.",
    "Kıyı kesimlerde nemli iklim mısır, fındık ve çayı; iç kesimlerde karasallık tahıl ve meyveciliği destekler.",
    "Bölgede Rize çay, Ordu-Giresun fındık, Samsun tütün-mısır-çeltik, Amasya elma ile KPSS’de öne çıkar."
  ]
};

const karadenizLabelOffsets = {
  "Düzce": [-18, 16], "Zonguldak": [-8, -18], "Bartın": [8, -16], "Karabük": [18, 10],
  "Kastamonu": [8, -18], "Sinop": [4, -22], "Samsun": [6, -18], "Ordu": [10, -18],
  "Giresun": [12, -16], "Trabzon": [14, -18], "Rize": [18, -16], "Artvin": [30, -14],
  "Bolu": [-22, 18], "Amasya": [8, 18], "Tokat": [12, 26], "Çorum": [4, 22],
  "Gümüşhane": [20, 18], "Bayburt": [26, 20]
};

const guneydoguAgricultureProducts = {
  "Gaziantep": ["🥜", "🫒", "🌶️"], "Şanlıurfa": ["☁️", "🌾", "🌽"], "Diyarbakır": ["🌾", "☁️", "🫘"],
  "Mardin": ["🌾", "🫘", "🍇"], "Batman": ["🌾", "☁️", "🫘"], "Siirt": ["🥜", "🍇", "🫒"],
  "Şırnak": ["🌾", "🫘", "🥜"], "Kilis": ["🫒", "🥜", "🌶️"], "Adıyaman": ["🥜", "☁️", "🍇"]
};

const guneydoguAgricultureInfo = {
  "Gaziantep": { products:["🥜 Antep fıstığı yetişir.","🫒 Zeytin yetişir.","🌶️ Kırmızı biber yetişir."], zone:"antep" },
  "Şanlıurfa": { products:["☁️ Pamuk yetişir.","🌾 Buğday yetişir.","🌽 Mısır yetişir."], zone:"gap" },
  "Diyarbakır": { products:["🌾 Buğday yetişir.","☁️ Pamuk yetişir.","🫘 Mercimek yetişir."], zone:"orta" },
  "Mardin": { products:["🌾 Buğday yetişir.","🫘 Mercimek yetişir.","🍇 Üzüm yetişir."], zone:"mardin" },
  "Batman": { products:["🌾 Buğday yetişir.","☁️ Pamuk yetişir.","🫘 Mercimek yetişir."], zone:"orta" },
  "Siirt": { products:["🥜 Antep fıstığı yetişir.","🍇 Üzüm yetişir.","🫒 Zeytin yetişir."], zone:"dogu" },
  "Şırnak": { products:["🌾 Buğday yetişir.","🫘 Mercimek yetişir.","🥜 Antep fıstığı yetişir."], zone:"dogu" },
  "Kilis": { products:["🫒 Zeytin yetişir.","🥜 Antep fıstığı yetişir.","🌶️ Kırmızı biber yetişir."], zone:"antep" },
  "Adıyaman": { products:["🥜 Antep fıstığı yetişir.","☁️ Pamuk yetişir.","🍇 Üzüm yetişir."], zone:"gap" }
};

const guneydoguRegionalAgricultureText = {
  gap:["GAP ile sulama imkânı artmış, pamuk, mısır ve buğday üretimi gelişmiştir.","Şanlıurfa ve Adıyaman çevresinde pamuk, tahıl ve Antep fıstığı öne çıkar.","KPSS'de Güneydoğu için sulama-tarım ilişkisi özellikle önemlidir."],
  orta:["Diyarbakır ve Batman çevresinde buğday, mercimek ve pamuk tarımı görülür.","Yazların çok sıcak ve kurak geçmesi sulamayı önemli hâle getirir.","Tahıl ve baklagiller bölgenin temel tarım ürünlerindendir."],
  mardin:["Mardin çevresinde buğday, mercimek, üzüm ve yer yer zeytin öne çıkar.","Kurak koşullar nedeniyle tahıl ve baklagiller yaygındır.","Bağcılık ve kuru tarım KPSS için ayırt edici bilgidir."],
  antep:["Gaziantep ve Kilis çevresinde Antep fıstığı, zeytin ve kırmızı biber öne çıkar.","Kuru tarım yaygındır; sulama olan yerlerde ürün çeşitliliği artar.","KPSS'de Gaziantep Antep fıstığıyla, Kilis zeytin ve fıstıkla hatırlanır."],
  dogu:["Siirt ve Şırnak çevresinde fıstık, üzüm, tahıl ve baklagiller görülür.","Dağlık alanlar tarımı sınırlandırır, ovalarda üretim yoğunlaşır.","Siirt fıstığı ve bağcılık bölgenin ayırt edici ürünlerindendir."],
  genel:["Güneydoğu Anadolu Bölgesi'nde buğday, mercimek, pamuk, Antep fıstığı, mısır, üzüm, zeytin ve kırmızı biber öne çıkar.","GAP ile sulama imkânı artmış, özellikle pamuk ve mısır üretimi gelişmiştir.","Bölge Türkiye'nin en sıcak ve kurak alanlarından olduğu için sulama tarımı çok önemlidir."]
};

const guneydoguLabelOffsets = {
  "Gaziantep": [-24, 10], "Şanlıurfa": [-4, 22], "Diyarbakır": [10, -18], "Mardin": [18, 18],
  "Batman": [20, -10], "Siirt": [28, -10], "Şırnak": [30, 22], "Kilis": [-28, 28], "Adıyaman": [-18, -20]
};

const agricultureProductsByRegion = {
  "Marmara": marmaraAgricultureProducts, "Ege": egeAgricultureProducts, "Akdeniz": akdenizAgricultureProducts,
  "İç Anadolu": icAnadoluAgricultureProducts, "Karadeniz": karadenizAgricultureProducts,
  "Doğu Anadolu": doguAnadoluAgricultureProducts, "Güneydoğu": guneydoguAgricultureProducts
};

const agricultureInfoByRegion = {
  "Marmara": marmaraAgricultureInfo, "Ege": egeAgricultureInfo, "Akdeniz": akdenizAgricultureInfo,
  "İç Anadolu": icAnadoluAgricultureInfo, "Karadeniz": karadenizAgricultureInfo,
  "Doğu Anadolu": doguAnadoluAgricultureInfo, "Güneydoğu": guneydoguAgricultureInfo
};

const agricultureRegionalTextByRegion = {
  "Marmara": marmaraRegionalAgricultureText, "Ege": egeRegionalAgricultureText, "Akdeniz": akdenizRegionalAgricultureText,
  "İç Anadolu": icAnadoluRegionalAgricultureText, "Karadeniz": karadenizRegionalAgricultureText,
  "Doğu Anadolu": doguAnadoluRegionalAgricultureText, "Güneydoğu": guneydoguRegionalAgricultureText
};

const agricultureLabelOffsetsByRegion = {
  "Marmara": marmaraLabelOffsets, "Ege": egeLabelOffsets, "Akdeniz": akdenizLabelOffsets,
  "İç Anadolu": icAnadoluLabelOffsets, "Karadeniz": karadenizLabelOffsets,
  "Doğu Anadolu": doguAnadoluLabelOffsets, "Güneydoğu": guneydoguLabelOffsets
};

function agricultureRegionOfCity(cityName) {
  return Object.keys(agricultureRegions).find(region => (agricultureRegions[region] || []).includes(cityName));
}

function getAgricultureProducts(cityName, region) {
  const cityRegion = agricultureRegionOfCity(cityName) || region;
  return (agricultureProductsByRegion[cityRegion] && agricultureProductsByRegion[cityRegion][cityName]) || [];
}

function getAgricultureInfo(cityName, region) {
  const cityRegion = agricultureRegionOfCity(cityName) || region;
  return agricultureInfoByRegion[cityRegion] && agricultureInfoByRegion[cityRegion][cityName];
}

function getRegionalAgricultureText(region) {
  return agricultureRegionalTextByRegion[region] || marmaraRegionalAgricultureText;
}

function getLabelOffset(cityName, region) {
  const cityRegion = agricultureRegionOfCity(cityName) || region;
  const offsets = agricultureLabelOffsetsByRegion[cityRegion] || {};
  return offsets[cityName] || [0, 0];
}

function getAgricultureQuestions(cityName) {
  const direct = agricultureQuestions[cityName];
  if (direct && direct.length) return direct.slice(0, 5);

  const cityRegion = agricultureRegionOfCity(cityName) || activeAgricultureRegion;
  const info = getAgricultureInfo(cityName, cityRegion);
  const emojis = getAgricultureProducts(cityName, cityRegion);
  const products = info && Array.isArray(info.products) ? info.products : emojis.map(e => `${e} ürün/faaliyet`);

  return [
    {
      question: `${cityName} tarım kartında öne çıkan ürün veya faaliyetlerden biri hangisidir?`,
      answer: products[0] || "Tarım faaliyeti",
      choices: [products[0] || "Tarım faaliyeti", "Çay tarımı", "Muz üretimi", "Antep fıstığı"]
    },
    {
      question: `${cityName} hangi tarım bölgesi içinde gösterilmiştir?`,
      answer: cityRegion,
      choices: [cityRegion, "Marmara", "Akdeniz", "Doğu Anadolu"].filter((item, index, arr) => item && arr.indexOf(item) === index)
    },
    {
      question: `${cityName} kartındaki emojiler neyi gösterir?`,
      answer: "Şehirde öne çıkan tarım ve hayvancılık faaliyetlerini",
      choices: ["Şehirde öne çıkan tarım ve hayvancılık faaliyetlerini", "Sadece iklim tiplerini", "Sadece nüfus yoğunluğunu", "Sadece sanayi kollarını"]
    },
    {
      question: `${cityName} için KPSS'de tarım ve hayvancılık sorularında neye dikkat edilir?`,
      answer: "Ayırt edici ürün ve faaliyetlere",
      choices: ["Ayırt edici ürün ve faaliyetlere", "Sadece deniz adlarına", "Sadece plaka koduna", "Sadece komşu ülkelere"]
    },
    {
      question: `${cityName} bilgi kartı hangi iki başlıkla okunmalıdır?`,
      answer: "Şehir Tarımı ve Bölge Tarımı",
      choices: ["Şehir Tarımı ve Bölge Tarımı", "Sadece İklim ve Rüzgar", "Sadece Nüfus ve Ulaşım", "Madenler ve Enerji"]
    }
  ];
}

(function enrichLivestockForKpss() {
  const livestockEmojiPatch = {
    "Marmara": {
      "Balıkesir": ["🫒", "🌻", "🐔"], "Bursa": ["🍑", "🫒", "🧀"], "Sakarya": ["🌽", "🥬", "🐔"], "Çanakkale": ["🫒", "🍅", "🐟"]
    },
    "Ege": {
      "Muğla": ["🫒", "🍊", "🐝"], "Manisa": ["🍇", "🫒", "🐔"], "İzmir": ["🫒", "🍇", "🧀"], "Afyonkarahisar": ["🌾", "🥔", "🧀"]
    },
    "Akdeniz": {
      "Burdur": ["🌹", "🌾", "🐄"], "Isparta": ["🌹", "🍎", "🐄"], "Kahramanmaraş": ["🌶️", "🌾", "🐑"], "Antalya": ["🍊", "🍌", "🐝"]
    },
    "İç Anadolu": {
      "Konya": ["🌾", "🍬", "🐑"], "Sivas": ["🌾", "🐄", "🐑"], "Kayseri": ["🌾", "🌻", "🐄"], "Ankara": ["🌾", "🌻", "🐑"], "Yozgat": ["🌾", "🌻", "🐑"]
    },
    "Karadeniz": {
      "Ordu": ["🌰", "🌽", "🐝"], "Rize": ["🍵", "🌽", "🐝"], "Artvin": ["🍵", "🌰", "🐝"], "Trabzon": ["🍵", "🌰", "🐟"], "Samsun": ["🌿", "🌽", "🐟"], "Bolu": ["🌾", "🍎", "🐔"]
    },
    "Doğu Anadolu": {
      "Erzurum": ["🌾", "🐄", "🧀"], "Kars": ["🐄", "🧀", "🌾"], "Ardahan": ["🐄", "🧀", "🌾"], "Ağrı": ["🌾", "🐄", "🐑"], "Muş": ["🌾", "🐄", "🐑"], "Van": ["🌾", "🐑", "🐄"], "Bingöl": ["🐄", "🌾", "🐝"], "Hakkari": ["🐄", "🐑", "🌾"]
    },
    "Güneydoğu": {
      "Şanlıurfa": ["☁️", "🌾", "🐑"], "Diyarbakır": ["🌾", "☁️", "🐑"], "Mardin": ["🌾", "🫘", "🐑"], "Siirt": ["🥜", "🍇", "🐑"], "Şırnak": ["🌾", "🫘", "🐑"], "Batman": ["🌾", "☁️", "🐑"]
    }
  };

  const livestockInfoPatch = {
    "Balıkesir": "🐔 Kümes hayvancılığı ve süt ürünleri öne çıkar.", "Bursa": "🧀 Süt ve süt ürünleri üretimi gelişmiştir.", "Sakarya": "🐔 Kümes hayvancılığı yapılır.", "Çanakkale": "🐟 Balıkçılık yapılır.",
    "Muğla": "🐝 Arıcılık KPSS'de öne çıkar.", "Manisa": "🐔 Kümes hayvancılığı yapılır.", "İzmir": "🧀 Süt ve süt ürünleri üretimi gelişmiştir.", "Afyonkarahisar": "🧀 Mandıracılık ve süt ürünleri öne çıkar.",
    "Burdur": "🐄 Büyükbaş hayvancılık ve süt üretimi görülür.", "Isparta": "🐄 Büyükbaş hayvancılık yapılır.", "Kahramanmaraş": "🐑 Küçükbaş hayvancılık görülür.", "Antalya": "🐝 Arıcılık yapılır.",
    "Konya": "🐑 Küçükbaş hayvancılık yaygındır.", "Sivas": "🐑 Küçükbaş hayvancılık da yapılır.", "Kayseri": "🐄 Büyükbaş hayvancılık yapılır.", "Ankara": "🐑 Küçükbaş hayvancılık görülür.", "Yozgat": "🐑 Küçükbaş hayvancılık yapılır.",
    "Ordu": "🐝 Arıcılık öne çıkar.", "Rize": "🐝 Arıcılık yapılır.", "Artvin": "🐝 Arıcılık gelişmiştir.", "Trabzon": "🐟 Balıkçılık yapılır.", "Samsun": "🐟 Balıkçılık yapılır.", "Bolu": "🐔 Kümes hayvancılığı öne çıkar.",
    "Erzurum": "🧀 Süt ürünleri ve büyükbaş hayvancılık öne çıkar.", "Kars": "🐄 Büyükbaş hayvancılık KPSS'de ayırt edicidir.", "Ardahan": "🧀 Süt ürünleri ve büyükbaş hayvancılık gelişmiştir.", "Ağrı": "🐑 Küçükbaş hayvancılık da görülür.", "Muş": "🐑 Küçükbaş hayvancılık da yapılır.", "Van": "🐑 Küçükbaş hayvancılık yaygındır.", "Bingöl": "🐝 Arıcılık ve hayvancılık yapılır.", "Hakkari": "🐑 Küçükbaş hayvancılık önemlidir.",
    "Şanlıurfa": "🐑 Küçükbaş hayvancılık yaygındır.", "Diyarbakır": "🐑 Küçükbaş hayvancılık yapılır.", "Mardin": "🐑 Küçükbaş hayvancılık görülür.", "Siirt": "🐑 Küçükbaş hayvancılık yapılır.", "Şırnak": "🐑 Küçükbaş hayvancılık önemlidir.", "Batman": "🐑 Küçükbaş hayvancılık görülür."
  };

  const regionalLivestockPatch = {
    "Marmara": "Balıkesir, Bursa ve Sakarya çevresinde kümes hayvancılığı ile süt ürünleri; Çanakkale'de balıkçılık öne çıkar.",
    "Ege": "Muğla arıcılık; Manisa kümes hayvancılığı; Afyonkarahisar ve İzmir çevresi mandıracılık-süt ürünleriyle KPSS'de hatırlanır.",
    "Akdeniz": "Göller Yöresi'nde büyükbaş hayvancılık, Toros çevresinde küçükbaş hayvancılık ve Antalya-Muğla hattında arıcılık görülür.",
    "İç Anadolu": "Bozkır alanları küçükbaş hayvancılığı destekler; Konya, Ankara, Sivas ve Yozgat çevresi bu açıdan öne çıkar.",
    "Karadeniz": "Ordu, Rize ve Artvin arıcılık; Trabzon ve Samsun balıkçılık; Bolu kümes hayvancılığıyla öne çıkar.",
    "Doğu Anadolu": "Erzurum-Kars-Ardahan hattı büyükbaş hayvancılık ve süt ürünleriyle; Van, Ağrı, Muş ve Hakkari küçükbaş hayvancılıkla öne çıkar.",
    "Güneydoğu": "Şanlıurfa, Diyarbakır, Mardin, Siirt, Şırnak ve Batman çevresinde küçükbaş hayvancılık yaygındır."
  };

  Object.keys(livestockEmojiPatch).forEach(region => {
    const productMap = agricultureProductsByRegion[region];
    if (!productMap) return;
    Object.keys(livestockEmojiPatch[region]).forEach(city => {
      productMap[city] = livestockEmojiPatch[region][city];
    });
  });

  Object.keys(agricultureInfoByRegion).forEach(region => {
    const infoMap = agricultureInfoByRegion[region];
    if (!infoMap) return;
    Object.keys(infoMap).forEach(city => {
      const extra = livestockInfoPatch[city];
      if (!extra) return;
      if (!Array.isArray(infoMap[city].products)) infoMap[city].products = [];
      if (!infoMap[city].products.includes(extra)) infoMap[city].products.push(extra);
    });
  });

  Object.keys(regionalLivestockPatch).forEach(region => {
    const textMap = agricultureRegionalTextByRegion[region];
    if (!textMap) return;
    Object.keys(textMap).forEach(zone => {
      if (!Array.isArray(textMap[zone])) return;
      if (!textMap[zone].includes(regionalLivestockPatch[region])) {
        textMap[zone] = [...textMap[zone], regionalLivestockPatch[region]];
      }
    });
  });
})();