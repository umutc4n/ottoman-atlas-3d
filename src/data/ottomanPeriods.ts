import type { CapitalReign, OttomanPeriodMeta, SultanReign } from '../types/ottoman';

export const OTTOMAN_MIN_YEAR = 1299;
export const OTTOMAN_MAX_YEAR = 1922;

export const OTTOMAN_PERIODS: readonly OttomanPeriodMeta[] = [
  {
    id: 'kurulus',
    label: 'Kuruluş',
    startYear: 1299,
    endYear: 1453,
    accentHex: '#d97706',
    description: 'Söğüt beyliğinden Balkanlar ve Anadolu merkezli imparatorluğa geçiş.',
  },
  {
    id: 'yukselme',
    label: 'Yükselme',
    startYear: 1453,
    endYear: 1579,
    accentHex: '#dc2626',
    description: 'İstanbul’un fethi ile üç kıtaya yayılan cihan devleti dönemi.',
  },
  {
    id: 'duraklama',
    label: 'Duraklama',
    startYear: 1579,
    endYear: 1699,
    accentHex: '#ca8a04',
    description: 'Doğu ve Batı’da en geniş sınırlara ulaşma ve Karlofça’ya giden süreç.',
  },
  {
    id: 'gerileme',
    label: 'Gerileme',
    startYear: 1699,
    endYear: 1792,
    accentHex: '#9333ea',
    description: 'Toprak kayıplarının başladığı ve diplomasi ile ıslahat arayışlarının hızlandığı dönem.',
  },
  {
    id: 'dagilma',
    label: 'Dağılma',
    startYear: 1792,
    endYear: 1922,
    accentHex: '#475569',
    description: 'Tanzimat, Meşrutiyet, Balkan ve I. Dünya Savaşları ile Saltanatın kaldırılması.',
  },
] as const;

export const OTTOMAN_CAPITALS: readonly CapitalReign[] = [
  { name: 'Söğüt', startYear: 1299, endYear: 1326, lat: 40.0189, lng: 30.1819 },
  { name: 'Bursa', startYear: 1326, endYear: 1365, lat: 40.1826, lng: 29.0665 },
  { name: 'Edirne', startYear: 1365, endYear: 1453, lat: 41.6771, lng: 26.5557 },
  { name: 'İstanbul (Konstantiniyye)', startYear: 1453, endYear: 1922, lat: 41.0082, lng: 28.9784 },
] as const;

export const OTTOMAN_SULTANS: readonly SultanReign[] = [
  { name: 'Osman Gazi', startYear: 1299, endYear: 1326, title: 'Kurucu Bey' },
  { name: 'Orhan Gazi', startYear: 1326, endYear: 1362, title: 'Sultanü’l-Guzât' },
  { name: 'I. Murad', startYear: 1362, endYear: 1389, title: 'Hüdâvendigâr' },
  { name: 'I. Bayezid', startYear: 1389, endYear: 1402, title: 'Yıldırım' },
  { name: 'Fetret Devri', startYear: 1402, endYear: 1413, title: 'Şehzadeler Mücadelesi' },
  { name: 'I. Mehmed', startYear: 1413, endYear: 1421, title: 'Çelebi' },
  { name: 'II. Murad', startYear: 1421, endYear: 1451, title: 'Koca Murad' },
  { name: 'II. Mehmed', startYear: 1451, endYear: 1481, title: 'Fatih' },
  { name: 'II. Bayezid', startYear: 1481, endYear: 1512, title: 'Veli' },
  { name: 'I. Selim', startYear: 1512, endYear: 1520, title: 'Yavuz' },
  { name: 'I. Süleyman', startYear: 1520, endYear: 1566, title: 'Kanuni' },
  { name: 'II. Selim', startYear: 1566, endYear: 1574, title: 'Sarı Selim' },
  { name: 'III. Murad', startYear: 1574, endYear: 1595, title: 'Padişah' },
  { name: 'III. Mehmed', startYear: 1595, endYear: 1603, title: 'Eğri Fatihi' },
  { name: 'I. Ahmed', startYear: 1603, endYear: 1617, title: 'Bahti' },
  { name: 'I. Mustafa & II. Osman', startYear: 1617, endYear: 1623, title: 'Genç Osman Dönemi' },
  { name: 'IV. Murad', startYear: 1623, endYear: 1640, title: 'Bağdat Fatihi' },
  { name: 'İbrahim', startYear: 1640, endYear: 1648, title: 'Padişah' },
  { name: 'IV. Mehmed', startYear: 1648, endYear: 1687, title: 'Avcı' },
  { name: 'II. Süleyman & II. Ahmed', startYear: 1687, endYear: 1695, title: 'Padişah' },
  { name: 'II. Mustafa', startYear: 1695, endYear: 1703, title: 'Padişah' },
  { name: 'III. Ahmed', startYear: 1703, endYear: 1730, title: 'Lale Devri' },
  { name: 'I. Mahmud', startYear: 1730, endYear: 1754, title: 'Padişah' },
  { name: 'III. Osman & III. Mustafa', startYear: 1754, endYear: 1774, title: 'Padişah' },
  { name: 'I. Abdülhamid', startYear: 1774, endYear: 1789, title: 'Padişah' },
  { name: 'III. Selim', startYear: 1789, endYear: 1807, title: 'Nizam-ı Cedid' },
  { name: 'IV. Mustafa & II. Mahmud', startYear: 1807, endYear: 1839, title: 'Adli' },
  { name: 'Abdülmecid', startYear: 1839, endYear: 1861, title: 'Tanzimat' },
  { name: 'Abdülaziz', startYear: 1861, endYear: 1876, title: 'Padişah' },
  { name: 'II. Abdülhamid', startYear: 1876, endYear: 1909, title: 'Meşrutiyet' },
  { name: 'V. Mehmed Reşad', startYear: 1909, endYear: 1918, title: 'Padişah' },
  { name: 'VI. Mehmed Vahdeddin', startYear: 1918, endYear: 1922, title: 'Son Padişah' },
] as const;

export const REGION_LIST = [
  'Anadolu',
  'Rumeli & Balkanlar',
  'Orta Doğu & Hicaz',
  'Kuzey Afrika',
  'Adalar & Karadeniz',
  'Orta Avrupa & Akdeniz (Kuşatmalar)',
] as const;
