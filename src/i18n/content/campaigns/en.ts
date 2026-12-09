import type { LocalizedCampaign } from '../types';

/**
 * Complete English (en) translations for all 121 Ottoman military, naval,
 * and diplomatic campaigns across the five historical eras:
 * - Foundation Era (1299–1452): 25
 * - Rise Era (1453–1579): 43
 * - Stagnation Era (1580–1699): 18
 * - Decline Era (1700–1792): 14
 * - Dissolution Era (1793–1922): 21
 */
export const enCampaigns: Record<string, LocalizedCampaign> = {
  // =========================================================================
  // 1. FOUNDATION ERA (1299–1452) — 25 campaigns
  // =========================================================================
  'karacahisar-bilecik-1299': {
    title: 'Karacahisar, Yarhisar & Bilecik Campaign',
    commander: 'Osman Ghazi',
    targets: 'Karacahisar, Yarhisar, Bilecik, İnegöl',
    reasonOrResult:
      'Independence of the Ottoman Beylik was declared, and Bilecik was established as its center.',
  },
  'koyunhisar-bafeus-1302': {
    title: 'Victory of Bapheus (Koyunhisar)',
    commander: 'Osman Ghazi',
    targets: 'Bapheus / Koyunhisar (Yalova–İzmit Line)',
    reasonOrResult:
      'The first major pitched battle won against a Byzantine army transformed the beylik into a state.',
  },
  'dimbos-marmara-1308': {
    title: 'Dimbos & Marmara Advance',
    commander: 'Osman Ghazi',
    targets: 'Dimbos, Kestel, Ulubat, Marmara Coast',
    reasonOrResult:
      'Local Byzantine governors (tekfurs) were defeated and the long blockade of Bursa began.',
  },
  'bursa-seferi': {
    title: 'Conquest of Bursa',
    commander: 'Orhan Ghazi',
    targets: 'Bursa (Prusa)',
    reasonOrResult:
      'Following a prolonged blockade, Bursa was captured and made the first major Ottoman capital.',
  },
  'pelekanon-maltepe-1329': {
    title: 'Battle of Pelekanon (Maltepe)',
    commander: 'Orhan Ghazi',
    targets: 'Pelekanon / Maltepe (Kocaeli Peninsula)',
    reasonOrResult:
      'Emperor Andronikos III was defeated, breaking Byzantine resistance in Anatolia.',
  },
  'iznik-izmit-seferi': {
    title: 'Conquest of Nicaea (İznik)',
    commander: 'Orhan Ghazi',
    targets: 'İznik (Nicaea)',
    reasonOrResult:
      'The former Byzantine capital of Nicaea was conquered, and the first Ottoman madrasa was founded there.',
  },
  'izmit-fethi-1337': {
    title: 'Conquest of Nicomedia (İzmit)',
    commander: 'Orhan Ghazi',
    targets: 'İzmit (Nicomedia), Kocaeli',
    reasonOrResult:
      'Bithynia came completely under Ottoman rule, bringing Ottoman forces to the shores of the Bosphorus.',
  },
  'karesi-ilhaki-1345': {
    title: 'Annexation of the Karasid Beylik',
    commander: 'Orhan Ghazi',
    targets: 'Balıkesir, Çanakkale, Bergama (Karasids)',
    reasonOrResult:
      'Taking advantage of a succession dispute, the beylik was peacefully annexed, giving the Ottomans their first navy.',
  },
  'cimpe-gelibolu': {
    title: 'Diplomatic Cession of Tzympe Fortress',
    commander: 'Orhan Ghazi & Süleyman Pasha',
    targets: 'Tzympe (Çimpe) Fortress (Gallipoli Peninsula)',
    reasonOrResult:
      'Acquired without battle in exchange for military aid to Byzantium, establishing the first permanent Ottoman base in Rumelia.',
  },
  'gelibolu-rumeli-1354': {
    title: 'Gallipoli & Rumelia Conquests',
    commander: 'Prince Süleyman Pasha',
    targets: 'Gallipoli, Bolayır, Malkara, Tekirdağ',
    reasonOrResult:
      'Gallipoli was fortified as a base after an earthquake, launching the conquest of Thrace alongside Turkmen settlement.',
  },
  'edirne-balkan-seferi': {
    title: 'Conquest of Edirne (Adrianople)',
    commander: 'Murad I & Lala Şahin Pasha',
    targets: 'Edirne (Adrianople), Didymoteicho, Plovdiv',
    reasonOrResult:
      'Following victory at Sazlıdere, Edirne was conquered and became the empire’s Rumelian capital.',
  },
  'sirpsindigi-1364': {
    title: 'Battle of Sırpsındığı',
    commander: 'Hacı İlbeyi',
    targets: 'Maritsa Valley (West of Edirne)',
    reasonOrResult:
      'A Crusader army was routed in a night raid, permanently securing Edirne.',
  },
  'cirmen-meric-1371': {
    title: 'Battle of Maritsa (Chernomen)',
    commander: 'Lala Şahin Pasha',
    targets: 'Chernomen (Ormenio), Macedonian Line',
    reasonOrResult:
      'Serbian principalities were defeated, opening the road into Macedonia and the Balkan interior.',
  },
  'germiyan-hamit-diplomasi': {
    title: 'Germiyanid Dowry & Hamidid Purchase',
    commander: 'Murad I Hüdavendigar',
    targets: 'Kütahya, Tavşanlı (Dowry) · Isparta, Akşehir (80,000 Gold Coins)',
    reasonOrResult:
      'Peaceful expansion in Anatolia was achieved through marriage dowry with Devlet Hatun and direct purchase.',
  },
  'sofya-nis-1385': {
    title: 'Sofia & Niš Campaign',
    commander: 'Lala Şahin Pasha',
    targets: 'Sofia, Niš, Bitola (Monastir)',
    reasonOrResult:
      'Key fortresses of Bulgaria and Serbia were captured, deepening Ottoman dominion in the Balkans.',
  },
  'kosova-seferi': {
    title: 'First Battle of Kosovo',
    commander: 'Murad I Hüdavendigar',
    targets: 'Kosovo Field (Pristina)',
    reasonOrResult:
      'The Balkan coalition suffered a decisive defeat; Sultan Murad I was martyred on the battlefield.',
  },
  'anadolu-birlik-yildirim': {
    title: 'Anatolian Beyliks Campaign',
    commander: 'Bayezid I the Thunderbolt',
    targets: 'Alaşehir, Manisa, Aydın, Antalya, Amasya, Sivas',
    reasonOrResult:
      'Western and Central Anatolian beyliks were unified, forging the first broad political unity in Anatolia.',
  },
  'istanbul-1394-basarisiz': {
    title: 'Bayezid I’s Siege of Constantinople & Anadolu Hisarı',
    commander: 'Bayezid I the Thunderbolt',
    targets: 'Constantinople (Not Captured), Anadolu Hisarı (Güzelcehisar)',
    reasonOrResult:
      'Anadolu Hisarı was built and the city blockaded, but the siege was lifted due to the Nicopolis Crusade and Timur’s threat.',
  },
  'nigbolu-1396': {
    title: 'Battle of Nicopolis',
    commander: 'Bayezid I the Thunderbolt',
    targets: 'Nicopolis (Danube Line), Vidin',
    reasonOrResult:
      'Europe’s largest Crusader army was annihilated, cementing Ottoman supremacy south of the Danube.',
  },
  'ankara-1402-basarisiz': {
    title: 'Battle of Ankara (Ottoman Interregnum)',
    commander: 'Bayezid I the Thunderbolt',
    targets: 'Çubuk Plain / Ankara (Defeat)',
    reasonOrResult:
      'Defeat by Timur resulted in Bayezid I’s capture and ushered in the 11-year Ottoman Interregnum.',
  },
  'istanbul-1422-basarisiz': {
    title: 'Murad II’s Siege of Constantinople',
    commander: 'Murad II',
    targets: 'Constantinople (Not Captured)',
    reasonOrResult:
      'The Byzantine capital was besieged, but the siege was lifted due to Prince Mustafa’s rebellion in Anatolia.',
  },
  'germiyan-vasiyeti-1429': {
    title: 'Bequest of Germiyan (Inheritance)',
    commander: 'Murad II',
    targets: 'Kütahya, Afyon, Uşak (Germiyanid Lands)',
    reasonOrResult:
      'Upon the will of Yakub Bey II, the Germiyanid Beylik joined the Ottoman state without war.',
  },
  'selanik-seferi': {
    title: 'Conquest of Thessalonica',
    commander: 'Murad II',
    targets: 'Thessalonica, Ioannina',
    reasonOrResult:
      'Venetian-held Thessalonica was conquered, bringing the Northern Aegean and Epirus firmly under Ottoman rule.',
  },
  'varna-1444': {
    title: 'Battle of Varna',
    commander: 'Murad II',
    targets: 'Varna (Black Sea Coast)',
    reasonOrResult:
      'The Crusader army that broke the Peace of Szeged was destroyed, establishing decisive Ottoman dominance in the Balkans.',
  },
  'ikinci-kosova-1448': {
    title: 'Second Battle of Kosovo',
    commander: 'Murad II',
    targets: 'Kosovo Field (Pristina)',
    reasonOrResult:
      'The Crusader army led by János Hunyadi was routed, sealing Ottoman control over the Balkans.',
  },

  // =========================================================================
  // 2. RISE ERA (1453–1579) — 43 campaigns
  // =========================================================================
  'istanbul-fethi': {
    title: 'Conquest of Constantinople (Istanbul)',
    commander: 'Mehmed II the Conqueror',
    targets: 'Constantinople (Istanbul)',
    reasonOrResult:
      'The Byzantine Empire fell, and Constantinople became the new imperial capital of the Ottoman Empire.',
  },
  'belgrad-1456-basarisiz': {
    title: 'First Siege of Belgrade (Failed)',
    commander: 'Mehmed II the Conqueror & Zaganos Pasha',
    targets: 'Belgrade (Failed — Captured in 1521)',
    reasonOrResult:
      'The siege was lifted after János Hunyadi’s spirited defense and the breaking of the Danube river blockade.',
  },
  'sirbistan-semendire-1459': {
    title: 'Serbia (Smederevo) Campaign',
    commander: 'Mehmed II the Conqueror',
    targets: 'Smederevo, Serbian Despotate',
    reasonOrResult:
      'Smederevo surrendered, turning Serbia—apart from Belgrade—into a direct Ottoman sanjak.',
  },
  'mora-seferi-1460': {
    title: 'Morea Campaign',
    commander: 'Mehmed II the Conqueror',
    targets: 'Corinth, Mystras, Despotate of the Morea',
    reasonOrResult:
      'The last Byzantine remnant in the Peloponnese, the Despotate of the Morea, was dismantled.',
  },
  'trabzon-seferi': {
    title: 'Amasra, Sinop & Trebizond Campaign',
    commander: 'Mehmed II the Conqueror',
    targets: 'Amasra (Peaceful), Sinop (Peaceful), Trebizond (Conquest)',
    reasonOrResult:
      'The Empire of Trebizond fell, bringing the entire Anatolian Black Sea coast under Ottoman control.',
  },
  'eflak-seferi-1462': {
    title: 'Wallachia Campaign',
    commander: 'Mehmed II the Conqueror',
    targets: 'Târgoviște, Principality of Wallachia',
    reasonOrResult:
      'Vlad III the Impaler was ousted and Wallachia was restored as an Ottoman vassal.',
  },
  'bosna-seferi': {
    title: 'Conquest of Bosnia',
    commander: 'Mehmed II the Conqueror',
    targets: 'Sarajevo, Jajce, Kingdom of Bosnia',
    reasonOrResult:
      'The Kingdom of Bosnia was conquered, and the Ahdname granting religious freedom was issued.',
  },
  'agriboz-seferi-1470': {
    title: 'Negroponte (Euboea) Campaign',
    commander: 'Mehmed II the Conqueror & Mahmud Pasha',
    targets: 'Euboea / Negroponte (Venetian Stronghold)',
    reasonOrResult:
      'Venice’s strongest Aegean fortress was besieged by land and sea and conquered.',
  },
  'otlukbeli-1473': {
    title: 'Battle of Otlukbeli',
    commander: 'Mehmed II the Conqueror',
    targets: 'Erzincan, Otlukbeli (Aq Qoyunlu Army)',
    reasonOrResult:
      'Uzun Hasan suffered a crushing defeat, ending the Aq Qoyunlu threat in Eastern Anatolia.',
  },
  'kirim-seferi': {
    title: 'Crimea (Caffa) & Protectorate Expedition',
    commander: 'Gedik Ahmed Pasha',
    targets: 'Caffa (Genoese), Azov, Crimean Khanate (Protectorate)',
    reasonOrResult:
      'Genoese colonies were captured and the Crimean Khanate entered Ottoman protection, making the Black Sea an Ottoman lake.',
  },
  'iskodra-arnavutluk-1478': {
    title: 'Shkodra & Albania Campaign',
    commander: 'Mehmed II the Conqueror',
    targets: 'Krujë, Shkodra (Venice)',
    reasonOrResult:
      'Krujë was captured; under the 1479 Treaty of Constantinople, Venice ceded Shkodra and Albania to the Ottomans.',
  },
  'rodos-1480-basarisiz': {
    title: 'First Siege of Rhodes (Failed)',
    commander: 'Mesih Pasha',
    targets: 'Island of Rhodes (Knights Hospitaller)',
    reasonOrResult:
      'Unable to breach the Knights’ formidable fortifications and resistance, the siege was lifted.',
  },
  'otranto-1480-basarisiz': {
    title: 'Otranto Expedition (Landing in Italy)',
    commander: 'Gedik Ahmed Pasha',
    targets: 'Otranto (Southern Italy)',
    reasonOrResult:
      'Otranto was captured to establish a bridgehead in Italy, though evacuated in 1481 after Mehmed II’s death.',
  },
  'kili-akkerman-1484': {
    title: 'Kilia and Akkerman Campaign',
    commander: 'Bayezid II',
    targets: 'Kilia, Akkerman (Moldavian Black Sea Coast)',
    reasonOrResult:
      'An overland link with Crimea was secured, placing Black Sea trade routes fully under Ottoman protection.',
  },
  'inebahti-modon-koron-1499': {
    title: 'Lepanto, Modon and Koron Naval Campaign',
    commander: 'Bayezid II & Kemal Reis',
    targets: 'Lepanto (Nafpaktos), Modon, Koron, Navarino',
    reasonOrResult:
      'Following victory at Zonchio (Sapienza), Venice’s key naval bases in the Morea were conquered.',
  },
  'caldiran-seferi': {
    title: 'Battle of Chaldiran & Eastern Anatolia',
    commander: 'Selim I the Grim',
    targets: 'Erzurum, Chaldiran, Tabriz, Diyarbakır',
    reasonOrResult:
      'Shah Ismail was defeated; through Idris-i Bitlisi’s diplomacy, Eastern Anatolia joined the Ottoman Empire.',
  },
  'misir-kudus-seferi': {
    title: 'Marj Dabiq & Syria–Palestine Campaign',
    commander: 'Selim I the Grim',
    targets: 'Marj Dabiq, Aleppo, Damascus, Jerusalem (Peaceful)',
    reasonOrResult:
      'The Mamluk army was routed at Marj Dabiq, bringing Syria and Jerusalem under Ottoman rule.',
  },
  'ridaniye-misir-hicaz-1517': {
    title: 'Ridaniya, Egypt & Hejaz Campaign',
    commander: 'Selim I the Grim',
    targets: 'Gaza, Ridaniya, Cairo, Hejaz (Mecca & Medina)',
    reasonOrResult:
      'Crossing the Sinai Desert, the Ottomans toppled the Mamluk Sultanate and brought the Sacred Relics and Hejaz under Ottoman sovereignty.',
  },
  'belgrad-mohac-seferi': {
    title: 'Suleiman’s 1st Imperial Campaign: Conquest of Belgrade',
    commander: 'Suleiman the Magnificent',
    targets: 'Šabac (Böğürdelen), Belgrade',
    reasonOrResult:
      'Belgrade, regarded as the key to Central Europe, was conquered, opening the path to Hungary.',
  },
  'rodos-fethi-1522': {
    title: 'Suleiman’s 2nd Imperial Campaign: Conquest of Rhodes',
    commander: 'Suleiman the Magnificent',
    targets: 'Marmaris, Island of Rhodes, Dodecanese',
    reasonOrResult:
      'After a six-month siege, the Knights surrendered, securing the vital maritime route to Egypt.',
  },
  'mohac-seferi-1526': {
    title: 'Suleiman’s 3rd Imperial Campaign: Battle of Mohács',
    commander: 'Suleiman the Magnificent',
    targets: 'Petrovaradin, Mohács, Buda',
    reasonOrResult:
      'The Hungarian army was destroyed in two hours, bringing Hungary into the Ottoman sphere.',
  },
  'viyana-1529-basarisiz': {
    title: 'Suleiman’s 4th Imperial Campaign: First Siege of Vienna (Failed)',
    commander: 'Suleiman the Magnificent & Pargalı Ibrahim Pasha',
    targets: 'Buda, Vienna (Austria — Failed)',
    reasonOrResult:
      'The siege was lifted due to early winter weather, heavy siege guns bogged down in mud, and stretched supply lines.',
  },
  'alman-guns-seferi-1532': {
    title: 'Suleiman’s 5th Imperial Campaign: German (Güns) Campaign',
    commander: 'Suleiman the Magnificent',
    targets: 'Güns (Kőszeg), Styria, Austria',
    reasonOrResult:
      'Charles V avoided a pitched battle; in the 1533 Treaty of Constantinople, Austria acknowledged Ottoman diplomatic supremacy.',
  },
  'cezayir-katilim-1533': {
    title: 'Accession of Algiers to the Ottoman Empire',
    commander: 'Hayreddin Barbarossa Pasha',
    targets: 'Beylerbeylik of Algiers (Western Mediterranean)',
    reasonOrResult:
      'Hayreddin Barbarossa was appointed Grand Admiral (Kapudan Pasha), and Algiers formally became an Ottoman province.',
  },
  'irakeyn-bagdat-seferi': {
    title: 'Suleiman’s 6th Imperial Campaign: Two Iraqs (Tabriz & Baghdad)',
    commander: 'Suleiman the Magnificent & Pargalı Ibrahim Pasha',
    targets: 'Tabriz, Mosul, Baghdad',
    reasonOrResult:
      'Tabriz and Baghdad were captured, firmly establishing Iraq and Mesopotamia as Ottoman provinces.',
  },
  'korfu-1537-basarisiz': {
    title: 'Suleiman’s 7th Imperial Campaign: Corfu & Apulia Expedition (Failed)',
    commander: 'Suleiman the Magnificent, Lütfi Pasha & Barbarossa',
    targets: 'Vlorë, Apulia, Island of Corfu (Failed)',
    reasonOrResult:
      'Strong Venetian fortifications, storms, and seasonal conditions forced the lifting of the siege of Corfu.',
  },
  'karabogdan-seferi-1538': {
    title: 'Suleiman’s 8th Imperial Campaign: Moldavia (Karaboğdan) Campaign',
    commander: 'Suleiman the Magnificent',
    targets: 'Iași, Suceava, Bender (Moldavia)',
    reasonOrResult:
      'Moldavian Voivode Petru Rareș fled; Bender was annexed and Moldavia was brought into full submission.',
  },
  'preveze-deniz-zaferi-1538': {
    title: 'Naval Victory of Preveza',
    commander: 'Hayreddin Barbarossa Pasha',
    targets: 'Waters off Preveza (Andrea Doria’s Holy League Fleet)',
    reasonOrResult:
      'Andrea Doria’s Holy League armada was defeated, establishing Ottoman naval dominance across the Mediterranean.',
  },
  'hint-diu-1538-basarisiz': {
    title: 'Indian Ocean Expedition & Siege of Diu (Failed)',
    commander: 'Hadım Süleyman Pasha',
    targets: 'Aden (Conquest), Fortress of Diu (India — Failed)',
    reasonOrResult:
      'Aden and Yemen were brought under Ottoman rule, but the siege of Diu was lifted when Gujarati support ceased.',
  },
  'budin-1541-seferi': {
    title: 'Suleiman’s 9th Imperial Campaign: Beylerbeylik of Buda',
    commander: 'Suleiman the Magnificent',
    targets: 'Buda, Central Hungary',
    reasonOrResult:
      'The Austrian siege was repelled, and Central Hungary was organized directly into the Beylerbeylik of Buda.',
  },
  'estergon-istolni-belgrad-1543': {
    title: 'Suleiman’s 10th Imperial Campaign: Esztergom & Székesfehérvár',
    commander: 'Suleiman the Magnificent',
    targets: 'Pécs, Esztergom, Székesfehérvár',
    reasonOrResult:
      'Buda’s western defensive line was fortified, and the coronation city of Hungarian kings was conquered.',
  },
  'ikinci-iran-van-1548': {
    title: 'Suleiman’s 11th Imperial Campaign: Second Persian (Van & Tabriz) Campaign',
    commander: 'Suleiman the Magnificent',
    targets: 'Tabriz, Van Fortress, Eastern Anatolian Frontier',
    reasonOrResult:
      'Tabriz was retaken and Van conquered, leading to the creation of the Beylerbeylik of Van.',
  },
  'trablusgarp-fethi-1551': {
    title: 'Conquest of Tripoli',
    commander: 'Sinan Pasha & Turgut Reis (Dragut)',
    targets: 'Tripoli (Knights of Malta)',
    reasonOrResult:
      'Tripoli was conquered from the Knights, establishing a new Ottoman province in North Africa.',
  },
  'nahcivan-seferi-1553': {
    title: 'Suleiman’s 12th Imperial Campaign: Nakhchivan Campaign',
    commander: 'Suleiman the Magnificent',
    targets: 'Erzurum, Kars, Yerevan, Nakhchivan',
    reasonOrResult:
      'The Safavids were forced to make peace; the 1555 Peace of Amasya drew the first formal Ottoman–Safavid border.',
  },
  'cerbe-deniz-zaferi-1560': {
    title: 'Naval Victory of Djerba',
    commander: 'Piyale Pasha & Turgut Reis (Dragut)',
    targets: 'Island of Djerba (Spanish–Christian Fleet)',
    reasonOrResult:
      'The predominantly Spanish Christian fleet was annihilated, bringing Ottoman supremacy in the Western Mediterranean to its zenith.',
  },
  'malta-1565-basarisiz': {
    title: 'Great Siege of Malta (Failed)',
    commander: 'Lala Mustafa Pasha, Piyale Pasha & Turgut Reis',
    targets: 'Malta (Failed — Turgut Reis Killed in Action)',
    reasonOrResult:
      'Fort St. Elmo fell, but the death of Turgut Reis and the arrival of Sicilian reinforcements forced the siege to be lifted.',
  },
  'zigetvar-seferi-1566': {
    title: 'Suleiman’s 13th Imperial Campaign: Siege of Szigetvár',
    commander: 'Suleiman the Magnificent & Sokollu Mehmed Pasha',
    targets: 'Szigetvár Fortress (Southwestern Hungary)',
    reasonOrResult:
      'In Suleiman’s final campaign, Szigetvár was captured; the Sultan passed away in his tent shortly before the fortress fell.',
  },
  'astarhan-1569-basarisiz': {
    title: 'Astrakhan Expedition & Don–Volga Canal (Failed)',
    commander: 'Çerkes Kasım Pasha (Sokollu Mehmed Pasha’s Plan)',
    targets: 'Don–Volga Canal, Astrakhan (Failed)',
    reasonOrResult:
      'The Don–Volga canal could not be completed; supply shortages and winter conditions halted the expedition.',
  },
  'kibris-seferi': {
    title: 'Conquest of Cyprus',
    commander: 'Lala Mustafa Pasha & Piyale Pasha',
    targets: 'Nicosia (1570), Famagusta (1571)',
    reasonOrResult:
      'Venice’s last major stronghold in the Eastern Mediterranean was conquered, establishing the Beylerbeylik of Cyprus.',
  },
  'inebahti-lepanto-1571-basarisiz': {
    title: 'Battle of Lepanto',
    commander: 'Müezzinzade Ali Pasha & Kılıç Ali Pasha',
    targets: 'Gulf of Patras / Lepanto (Holy League Fleet)',
    reasonOrResult:
      'The Ottoman fleet suffered heavy losses, yet a new fleet was built over a single winter and Cyprus was retained.',
  },
  'tunus-fethi-1574': {
    title: 'Conquest of Tunis',
    commander: 'Kılıç Ali Pasha & Koca Sinan Pasha',
    targets: 'La Goulette (Halkulvad), Tunis',
    reasonOrResult:
      'The Spanish garrison was defeated, definitively transforming Tunis into an Ottoman province.',
  },
  'cildir-tiflis-sirvan-1578': {
    title: 'Battle of Çıldır, Tbilisi & Shirvan Campaign',
    commander: 'Lala Mustafa Pasha',
    targets: 'Çıldır, Tbilisi, Shamakhi (Shirvan)',
    reasonOrResult:
      'Victory at Çıldır secured Georgia and Shirvan, bringing the Ottoman Empire to the shores of the Caspian Sea.',
  },
  'vadisseyl-fas-1578': {
    title: 'Battle of Alcácer Quibir (Wadi al-Makhazin) & Moroccan Protectorate',
    commander: 'Ramazan Pasha (Beylerbey of Algiers)',
    targets: 'Ksar el-Kebir (Alcácer Quibir), Sultanate of Morocco',
    reasonOrResult:
      'King Sebastian I of Portugal was defeated, and the Sultanate of Morocco recognized Ottoman suzerainty.',
  },

  // =========================================================================
  // 3. STAGNATION ERA (1580–1699) — 18 campaigns
  // =========================================================================
  'tebriz-azerbaycan-1585': {
    title: 'Tabriz & Azerbaijan Campaign',
    commander: 'Grand Vizier Özdemiroğlu Osman Pasha',
    targets: 'Erzurum, Van, Tabriz (Azerbaijan)',
    reasonOrResult:
      'The Safavid capital of Tabriz was captured; the 1590 Treaty of Ferhat Pasha brought the empire to its greatest eastern extent.',
  },
  'egri-hacova-1596': {
    title: 'Conquest of Eger & Battle of Keresztes (Haçova)',
    commander: 'Mehmed III',
    targets: 'Eger Fortress, Mezőkeresztes (Haçova)',
    reasonOrResult:
      'Eger was captured, and the Habsburg–Transylvanian army was defeated at Keresztes, securing supremacy in Northern Hungary.',
  },
  'kanije-1600': {
    title: 'Conquest of Kanizsa & Tiryaki Hasan Pasha’s Defense',
    commander: 'Damat Ibrahim Pasha & Tiryaki Hasan Pasha',
    targets: 'Nagykanizsa (Kanije) Fortress (Southwestern Hungary)',
    reasonOrResult:
      'Kanizsa was captured; the following year, Tiryaki Hasan Pasha’s legendary defense routed the Habsburg counter-siege.',
  },
  'hotin-1621-basarisiz': {
    title: 'Khotyn (Polish) Campaign (Failed)',
    commander: 'Osman II (Young Osman)',
    targets: 'Khotyn Fortress (Ukraine / Poland — Failed)',
    reasonOrResult:
      'Janissary indiscipline and winter conditions prevented the fortress from falling, resulting in the Treaty of Khotyn.',
  },
  'revan-1635': {
    title: 'Yerevan (Revan) Campaign',
    commander: 'Murad IV',
    targets: 'Erzurum, Kars, Yerevan (Revan) Fortress',
    reasonOrResult:
      'Under Murad IV’s personal command, Yerevan Fortress was captured, reasserting Ottoman dominance on the eastern front.',
  },
  'bagdat-1638': {
    title: 'Recapture of Baghdad',
    commander: 'Murad IV',
    targets: 'Diyarbakır, Mosul, Baghdad',
    reasonOrResult:
      'Baghdad was retaken after a 39-day siege; the 1639 Treaty of Zuhab (Qasr-e Shirin) established the modern Turkey–Iran border.',
  },
  'girit-hanya-1645': {
    title: 'Opening of the Cretan War — Conquest of Chania',
    commander: 'Silahdar Yusuf Pasha',
    targets: 'Chania (Hanya) and Western Crete',
    reasonOrResult:
      'The 24-year Cretan War began; Chania, the key to Western Crete, was conquered to establish an island bridgehead.',
  },
  'bozcaada-limni-1657': {
    title: 'Recapture of Tenedos (Bozcaada) and Lemnos',
    commander: 'Grand Vizier Köprülü Mehmed Pasha',
    targets: 'Dardanelles, Tenedos (Bozcaada), Lemnos (Limni)',
    reasonOrResult:
      'Venice’s blockade of the Dardanelles was broken; retaking Tenedos and Lemnos reopened the supply line to Crete.',
  },
  'yanova-erdel-1658': {
    title: 'Ineu (Yanova) & Transylvania Campaign',
    commander: 'Grand Vizier Köprülü Mehmed Pasha',
    targets: 'Ineu (Yanova) Fortress and Transylvania',
    reasonOrResult:
      'Rebellious Prince George II Rákóczi was punished; Ineu was captured and Ottoman authority in Transylvania restored.',
  },
  'uyvar-1663': {
    title: 'Conquest of Érsekújvár (Nové Zámky / Uyvar)',
    commander: 'Grand Vizier Köprülü Fazıl Ahmed Pasha',
    targets: 'Nové Zámky (Uyvar) and Upper Hungary',
    reasonOrResult:
      'One of Europe’s strongest fortresses fell in 38 days, inspiring the saying “strong as a Turk before Uyvar.”',
  },
  'st-gotthard-1664-basarisiz': {
    title: 'Battle of Saint Gotthard (Failed)',
    commander: 'Grand Vizier Köprülü Fazıl Ahmed Pasha',
    targets: 'Rába River / Saint Gotthard (Road to Vienna — Failed)',
    reasonOrResult:
      'Defeated by Montecuccoli’s allied army at the Rába crossing, though the Peace of Vasvár left Uyvar in Ottoman hands.',
  },
  'girit-kamanice-seferi': {
    title: 'Conquest of Candia — Completion of Crete',
    commander: 'Grand Vizier Köprülü Fazıl Ahmed Pasha',
    targets: 'Candia (Heraklion) Fortress and the Island of Crete',
    reasonOrResult:
      'After 24 years of warfare, Candia surrendered, completing the conquest of Crete and fully securing the Eastern Mediterranean.',
  },
  'kamanice-podolya-1672': {
    title: 'Kamianets-Podilskyi (Podolia) Campaign',
    commander: 'Mehmed IV & Köprülü Fazıl Ahmed Pasha',
    targets: 'Kamianets-Podilskyi (Kamaniçe) and Podolia',
    reasonOrResult:
      'Kamianets was conquered; the Treaty of Buchach brought the Ottoman Empire to its greatest territorial extent in the West.',
  },
  'cehrin-1678': {
    title: 'Chyhyryn (Ukraine) Campaign',
    commander: 'Grand Vizier Merzifonlu Kara Mustafa Pasha',
    targets: 'Chyhyryn (Çehrin) Fortress and Right-Bank Ukraine',
    reasonOrResult:
      'Chyhyryn was captured from its Russian–Cossack garrison, leading to the 1681 Treaty of Bakhchisarai, the first Ottoman–Russian treaty.',
  },
  'viyana-1683-basarisiz': {
    title: 'Second Siege of Vienna (Rout / Failed)',
    commander: 'Grand Vizier Merzifonlu Kara Mustafa Pasha',
    targets: 'Vienna (Austria — Rout at Kahlenberg)',
    reasonOrResult:
      'Polish King John III Sobieski’s relief force routed the besiegers, triggering the Holy League war and the road to Karlowitz.',
  },
  'ikinci-mohac-1687-basarisiz': {
    title: 'Second Battle of Mohács (Defeat)',
    commander: 'Grand Vizier Sarı Süleyman Pasha',
    targets: 'Mohács / Nagyharsány (Southern Hungary — Failed)',
    reasonOrResult:
      'A heavy defeat by Charles, Duke of Lorraine, led to the loss of Southern Hungary and the deposition of Sultan Mehmed IV.',
  },
  'belgrad-nis-1690': {
    title: 'Recapture of Belgrade and Niš',
    commander: 'Grand Vizier Köprülü Fazıl Mustafa Pasha',
    targets: 'Pirot (Şehirköy), Niš, Smederevo, Belgrade',
    reasonOrResult:
      'A brilliant counteroffensive against the Holy League recaptured Niš and Belgrade, restoring the Danube defensive line.',
  },
  'zenta-1697-basarisiz': {
    title: 'Battle of Zenta (Tisza Crossing Rout)',
    commander: 'Mustafa II & Grand Vizier Elmas Mehmed Pasha',
    targets: 'Zenta (Senta) / Tisza River (Failed)',
    reasonOrResult:
      'Prince Eugene’s surprise attack during the Tisza crossing inflicted catastrophic losses, paving the way for the 1699 Treaty of Karlowitz.',
  },

  // =========================================================================
  // 4. DECLINE ERA (1700–1792) — 14 campaigns
  // =========================================================================
  'prut-1711': {
    title: 'Pruth River Campaign & Recapture of Azov',
    commander: 'Grand Vizier Baltacı Mehmed Pasha',
    targets: 'Pruth River (Stănilești), Azov Fortress',
    reasonOrResult:
      'Tsar Peter I’s army was encircled on the Pruth; the Treaty of the Pruth returned Azov Fortress to the Ottomans.',
  },
  'mora-1715': {
    title: 'Reconquest of the Morea from Venice',
    commander: 'Grand Vizier Silahdar Damat Ali Pasha',
    targets: 'Corinth, Nafplio (Anabolu), Modon, Peloponnese Peninsula',
    reasonOrResult:
      'The Morea, lost at Karlowitz, was reconquered from Venice in a 101-day lightning campaign.',
  },
  'petrovaradin-1716-basarisiz': {
    title: 'Battle of Petrovaradin (Rout)',
    commander: 'Grand Vizier Silahdar Damat Ali Pasha',
    targets: 'Petrovaradin (Novi Sad / Danube Line — Failed)',
    reasonOrResult:
      'Prince Eugene inflicted a crushing defeat in which the Grand Vizier was killed, leading to the loss of Temesvár and Belgrade.',
  },
  'korfu-1716-basarisiz': {
    title: 'Siege of Corfu (Failed)',
    commander: 'Grand Admiral Canım Hoca Mehmed Pasha',
    targets: 'Island of Corfu (Ionian Sea — Failed)',
    reasonOrResult:
      'Marshal Schulenburg’s defense, a violent storm, and news of the defeat at Petrovaradin forced the siege to be lifted.',
  },
  'hemedan-revan-tebriz-1724': {
    title: 'Hamadan, Yerevan & Tabriz Caucasus–Persia Campaign',
    commander: 'Köprülü Abdullah Pasha',
    targets: 'Yerevan (Revan), Hamadan, Tabriz, Ganja',
    reasonOrResult:
      'Exploiting Safavid collapse, Ottoman forces brought vast territories in Western Persia and the South Caucasus under control.',
  },
  'nis-vidin-1737': {
    title: 'Recapture of Niš and Vidin',
    commander: 'İvaz Mehmed Pasha & Hekimoğlu Ali Pasha',
    targets: 'Vidin, Niš, Banja Luka (Bosnia)',
    reasonOrResult:
      'The Austrian offensive was broken at Banja Luka; Vidin was secured and Niš Fortress was recaptured.',
  },
  'belgrad-1739': {
    title: 'Victory of Grocka (Hisarcık) & Recapture of Belgrade',
    commander: 'Grand Vizier İvaz Mehmed Pasha',
    targets: 'Grocka (Hisarcık), Belgrade, Northern Serbia',
    reasonOrResult:
      'The Austrian army was defeated at Grocka; the Treaty of Belgrade returned Belgrade and Northern Serbia to the empire.',
  },
  'kars-revan-1745-basarisiz': {
    title: 'Kars & Yerevan (Nader Shah) Campaign',
    commander: 'Yeğen Mehmed Pasha',
    targets: 'Kars, Yerevan / Baghavard (Failed)',
    reasonOrResult:
      'Defeat by Nader Shah near Baghavard (Yerevan) led to the 1746 Treaty of Kerden, restoring the Zuhab borders.',
  },
  'cesme-1770-basarisiz': {
    title: 'Battle of Chesma (Naval Disaster)',
    commander: 'Hüsameddin Pasha & Cezayirli Gazi Hasan Pasha',
    targets: 'Chios Strait, Chesma Harbor (Failed)',
    reasonOrResult:
      'Fireships of the Russian Baltic fleet burned and destroyed the Ottoman fleet anchored in Chesma Harbor.',
  },
  'kartal-kagul-1770-basarisiz': {
    title: 'Battle of Kagul (Kartal Plain)',
    commander: 'Grand Vizier İvazzade Halil Pasha',
    targets: 'Kagul / Kartal Plain (Bessarabia — Failed)',
    reasonOrResult:
      'Russian Field Marshal Rumyantsev’s surprise assault forced the Ottoman army to retreat south of the Danube.',
  },
  'ruscuk-silistre-1773': {
    title: 'Defense of Ruse (Rusçuk) and Silistra',
    commander: 'Grand Vizier Muhsinzade Mehmed Pasha',
    targets: 'Ruse (Rusçuk), Silistra, Shumen (Danube Defense Line)',
    reasonOrResult:
      'Russian forces crossing the Danube were repelled before Silistra and Ruse, temporarily holding the Balkan passes.',
  },
  'sebes-1788': {
    title: 'Victory of Karánsebes (Şebeş)',
    commander: 'Grand Vizier Koca Yusuf Pasha',
    targets: 'Mehadia, Karánsebes (Şebeş / Banat)',
    reasonOrResult:
      'Following a chaotic night panic in the Austrian camp, Ottoman forces routed the enemy at Karánsebes and entered the Banat.',
  },
  'ozi-1788-basarisiz': {
    title: 'Defense of Ochakov (Özi) Fortress (Fell)',
    commander: 'Cezayirli Gazi Hasan Pasha',
    targets: 'Ochakov (Özi) Fortress (Black Sea — Failed)',
    reasonOrResult:
      'After a six-month siege, Russian troops stormed the fortress; Sultan Abdulhamid I died of grief upon hearing the news.',
  },
  'ismail-1790-basarisiz': {
    title: 'Siege of Izmail Fortress (Fell)',
    commander: 'Aydoslu Mehmed Pasha',
    targets: 'Izmail Fortress (Danube Delta — Failed)',
    reasonOrResult:
      'General Suvorov’s bloody assault captured the strongest fortress on the Danube, paving the way for the 1792 Treaty of Jassy.',
  },

  // =========================================================================
  // 5. DISSOLUTION ERA (1793–1922) — 21 campaigns
  // =========================================================================
  'akka-1799': {
    title: 'Defense of Acre — Halting Napoleon',
    commander: 'Cezzar Ahmed Pasha',
    targets: 'Fortress of Acre (Palestine / Syria)',
    reasonOrResult:
      'Cezzar Ahmed Pasha and the Nizam-ı Cedid troops halted Napoleon Bonaparte before the walls of Acre, dealing him his first major defeat.',
  },
  'misir-1801-geri-alinmasi': {
    title: 'Recovery of Egypt from the French',
    commander: 'Grand Vizier Kör Yusuf Ziyaüddin Pasha',
    targets: 'El-Arish, Cairo, Alexandria (Egypt)',
    reasonOrResult:
      'The French occupation army was forced to capitulate, restoring Egypt to Ottoman sovereignty.',
  },
  'ruscuk-1811-basarisiz': {
    title: 'Ruse (Rusçuk) & Danube Campaign',
    commander: 'Grand Vizier Laz Aziz Ahmed Pasha',
    targets: 'Ruse (Rusçuk), Slobozia & Danube Line (Failed)',
    reasonOrResult:
      'Kutuzov’s encirclement at Slobozia trapped the army; the 1812 Treaty of Bucharest ceded Bessarabia to Russia.',
  },
  'navarin-1827-basarisiz': {
    title: 'Battle of Navarino',
    commander: 'Tahir Pasha & Muharrem Bey',
    targets: 'Navarino Bay / Morea (Fleet Destroyed)',
    reasonOrResult:
      'A combined British, French, and Russian fleet destroyed the Ottoman–Egyptian armada, opening the path to Greek independence.',
  },
  'edirne-1828-basarisiz': {
    title: 'Russo-Turkish War of 1828–1829 (Edirne)',
    commander: 'Grand Vizier Reşid Mehmed Pasha',
    targets: 'Varna, Shumen, Edirne (Failed)',
    reasonOrResult:
      'With Russian forces reaching Edirne, the 1829 Treaty of Adrianople was signed and Greece gained independence.',
  },
  'nizip-1839-basarisiz': {
    title: 'Battle of Nezib (Nizip)',
    commander: 'Hafız Mehmed Pasha',
    targets: 'Birecik, Nizip & Northern Syria (Failed)',
    reasonOrResult:
      'A heavy defeat by Ibrahim Pasha of Egypt led to the settlement of the Egyptian Crisis via the 1840 Convention of London.',
  },
  'sinop-1853-basarisiz': {
    title: 'Battle of Sinop',
    commander: 'Patrona Osman Pasha',
    targets: 'Sinop Harbor (Black Sea Squadron Destroyed)',
    reasonOrResult:
      'Admiral Nakhimov’s raid burned the Ottoman squadron, prompting Britain and France to enter the Crimean War.',
  },
  'kirim-1853-savasi': {
    title: 'Crimean War — Danube, Silistra & Sevastopol',
    commander: 'Field Marshal Ömer Lütfi Pasha',
    targets: 'Silistra, Eupatoria (Gözleve), Sevastopol (Crimea)',
    reasonOrResult:
      'The defense of Silistra and the allied victory at Sevastopol halted Russian expansion under the 1856 Treaty of Paris.',
  },
  'plevne-1877-basarisiz': {
    title: 'Siege of Plevna (Russo-Turkish War of 1877–78)',
    commander: 'Gazi Osman Pasha',
    targets: 'Vidin, Plevna (Bulgaria — Failed)',
    reasonOrResult:
      'A legendary 145-day defense stalled the Russian advance for months, but its eventual fall led to the Treaty of Berlin.',
  },
  'aziziye-erzurum-1877': {
    title: 'Aziziye Bastion & Defense of Erzurum (1877–78 War)',
    commander: 'Gazi Ahmed Muhtar Pasha',
    targets: 'Deveboynu, Aziziye Bastion, Erzurum',
    reasonOrResult:
      'With the support of Nene Hatun and the citizens of Erzurum, Aziziye Bastion was retaken and Erzurum never fell during the war.',
  },
  'domeke-1897': {
    title: 'Battle of Domokos & Thessaly Campaign',
    commander: 'Gazi Edhem Pasha',
    targets: 'Elassona, Larissa (Yenişehir), Domokos (Thessaly)',
    reasonOrResult:
      'The Greek army was decisively defeated in Thessaly, though Great Power intervention resulted in autonomy for Crete.',
  },
  'trablus-balkan-1911-basarisiz': {
    title: 'Tripolitania, Derna & Tobruk Resistance',
    commander: 'Enver Bey & Mustafa Kemal',
    targets: 'Benghazi, Derna, Tobruk (Libya — Failed)',
    reasonOrResult:
      'Although the Italian advance was contained on the coast, the outbreak of the Balkan War forced the cession of Libya in the 1912 Treaty of Ouchy.',
  },
  'birinci-balkan-1912-basarisiz': {
    title: 'First Balkan War',
    commander: 'Nazım Pasha & Abdullah Pasha',
    targets: 'Kırklareli, Lüleburgaz, Edirne, Çatalca (Failed)',
    reasonOrResult:
      'Rumelia was lost to the Balkan League; the army held the Çatalca line and the Treaty of London was signed.',
  },
  'ikinci-balkan-edirne-1913': {
    title: 'Second Balkan War — Liberation of Edirne',
    commander: 'Enver Bey & Hurşit Pasha',
    targets: 'Lüleburgaz, Kırklareli, Edirne',
    reasonOrResult:
      'Taking advantage of the war among the Balkan states, Ottoman forces recovered Edirne and Eastern Thrace.',
  },
  'sarikamis-1914-basarisiz': {
    title: 'Battle of Sarıkamış (Caucasus Campaign)',
    commander: 'Enver Pasha',
    targets: 'Köprüköy, Allahuekber Mountains, Sarıkamış (Failed)',
    reasonOrResult:
      'Severe winter conditions, freezing temperatures, and supply failures ended the encirclement offensive in catastrophic losses.',
  },
  'kanal-suveys-1915-basarisiz': {
    title: 'First Suez Canal Offensive',
    commander: 'Cemal Pasha',
    targets: 'Beersheba, Sinai Desert, Suez Canal (Failed)',
    reasonOrResult:
      'Troops crossed the Sinai to reach the Canal, but British firepower superiority and supply difficulties forced a withdrawal.',
  },
  'canakkale-1915': {
    title: 'Gallipoli (Çanakkale) Naval & Land Victory',
    commander: 'Mustafa Kemal, Cevat Pasha & Esat Pasha',
    targets: 'Dardanelles, Arıburnu (Anzac Cove), Anafartalar, Seddülbahir',
    reasonOrResult:
      'The March 18 naval victory and the Gallipoli land battles repelled the Allied fleet and expeditionary armies from the Straits.',
  },
  'kutul-amare-1916': {
    title: 'Siege of Kut al-Amara',
    commander: 'Halil Kut Pasha',
    targets: 'Ctesiphon (Selman-ı Pak), Kut al-Amara (Iraq)',
    reasonOrResult:
      'General Townshend’s 13,000-strong British division surrendered after a 147-day siege.',
  },
  'medine-mudafaasi-1916-basarisiz': {
    title: 'Defense of Medina (Hejaz Front)',
    commander: 'Fahreddin Pasha',
    targets: 'Hejaz Railway, Medina (Evacuated After Mudros)',
    reasonOrResult:
      'Fahreddin Pasha, the “Tiger of the Desert,” defended Medina for two years and seven months before surrendering in January 1919 on orders following the Armistice of Mudros.',
  },
  'kafkas-suriye-1917-basarisiz': {
    title: 'Gaza & Palestine Front',
    commander: 'Mustafa Kemal Pasha & Cemal Pasha',
    targets: 'Gaza, Jerusalem, Damascus, Aleppo (Failed)',
    reasonOrResult:
      'Despite victories at First and Second Gaza, British offensives captured Jerusalem and Damascus; the front was finally held north of Aleppo.',
  },
  'baku-kafkas-islam-ordusu-1918': {
    title: 'Islamic Army of the Caucasus — Liberation of Baku',
    commander: 'Nuri Killigil Pasha',
    targets: 'Ganja, Goychay, Baku (Azerbaijan)',
    reasonOrResult:
      'Baku was liberated on September 15, 1918, securing the capital of the Azerbaijan Democratic Republic.',
  },
};
