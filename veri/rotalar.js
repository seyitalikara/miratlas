/* =====================================================================
   MİRATLAS — TEMATİK ROTALAR
   Her rota, kişi id'lerinin gezi sırasına göre dizilmiş listesidir.
   sirala:true ise uygulama durakları kendisi en kısa sıraya koyar;
   false ise tarihî / anlatı sırası korunur.
   ulasim: "yaya" | "arac" — varsayılan ulaşım türü
   gun: önerilen gün sayısı
   ===================================================================== */
window.MIRATLAS_ROTALAR = [
{id:"osmanli-kurulus",ad:"Osmanlı'nın kuruluş yolu",bolge:"Marmara",gun:2,ulasim:"arac",sirala:false,
 aciklama:"Söğüt'teki Ertuğrul Gazi'den Bilecik'te Şeyh Edebali'ye, oradan ilk başkent Bursa'daki padişah türbelerine uzanan, beyliğin devlete dönüşümünü izleyen rota.",
 duraklar:["ertugrul-gazi","seyh-edebali","osman-gazi","orhan-gazi","emir-sultan","yildirim","celebi-mehmed","murad-ii","cem-sultan","murad-i"]},

{id:"istanbul-padisahlar",ad:"İstanbul: padişah türbeleri",bolge:"Marmara",gun:1,ulasim:"yaya",sirala:true,
 aciklama:"Tarihî Yarımada'da yürüyerek gezilebilen padişah türbeleri: Fatih'ten Süleymaniye'ye, Divanyolu'ndan Sultanahmet'e.",
 duraklar:["yavuz","fatih","kanuni","ii-bayezid","ii-mahmud","ii-abdulhamid","i-ahmed"]},

{id:"istanbul-alimler",ad:"İstanbul: âlimler, sanatkârlar ve evliyalar",bolge:"Marmara",gun:1,ulasim:"yaya",sirala:true,
 aciklama:"Mimar Sinan, Fuat Sezgin, Şeyh Vefa, Merkez ve Sünbül Efendi gibi isimlerle Suriçi'nin ilim ve tasavvuf hafızası.",
 duraklar:["sinan","fuat-sezgin","seyh-vefa","ziya-gokalp","sunbul-efendi","merkez-efendi","gazi-osman-pasa"]},

{id:"eyup-halic",ad:"Eyüp ve Haliç kıyısı",bolge:"Marmara",gun:1,ulasim:"yaya",sirala:true,
 aciklama:"Eyüp Sultan Türbesi çevresinde sahabe, âlim ve devlet adamlarının kabirleri; Edirnekapı Şehitliği ile birlikte.",
 duraklar:["eyup-sultan","ali-kuscu","sokullu","necip-fazil","mehmet-akif"]},

{id:"bogaz-edebiyat",ad:"Boğaz'da şairler ve denizciler",bolge:"Marmara",gun:1,ulasim:"arac",sirala:false,
 aciklama:"Tophane'den Beşiktaş'a denizcilerin türbeleri, Rumelihisarı Aşiyan'da Cumhuriyet edebiyatının büyükleri ve Galata Mevlevîhânesi.",
 duraklar:["seyh-galib","kilic-ali","barbaros","yahya-efendi","yahya-kemal","tevfik-fikret","tanpinar","orhan-veli"]},

{id:"uskudar",ad:"Üsküdar ve Anadolu yakası",bolge:"Marmara",gun:1,ulasim:"arac",sirala:true,
 aciklama:"Aziz Mahmud Hüdâyî Külliyesi, Karacaahmet'te Şeyh Hamdullah, Merdivenköy'de Neyzen Tevfik ve Kanlıca'da Barış Manço.",
 duraklar:["hudayi","hamdullah","neyzen-tevfik","baris-manco"]},

{id:"selcuklu-baskentleri",ad:"Selçuklu başkentleri: Konya – Kayseri – Sivas",bolge:"İç Anadolu",gun:3,ulasim:"arac",sirala:false,
 aciklama:"Anadolu Selçuklu Devleti'nin başkenti Konya'dan Kayseri'deki kümbetlere ve Sivas'taki darüşşifaya uzanan, Selçuklu mimarisinin en yoğun hattı.",
 duraklar:["keykubad","mevlana","sems","konevi","seyyid-burhaneddin","mahperi-hatun","keykavus-i","kadi-burhaneddin"]},

{id:"gonul-erenleri",ad:"Anadolu gönül erenleri",bolge:"İç Anadolu",gun:4,ulasim:"arac",sirala:false,
 aciklama:"Konya'dan Akşehir'e, oradan Seyitgazi, Sarıköy (Yunus Emre), Ankara, Kırşehir ve Hacıbektaş'a: Anadolu'nun tasavvuf ve halk kültürü hafızası.",
 duraklar:["mevlana","nasreddin-hoca","battal-gazi","yunus-emre","haci-bayram","ahi-evran","asik-pasa","haci-bektas"]},

{id:"bayramiyye",ad:"Bayramiyye silsilesi: Darende'den İstanbul'a",bolge:"Türkiye geneli",gun:4,ulasim:"arac",sirala:false,
 aciklama:"Somuncu Baba'dan Hacı Bayram-ı Velî'ye, Akşemseddin'e ve onun tespit ettiği Eyüp Sultan kabrine uzanan şeyh–mürit zinciri.",
 duraklar:["somuncu-baba","haci-bayram","aksemseddin","eyup-sultan"]},

{id:"cumhuriyet",ad:"Cumhuriyet'in izinde",bolge:"Türkiye geneli",gun:3,ulasim:"arac",sirala:false,
 aciklama:"Anıtkabir'den İzmir Karşıyaka'daki Zübeyde Hanım Anıt Mezarı'na, Havran'da Seyit Onbaşı'ya ve Edirnekapı'da İstiklal Marşı şairine.",
 duraklar:["ataturk","inonu","zubeyde-hanim","seyit-onbasi","mehmet-akif"]},

{id:"canakkale-gelibolu",ad:"Gelibolu Yarımadası",bolge:"Marmara",gun:1,ulasim:"arac",sirala:false,
 aciklama:"Gelibolu'da Piri Reis Müzesi ve Bolayır'da Rumeli'ye geçişin komutanı Süleyman Paşa ile vatan şairi Namık Kemal.",
 duraklar:["piri-reis","suleyman-pasa","namik-kemal"]},

{id:"karadeniz",ad:"Batı Karadeniz ve Bolu",bolge:"Karadeniz",gun:2,ulasim:"arac",sirala:false,
 aciklama:"Göynük'te Fatih'in hocası Akşemseddin ve Kastamonu'da Şeyh Şaban-ı Veli.",
 duraklar:["aksemseddin","seyh-saban"]},

{id:"dogu-anadolu",ad:"Doğu Anadolu: Erzurum'dan Ahlat ve Doğubayazıt'a",bolge:"Doğu Anadolu",gun:3,ulasim:"arac",sirala:false,
 aciklama:"Erzurum'da Saltuklu kümbetleri ve Nene Hatun; Doğubayazıt'ta Ahmed-i Hânî; Ahlat'ta Emir Bayındır Kümbeti ve Selçuklu Meydan Mezarlığı; Tillo'da güneş ışığı düzenekli türbe.",
 duraklar:["emir-saltuk","nene-hatun","ahmed-i-hani","emir-bayindir","fakirullah","ibrahim-hakki"]}
];
