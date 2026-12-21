// HİKÂYE: Atahan'ın konuşmaları. Yazıları tırnakların (` `) arasında değiştirebilirsin.
// metin: Atahan'ın sözleri (uzunsa kendiliğinden sayfalara bölünür)
// yuz: 'uzgun' yazılırsa üzgün resim çıkar, yazılmazsa gülen resim
// secenekler: [düğme yazısı, gidilecek bölüm, (varsa) gösterilecek çiçek]
// git: seçenek yoksa sıradaki bölüm
// sonra: konuşma burada biter; karaktere yeniden basılınca bu bölümden sürer
const cicekler = [['🌸 Şakayık', '7a', 'Şakayık'], ['🌼 Papatya', '7a', 'Papatya'], ['💜 Orkide', '7a', 'Orkide'], ['🤍 Lilyum', '7a', 'Lilyum'], ['🌷 Nergis', '7a', 'Nergis']];
const sir = ["🦊 Atahan'ın bir sırrı var gibi görünüyor, onun sırrını öğrenmeyi dene.", '13'];

const hikaye = {
  // SAHNE 1 — Karşılaşma
  '1': { metin: `Aaa, Hatice! Selammm. 😂
Sen de mi buradaydın?
Ne yapıyorsun bakalım, bugün nasılsın?`,
    secenekler: [['😊 İyiyim, sen nasılsın?', '2A'], ['🥺 Biraz mutsuzum.', '2B']] },

  // SAHNE 2A — İyiyim
  '2A': { metin: `Ooo, güzel güzel. Sevindim valla.
Ben de iyiyim, burada takılıyorum işte. Biraz da seninle karşılaşmayı bekliyordum diyelim. Hahaha.
Bugün neler yaptın peki? Yine bir sürü işle mi uğraştın?`,
    secenekler: [['Biraz ders çalıştım.', '2A-ders'], ['Pek bir şey yapmadım.', '2A-hic'], ['Sen ne yapıyorsun burada?', '2A-sen']] },
  '2A-ders': { metin: `Yine mi ders yaaa. 😂
Şaka şaka, kolay gelsin. Arada mola vermeyi de unutma ama.`, git: '3' },
  '2A-hic': { metin: `O da lazım bazen. Her gün bir şeyler yapmak zorunda değiliz sonuçta.`, git: '3' },
  '2A-sen': { metin: `Ben mi? Belli değil mi, parkın en güzel yerini kapmışım. Hahaha.
Aslında sana göstermek istediğim bir şey var.`, git: '3' },

  // SAHNE 2B — Mutsuzum
  '2B': { yuz: 'uzgun', metin: `Aaa, ne oldu? 🥺
Bir şey mi var?`,
    secenekler: [['Biraz kafam dolu.', '2B-dolu'], ['Bilmiyorum, sadece iyi hissetmiyorum.', '2B-iyidegil'], ['Anlatmak istemiyorum.', '2B-anlatmak']] },
  '2B-dolu': { yuz: 'uzgun', metin: `Anladım...
İstersen anlatabilirsin bu arada. Dinlerim.
Ama hemen anlatmak zorunda da değilsin, yanlış anlama. 😂`, git: '2B-ortak' },
  '2B-iyidegil': { yuz: 'uzgun', metin: `Oluyor öyle ya.
Bazen ortada tek bir sebep bile olmuyor. İnsan sadece iyi hissetmiyor.
Bugün kendini biraz fazla yorma olur mu?`, git: '2B-ortak' },
  '2B-anlatmak': { yuz: 'uzgun', metin: `Tamam tamam, zorlamıyorum.
Zaten seni sorguya çekmeye gelmedim. Hahaha.
İstersen biraz burada oturalım.`, git: '2B-ortak' },
  '2B-ortak': { yuz: 'uzgun', metin: `Bir şey diyeceğim ama...
Hatırlıyor musun, bana bir ara dert anlatmayı pek beceremediğini söylemiştin?
Hani çok dolunca bir anda anlatıyormuşsun, bazen de şakayla geçiştiriyormuşsun.
Ben bunu düşündüm biraz.
Sana sürekli "Anlat, anlat, ne oldu?" diye sormak istemiyorum. Çünkü bazen insanın anlatmak istememesi de gayet normal.
Sadece bilmeni istiyorum, bir gün konuşmak istersen dinlerim. Konuşmak istemezsen de sorun değil.
Hem ben de bazen her şeyi anlatabilen biri değilim. 😂
Neyse, bugün biraz kafanı dağıtalım mı?`,
    secenekler: [['🥺 Olur, biraz konuşalım.', '2B-konus'], ['😂 Hadi kafamı dağıt bakalım.', '2B-dagit'], ['💙 Şimdilik sadece oturalım.', '2B-otur']] },
  '2B-konus': { metin: `Tamamdır. Acelemiz yok.
Bugün kendine bir iyilik yaptın mı peki? Kendin için küçük de olsa güzel bir şey?`, git: '3' },
  '2B-dagit': { metin: `İşte bunu bekliyordum. Hahaha.
Ama baştan söyleyeyim, espri kalitem konusunda garanti veremem.`, git: '3' },
  '2B-otur': { metin: `Olur. Ben de biraz dinlenirim zaten.
Şu manzaraya bak, gayet güzel değil mi?`, git: '3' },

  // SAHNE 3 — Küçük bir itiraf
  '3': { metin: `Bu arada sana bir şey söyleyeceğim.
Seninle konuşurken bazı şeyleri not aldım kafama.
Mesela çiçekleri seviyorsun, gece geç saatlere kadar oturuyorsun, bir yandan ders çalışıp bir yandan örgü örüyorsun...
Bir de Yalan Dünya'yı tekrar tekrar izliyorsun. Hahaha.
Aslında bunları düşününce sana küçük bir dünya hazırlamak istedim.
Biraz çiçek, biraz park, biraz da senin sevdiğin şeyler.
Umarım hoşuna gider.`, git: '4' },

  // SAHNE 4 — Mektuplar (üçüncü seçenek yalnız en az bir mektup açıldıysa görünür)
  '4': { metin: `Ha bu arada!
Mektuplara baktın mı hiç?`,
    secenekler: [['Aaa, hayır bakmadım.', '5A'], ['Baktım ama hâlâ biraz mutsuzum.', '5B']],
    mektupAcildiysa: ['💌 Baktım, çok güzellerdi.', '6'] },

  // SAHNE 5A — Mektuplara henüz bakmadı
  '5A': { metin: `Hahaha, ben burada bütün hazırlıkları yapıyorum, sen daha mektuplara bakmamışsın. 😂
Neyse, sorun değil.
Şurada gördüğün zarflar var ya, onları senin için hazırladım.
İstediğin zaman istediğini açabilirsin. Hatta hepsine tek tek bakabilirsin, karışmıyorum. 😂
Sadece küçük bir şey söyleyeceğim.
İçlerinde yazanları okurken illa bir şey hissetmek zorunda değilsin. Beğenirsin, gülersin, belki biraz duygulanırsın...
Ne hissedersen.
Ben sadece sana küçük bir sürpriz yapmak istedim.
Hadi bakalım, ben burada biraz bekliyorum. Sen istediğin zaman mektuplara göz atarsın. 💌`, sonra: '4' },

  // SAHNE 5B — Mektupları açmış ama hâlâ mutsuz
  '5B': { yuz: 'uzgun', metin: `Aaa, hâlâ mı? 🥺
Dur, o zaman biraz daha konuşalım.
Öncelikle şunu söyleyeyim, hazırladığım şeyin seni bir anda mutlu etmesini beklemiyorum.
Keşke öyle bir şey yapabilsem ama maalesef henüz o kadar iyi bir mühendis değilim. Hahaha.
Ama cidden...
Hatice, seninle konuşurken fark ettiğim bir şey var.
Bazen kendinle ilgili güzel şeyleri görmüyorsun gibi geliyor bana.
Mesela Seymen'in sana çiçek verdiği hikâyeyi hatırlıyorum. Sen de o çocuğa sarılmak için izin almıştın, sonra ona çikolata almıştın.
Düşünsene, küçücük bir çocuk sana bir çiçek veriyor ve sen o anı hâlâ hatırlıyorsun.
Bence bu çok güzel bir şey.
Bir de çiçek almak için perşembe günleri pazara gitmen var. O teyze iki haftadır gelmiyormuş, hâlâ bekliyorsun. 😂
Şakayık seviyorsun, papatya seviyorsun, orkide, lilyum, nergis...
Bir insanın çiçeklerle bu kadar mutlu olabilmesi de güzel gerçekten.
Sonra örgü meselesi var. İplerim gelirse birlikte öreceğiz demiştin, ben onu da unutmadım.
Ama benim ne kadar beceriksiz olduğumu görünce fikrini değiştirebilirsin. Hahaha.
Bunları neden anlatıyorum biliyor musun?
Çünkü bazen insan kendisini sadece kötü hissettiği zamanlardan ibaret sanabiliyor.
Ama senin hayatında bunlar da var.
Güzel anılar, küçük heyecanlar, sevdiğin şeyler, merak ettiklerin...
Hepsi var.
Bir de sana bir şey söylemek istiyorum.
Bana her şeyi anlatmak zorunda değilsin. Gerçekten.
Hani bir ara çok nadiren ve çok dolunca anlattığını söylemiştin ya...
Ben bunu değiştirmeye çalışmayacağım.
Sadece bir gün anlatmak istersen, dinlemek isterim. Anlatmak istemezsen de yanında olmaktan rahatsız olmam.
Bazen insanın yanında birinin olması için konuşması gerekmiyor.
Ve lütfen kendini sürekli toparlamak zorundaymışsın gibi hissetme.
Biraz üzülmek, biraz dinlenmek, bazen hiçbir şey yapmamak da hayatın içinde.
Bugün iyi değilsen yarın da iyi olmak zorunda değilsin diye bir şey yok tabii ama kendine biraz zaman tanı.
Bu siteyi de tam olarak bunun için hazırladım.
Canın istediğinde açarsın. Bir çiçeğe bakarsın, bir mektup okursun, belki biraz gülersin.
Benim istediğim tek şey, burada kendini biraz olsun iyi hissetmen.
İyi ki tanışmışız Hatice. 💙`,
    secenekler: [['🥺 Çok tatlısın, teşekkür ederim.', '5B-tatli'], ['😂 Yine duygusallaştın Atahan.', '5B-duygu'], ['💙 Ben de iyi ki tanışmışız.', '5B-iyiki']] },
  '5B-tatli': { metin: `Ya yine ağlama şimdi. 😂
Rica ederim, ne demek.
Hem sen de bana çok tatlı şeyler söylüyorsun, karşılıklı diyelim.`, git: '6' },
  '5B-duygu': { metin: `Evet biraz öyle oldu galiba. Hahaha.
Tamam, konuyu değiştirdim. Birazdan yine şiir yazmaya başlarım yoksa.`, git: '6' },
  '5B-iyiki': { metin: `Bunu duymak güzel. Gerçekten.`, git: '6' },

  // SAHNE 6 — Gece insanı Hatice
  '6': { metin: `Bir şey soracağım.
Sen geceleri neden bu kadar seviyorsun ya? 😂
Hani herkes uyurken oturmak, arkada Yalan Dünya açıkken ders çalışmak, örgü örmek, puzzle yapmak...
Bence senin gece vardiyan var.`,
    secenekler: [['🌙 Gece sessizliği çok güzel.', '6-gece'], ['🧶 Örgü ve puzzle için zaman buluyorum.', '6-orgu'], ['📺 Yalan Dünya olmadan olmaz.', '6-dizi']] },
  '6-gece': { metin: `Aslında anlıyorum seni.
Hani geceyle sabah arasında gökyüzünün o maviye döndüğü zaman var ya...
Ben de onu seviyorum.
Hele yağmur varsa daha güzel oluyor.`, git: '7' },
  '6-orgu': { metin: `Bu arada iplerim gelirse getiririm demiştin ya, unutmadım.
Molada beraber öreriz.
Ama benim ilk ürünümün biraz yamuk olma ihtimali yüksek. Hahaha.`, git: '7' },
  '6-dizi': { metin: `18. bölümdeydin en son. Hahaha.
Ben de tekrar başlamayı düşünüyorum.
Ama senin kadar tekrar izleyebilir miyim bilmiyorum.
Bir de Winx'teki Tecna meselesi... Onu da hatırlıyorum.`, git: '7' },

  // SAHNE 7 — Çiçekler
  '7': { metin: `Tamam, şimdi biraz da çiçek konuşalım.
Bence bu konuyu açmadan siteyi bitirirsem büyük hata yapmış olurum. 😂
Şakayık, papatya, orkide, lilyum, nergis...
Bir de taze çiçek almak için gittiğin pazar var.
O teyze de umarım en kısa zamanda geri gelir.`, secenekler: cicekler },
  '7a': { metin: `Bu arada tek bir tane seçmeni beklemiyorum. Zaten hepsini sevdiğini biliyorum. 😂
O yüzden bahçeyi biraz büyük tuttum.`, secenekler: [...cicekler, ['Devam', '8']] },

  // SAHNE 8 — Mavi
  '8': { metin: `Şimdi bir de renk meselesi var.
Maviyi sevdiğini biliyorum.
Hatta gökyüzünün o sabaha karşı oluşan mavi tonunu konuşmuştuk.
Bence bu parkın en güzel yeri de burası.`,
    secenekler: [['💙 Mavi benim rengim.', '8a'], ['🌿 Yeşil de çok güzel.', '8a'], ['🌸 Hepsini seviyorum.', '8a']] },
  '8a': { metin: `Ben de hepsini seviyorum ama maviye ayrı bir yer ayırdım.
Bu köşeyi sana bırakıyorum. 😂`, git: '9' },

  // SAHNE 9 — Seymen ve Irmak
  '9': { metin: `Bu arada parkta tanıştığın küçükleri de unutmadım.
Seymen ve Irmak...
Irmak için hayatımda gördüğüm en tatlı çocuklardan biriydi demiştin.
Seymen de sana çiçek bırakmıştı.
Bence o çiçeğin hikâyesi bu parkın en güzel anılarından biri.
Bir çocuğun bunu düşünmesi bile çok tatlı.
Senin de onu hâlâ hatırlaman ayrı güzel.`,
    secenekler: [['🥺 Evet, çok tatlılardı.', '9a'], ['😂 Seymen tam bir beyefendiydi.', '9a'], ['🌷 Çocukları çok seviyorum.', '9a']] },
  '9a': { metin: `Hahaha, belli zaten.
Bir de sen çiçeği görünce daha çok ağlamıştın. 😂
Ama olsun, o günün sonunda güzel bir anı kalmış.`, git: '10' },

  // SAHNE 10 — Mutfak meselesi
  '10': { metin: `Şimdi gelelim kek ve poğaçaya.
Hani bana da getirecektin ya?
Ben hâlâ o sözün geçerli olduğunu düşünüyorum. 😂
Ama sen mutfakta çalışırken ben sana yardım etmeyeyim bence.
Sonra bir hafta boyunca kek ve poğaça yemek zorunda kalabilirim.`,
    secenekler: [['😂 Sana yaparım merak etme.', '10a'], ['🧁 Sen de yardım edeceksin.', '10a'], ['🍪 Bence sen bulaşıkları yıka.', '10a']] },
  '10a': { metin: `Hahaha, tamam.
Bulaşık bölümünü kabul ediyorum.
Ama tadım kontrolü de bende olacak, onu baştan söyleyeyim.`, git: '11' },

  // SAHNE 11 — Sayı meselesi
  '11': { metin: `Bu arada sana sorduğum bir şeyi hatırlıyor musun?
Uğurlu sayın var mı diye sormuştum.
271 demiştin, spesifik olarak da 2'yi sevdiğini söylemiştin.
Hatta 27 veya 17 de olabilir demiştin. 😂
Bunları neden sorduğumu hâlâ merak ediyor musun?`,
    secenekler: [['👀 Evet, neden sordun?', '11a'], ['😂 Yine bir şeyler planlıyorsun.', '11a'], ['🤫 Söyle bakalım artık.', '11a']] },
  '11a': { metin: `Yok yok, şimdilik söylemiyorum.
Sürprizleri önceden açıklamak yok.
Hem belki küçük bir şeydir, fazla beklenti oluşturmayalım. Hahaha.`, git: '12' },

  // SAHNE 12 — Sonlara doğru
  '12': { metin: `Evet, bayağı dolaştık galiba.
Biraz çiçeklerden konuştuk, biraz gecelerden, biraz örgüden...
Aslında sana hazırlamak istediğim şey tam olarak buydu.
Böyle küçük küçük detaylardan oluşan bir yer.
Her köşesinde senin sevdiğin bir şey olsun istedim.
Umarım beğenmişsindir.`,
    secenekler: [['💙 Çok güzel olmuş, teşekkür ederim.', '12-guzel'], ['😂 Biraz daha gezmek istiyorum.', '12-gez'], ['👀 Atahan, senin bir sırrın mı var?', '13']] },
  '12-guzel': { metin: `Ya beğenmene sevindim. Gerçekten.
Hazırlarken biraz fazla uğraştım ama değdi bence. 😂`, secenekler: [sir, ['Devam', '14']] },
  '12-gez': { metin: `Olur tabii, daha bitmedi.
İstediğin kadar dolaşabilirsin.`, secenekler: [sir, ['Devam', '14']] },

  // SAHNE 13 — Gizli sır (utangaç ifade için şimdilik kızarmış, çekingen resim)
  '13': { yuz: 'uzgun', metin: `Aaa, onu da mı fark ettin?
Ya...
Üzgünüm, bunu konuşmaya biraz utanıyorum. Biraz da korkuyorum açıkçası.
O yüzden şu anda söyleyemem.
Nasıl karşılayacağını da bilmiyorum.
Belki bir gün anlatırım ama şimdilik bende kalsın olur mu?`,
    secenekler: [['Tamam, hazır olduğunda anlatırsın.', '13-tamam'], ['Şimdi daha çok merak ettim. 😂', '13-merak']] },
  '13-tamam': { metin: `Teşekkür ederim.
Biraz rahatladım şimdi. Hahaha.
Belki bir gün anlatırım gerçekten.`, git: '14' },
  '13-merak': { metin: `Hahahaha, biliyordum böyle diyeceğini.
Ama yok, bugünlük bu kadar.
Biraz merak et bakalım. 😂`, git: '14' },

  // SAHNE 14 — Kapanış
  '14': { metin: `Neyse Hatice...
Bugünlük seni daha fazla tutmayayım.
Aslında sana söylemek istediğim çok şey vardı ama hepsini buraya sığdırmaya çalıştım.
Umarım arada açıp bakarsın.
Canın sıkkın olduğunda da açabilirsin, mutlu olduğunda da.
Hatta hiçbir sebep yokken de açabilirsin.
Bir çiçek görürsün, bir şey hatırlarsın, belki gülersin.
Kendine iyi bak olur mu?
Bir de iplerim gelirse örgü işini unutma. 😂
İyi ki tanışmışız.
Görüşürüz Hatice. 💙`, git: 'son' },

  // SON EKRAN (resimsiz, tek sayfa)
  'son': { yuz: 'yok', metin: `Küçük şeyler, güzel anılar ve biraz da mavi...
Bugün kendine iyi davranmayı unutma.
🦊💙`, sonra: '1' },
};

// Yanlış yazılmış bölüm adını konsolda bildirir.
for (const [ad, b] of Object.entries(hikaye))
  for (const hedef of [b.git, b.sonra, ...[...(b.secenekler || []), b.mektupAcildiysa || []].map(s => s[1])])
    console.assert(!hedef || hikaye[hedef], `"${ad}" bölümü olmayan "${hedef}" bölümüne gidiyor`);
