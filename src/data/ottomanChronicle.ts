export type ChronicleCategory =
  | 'siyasi'
  | 'idari_hukuk'
  | 'kultur_bilim'
  | 'ekonomi'
  | 'antlasma'
  | 'askeri';

export interface HistoricalEvent {
  id: string;
  year: number;
  title: string;
  category: ChronicleCategory;
  summary: string;
  actor?: string;
}

const UNIFIED_CHRONICLE_BADGE = 'border-[#e7dfd1]/16 bg-[#1c1a17] text-[#e7dfd1]';

export const CHRONICLE_CATEGORY_META: Record<
  ChronicleCategory,
  { label: string; badgeCls: string; dotCls: string }
> = {
  siyasi: {
    label: 'Siyasi',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#c8a45d] border-[#e2c483]',
  },
  idari_hukuk: {
    label: 'İdari & Hukuk',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#3d8c68] border-[#6fb38f]',
  },
  kultur_bilim: {
    label: 'Kültür & Bilim',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#8d64a3] border-[#b796c9]',
  },
  ekonomi: {
    label: 'Ekonomi',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#d4713b] border-[#e69f75]',
  },
  antlasma: {
    label: 'Diplomasi',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#4682ab] border-[#7fb5d6]',
  },
  askeri: {
    label: 'Askeri',
    badgeCls: UNIFIED_CHRONICLE_BADGE,
    dotCls: 'bg-[#c94a4a] border-[#e08282]',
  },
};

/**
 * Political, institutional, economic, cultural, and diplomatic milestones
 * (1299–1922) so every year/era shows complete historical context beyond battles.
 */
export const OTTOMAN_CHRONICLE: readonly HistoricalEvent[] = [
  {
    id: 'evt-1299-bagimsizlik',
    year: 1299,
    title: 'Osmanlı Beyliği’nin Bağımsızlık İlanı ve İlk Hutbe',
    category: 'siyasi',
    actor: 'Osman Gazi & Dursun Fakih',
    summary: 'Karacahisar’da Osman Gazi adına ilk hutbe okundu; Dursun Fakih ilk kadı ve imam olarak atandı.',
  },
  {
    id: 'evt-1299-bac-vergisi',
    year: 1299,
    title: 'İlk Osmanlı Pazar Vergisi (Bâc-ı Bâzâr)',
    category: 'ekonomi',
    actor: 'Osman Gazi',
    summary: 'Eskişehir ve Karacahisar pazarlarında ilk düzenli vergi ve ticaret nizamı kuruldu.',
  },
  {
    id: 'evt-1302-koyunhisar',
    year: 1302,
    title: 'Koyunhisar (Bafeus) Zaferi — Tarih Sahnesine Çıkış',
    category: 'askeri',
    actor: 'Osman Gazi',
    summary: 'Bizans düzenli ordusuna karşı ilk büyük zafer (Halil İnalcık’a göre devletin fiili kuruluş yılı).',
  },
  {
    id: 'evt-1326-akce',
    year: 1326,
    title: 'İlk Osmanlı Gümüş Akçesinin Bastırılması & Divan-ı Hümayun',
    category: 'ekonomi',
    actor: 'Orhan Gazi & Alaeddin Paşa',
    summary: 'Bursa’da ilk gümüş akçe basıldı; ilk düzenli ordu (Yaya ve Müsellem) ile Divan teşkilatı kuruldu.',
  },
  {
    id: 'evt-1331-medrese',
    year: 1331,
    title: 'İlk Osmanlı Medresesi (İznik Orhaniyesi)',
    category: 'kultur_bilim',
    actor: 'Orhan Gazi & Davud-ı Kayseri',
    summary: 'İznik’te kurulan ilk medreseye Davud-ı Kayseri başmüderris atandı.',
  },
  {
    id: 'evt-1353-cimpe-diplomasi',
    year: 1353,
    title: 'Bizans İttifakı ve Çimpe Kalesi’nin Diplomatik Devri',
    category: 'antlasma',
    actor: 'Orhan Gazi & İmparator VI. Kantakuzenos',
    summary: 'Taht mücadelesinde verilen destek karşılığında savaşsız olarak Avrupa yakasında ilk üs edinildi.',
  },
  {
    id: 'evt-1362-yeniceri',
    year: 1362,
    title: 'Kapıkulu Ocağı, Yeniçeriler ve Rumeli Beylerbeyliği',
    category: 'askeri',
    actor: 'I. Murad & Çandarlı Kara Halil Paşa',
    summary: 'Pençik sistemiyle daimi profesyonel ordu kuruldu; Kazaskerlik ve Defterdarlık ihdas edildi.',
  },
  {
    id: 'evt-1365-edirne-baskent',
    year: 1365,
    title: 'Edirne’nin Başkent İlan Edilmesi',
    category: 'siyasi',
    actor: 'I. Murad',
    summary: 'Devletin idari ağırlık merkezi Rumeli’ye taşındı; Balkan fetihleri sistemli hale geldi.',
  },
  {
    id: 'evt-1381-bariscil-genisleme',
    year: 1381,
    title: 'Anadolu’da Çeyiz ve Satın Alma Diplomasisi',
    category: 'antlasma',
    actor: 'I. Murad',
    summary: 'Germiyanoğulları’ndan evlilik yoluyla çeyiz, Hamitoğulları’ndan 80.000 altınla barışçıl toprak edinildi.',
  },
  {
    id: 'evt-1402-ankara-fetret',
    year: 1402,
    title: 'Ankara Savaşı ve Fetret Devri (1402–1413)',
    category: 'siyasi',
    actor: 'Yıldırım Bayezid & Timur',
    summary: 'Timur karşısında alınan yenilgiyle Anadolu beylikleri geçici olarak yeniden kuruldu; 11 yıllık taht mücadelesi başladı.',
  },
  {
    id: 'evt-1413-ikinci-kurulus',
    year: 1413,
    title: 'Fetret Devri’nin Sonu — Devletin Yeniden Birleşmesi',
    category: 'siyasi',
    actor: 'Çelebi Mehmed (I. Mehmed)',
    summary: 'Çelebi Mehmed kardeşleriyle mücadeleyi kazanarak devletin ikinci kurucusu oldu.',
  },
  {
    id: 'evt-1429-germiyan-vasiyeti',
    year: 1429,
    title: 'Germiyanoğlu II. Yakub Bey’in Vasiyeti',
    category: 'antlasma',
    actor: 'II. Murad & II. Yakub Bey',
    summary: 'Yakub Bey’in vasiyetiyle Kütahya ve Afyon toprakları savaşsız miras yoluyla Osmanlı’ya katıldı.',
  },
  {
    id: 'evt-1444-edirne-segedin',
    year: 1444,
    title: 'Edirne-Segedin Antlaşması ve II. Murad’ın Tahtı Bırakması',
    category: 'antlasma',
    actor: 'II. Murad & II. Mehmed',
    summary: 'Macaristan ile 10 yıllık barış imzalandı; 12 yaşındaki II. Mehmed ilk kez tahta çıktı.',
  },
  {
    id: 'evt-1453-imparatorluk',
    year: 1453,
    title: 'İstanbul’un Başkent Olması ve Cihan Devleti Düzeni',
    category: 'idari_hukuk',
    actor: 'Fatih Sultan Mehmed',
    summary: 'Ortodoks Patrikhanesi’ne inanç özgürlüğü tanındı; Sahn-ı Seman ve Topkapı Sarayı temelleri atıldı.',
  },
  {
    id: 'evt-1477-kanunname',
    year: 1477,
    title: 'Kanunnâme-i Âl-i Osman (Fatih Kanunnamesi)',
    category: 'idari_hukuk',
    actor: 'Fatih Sultan Mehmed',
    summary: 'Devlet protokolü, divan yetkileri, müsadere ve merkezi imparatorluk hukuku yazılı hale getirildi.',
  },
  {
    id: 'evt-1492-sefardim',
    year: 1492,
    title: 'İspanya’dan Sürgün Edilen Sefarad Yahudilerinin Kabulü',
    category: 'siyasi',
    actor: 'II. Bayezid & Kemal Reis',
    summary: 'Osmanlı donanması İspanya’dan çıkarılan Yahudileri İstanbul, Selanik ve İzmir’e yerleştirdi; matbaa ve ticaret canlandı.',
  },
  {
    id: 'evt-1517-hilafet',
    year: 1517,
    title: 'Halifeliğin ve Kutsal Emanetlerin Osmanlı’ya Geçişi',
    category: 'siyasi',
    actor: 'Yavuz Sultan Selim',
    summary: 'Mısır ve Hicaz’ın katılımıyla Osmanlı padişahları “Hâdimü’l-Haremeyn” ve Halife unvanını üstlendi; hazine rekor seviyeye ulaştı.',
  },
  {
    id: 'evt-1535-kapitulasyon',
    year: 1535,
    title: 'Fransa ile İttifak ve İlk Ticari İmtiyazlar (Ahidname)',
    category: 'antlasma',
    actor: 'Kanuni Sultan Süleyman & I. François',
    summary: 'Habsburg bloğunu parçalamak amacıyla Fransa’ya Akdeniz ticaret imtiyazları tanındı.',
  },
  {
    id: 'evt-1557-suleymaniye',
    year: 1557,
    title: 'Süleymaniye Külliyesi’nin Açılışı',
    category: 'kultur_bilim',
    actor: 'Kanuni Sultan Süleyman & Mimar Sinan',
    summary: 'Klasik Osmanlı mimarisinin zirvesi olan Süleymaniye Camii ve dört büyük medrese tamamlandı.',
  },
  {
    id: 'evt-1577-rasathane',
    year: 1577,
    title: 'İstanbul Rasathanesi’nin Kurulması',
    category: 'kultur_bilim',
    actor: 'III. Murad & Takiyüddin',
    summary: 'Takiyüddin tarafından Tophane sırtlarında dönemin en ileri astronomi gözlemevi kuruldu.',
  },
  {
    id: 'evt-1606-zitvatorok',
    year: 1606,
    title: 'Zitvatorok Antlaşması — Diplomasi Dengesinin Değişimi',
    category: 'antlasma',
    actor: 'I. Ahmed',
    summary: 'Avusturya Arşidükü protokolde Osmanlı Padişahı’na denk sayıldı; yıllık vergi kaldırıldı.',
  },
  {
    id: 'evt-1617-ekber-ersed',
    year: 1617,
    title: 'Ekber ve Erşed (Veraset) Sistemine Geçiş',
    category: 'idari_hukuk',
    actor: 'I. Ahmed',
    summary: 'Tahta hanedanın en yaşlı ve olgun üyesinin geçmesi kuralı yerleşerek kardeş katli fiilen sona erdi.',
  },
  {
    id: 'evt-1656-koprululer',
    year: 1656,
    title: 'Köprülüler Dönemi — Mali ve İdari Toparlanma',
    category: 'idari_hukuk',
    actor: 'Köprülü Mehmed Paşa',
    summary: 'Şartlı sadrazamlıkla bütçe disiplini sağlandı, isyanlar bastırıldı ve devlet yeniden taarruz gücüne kavuştu.',
  },
  {
    id: 'evt-1699-karlofca',
    year: 1699,
    title: 'Karlofça Antlaşması — Gerileme Döneminin Başlangıcı',
    category: 'antlasma',
    actor: 'II. Mustafa & Reisülküttab Rami Mehmed Efendi',
    summary: 'Osmanlı tarihinde ilk kez geniş ölçekli toprak kaybı (Macaristan, Mora, Podolya) diplomaside kabul edildi.',
  },
  {
    id: 'evt-1718-lale-devri',
    year: 1718,
    title: 'Pasarofça Antlaşması ve Lale Devri (1718–1730)',
    category: 'kultur_bilim',
    actor: 'III. Ahmed & Nevşehirli Damat İbrahim Paşa',
    summary: 'Batı’ya ilk geçici elçilikler (Yirmisekiz Çelebi Mehmed) gönderildi; barış, kültür ve imar dönemi başladı.',
  },
  {
    id: 'evt-1727-matbaa',
    year: 1727,
    title: 'İlk Türk Matbaasının Kurulması',
    category: 'kultur_bilim',
    actor: 'İbrahim Müteferrika & Said Efendi',
    summary: 'İstanbul’da ilk Türkçe basımevi açıldı ve Vankulu Lügati basıldı.',
  },
  {
    id: 'evt-1774-kucuk-kaynarca',
    year: 1774,
    title: 'Küçük Kaynarca Antlaşması — Kırım’ın Kopuşu',
    category: 'antlasma',
    actor: 'I. Abdülhamid',
    summary: 'Kırım bağımsız oldu (1783’te Rusya ilhak etti); ilk kez savaş tazminatı ödendi ve Karadeniz Türk gölü olmaktan çıktı.',
  },
  {
    id: 'evt-1789-nizam-i-cedid',
    year: 1789,
    title: 'Nizam-ı Cedid Islahatları ve Daimi Elçilikler',
    category: 'idari_hukuk',
    actor: 'III. Selim',
    summary: 'Avrupa tarzı ilk modern ordu (Nizam-ı Cedid) ve Londra’da ilk daimi Osmanlı elçiliği açıldı.',
  },
  {
    id: 'evt-1808-sened-i-ittifak',
    year: 1808,
    title: 'Sened-i İttifak — Padişah Yetkilerinin İlk Sınırlandırılışı',
    category: 'idari_hukuk',
    actor: 'II. Mahmud & Alemdar Mustafa Paşa',
    summary: 'Merkezi otorite ile taşra ayanları arasında anayasal tarihin ilk belgesi imzalandı.',
  },
  {
    id: 'evt-1826-vaka-i-hayriye',
    year: 1826,
    title: 'Vaka-i Hayriye — Yeniçeri Ocağı’nın Kaldırılması',
    category: 'askeri',
    actor: 'II. Mahmud',
    summary: 'Yeniçeri Ocağı lağvedilerek Asâkir-i Mansûre-i Muhammediyye kuruldu; modern bakanlıklar (nazırlıklar) oluşturuldu.',
  },
  {
    id: 'evt-1839-tanzimat',
    year: 1839,
    title: 'Tanzimat Fermanı (Gülhane Hatt-ı Hümayunu)',
    category: 'idari_hukuk',
    actor: 'Sultan Abdülmecid & Mustafa Reşid Paşa',
    summary: 'Tüm tebaanın can, mal ve namus güvenliği kanun önünde eşitlik ilkesiyle güvenceye alındı.',
  },
  {
    id: 'evt-1856-islahat',
    year: 1856,
    title: 'Islahat Fermanı ve Paris Antlaşması',
    category: 'antlasma',
    actor: 'Sultan Abdülmecid',
    summary: 'Kırım Savaşı sonrası Osmanlı Avrupa devletler hukuku kapsamına alındı; azınlık hakları genişletildi.',
  },
  {
    id: 'evt-1876-mesrutiyet',
    year: 1876,
    title: 'I. Meşrutiyet ve Kanun-ı Esasi (İlk Anayasa)',
    category: 'idari_hukuk',
    actor: 'II. Abdülhamid & Mithat Paşa',
    summary: 'Türk tarihinin ilk anayasası ilan edildi ve Meclis-i Mebusan açıldı.',
  },
  {
    id: 'evt-1878-berlin',
    year: 1878,
    title: 'Berlin Antlaşması — Balkan Haritasının Yeniden Çizilmesi',
    category: 'antlasma',
    actor: 'II. Abdülhamid',
    summary: 'Sırbistan, Romanya ve Karadağ bağımsız oldu; Bulgaristan özerkleşti, Bosna-Hersek Avusturya’ya, Kıbrıs İngiltere’ye bırakıldı.',
  },
  {
    id: 'evt-1881-duyun-u-umumiye',
    year: 1881,
    title: 'Muharrem Kararnamesi ve Düyun-ı Umumiye',
    category: 'ekonomi',
    actor: 'II. Abdülhamid',
    summary: 'Dış borçların ödenmesi için uluslararası alacaklılar idaresi kuruldu; mali bağımsızlık ağır darbe aldı.',
  },
  {
    id: 'evt-1908-ikinci-mesrutiyet',
    year: 1908,
    title: 'II. Meşrutiyet’in İlanı',
    category: 'siyasi',
    actor: 'İttihat ve Terakki & II. Abdülhamid',
    summary: 'Kanun-ı Esasi yeniden yürürlüğe girdi, çok partili meclis dönemi başladı.',
  },
  {
    id: 'evt-1912-balkan-savaslari',
    year: 1912,
    title: 'Balkan Savaşları ve Trablusgarp’ın Kaybı',
    category: 'askeri',
    actor: 'V. Mehmed Reşad',
    summary: 'Uşi ve Londra antlaşmalarıyla Kuzey Afrika ve Midye-Enez batısındaki Balkan toprakları kaybedildi.',
  },
  {
    id: 'evt-1915-canakkale',
    year: 1915,
    title: 'Çanakkale Deniz ve Kara Zaferi',
    category: 'askeri',
    actor: 'Mustafa Kemal, Cevat Paşa & Esat Paşa',
    summary: 'İtilaf donanması ve çıkarma orduları Gelibolu’da durduruldu; “Çanakkale Geçilmez” destanı yazıldı.',
  },
  {
    id: 'evt-1918-mondros',
    year: 1918,
    title: 'Mondros Mütarekesi — İmparatorluğun Fiili Sonu',
    category: 'antlasma',
    actor: 'Rauf Orbay & Amiral Calthorpe',
    summary: 'I. Dünya Savaşı sona erdi; Suriye, Irak ve Hicaz elden çıktı, Anadolu işgal tehdidine açık hale geldi.',
  },
  {
    id: 'evt-1922-saltanat',
    year: 1922,
    title: 'Saltanatın Kaldırılması (1 Kasım 1922)',
    category: 'siyasi',
    actor: 'TBMM & Mustafa Kemal Paşa',
    summary: '623 yıllık Osmanlı Saltanatı resmen sona erdi; egemenlik kayıtsız şartsız millete geçti.',
  },
];
