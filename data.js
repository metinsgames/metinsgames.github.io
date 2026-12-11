/* METINS GAME STUDIO — site data.
 * Adding a new game: add one object to GAMES (copy an existing one), add its images, and copy one of the
 * game pages (e.g. barber-boss.html) as <id>.html changing only data-game="<id>".
 * Never put a Google Play link here before the game is really published (playUrl: null shows "coming soon").
 */
window.SITE = {
  email: 'catalbas123@gmail.com',
  youtube: 'https://www.youtube.com/@metinss',   // checked 2026-12-11: channel exists
  instagram: 'https://www.instagram.com/metinscatalbas/',   // given by the owner 2026-12-11
  tiktok: 'https://www.tiktok.com/@metinscatalbas',          // given by the owner 2026-12-11
  betaForm: 'https://docs.google.com/forms/d/e/1FAIpQLSeLrBzGQjFXWQXkxqECdKO_pVXByfn0F7JLkeraVrV3p0pWPA/viewform',
  betaGameEntry: 'entry.1149375620',
  bugForm: 'https://docs.google.com/forms/d/e/1FAIpQLScSHY6TFzUMudgkXw-Ria-rglKalY4-ngtVfOJLcETPYFKX0A/viewform',
  bugGameEntry: 'entry.1820259448',
  minTesters: 12,
  targetTesters: 25,
  betaDays: 14
};

/* status: 'beta' = beta preparation, 'soon' = coming to Google Play, 'dev' = in development, 'live' = published */
window.GAMES = [
  {
    id: 'barber-boss',
    page: 'barber-boss.html',
    formName: 'Berber Patronu / Barber Boss',
    name: { tr: 'Berber Patronu', en: 'Barber Boss' },
    altName: { tr: 'Barber Boss', en: 'Berber Patronu' },
    status: 'beta',
    progress: { tr: 'Sürüm 0.2.0 hazır; Google Play kapalı beta testi için test kullanıcıları aranıyor.', en: 'Version 0.2.0 is ready; looking for testers for the Google Play closed beta.' },
    genre: { tr: 'Berber işletme simülasyonu', en: 'Barbershop management sim' },
    icon: 'bb-icon.png',
    card: { tr: 'bb-card-tr.jpg', en: 'bb-card-en.jpg' },   // gameplay area cropped from the store feature graphic
    hero: { tr: 'bb-card-tr.jpg', en: 'bb-card-en.jpg' },
    tagline: {
      tr: 'Mahalle berberini büyüt, ekibini kur, Berber İmparatorluğu\'na yüksel!',
      en: 'Run a tiny barbershop, hire a crew and grow it into a Barber Empire!'
    },
    description: {
      tr: 'Tek koltuklu küçük bir mahalle berberinde işe başla. Müşterilerin saçını kes, sakalını düzelt, kasada ödemeyi al ve paraları topla. Kazandıkça yeni koltuklar, saç yıkama üniteleri, televizyon, klima ve ürün rafları aç; çalışan al, dükkânını Berber İmparatorluğu\'na dönüştür. Tek parmakla oynanan, rahatlatıcı bir 3D işletme oyunu.',
      en: 'Start in a tiny one-chair neighborhood barbershop. Cut hair, trim beards, take payments at the register and collect your cash. Unlock new chairs, shampoo stations, a TV, air conditioning and product shelves, hire staff and grow your shop into a Barber Empire. A relaxing one-finger 3D management game.'
    },
    features: [
      { icon: '✂️', title: { tr: 'Berber işletme yönetimi', en: 'Barbershop management' },
        text: { tr: '9 hizmet: saç kesimi, fade, sakal, yıkama, fön, boya, cilt bakımı, damat ve VIP tıraş. 6 işletme seviyesi ve 4 şube.', en: '9 services: haircut, fade, beard trim, shampoo, blow-dry, hair color, facial, wedding and VIP shave. 6 business levels and 4 branches.' } },
      { icon: '👥', title: { tr: 'Müşteri ve çalışan sistemi', en: 'Customers and staff' },
        text: { tr: 'Sabırlı ya da aceleci müşteriler, VIP konuklar. Çırak, kalfa, usta berber, kasiyer, temizlikçi ve şube müdürü işe al.', en: 'Patient or impatient customers and VIP guests. Hire an apprentice, headworker, master barber, cashier, cleaner and branch manager.' } },
      { icon: '🏪', title: { tr: 'Dükkân geliştirmeleri', en: 'Shop upgrades' },
        text: { tr: '12 geliştirme: ekipman, konfor, dekorasyon ve işletme. Yeni koltuklar, yıkama ünitesi, VIP koltuk ve dükkân genişletmesi.', en: '12 upgrades: equipment, comfort, decoration and business. New chairs, shampoo station, VIP chair and a shop expansion.' } },
      { icon: '🎁', title: { tr: 'Her gün yeni hedef', en: 'Goals every day' },
        text: { tr: 'Günlük görevler, 7 günlük giriş ödülleri, 11 başarım ve çevrim dışı kazanç.', en: 'Daily quests, 7-day login rewards, 11 achievements and offline earnings.' } },
      { icon: '🌍', title: { tr: '15 dil desteği', en: '15 languages' },
        text: { tr: 'Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, Portekizce, İtalyanca, Rusça, Arapça, Çince, Japonca, Korece, Hintçe, Endonezce ve Lehçe. Telefon dili otomatik algılanır.', en: 'Turkish, English, German, French, Spanish, Portuguese, Italian, Russian, Arabic, Chinese, Japanese, Korean, Hindi, Indonesian and Polish. Your phone language is detected automatically.' } },
      { icon: '📶', title: { tr: 'İnternetsiz oyna', en: 'Play offline' },
        text: { tr: 'Oyun internet olmadan oynanır. Ödüllü reklamlar ve satın almalar tamamen isteğe bağlıdır.', en: 'Plays without internet. Rewarded ads and purchases are completely optional.' } }
    ],
    screenshots: {
      tr: ['bb-tr-1.jpg', 'bb-tr-2.jpg', 'bb-tr-3.jpg', 'bb-tr-4.jpg', 'bb-tr-5.jpg', 'bb-tr-6.jpg', 'bb-tr-7.jpg'],
      en: ['bb-en-1.jpg', 'bb-en-2.jpg', 'bb-en-3.jpg', 'bb-en-4.jpg', 'bb-en-5.jpg', 'bb-en-6.jpg', 'bb-en-7.jpg']
    },
    screenshotNote: null,
    facts: [
      { k: { tr: 'Platform', en: 'Platform' }, v: { tr: 'Android', en: 'Android' } },
      { k: { tr: 'Fiyat', en: 'Price' }, v: { tr: 'Ücretsiz (isteğe bağlı satın almalar)', en: 'Free (optional purchases)' } },
      { k: { tr: 'Sürüm', en: 'Version' }, v: { tr: '0.2.0 – kapalı beta hazırlığında', en: '0.2.0 – preparing closed beta' } },
      { k: { tr: 'Dil', en: 'Languages' }, v: { tr: '15 dil', en: '15 languages' } }
    ],
    playUrl: null,
    website: null,
    privacyUrl: 'barberboss-privacy/',   // moved into the main site (same text as the Google Play beta policy)
    termsUrl: 'kosullar.html',
    supportUrl: null
  },
  {
    id: 'metins-football',
    page: 'metins-football.html',
    formName: 'METINS FOOTBALL',
    name: { tr: 'METINS FOOTBALL', en: 'METINS FOOTBALL' },
    altName: null,
    status: 'soon',
    progress: { tr: 'Google Play\'de yakında. Mevcut sitesi yayında.', en: 'Coming soon to Google Play. Its website is already live.' },
    genre: { tr: 'Kart toplama ve futbol', en: 'Card collecting football' },
    icon: 'https://metins.web.app/football/assets/icon.png',
    card: { tr: 'https://metins.web.app/football/assets/shot-store.jpg', en: 'https://metins.web.app/football/assets/shot-store.jpg' },
    hero: { tr: 'https://metins.web.app/football/assets/shot-store.jpg', en: 'https://metins.web.app/football/assets/shot-store.jpg' },
    tagline: {
      tr: 'Kartları topla, takımını kur, penaltı ve frikiklerle sahaya çık.',
      en: 'Collect cards, build your team and take the pitch with penalties and free kicks.'
    },
    description: {
      tr: 'METINS FOOTBALL\'da Creator İkon kartlarını paketlerden çıkar, kendi İlk 11\'ini diz, penaltı ve frikik modlarında rakiplerine üstünlüğünü göster. Android için ücretsiz futbol oyunu.',
      en: 'In METINS FOOTBALL you open Creator Icon cards from packs, set up your own starting XI and prove yourself in penalty and free-kick modes. A free football game for Android.'
    },
    features: [
      { icon: '🃏', title: { tr: 'Paket aç', en: 'Open packs' },
        text: { tr: 'Bronz, Gümüş, Altın, İkon ve Creator paketlerinden kart çıkar.', en: 'Pull cards from Bronze, Silver, Gold, Icon and Creator packs.' } },
      { icon: '📋', title: { tr: 'Takım yönetimi', en: 'Team management' },
        text: { tr: 'Beş farklı diziliş, yedek kulübesi ve takım gücü. İlk 11\'ini istediğin gibi düzenle.', en: 'Five formations, a bench and team rating. Arrange your starting XI your way.' } },
      { icon: '🥅', title: { tr: 'Penaltı ve frikik', en: 'Penalties and free kicks' },
        text: { tr: 'Nişan al, gücünü ayarla, falso ver. Her golde altın kazan.', en: 'Aim, set the power, add curve. Earn gold for every goal.' } },
      { icon: '🏆', title: { tr: 'Lig ve sıralama', en: 'League and ranking' },
        text: { tr: 'Maç yap, puan topla, lig tablosunda yüksel.', en: 'Play matches, earn points and climb the league table.' } },
      { icon: '🤝', title: { tr: 'Arkadaşlar', en: 'Friends' },
        text: { tr: 'Arkadaş koduyla arkadaşlarını ekle, takım güçlerini karşılaştır.', en: 'Add friends with a friend code and compare team ratings.' } },
      { icon: '☁️', title: { tr: 'Bulut kayıt', en: 'Cloud save' },
        text: { tr: 'İstersen Google hesabınla giriş yap, ilerlemen telefon değişse de kaybolmasın.', en: 'Optionally sign in with Google so your progress survives a phone change.' } }
    ],
    screenshots: {
      tr: ['https://metins.web.app/football/assets/card-metins.jpg', 'https://metins.web.app/football/assets/card-anil.jpg', 'https://metins.web.app/football/assets/card-sefer.jpg', 'https://metins.web.app/football/assets/card-aksel.jpg', 'https://metins.web.app/football/assets/card-elvos.jpg'],
      en: ['https://metins.web.app/football/assets/card-metins.jpg', 'https://metins.web.app/football/assets/card-anil.jpg', 'https://metins.web.app/football/assets/card-sefer.jpg', 'https://metins.web.app/football/assets/card-aksel.jpg', 'https://metins.web.app/football/assets/card-elvos.jpg']
    },
    screenshotNote: { tr: 'Oyundaki Creator İkon kartlarından örnekler (görseller oyunun mevcut sitesinden).', en: 'Examples of in-game Creator Icon cards (images from the game\'s existing website).' },
    facts: [
      { k: { tr: 'Platform', en: 'Platform' }, v: { tr: 'Android', en: 'Android' } },
      { k: { tr: 'Fiyat', en: 'Price' }, v: { tr: 'Ücretsiz', en: 'Free' } },
      { k: { tr: 'Durum', en: 'Status' }, v: { tr: 'Google Play\'de yakında', en: 'Coming soon to Google Play' } }
    ],
    playUrl: null,
    website: 'https://metins.web.app/football/',
    privacyUrl: 'https://metins.web.app/football/privacy.html',
    termsUrl: 'https://metins.web.app/football/terms.html',
    supportUrl: 'https://metins.web.app/football/support.html',
    deleteUrl: 'https://metins.web.app/football/delete-account.html'
  },
  {
    id: 'findik-zamani',
    page: 'findik-zamani.html',
    formName: 'Fındık Zamanı',
    name: { tr: 'Fındık Zamanı', en: 'Fındık Zamanı' },
    altName: null,
    status: 'dev',
    progress: { tr: 'Demo sürümü tamamlandı; cihaz testleri ve çevrim içi mod testleri sürüyor.', en: 'Demo build completed; device and online mode testing in progress.' },
    genre: { tr: 'Fındık hasadı ve çiftlik simülasyonu', en: 'Hazelnut harvest and farm sim' },
    icon: 'fz-icon.jpg',
    card: { tr: 'fz-art.jpg', en: 'fz-art.jpg' },
    cardNote: { tr: 'Tanıtım görseli · oyun içi görüntüler yakında', en: 'Promo art · in-game screenshots coming soon' },
    hero: { tr: 'fz-art.jpg', en: 'fz-art.jpg' },
    tagline: {
      tr: 'Karadeniz\'de bir yamaç köyü, dededen kalan bir fındık bahçesi ve 30 günlük hasat sezonu.',
      en: 'A hillside village on the Black Sea coast, grandpa\'s hazelnut garden and a 30-day harvest season.'
    },
    description: {
      tr: 'Fındığı silkele, tırmıkla topla, harmanda kurut, çuvalla ve kantarda sat. Hava durumu en büyük rakibin: yağmur gelmeden brandayı ört! Kazancınla alet, araç, yapı ve hayvan al; işçi tut, bahçeni büyüt.',
      en: 'Shake the trees, rake up the hazelnuts, dry them on the threshing floor, bag them and sell them at the scale. The weather is your biggest rival: cover the tarp before the rain! Spend your earnings on tools, vehicles, buildings and animals, hire workers and grow your garden.'
    },
    features: [
      { icon: '🌰', title: { tr: 'Fındık toplama', en: 'Hazelnut harvesting' },
        text: { tr: 'Silkele, elle ya da tırmıkla topla, harmana ser, kurut, çuvalla ve kantarda sat.', en: 'Shake, gather by hand or rake, spread on the threshing floor, dry, bag and sell at the scale.' } },
      { icon: '🌦️', title: { tr: 'Hava durumu', en: 'Weather' },
        text: { tr: 'Güneş, bulut ve yağmur. Radyo tahmin eder ama bazen yanılır; branda ile fındığını koru.', en: 'Sun, clouds and rain. The radio forecasts — but not always correctly. Protect your crop with a tarp.' } },
      { icon: '🚜', title: { tr: 'Çiftlik yönetimi', en: 'Farm management' },
        text: { tr: 'Patpat, traktör, römork ve patoz. Mağaza, banka-kredi, tapu dairesi ve işçiler.', en: 'Two-wheel tractor, tractor, trailers and a thresher. Shop, bank loans, land registry and workers.' } },
      { icon: '🐄', title: { tr: 'Hayvancılık ve üretim', en: 'Livestock and production' },
        text: { tr: 'Hayvan yapıları, hayvanlar, yem ve su; hayvansal ürünler.', en: 'Animal buildings, animals, feed and water, and animal products.' } },
      { icon: '📜', title: { tr: 'Hikâye ve görevler', en: 'Story and quests' },
        text: { tr: 'Görevler, öğretici ve köy hikâyesi.', en: 'Quests, a tutorial and a village story.' } },
      { icon: '🏡', title: { tr: 'Canlı bir Karadeniz köyü', en: 'A lively Black Sea village' },
        text: { tr: 'Meydan, kıraathane, kooperatif, kantar ve harman; Karadeniz tarzı evler.', en: 'Village square, tea house, cooperative, scale and threshing floor with Black Sea style houses.' } }
    ],
    screenshots: { tr: [], en: [] },
    screenshotNote: { tr: 'Oyun ekran görüntüleri yakında eklenecek. Yukarıdaki görsel stüdyo tanıtım sanatıdır, oyun içi görüntü değildir.', en: 'In-game screenshots coming soon. The image above is studio promo art, not an in-game screenshot.' },
    facts: [
      { k: { tr: 'Platform', en: 'Platform' }, v: { tr: 'Android (planlanan)', en: 'Android (planned)' } },
      { k: { tr: 'Durum', en: 'Status' }, v: { tr: 'Geliştiriliyor – demo sürümü', en: 'In development – demo build' } },
      { k: { tr: 'Çok oyunculu', en: 'Multiplayer' }, v: { tr: 'Çevrim içi mod test aşamasında', en: 'Online mode in testing' } }
    ],
    playUrl: null,
    website: null,
    privacyUrl: null,
    termsUrl: 'kosullar.html',
    supportUrl: null
  }
];

/* Latest updates — newest first. Only real, dated events. */
window.UPDATES = [
  { date: '2026-11-29', game: 'barber-boss',
    title: { tr: 'Berber Patronu 0.2.0: 15 dil ve kapalı beta hazırlığı', en: 'Barber Boss 0.2.0: 15 languages and closed beta preparation' },
    text: { tr: 'Oyun 15 dile çevrildi, Arapça sağdan sola yazım ve otomatik dil algılama eklendi. Google Play kapalı beta testi için test kullanıcıları aranıyor.', en: 'The game now speaks 15 languages, with right-to-left Arabic and automatic language detection. We are looking for testers for the Google Play closed beta.' } },
  { date: '2026-11-29', game: null,
    title: { tr: 'METINS GAME STUDIO sitesi yayında', en: 'The METINS GAME STUDIO website is live' },
    text: { tr: 'Tüm oyunlarımız, ortak beta katılım formu ve hata bildirme sistemi artık tek adreste.', en: 'All our games, a shared beta sign-up and a bug report system — now in one place.' } },
  { date: '2026-11-23', game: 'findik-zamani',
    title: { tr: 'Fındık Zamanı demo sürümü tamamlandı', en: 'Fındık Zamanı demo build completed' },
    text: { tr: 'Fındık döngüsü, araçlar, hayvancılık ve hikâye ilk demo sürümünde. Cihaz testleri devam ediyor.', en: 'The hazelnut loop, vehicles, livestock and story are in the first demo build. Device testing continues.' } }
];
