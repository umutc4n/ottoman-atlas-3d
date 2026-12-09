import type { TerritoryRule } from '../engine/GeoTerritoryLayer';
import type { AcquisitionMethod } from '../types/ottoman';

/**
 * Verified historical Ottoman acquisition method, entry year, and exit year
 * for ALL 81 provinces of Turkey + 31 World countries/regions (including
 * dowry/inheritance, purchase/diplomacy, and famous failed sieges like Austria/Vienna).
 */
type CompactRule = readonly [
  geoName: string,
  displayLabel: string,
  conqueredYear: number,
  lostYear: number,
  linkedRecordId: string,
  method: AcquisitionMethod
];

const TURKEY_81_PROVINCES: readonly CompactRule[] = [
  // Kuruluş Çekirdeği (1299–1354)
  ['Bilecik', 'Bilecik', 1299, 1922, 'bilecik', 'conquest'],
  ['Eskişehir', 'Eskişehir', 1299, 1922, 'eskisehir', 'conquest'],
  ['Sakarya', 'Sakarya', 1324, 1922, 'izmit', 'conquest'],
  ['Bolu', 'Bolu', 1324, 1922, 'izmit', 'conquest'],
  ['Düzce', 'Düzce', 1324, 1922, 'izmit', 'conquest'],
  ['Bursa', 'Bursa', 1326, 1922, 'bursa', 'conquest'],
  ['Yalova', 'Yalova', 1326, 1922, 'bursa', 'conquest'],
  ['Kocaeli', 'Kocaeli (İzmit)', 1337, 1922, 'izmit', 'conquest'],
  ['Balıkesir', 'Balıkesir (Karesi)', 1345, 1922, 'balikesir', 'diplomacy'],
  ['Çanakkale', 'Çanakkale (Çimpe & Gelibolu)', 1353, 1922, 'cimpe', 'diplomacy'],
  ['Ankara', 'Ankara', 1354, 1922, 'ankara', 'diplomacy'],
  // Trakya & Batı Anadolu — Çeyiz / Satın Alma / Fetih (1357–1429)
  ['Tekirdağ', 'Tekirdağ', 1357, 1922, 'tekirdag', 'conquest'],
  ['Edirne', 'Edirne', 1361, 1922, 'edirne', 'conquest'],
  ['Kırklareli', 'Kırklareli', 1363, 1922, 'edirne', 'conquest'],
  ['Kütahya', 'Kütahya (Germiyan Çeyizi)', 1381, 1922, 'kutahya', 'dowry'],
  ['Uşak', 'Uşak (Germiyan Mirası)', 1381, 1922, 'kutahya', 'dowry'],
  ['Afyon', 'Afyonkarahisar (Germiyan Vasiyeti)', 1429, 1922, 'afyon', 'dowry'],
  ['Isparta', 'Isparta (Hamitoğulları Satın Alma)', 1381, 1922, 'isparta', 'diplomacy'],
  ['Burdur', 'Burdur (Hamitoğulları Satın Alma)', 1381, 1922, 'isparta', 'diplomacy'],
  ['Manisa', 'Manisa (Saruhan)', 1390, 1922, 'manisa', 'conquest'],
  ['Aydın', 'Aydın', 1390, 1922, 'aydin', 'conquest'],
  ['Denizli', 'Denizli', 1391, 1922, 'aydin', 'conquest'],
  ['Muğla', 'Muğla (Menteşe)', 1391, 1922, 'aydin', 'conquest'],
  ['Antalya', 'Antalya', 1391, 1922, 'antalya', 'conquest'],
  ['Çankırı', 'Çankırı', 1392, 1922, 'ankara', 'conquest'],
  ['Zonguldak', 'Zonguldak', 1392, 1922, 'amasra', 'conquest'],
  ['Karabük', 'Karabük', 1392, 1922, 'amasra', 'conquest'],
  ['Amasya', 'Amasya', 1393, 1922, 'amasya', 'diplomacy'],
  ['Sivas', 'Sivas', 1398, 1922, 'sivas', 'conquest'],
  ['Tokat', 'Tokat', 1398, 1922, 'amasya', 'conquest'],
  ['Çorum', 'Çorum', 1398, 1922, 'amasya', 'conquest'],
  ['Yozgat', 'Yozgat (Bozok)', 1398, 1922, 'sivas', 'conquest'],
  ['Kırşehir', 'Kırşehir', 1398, 1922, 'ankara', 'conquest'],
  ['Kırıkkale', 'Kırıkkale', 1398, 1922, 'ankara', 'conquest'],
  ['Samsun', 'Samsun', 1419, 1922, 'samsun', 'conquest'],
  ['İzmir', 'İzmir', 1425, 1922, 'izmir', 'conquest'],
  // Fatih Dönemi: İstanbul, Karadeniz, Karaman (1453–1473)
  ['İstanbul', 'İstanbul', 1453, 1922, 'istanbul', 'conquest'],
  ['Bartın', 'Bartın (Amasra)', 1459, 1922, 'amasra', 'diplomacy'],
  ['Kastamonu', 'Kastamonu', 1461, 1922, 'sinop', 'diplomacy'],
  ['Sinop', 'Sinop', 1461, 1922, 'sinop', 'diplomacy'],
  ['Trabzon', 'Trabzon', 1461, 1922, 'trabzon', 'conquest'],
  ['Giresun', 'Giresun', 1461, 1922, 'trabzon', 'conquest'],
  ['Ordu', 'Ordu', 1461, 1922, 'samsun', 'conquest'],
  ['Rize', 'Rize', 1461, 1922, 'trabzon', 'conquest'],
  ['Gümüşhane', 'Gümüşhane', 1461, 1922, 'trabzon', 'conquest'],
  ['Konya', 'Konya', 1468, 1922, 'konya', 'conquest'],
  ['Karaman', 'Karaman', 1468, 1922, 'konya', 'conquest'],
  ['Aksaray', 'Aksaray', 1468, 1922, 'konya', 'conquest'],
  ['Kayseri', 'Kayseri', 1468, 1922, 'kayseri', 'conquest'],
  ['Nevşehir', 'Nevşehir', 1468, 1922, 'kayseri', 'conquest'],
  ['Niğde', 'Niğde', 1471, 1922, 'konya', 'conquest'],
  // Yavuz Dönemi: Doğu ve Güneydoğu Anadolu + Çukurova (1514–1517)
  ['Erzurum', 'Erzurum', 1514, 1922, 'erzurum', 'conquest'],
  ['Erzincan', 'Erzincan', 1514, 1922, 'erzurum', 'conquest'],
  ['Bayburt', 'Bayburt', 1514, 1922, 'erzurum', 'conquest'],
  ['Ağrı', 'Ağrı', 1514, 1922, 'erzurum', 'conquest'],
  ['Iğdır', 'Iğdır', 1514, 1922, 'kars', 'conquest'],
  ['Diyarbakır', 'Diyarbakır (İdris-i Bitlisi Diplomasisi)', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Bitlis', 'Bitlis (Barışçıl Katılım)', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Siirt', 'Siirt (Barışçıl Katılım)', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Batman', 'Batman (Barışçıl Katılım)', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Şırnak', 'Şırnak (Barışçıl Katılım)', 1515, 1922, 'mardin', 'diplomacy'],
  ['Muş', 'Muş', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Bingöl', 'Bingöl', 1515, 1922, 'diyarbakir', 'diplomacy'],
  ['Elazığ', 'Elazığ (Harput)', 1515, 1922, 'diyarbakir', 'conquest'],
  ['Tunceli', 'Tunceli', 1515, 1922, 'erzurum', 'conquest'],
  ['Kahramanmaraş', 'Kahramanmaraş', 1515, 1922, 'kahramanmaras', 'conquest'],
  ['Adıyaman', 'Adıyaman', 1515, 1922, 'kahramanmaras', 'conquest'],
  ['Mersin', 'Mersin (İçel)', 1516, 1922, 'adana', 'conquest'],
  ['Hatay', 'Hatay (Antakya)', 1516, 1922, 'gaziantep', 'conquest'],
  ['Gaziantep', 'Gaziantep (Ayıntab)', 1516, 1922, 'gaziantep', 'diplomacy'],
  ['Kilis', 'Kilis', 1516, 1922, 'gaziantep', 'diplomacy'],
  ['Şanlıurfa', 'Şanlıurfa (Ruha)', 1516, 1922, 'sanliurfa', 'diplomacy'],
  ['Mardin', 'Mardin', 1516, 1922, 'mardin', 'conquest'],
  ['Malatya', 'Malatya', 1516, 1922, 'malatya', 'conquest'],
  ['Adana', 'Adana (Ramazanoğulları Bağlılığı)', 1517, 1922, 'adana', 'diplomacy'],
  ['Osmaniye', 'Osmaniye (Ramazanoğulları Bağlılığı)', 1517, 1922, 'adana', 'diplomacy'],
  // Kanuni & III. Murad: Doğu Serhaddi (1534–1548)
  ['Kars', 'Kars', 1534, 1922, 'kars', 'conquest'],
  ['Ardahan', 'Ardahan', 1534, 1922, 'kars', 'conquest'],
  ['Artvin', 'Artvin', 1536, 1922, 'trabzon', 'conquest'],
  ['Van', 'Van', 1548, 1922, 'van', 'conquest'],
  ['Hakkari', 'Hakkari', 1548, 1922, 'van', 'conquest'],
];

const WORLD_OTTOMAN_COUNTRIES: readonly CompactRule[] = [
  // Balkanlar & Orta Avrupa
  ['Bulgaria', 'Bulgaristan (Filibe / Sofya)', 1363, 1878, 'filibe', 'conquest'],
  ['Republic of Serbia', 'Sırbistan (Niş / Belgrad)', 1386, 1878, 'belgrad', 'conquest'],
  ['Kosovo', 'Kosova (Priştine)', 1389, 1912, 'kosova', 'conquest'],
  ['Macedonia', 'Makedonya (Üsküp)', 1392, 1912, 'uskup', 'conquest'],
  ['Romania', 'Romanya (Eflak / Boğdan Tabiiyeti)', 1417, 1878, 'bukres', 'diplomacy'],
  ['Greece', 'Yunanistan (Selanik / Mora / Atina)', 1430, 1829, 'selanik', 'conquest'],
  ['Bosnia and Herzegovina', 'Bosna-Hersek (Saraybosna)', 1463, 1878, 'saraybosna', 'conquest'],
  ['Albania', 'Arnavutluk (İşkodra)', 1479, 1913, 'iskodra', 'conquest'],
  ['Moldova', 'Boğdan / Moldova', 1484, 1812, 'akkerman', 'conquest'],
  ['Montenegro', 'Karadağ', 1496, 1878, 'iskodra', 'conquest'],
  ['Croatia', 'Hırvatistan (Slavonya)', 1526, 1699, 'zigetvar', 'conquest'],
  ['Hungary', 'Macaristan (Budin)', 1541, 1699, 'budin', 'conquest'],
  ['Slovakia', 'Uyvar (Kuzey Macaristan)', 1663, 1699, 'budin', 'conquest'],
  // Başarısız Kuşatma / Alınamayan Hedef Ülke (Viyana Kuşatması)
  ['Austria', 'Avusturya (Viyana Kuşatması — Alınamadı)', 1529, 1683, 'viyana-1529', 'failed_attempt'],
  // Akdeniz & Kafkasya
  ['Cyprus', 'Kıbrıs', 1571, 1878, 'kibris', 'conquest'],
  ['Northern Cyprus', 'Kıbrıs (Kuzey)', 1571, 1878, 'kibris', 'conquest'],
  ['Georgia', 'Gürcistan (Tiflis / Batum)', 1578, 1801, 'kars', 'conquest'],
  ['Armenia', 'Revan (Erivan)', 1578, 1828, 'kars', 'conquest'],
  ['Azerbaijan', 'Şirvan / Azerbaycan', 1578, 1603, 'kars', 'conquest'],
  // Orta Doğu & Hicaz
  ['Syria', 'Suriye (Halep / Şam)', 1516, 1918, 'sam', 'conquest'],
  ['Lebanon', 'Lübnan (Beyrut)', 1516, 1918, 'beyrut', 'conquest'],
  ['Israel', 'Filistin (Kudüs — Savaşsız Teslim)', 1516, 1917, 'kudus', 'diplomacy'],
  ['West Bank', 'Filistin (Kudüs / Batı Şeria — Savaşsız Teslim)', 1516, 1917, 'kudus', 'diplomacy'],
  ['Jordan', 'Ürdün', 1516, 1918, 'sam', 'conquest'],
  ['Iraq', 'Irak (Bağdat / Musul / Basra)', 1534, 1917, 'bagdat', 'conquest'],
  ['Kuwait', 'Kuveyt (Basra Sancağı)', 1546, 1914, 'basra', 'conquest'],
  ['Saudi Arabia', 'Hicaz (Mekke & Medine — Barışçıl Bağlılık)', 1517, 1916, 'mekke', 'diplomacy'],
  ['Yemen', 'Yemen', 1538, 1918, 'mekke', 'conquest'],
  // Kuzey Afrika
  ['Egypt', 'Mısır (Kahire / İskenderiye)', 1517, 1882, 'kahire', 'conquest'],
  ['Algeria', 'Cezayir (Barbaros Gönüllü Katılımı)', 1533, 1830, 'cezayir', 'diplomacy'],
  ['Libya', 'Trablusgarp (Libya)', 1551, 1912, 'trablusgarp', 'conquest'],
  ['Tunisia', 'Tunus', 1574, 1881, 'tunus', 'conquest'],
];

export function buildTurkeyTerritoryRules(): Map<string, TerritoryRule> {
  const map = new Map<string, TerritoryRule>();
  for (const [geoName, label, conqueredYear, lostYear, linkedRecordId, acquisitionMethod] of TURKEY_81_PROVINCES) {
    map.set(geoName, {
      key: `tr:${geoName}`,
      label,
      conqueredYear,
      lostYear,
      linkedRecordId,
      acquisitionMethod,
      isTurkeyProvince: true,
    });
  }
  return map;
}

export function buildWorldCountryRules(): Map<string, TerritoryRule> {
  const map = new Map<string, TerritoryRule>();
  for (const [geoName, label, conqueredYear, lostYear, linkedRecordId, acquisitionMethod] of WORLD_OTTOMAN_COUNTRIES) {
    map.set(geoName, {
      key: `world:${geoName}`,
      label,
      conqueredYear,
      lostYear,
      linkedRecordId,
      acquisitionMethod,
      isTurkeyProvince: false,
    });
  }
  return map;
}
