/* METINS GAMES — site verisi (yedek / varsayılan).
 * Site açılırken önce bu veri gösterilir; ardından yönetim panelinde kaydedilen
 * güncel veri Firestore'dan okunur ve bunun yerine kullanılır. Yeni oyun ve haber eklemek için kod düzenlemek
 * gerekmez: panelde "Web Sitesi" bölümünü kullanın.
 * Google Play bağlantısını oyun gerçekten yayınlanmadan eklemeyin (playUrl: null "Çok yakında" gösterir).
 * status: 'live' yayında, 'beta' beta, 'soon' çok yakında, 'dev' geliştirme aşamasında
 */
window.SITE = {
  "email": "catalbasmetins@gmail.com",
  "youtube": "https://www.youtube.com/@metinss",
  "instagram": "https://www.instagram.com/metinscatalbas/",
  "tiktok": "https://www.tiktok.com/@metinscatalbas",
  "betaForm": "https://docs.google.com/forms/d/e/1FAIpQLSeLrBzGQjFXWQXkxqECdKO_pVXByfn0F7JLkeraVrV3p0pWPA/viewform",
  "betaGameEntry": "entry.1149375620",
  "bugForm": "https://docs.google.com/forms/d/e/1FAIpQLScSHY6TFzUMudgkXw-Ria-rglKalY4-ngtVfOJLcETPYFKX0A/viewform",
  "bugGameEntry": "entry.1820259448",
  "minTesters": 12,
  "targetTesters": 25,
  "betaDays": 14,
  "studioName": "METINS GAMES",
  "firebaseProject": "metins-admin",
  "studioArt": "assets/img/kv-studio.webp"
};
window.GAMES = [
 {
  "id": "barber-boss",
  "page": "barber-boss.html",
  "formName": "Berber Patronu / Barber Boss",
  "name": {
   "tr": "Berber Patronu",
   "en": "Barber Boss"
  },
  "altName": {
   "tr": "Barber Boss",
   "en": "Berber Patronu"
  },
  "status": "live",
  "progress": {
   "tr": "Google Play ve App Store'da yayında. iPhone için 0.4 güncellemesi yakında.",
   "en": "Out now on Google Play and the App Store. The 0.4 update for iPhone is coming soon."
  },
  "genre": {
   "tr": "Berber işletme simülasyonu",
   "en": "Barbershop management sim"
  },
  "icon": "assets/img/bb-icon.webp",
  "hero": {
   "tr": "assets/img/kv-barber-boss.webp",
   "en": "assets/img/kv-barber-boss.webp"
  },
  "tagline": {
   "tr": "Mahalle berberini büyüt, ekibini kur, Berber İmparatorluğu'na yüksel!",
   "en": "Run a tiny barbershop, hire a crew and grow it into a Barber Empire!"
  },
  "description": {
   "tr": "Tek koltuklu küçük bir mahalle berberinde işe başla. Müşterilerin saçını kes, sakalını düzelt, kasada ödemeyi al ve paraları topla. Kazandıkça yeni koltuklar, saç yıkama üniteleri, televizyon, klima ve ürün rafları aç; çalışan al, dükkânını Berber İmparatorluğu'na dönüştür. Tek parmakla oynanan, rahatlatıcı bir 3D işletme oyunu.",
   "en": "Start in a tiny one-chair neighborhood barbershop. Cut hair, trim beards, take payments at the register and collect your cash. Unlock new chairs, shampoo stations, a TV, air conditioning and product shelves, hire staff and grow your shop into a Barber Empire. A relaxing one-finger 3D management game."
  },
  "features": [
   {
    "icon": "✂️",
    "title": {
     "tr": "Berber işletme yönetimi",
     "en": "Barbershop management"
    },
    "text": {
     "tr": "9 hizmet: saç kesimi, fade, sakal, yıkama, fön, boya, cilt bakımı, damat ve VIP tıraş. 6 işletme seviyesi ve 4 şube.",
     "en": "9 services: haircut, fade, beard trim, shampoo, blow-dry, hair color, facial, wedding and VIP shave. 6 business levels and 4 branches."
    }
   },
   {
    "icon": "👥",
    "title": {
     "tr": "Müşteri ve çalışan sistemi",
     "en": "Customers and staff"
    },
    "text": {
     "tr": "Sabırlı ya da aceleci müşteriler, VIP konuklar. Çırak, kalfa, usta berber, kasiyer, temizlikçi ve şube müdürü işe al.",
     "en": "Patient or impatient customers and VIP guests. Hire an apprentice, headworker, master barber, cashier, cleaner and branch manager."
    }
   },
   {
    "icon": "🏪",
    "title": {
     "tr": "Dükkân geliştirmeleri",
     "en": "Shop upgrades"
    },
    "text": {
     "tr": "12 geliştirme: ekipman, konfor, dekorasyon ve işletme. Yeni koltuklar, yıkama ünitesi, VIP koltuk ve dükkân genişletmesi.",
     "en": "12 upgrades: equipment, comfort, decoration and business. New chairs, shampoo station, VIP chair and a shop expansion."
    }
   },
   {
    "icon": "🎁",
    "title": {
     "tr": "Her gün yeni hedef",
     "en": "Goals every day"
    },
    "text": {
     "tr": "Günlük görevler, 7 günlük giriş ödülleri, 11 başarım ve şans çarkı.",
     "en": "Daily quests, 7-day login rewards, 11 achievements and a lucky wheel."
    }
   },
   {
    "icon": "🌍",
    "title": {
     "tr": "15 dil desteği",
     "en": "15 languages"
    },
    "text": {
     "tr": "Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, Portekizce, İtalyanca, Rusça, Arapça, Çince, Japonca, Korece, Hintçe, Endonezce ve Lehçe. Telefon dili otomatik algılanır.",
     "en": "Turkish, English, German, French, Spanish, Portuguese, Italian, Russian, Arabic, Chinese, Japanese, Korean, Hindi, Indonesian and Polish. Your phone language is detected automatically."
    }
   },
   {
    "icon": "📶",
    "title": {
     "tr": "İnternetsiz oyna",
     "en": "Play offline"
    },
    "text": {
     "tr": "Oyun internet olmadan oynanır. Ödüllü reklamlar ve satın almalar tamamen isteğe bağlıdır.",
     "en": "Plays without internet. Rewarded ads and purchases are completely optional."
    }
   }
  ],
  "screenshots": {
   "tr": [
    "assets/img/st-bb-1-tr.webp",
    "assets/img/st-bb-2-tr.webp",
    "assets/img/st-bb-3-tr.webp",
    "assets/img/st-bb-4-tr.webp",
    "assets/img/st-bb-5-tr.webp",
    "assets/img/st-bb-6-tr.webp"
   ],
   "en": [
    "assets/img/st-bb-1-en.webp",
    "assets/img/st-bb-2-en.webp",
    "assets/img/st-bb-3-en.webp",
    "assets/img/st-bb-4-en.webp",
    "assets/img/st-bb-5-en.webp",
    "assets/img/st-bb-6-en.webp"
   ]
  },
  "screenshotNote": {
   "tr": "Görüntüler oyunun gerçek ekranlarıdır; tanıtım için çerçeve ve başlık eklenmiştir.",
   "en": "All screens are real in-game footage, framed for presentation."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "Android, iPhone",
     "en": "Android, iPhone"
    }
   },
   {
    "k": {
     "tr": "Fiyat",
     "en": "Price"
    },
    "v": {
     "tr": "Ücretsiz (isteğe bağlı satın almalar)",
     "en": "Free (optional purchases)"
    }
   },
   {
    "k": {
     "tr": "Sürüm",
     "en": "Version"
    },
    "v": {
     "tr": "Android 0.4 · iPhone 0.3",
     "en": "Android 0.4 · iPhone 0.3"
    }
   },
   {
    "k": {
     "tr": "Dil",
     "en": "Languages"
    },
    "v": {
     "tr": "15 dil",
     "en": "15 languages"
    }
   }
  ],
  "playUrl": "https://play.google.com/store/apps/details?id=com.metinsgames.barbertycoon",
  "appStoreUrl": "https://apps.apple.com/tr/app/barber-boss-berber-patronu/id6846544587",
  "website": null,
  "privacyUrl": "barberboss-privacy/",
  "termsUrl": "kosullar.html",
  "supportUrl": null,
  "order": 1,
  "published": true,
  "platforms": [
   "android",
   "ios"
  ],
  "cover": {
   "tr": "assets/img/kv-barber-boss-960.webp",
   "en": "assets/img/kv-barber-boss-960.webp"
  },
  "trailer": "",
  "version": "0.4",
  "requirements": {
   "tr": "Android 7.1 veya üzeri (32 ve 64 bit)\niPhone: iOS 15 veya üzeri\nOynamak için internet bağlantısı gerekmez",
   "en": "Android 7.1 or newer (32- and 64-bit)\niPhone: iOS 15 or newer\nNo internet connection required to play"
  },
  "changelog": [
   {
    "version": "0.4",
    "date": "2026-12-22",
    "text": {
     "tr": "Yeni makas, tarak, fön makinesi ve koltuklar; aletler artık elde görünüyor. Çırak çay ikram ediyor ve koltukları siliyor. Duyurular bölümü, yeni simgeler ve birçok küçük düzeltme.",
     "en": "New scissors, comb, hair dryer and chairs; tools are now visible in hand. The apprentice serves tea and wipes the seats. News section, new icons and many small fixes."
    }
   },
   {
    "version": "0.3",
    "date": "2026-12-01",
    "text": {
     "tr": "Daha fazla cihaz desteği (32 bit Android tabletler dahil), otomatik grafik kalitesi, ödüllü VIP müşteriler, şans çarkı ve ödülleri 2 kat alma seçeneği.",
     "en": "Wider device support (including 32-bit Android tablets), automatic graphics quality, rewarded VIP customers, lucky wheel and the option to double rewards."
    }
   },
   {
    "version": "0.2.0",
    "date": "2026-11-29",
    "text": {
     "tr": "15 dil desteği, Arapça sağdan sola yazım ve otomatik dil algılama. Kapalı beta hazırlığı.",
     "en": "15 languages, right-to-left Arabic and automatic language detection. Closed beta preparation."
    }
   }
  ],
  "betaOpen": false,
  "pcUrl": null,
  "apkUrl": null,
  "shotsLayout": "portrait",
  "artNote": {
   "tr": "Tanıtım görseli",
   "en": "Key art"
  }
 },
 {
  "id": "findik-zamani",
  "page": "findik-zamani.html",
  "formName": "Fındık Zamanı",
  "name": {
   "tr": "Fındık Zamanı",
   "en": "Fındık Zamanı"
  },
  "altName": null,
  "status": "dev",
  "progress": {
   "tr": "Demo sürümü tamamlandı; cihaz testleri ve çevrim içi mod testleri sürüyor.",
   "en": "Demo build completed; device and online mode testing in progress."
  },
  "genre": {
   "tr": "Fındık hasadı ve çiftlik simülasyonu",
   "en": "Hazelnut harvest and farm sim"
  },
  "icon": "assets/img/fz-icon.webp",
  "cardNote": {
   "tr": "Tanıtım görseli · oyun içi görüntüler yakında",
   "en": "Promo art · in-game screenshots coming soon"
  },
  "hero": {
   "tr": "assets/img/kv-findik-zamani.webp",
   "en": "assets/img/kv-findik-zamani.webp"
  },
  "tagline": {
   "tr": "Karadeniz'de bir yamaç köyü, dededen kalan bir fındık bahçesi ve 30 günlük hasat sezonu.",
   "en": "A hillside village on the Black Sea coast, grandpa's hazelnut garden and a 30-day harvest season."
  },
  "description": {
   "tr": "Fındığı silkele, tırmıkla topla, harmanda kurut, çuvalla ve kantarda sat. Hava durumu en büyük rakibin: yağmur gelmeden brandayı ört! Kazancınla alet, araç, yapı ve hayvan al; işçi tut, bahçeni büyüt.",
   "en": "Shake the trees, rake up the hazelnuts, dry them on the threshing floor, bag them and sell them at the scale. The weather is your biggest rival: cover the tarp before the rain! Spend your earnings on tools, vehicles, buildings and animals, hire workers and grow your garden."
  },
  "features": [
   {
    "icon": "🌰",
    "title": {
     "tr": "Fındık toplama",
     "en": "Hazelnut harvesting"
    },
    "text": {
     "tr": "Silkele, elle ya da tırmıkla topla, harmana ser, kurut, çuvalla ve kantarda sat.",
     "en": "Shake, gather by hand or rake, spread on the threshing floor, dry, bag and sell at the scale."
    }
   },
   {
    "icon": "🌦️",
    "title": {
     "tr": "Hava durumu",
     "en": "Weather"
    },
    "text": {
     "tr": "Güneş, bulut ve yağmur. Radyo tahmin eder ama bazen yanılır; branda ile fındığını koru.",
     "en": "Sun, clouds and rain. The radio forecasts — but not always correctly. Protect your crop with a tarp."
    }
   },
   {
    "icon": "🚜",
    "title": {
     "tr": "Çiftlik yönetimi",
     "en": "Farm management"
    },
    "text": {
     "tr": "Patpat, traktör, römork ve patoz. Mağaza, banka-kredi, tapu dairesi ve işçiler.",
     "en": "Two-wheel tractor, tractor, trailers and a thresher. Shop, bank loans, land registry and workers."
    }
   },
   {
    "icon": "🐄",
    "title": {
     "tr": "Hayvancılık ve üretim",
     "en": "Livestock and production"
    },
    "text": {
     "tr": "Hayvan yapıları, hayvanlar, yem ve su; hayvansal ürünler.",
     "en": "Animal buildings, animals, feed and water, and animal products."
    }
   },
   {
    "icon": "📜",
    "title": {
     "tr": "Hikâye ve görevler",
     "en": "Story and quests"
    },
    "text": {
     "tr": "Görevler, öğretici ve köy hikâyesi.",
     "en": "Quests, a tutorial and a village story."
    }
   },
   {
    "icon": "🏡",
    "title": {
     "tr": "Canlı bir Karadeniz köyü",
     "en": "A lively Black Sea village"
    },
    "text": {
     "tr": "Meydan, kıraathane, kooperatif, kantar ve harman; Karadeniz tarzı evler.",
     "en": "Village square, tea house, cooperative, scale and threshing floor with Black Sea style houses."
    }
   }
  ],
  "screenshots": {
   "tr": [
    "assets/img/st-fz-1-tr.webp",
    "assets/img/st-fz-2-tr.webp",
    "assets/img/st-fz-3-tr.webp",
    "assets/img/st-fz-4-tr.webp"
   ],
   "en": [
    "assets/img/st-fz-1-en.webp",
    "assets/img/st-fz-2-en.webp",
    "assets/img/st-fz-3-en.webp",
    "assets/img/st-fz-4-en.webp"
   ]
  },
  "screenshotNote": {
   "tr": "Görüntüler oyunun gerçek ekranlarıdır; tanıtım için çerçeve ve başlık eklenmiştir. Geliştirme sürümüdür, değişebilir.",
   "en": "All screens are real in-game footage, framed for presentation. Development build, subject to change."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "Android (planlanan)",
     "en": "Android (planned)"
    }
   },
   {
    "k": {
     "tr": "Durum",
     "en": "Status"
    },
    "v": {
     "tr": "Geliştiriliyor – demo sürümü",
     "en": "In development – demo build"
    }
   },
   {
    "k": {
     "tr": "Çok oyunculu",
     "en": "Multiplayer"
    },
    "v": {
     "tr": "Çevrim içi mod test aşamasında",
     "en": "Online mode in testing"
    }
   }
  ],
  "playUrl": null,
  "website": null,
  "privacyUrl": null,
  "termsUrl": "kosullar.html",
  "supportUrl": null,
  "order": 2,
  "published": true,
  "platforms": [
   "android"
  ],
  "cover": {
   "tr": "assets/img/kv-findik-zamani-960.webp",
   "en": "assets/img/kv-findik-zamani-960.webp"
  },
  "trailer": "",
  "version": "0.1.0",
  "requirements": {
   "tr": "Android 7.1 veya üzeri (planlanan)",
   "en": "Android 7.1 or newer (planned)"
  },
  "changelog": [
   {
    "version": "Demo",
    "date": "2026-11-23",
    "text": {
     "tr": "İlk demo sürümü: fındık döngüsü, araçlar, hayvancılık ve hikâye.",
     "en": "First demo build: hazelnut loop, vehicles, livestock and story."
    }
   }
  ],
  "betaOpen": true,
  "pcUrl": null,
  "apkUrl": null,
  "shotsLayout": "landscape",
  "artNote": {
   "tr": "Tanıtım görseli",
   "en": "Key art"
  }
 },
 {
  "id": "metins-football",
  "page": "metins-football.html",
  "formName": "METINS FOOTBALL",
  "name": {
   "tr": "METINS FOOTBALL",
   "en": "METINS FOOTBALL"
  },
  "altName": null,
  "status": "soon",
  "progress": {
   "tr": "Google Play'de yakında.",
   "en": "Coming soon to Google Play."
  },
  "genre": {
   "tr": "Kart toplama ve futbol",
   "en": "Card collecting football"
  },
  "icon": "assets/img/mf-icon.png",
  "hero": {
   "tr": "assets/img/kv-metins-football.webp",
   "en": "assets/img/kv-metins-football.webp"
  },
  "tagline": {
   "tr": "Kartları topla, takımını kur, penaltı ve frikiklerle sahaya çık.",
   "en": "Collect cards, build your team and take the pitch with penalties and free kicks."
  },
  "description": {
   "tr": "METINS FOOTBALL'da Creator İkon kartlarını paketlerden çıkar, kendi İlk 11'ini diz, penaltı ve frikik modlarında rakiplerine üstünlüğünü göster. Android için ücretsiz futbol oyunu.",
   "en": "In METINS FOOTBALL you open Creator Icon cards from packs, set up your own starting XI and prove yourself in penalty and free-kick modes. A free football game for Android."
  },
  "features": [
   {
    "icon": "🃏",
    "title": {
     "tr": "Paket aç",
     "en": "Open packs"
    },
    "text": {
     "tr": "Bronz, Gümüş, Altın, İkon ve Creator paketlerinden kart çıkar.",
     "en": "Pull cards from Bronze, Silver, Gold, Icon and Creator packs."
    }
   },
   {
    "icon": "📋",
    "title": {
     "tr": "Takım yönetimi",
     "en": "Team management"
    },
    "text": {
     "tr": "Beş farklı diziliş, yedek kulübesi ve takım gücü. İlk 11'ini istediğin gibi düzenle.",
     "en": "Five formations, a bench and team rating. Arrange your starting XI your way."
    }
   },
   {
    "icon": "🥅",
    "title": {
     "tr": "Penaltı ve frikik",
     "en": "Penalties and free kicks"
    },
    "text": {
     "tr": "Nişan al, gücünü ayarla, falso ver. Her golde altın kazan.",
     "en": "Aim, set the power, add curve. Earn gold for every goal."
    }
   },
   {
    "icon": "🏆",
    "title": {
     "tr": "Lig ve sıralama",
     "en": "League and ranking"
    },
    "text": {
     "tr": "Maç yap, puan topla, lig tablosunda yüksel.",
     "en": "Play matches, earn points and climb the league table."
    }
   },
   {
    "icon": "🤝",
    "title": {
     "tr": "Arkadaşlar",
     "en": "Friends"
    },
    "text": {
     "tr": "Arkadaş koduyla arkadaşlarını ekle, takım güçlerini karşılaştır.",
     "en": "Add friends with a friend code and compare team ratings."
    }
   },
   {
    "icon": "☁️",
    "title": {
     "tr": "Bulut kayıt",
     "en": "Cloud save"
    },
    "text": {
     "tr": "İstersen Google hesabınla giriş yap, ilerlemen telefon değişse de kaybolmasın.",
     "en": "Optionally sign in with Google so your progress survives a phone change."
    }
   }
  ],
  "screenshots": {
   "tr": [
    "assets/img/mf-card-metins.jpg",
    "assets/img/mf-card-anil.jpg",
    "assets/img/mf-card-sefer.jpg"
   ],
   "en": [
    "assets/img/mf-card-metins.jpg",
    "assets/img/mf-card-anil.jpg",
    "assets/img/mf-card-sefer.jpg"
   ]
  },
  "screenshotNote": {
   "tr": "Oyundaki Creator İkon kartlarından örnekler.",
   "en": "Examples of in-game Creator Icon cards."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "Android",
     "en": "Android"
    }
   },
   {
    "k": {
     "tr": "Fiyat",
     "en": "Price"
    },
    "v": {
     "tr": "Ücretsiz",
     "en": "Free"
    }
   },
   {
    "k": {
     "tr": "Durum",
     "en": "Status"
    },
    "v": {
     "tr": "Google Play'de yakında",
     "en": "Coming soon to Google Play"
    }
   }
  ],
  "playUrl": null,
  "website": null,
  "privacyUrl": "metins-football-gizlilik.html",
  "termsUrl": "metins-football-kosullar.html",
  "supportUrl": "metins-football-destek.html",
  "deleteUrl": "metins-football-hesap-silme.html",
  "order": 3,
  "published": true,
  "platforms": [
   "android"
  ],
  "trailer": "",
  "version": "",
  "requirements": {
   "tr": "Android 7.1 veya üzeri",
   "en": "Android 7.1 or newer"
  },
  "changelog": [],
  "betaOpen": true,
  "pcUrl": null,
  "apkUrl": null,
  "cover": {
   "tr": "assets/img/kv-metins-football-960.webp",
   "en": "assets/img/kv-metins-football-960.webp"
  },
  "shotsLayout": "portrait",
  "artNote": {
   "tr": "Tanıtım görseli",
   "en": "Key art"
  }
 },
 {
  "id": "angry-coach",
  "page": "angry-coach.html",
  "order": 4,
  "published": true,
  "formName": "ANGRY COACH",
  "name": {
   "tr": "ANGRY COACH",
   "en": "ANGRY COACH"
  },
  "altName": {
   "tr": "Teknik Direktör Simülatörü",
   "en": "Football Manager Simulator"
  },
  "status": "dev",
  "platforms": [
   "pc",
   "android"
  ],
  "progress": {
   "tr": "Geliştirme aşamasında: maç motoru, teknik direktör etkileşimleri ve kariyer modu PC'de test ediliyor.",
   "en": "In development: the match engine, coach interactions and career mode are being tested on PC."
  },
  "genre": {
   "tr": "Teknik direktör simülasyonu",
   "en": "Football coach simulator"
  },
  "icon": "assets/img/ac-icon.webp",
  "logo": "assets/img/ac-logo.webp",
  "cover": {
   "tr": "assets/img/kv-angry-coach-960.webp",
   "en": "assets/img/kv-angry-coach-960.webp"
  },
  "hero": {
   "tr": "assets/img/kv-angry-coach.webp",
   "en": "assets/img/kv-angry-coach.webp"
  },
  "tagline": {
   "tr": "Saha kenarı senin. Bağır, motive et, taktik ver; maçın kaderini değiştir!",
   "en": "The touchline is yours. Shout, motivate, change tactics and turn the match around!"
  },
  "description": {
   "tr": "ANGRY COACH'ta teknik direktörü 3D olarak saha kenarında yönetirsin. 22 futbolcu yapay zekâyla oynar; senin bağırışların, motivasyon konuşmaların, taktik ve oyuncu değişikliklerin futbolcuların psikolojisini ve maçın akışını gerçekten değiştirir. Hakemle tartış, rakip hocayla atış, tribünün tepkisini hisset.",
   "en": "In ANGRY COACH you control the head coach in 3D on the touchline. 22 players are driven by AI, and your shouting, team talks, tactics and substitutions really change the players' psychology and the flow of the match. Argue with the referee, clash with the rival coach and feel the crowd react."
  },
  "features": [
   {
    "icon": "⚽",
    "title": {
     "tr": "Gerçek zamanlı 3D maç",
     "en": "Real-time 3D matches"
    },
    "text": {
     "tr": "22 yapay zekâ futbolcu, hakem kuralları, kartlar, sakatlıklar ve akıllı maç hızlandırma (1X–8X).",
     "en": "22 AI players, referee rules, cards, injuries and smart match speed-up (1X–8X)."
    }
   },
   {
    "icon": "🧠",
    "title": {
     "tr": "Futbolcu psikolojisi",
     "en": "Player psychology"
    },
    "text": {
     "tr": "Her futbolcunun moral, motivasyon ve öfke gibi değerleri var; müdahalelerin karar verme biçimlerini değiştirir.",
     "en": "Every player has values such as morale, motivation and anger; your actions change how they make decisions."
    }
   },
   {
    "icon": "📣",
    "title": {
     "tr": "Saha kenarı müdahaleleri",
     "en": "Touchline actions"
    },
    "text": {
     "tr": "Motive et, bağır, alkışla, su şişesi fırlat; hakeme itiraz et, rakip hocayla tartış.",
     "en": "Motivate, shout, applaud, throw a water bottle; protest to the referee and argue with the rival coach."
    }
   },
   {
    "icon": "📋",
    "title": {
     "tr": "Taktik ve değişiklik",
     "en": "Tactics and substitutions"
    },
    "text": {
     "tr": "5 diziliş, pres, tempo, savunma hattı ve oyuncuya özel talimatlar; kulübeden oyuncu değişikliği.",
     "en": "5 formations, pressing, tempo, defensive line and player instructions; substitutions from the bench."
    }
   },
   {
    "icon": "🏆",
    "title": {
     "tr": "Kariyer modu",
     "en": "Career mode"
    },
    "text": {
     "tr": "3 lig, 48 özgün kulüp, transferler, yönetim güveni ve sezon sonu (PC'de test ediliyor).",
     "en": "3 leagues, 48 original clubs, transfers, board confidence and season end (being tested on PC)."
    }
   },
   {
    "icon": "🏟️",
    "title": {
     "tr": "Canlı stadyum",
     "en": "A living stadium"
    },
    "text": {
     "tr": "Tezahürat, ıslık, gol sevinci; güvenlik ve sağlık görevlileri olaylara müdahale eder.",
     "en": "Chants, whistles and goal celebrations; security and medical staff respond to events."
    }
   }
  ],
  "screenshots": {
   "tr": [
    "assets/img/st-ac-1-tr.webp",
    "assets/img/st-ac-2-tr.webp",
    "assets/img/st-ac-3-tr.webp",
    "assets/img/st-ac-4-tr.webp",
    "assets/img/st-ac-5-tr.webp",
    "assets/img/st-ac-6-tr.webp"
   ],
   "en": [
    "assets/img/st-ac-1-en.webp",
    "assets/img/st-ac-2-en.webp",
    "assets/img/st-ac-3-en.webp",
    "assets/img/st-ac-4-en.webp",
    "assets/img/st-ac-5-en.webp",
    "assets/img/st-ac-6-en.webp"
   ]
  },
  "screenshotNote": {
   "tr": "Görüntüler oyunun gerçek ekranlarıdır; tanıtım için çerçeve ve başlık eklenmiştir. Geliştirme sürümüdür, değişebilir.",
   "en": "All screens are real in-game footage, framed for presentation. Development build, subject to change."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "PC (Windows), Android",
     "en": "PC (Windows), Android"
    }
   },
   {
    "k": {
     "tr": "Sürüm",
     "en": "Version"
    },
    "v": {
     "tr": "0.1.0 – geliştirme sürümü",
     "en": "0.1.0 – development build"
    }
   },
   {
    "k": {
     "tr": "Durum",
     "en": "Status"
    },
    "v": {
     "tr": "Geliştirme aşamasında",
     "en": "In development"
    }
   }
  ],
  "trailer": "",
  "version": "0.1.0",
  "requirements": {
   "tr": "PC: Windows 10/11, 64 bit\nAndroid: 7.1 veya üzeri, 64 bit (ARM64)",
   "en": "PC: Windows 10/11, 64-bit\nAndroid: 7.1 or newer, 64-bit (ARM64)"
  },
  "changelog": [],
  "playUrl": null,
  "pcUrl": null,
  "apkUrl": null,
  "website": null,
  "privacyUrl": null,
  "termsUrl": "kosullar.html",
  "supportUrl": null,
  "betaOpen": true,
  "shotsLayout": "landscape",
  "artNote": {
   "tr": "Tanıtım görseli",
   "en": "Key art"
  }
 },
 {
  "id": "oyna-arkadas",
  "page": "oyna-arkadas.html",
  "order": 5,
  "published": true,
  "formName": "OYNA ARKADAŞ",
  "name": {
   "tr": "OYNA ARKADAŞ",
   "en": "OYNA ARKADAŞ"
  },
  "altName": null,
  "status": "dev",
  "platforms": [
   "android"
  ],
  "progress": {
   "tr": "Sürüm 0.2.0 hazırlandı; Google Play kapalı test hazırlıkları sürüyor.",
   "en": "Version 0.2.0 is ready; Google Play closed testing is being prepared."
  },
  "genre": {
   "tr": "Parti ve kelime oyunları",
   "en": "Party and word games"
  },
  "icon": "assets/img/mp-icon.webp",
  "cover": {
   "tr": "assets/img/oa-kv-960.webp",
   "en": "assets/img/oa-kv-960.webp"
  },
  "hero": {
   "tr": "assets/img/oa-kv.webp",
   "en": "assets/img/oa-kv.webp"
  },
  "tagline": {
   "tr": "7 parti oyunu tek uygulamada. Arkadaş odası kur, birlikte oyna!",
   "en": "7 party games in one app. Create a friend room and play together!"
  },
  "description": {
   "tr": "Arkadaşlarınla, ailenle ya da botlara karşı oynayabileceğin 7 klasik parti oyunu tek uygulamada: İsim Şehir, Çiz ve Bil, Amiral Battı, Bilgi Yarışması, Kelime Avı, Vampir Köylü ve Satranç. Bir arkadaş odası kur, 6 haneli kodu paylaş ve birlikte oyna.",
   "en": "Seven classic party games in one app to play with friends, family or against bots: City-Country (İsim Şehir), Draw & Guess, Battleship, Quiz, Word Hunt, Werewolf and Chess. Create a friend room, share the 6-digit code and play together."
  },
  "features": [
   {
    "icon": "🎲",
    "title": {
     "tr": "7 parti oyunu",
     "en": "7 party games"
    },
    "text": {
     "tr": "İsim Şehir, Çiz ve Bil, Amiral Battı, Bilgi Yarışması, Kelime Avı, Vampir Köylü ve Satranç.",
     "en": "City-Country, Draw & Guess, Battleship, Quiz, Word Hunt, Werewolf and Chess."
    }
   },
   {
    "icon": "🏠",
    "title": {
     "tr": "Arkadaş odası",
     "en": "Friend rooms"
    },
    "text": {
     "tr": "Oda kur, 6 haneli kodu paylaş, arkadaşlarınla aynı masada buluş.",
     "en": "Create a room, share the 6-digit code and meet your friends at the same table."
    }
   },
   {
    "icon": "🤖",
    "title": {
     "tr": "Botlara karşı",
     "en": "Play against bots"
    },
    "text": {
     "tr": "Arkadaşın yoksa da oyna: botlar her an hazır.",
     "en": "No friends online? Bots are always ready."
    }
   },
   {
    "icon": "🎙️",
    "title": {
     "tr": "Güvenli sesli sohbet",
     "en": "Safe voice chat"
    },
    "text": {
     "tr": "Arkadaş odalarında sesli sohbet; mikrofon her odada kapalı başlar, engelleme ve şikâyet seçenekleri var.",
     "en": "Voice chat in friend rooms; the mic starts muted in every room, with block and report options."
    }
   }
  ],
  "screenshots": {
   "tr": [
    "assets/img/st-oa-1-tr.webp",
    "assets/img/st-oa-2-tr.webp",
    "assets/img/st-oa-3-tr.webp",
    "assets/img/st-oa-4-tr.webp",
    "assets/img/st-oa-5-tr.webp",
    "assets/img/st-oa-6-tr.webp"
   ],
   "en": [
    "assets/img/st-oa-1-en.webp",
    "assets/img/st-oa-2-en.webp",
    "assets/img/st-oa-3-en.webp",
    "assets/img/st-oa-4-en.webp",
    "assets/img/st-oa-5-en.webp",
    "assets/img/st-oa-6-en.webp"
   ]
  },
  "screenshotNote": {
   "tr": "Görüntüler oyunun gerçek ekranlarıdır; tanıtım için çerçeve ve başlık eklenmiştir. Geliştirme sürümüdür, değişebilir.",
   "en": "All screens are real in-game footage, framed for presentation. Development build, subject to change."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "Android",
     "en": "Android"
    }
   },
   {
    "k": {
     "tr": "Fiyat",
     "en": "Price"
    },
    "v": {
     "tr": "Ücretsiz",
     "en": "Free"
    }
   },
   {
    "k": {
     "tr": "Sürüm",
     "en": "Version"
    },
    "v": {
     "tr": "0.2.0 – kapalı test hazırlığında",
     "en": "0.2.0 – preparing closed testing"
    }
   },
   {
    "k": {
     "tr": "Oyun sayısı",
     "en": "Games"
    },
    "v": {
     "tr": "7",
     "en": "7"
    }
   }
  ],
  "trailer": "",
  "version": "0.2.0",
  "requirements": {
   "tr": "Android 7.1 veya üzeri\nArkadaş odası ve sesli sohbet için internet bağlantısı",
   "en": "Android 7.1 or newer\nInternet connection for friend rooms and voice chat"
  },
  "changelog": [
   {
    "version": "0.2.0",
    "date": "2026-12-11",
    "text": {
     "tr": "Oyun sayısı 7 oldu; sesli sohbet güvenliği güçlendirildi, rastgele online eşleşme kapatıldı.",
     "en": "Now 7 games; stronger voice chat safety, random online matchmaking disabled."
    }
   }
  ],
  "playUrl": null,
  "pcUrl": null,
  "apkUrl": null,
  "website": null,
  "privacyUrl": "oyna-arkadas-gizlilik.html",
  "termsUrl": "oyna-arkadas-kosullar.html",
  "supportUrl": "oyna-arkadas-destek.html",
  "deleteUrl": "oyna-arkadas-hesap-silme.html",
  "betaOpen": true,
  "shotsLayout": "portrait"
 },
 {
  "id": "ciftlik-kasabasi",
  "page": "ciftlik-kasabasi.html",
  "order": 6,
  "published": true,
  "siteden": true,
  "field": "#a9dd72",
  "formName": "Çiftlik Kasabası",
  "name": {
   "tr": "Çiftlik Kasabası",
   "en": "Çiftlik Kasabası"
  },
  "altName": {
   "tr": "",
   "en": ""
  },
  "status": "soon",
  "platforms": [
   "android",
   "ios"
  ],
  "progress": {
   "tr": "Yakında Google Play ve App Store'da.",
   "en": "Coming soon to Google Play and the App Store."
  },
  "genre": {
   "tr": "Çiftlik oyunu",
   "en": "Farm game"
  },
  "icon": "assets/img/ck-icon.webp",
  "cover": {
   "tr": "assets/img/kv-ciftlik-kasabasi-960.webp",
   "en": "assets/img/kv-ciftlik-kasabasi-960.webp"
  },
  "hero": {
   "tr": "assets/img/kv-ciftlik-kasabasi.webp",
   "en": "assets/img/kv-ciftlik-kasabasi.webp"
  },
  "tagline": {
   "tr": "Kasabanın çiftliği sende. Ek, biç, pişir, kamyonla gönder!",
   "en": "The town's farm is yours. Plant, harvest, bake and send the truck!"
  },
  "description": {
   "tr": "Buğdayı ek, ununu öğüt, ekmeğini pişir, kamyonla gönder. Çiftliğin büyüdükçe kasaba da canlanır.",
   "en": "Plant wheat, mill flour, bake bread and send it off by truck. As your farm grows, the town comes alive."
  },
  "betaOpen": false,
  "features": [
   {
    "icon": "🚜",
    "title": {
     "tr": "Ek ve biç",
     "en": "Plant and harvest"
    },
    "text": {
     "tr": "10 tarla ürünü ve 6 meyve ağacı. Parmağını sürükle, bütün tarlayı bir kerede ek ya da biç.",
     "en": "10 crops and 6 fruit trees. Drag your finger to plant or harvest the whole field at once."
    }
   },
   {
    "icon": "🐄",
    "title": {
     "tr": "Hayvanlarına bak",
     "en": "Look after your animals"
    },
    "text": {
     "tr": "Tavuk, inek, koyun, keçi ve arı. Yemlerini sen üretirsin; onlar da yumurta, süt, yün ve bal verir.",
     "en": "Chickens, cows, sheep, goats and bees. You make their feed; they give eggs, milk, wool and honey."
    }
   },
   {
    "icon": "🏡",
    "title": {
     "tr": "Üret",
     "en": "Make goods"
    },
    "text": {
     "tr": "7 üretim binasında 25 tarif: un, ekmek, peynir, reçel, kazak ve daha fazlası.",
     "en": "25 recipes in 7 workshops: flour, bread, cheese, jam, sweaters and more."
    }
   },
   {
    "icon": "📋",
    "title": {
     "tr": "Siparişleri gönder",
     "en": "Send the orders"
    },
    "text": {
     "tr": "Kasabalının istediğini hazırla, kamyona yükle, altın ve deneyim kazan.",
     "en": "Prepare what the townspeople want, load the truck, earn coins and experience."
    }
   },
   {
    "icon": "🏪",
    "title": {
     "tr": "Tezgâhını kur",
     "en": "Set up your stall"
    },
    "text": {
     "tr": "Ürününü tezgâha koy, fiyatını sen seç. Köylüler yoldan geçerken uğrayıp alır.",
     "en": "Put your goods on the stall and pick the price. Villagers stop by and buy."
    }
   },
   {
    "icon": "🤝",
    "title": {
     "tr": "Komşuna uğra",
     "en": "Visit the neighbours"
    },
    "text": {
     "tr": "Köydeki karakterlerin çiftliklerini gez, tarlalarını sula, ödülünü al.",
     "en": "Walk around the villagers' farms, water their fields and get a reward."
    }
   }
  ],
  "screenshots": [
   "assets/img/st-ck-1.webp",
   "assets/img/st-ck-2.webp",
   "assets/img/st-ck-3.webp",
   "assets/img/st-ck-4.webp",
   "assets/img/st-ck-5.webp",
   "assets/img/st-ck-6.webp",
   "assets/img/st-ck-7.webp"
  ],
  "screenshotNote": {
   "tr": "Görüntüler oyunun gerçek ekranlarıdır; tanıtım için çerçeve ve başlık eklenmiştir.",
   "en": "All screens are real in-game footage, framed for presentation."
  },
  "facts": [
   {
    "k": {
     "tr": "Platform",
     "en": "Platform"
    },
    "v": {
     "tr": "Android ve iPhone",
     "en": "Android and iPhone"
    }
   },
   {
    "k": {
     "tr": "Fiyat",
     "en": "Price"
    },
    "v": {
     "tr": "Ücretsiz (isteğe bağlı satın almalar)",
     "en": "Free (optional purchases)"
    }
   },
   {
    "k": {
     "tr": "Reklam",
     "en": "Ads"
    },
    "v": {
     "tr": "Yalnızca istersen izlersin",
     "en": "Only if you choose to watch"
    }
   },
   {
    "k": {
     "tr": "Dil",
     "en": "Languages"
    },
    "v": {
     "tr": "10 dil",
     "en": "10 languages"
    }
   },
   {
    "k": {
     "tr": "Seviye",
     "en": "Levels"
    },
    "v": {
     "tr": "50",
     "en": "50"
    }
   }
  ],
  "requirements": {
   "tr": "Android 7.1 veya üzeri\niPhone: iOS 15 veya üzeri",
   "en": "Android 7.1 or newer\niPhone: iOS 15 or newer"
  },
  "privacyUrl": "ciftlik-kasabasi-gizlilik.html",
  "termsUrl": "ciftlik-kasabasi-kosullar.html"
 }
];
window.NEWS = [
 {
  "id": "n0",
  "date": "2026-12-12",
  "game": null,
  "title": {
   "tr": "Yeni METINS GAMES sitesi yayında",
   "en": "The new METINS GAMES website is live"
  },
  "text": {
   "tr": "Sitemiz yenilendi: ANGRY COACH ve OYNA ARKADAŞ oyunlarımız da artık burada. Her oyunun kendi tanıtım sayfası, sürüm bilgileri ve beta başvurusu var.",
   "en": "Our website has been redesigned: ANGRY COACH and OYNA ARKADAŞ are now here too. Every game has its own page, version info and beta sign-up."
  },
  "image": null
 },
 {
  "id": "n-bb03",
  "date": "2026-12-01",
  "game": "barber-boss",
  "title": {
   "tr": "Berber Patronu 0.3 hazır: daha fazla cihaz, yeni ödüller",
   "en": "Barber Boss 0.3 is ready: more devices, new rewards"
  },
  "text": {
   "tr": "0.3 sürümü artık 32 bit Android tabletlerde de çalışıyor ve grafik kalitesini cihaza göre otomatik ayarlıyor. Ödüllü VIP müşteriler, şans çarkı ve ödülleri 2 kat alma seçeneği eklendi. Kapalı beta için hazırlanıyor.",
   "en": "Version 0.3 now runs on 32-bit Android tablets too and adjusts graphics quality to your device automatically. Rewarded VIP customers, a lucky wheel and the option to double rewards have been added. Preparing for closed beta."
  },
  "image": "assets/img/bb-tr-2.webp",
  "published": true
 },
 {
  "id": "n2",
  "date": "2026-11-29",
  "game": null,
  "title": {
   "tr": "METINS GAME STUDIO sitesi yayında",
   "en": "The METINS GAME STUDIO website is live"
  },
  "text": {
   "tr": "Tüm oyunlarımız, ortak beta katılım formu ve hata bildirme sistemi artık tek adreste.",
   "en": "All our games, a shared beta sign-up and a bug report system — now in one place."
  },
  "image": "assets/img/brand-logo-960.webp"
 },
 {
  "id": "n1",
  "date": "2026-11-29",
  "game": "barber-boss",
  "title": {
   "tr": "Berber Patronu 0.2.0: 15 dil ve kapalı beta hazırlığı",
   "en": "Barber Boss 0.2.0: 15 languages and closed beta preparation"
  },
  "text": {
   "tr": "Oyun 15 dile çevrildi, Arapça sağdan sola yazım ve otomatik dil algılama eklendi. Google Play kapalı beta testi için test kullanıcıları aranıyor.",
   "en": "The game now speaks 15 languages, with right-to-left Arabic and automatic language detection. We are looking for testers for the Google Play closed beta."
  },
  "image": null
 },
 {
  "id": "n3",
  "date": "2026-11-23",
  "game": "findik-zamani",
  "title": {
   "tr": "Fındık Zamanı demo sürümü tamamlandı",
   "en": "Fındık Zamanı demo build completed"
  },
  "text": {
   "tr": "Fındık döngüsü, araçlar, hayvancılık ve hikâye ilk demo sürümünde. Cihaz testleri devam ediyor.",
   "en": "The hazelnut loop, vehicles, livestock and story are in the first demo build. Device testing continues."
  },
  "image": "assets/img/fz-3.webp"
 }
];
window.UPDATES = window.NEWS;
