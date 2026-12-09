# Osmanlı Fetih Atlası 3D (1299–1922)

**Canlı Demo:** https://umutc4n.github.io/ottoman-atlas-3d/

Osmanlı Devleti'nin kuruluşundan (1299) Saltanatın kaldırılmasına (1922) kadar **askeri fetihleri, çeyiz/miras katılımlarını, diplomasi/satın alma yoluyla savaşsız alınan toprakları, başarısız sefer/kuşatmaları ve kaybedilen toprakları** **React 19 + TypeScript + Tailwind CSS + Three.js** ile yüksek çözünürlüklü kuşbakışı dünya haritasında gösteren modüler, nesne yönelimli tarih atlası.

## Görsel Kodlama (6 Tarihsel Durum)

- **Yeşil — Askeri Fetih:** Savaşla fethedilen il, ilçe ve eyaletler (Bursa, Edirne, İstanbul, Trabzon, Belgrad, Budin, Bağdat, Kahire, Kıbrıs, Girit, Kamaniçe).
- **Mor — Çeyiz / Miras / Vasiyet:** Germiyanoğulları çeyizi (Kütahya, Uşak, 1381) ve II. Yakub Bey vasiyeti (Afyonkarahisar, 1429).
- **Mavi — Diplomasi / Satın Alma / Savaşsız Teslim:** Çimpe Kalesi (1353), Hamitoğulları'ndan 80.000 altına satın alma (Isparta, Burdur, 1381), Eflak/Kırım himayesi, İdris-i Bitlisi diplomasisi (Diyarbakır, 1515), Kudüs savaşsız teslimi (1516), Hicaz/Mekke-Medine bağlılığı (1517), Barbaros'un Cezayir katılımı (1533).
- **Kırmızı + Kesikli Ok (`✕`) — Denenmiş / Alınamamış Seferler:** Belgrad (1456), Rodos (1480), Otranto (1480–1481), I. Viyana (1529), Korfu (1537), Büyük Malta Kuşatması (1565), Astarhan / Don-Volga (1569), Hotin (1621), II. Viyana Kuşatması (1683).
- **Turuncu — Bu Dönem Kaybedilen:** Seçili yıl ve takip eden 4 yıl içinde antlaşma/savaşla elden çıkan topraklar (1699 Karlofça, 1774 Küçük Kaynarca, 1829 Edirne, 1878 Berlin, 1912 Balkan, 1918 Mondros).
- **Gri — Önceki Kayıp:** Daha önce kaybedilmiş toprakların tarihsel izi.

## Modüler OOP Mimari

- **`src/data/`**: Bildirime dayalı tarihsel kayıtlar (`ottomanConquests.ts`), 81 il + 32 ülke GeoJSON eşlemesi (`ottomanTerritories.ts`), 28 başarılı/başarısız sefer rotası (`ottomanCampaigns.ts`), dönem/padişah/başkent verisi (`ottomanPeriods.ts`).
- **`src/domain/`**: `ConquestRepository` (CRUD, `localStorage`, JSON içe/dışa aktarma, filtreleme), `TimelineController` (1299–1922 zaman akışı ve oynatma hızı).
- **`src/engine/`** (Saf Three.js Motoru):
  - `MapPalette.ts`: Tek kaynaklı 6 durumlu renk paleti.
  - `GeoProjection.ts`: Geniş kapsamlı WebMercator (`EPSG:3857`) projeksiyonu.
  - `BasemapTileLayer.ts`: Zoom 6 taban + yakınlaşınca otomatik akan Zoom 8 detay karoları (Uydu / Fiziki Topo / Modern Atlas).
  - `GeoTerritoryLayer.ts`: Türkiye 81 il (`public/geo/tr-provinces.json`) + dünya ülkeleri (`public/geo/world-countries.json`) GeoJSON poligonları ve kategori filtreleme.
  - `CampaignArrowLayer.ts`: Başarılı (düz ok) ve başarısız (kesikli kırmızı ok) 3B yönlü sefer okları + komutan etiketleri.
  - `SettlementLayer.ts`: Çıkıntısız düz işaretçiler ve çakışmasız ekran etiket projeksiyonu.
  - `CameraController.ts`: Dünya haritası kontrolleri (Sol sürükle = Kaydır, Sağ sürükle = 3B Eğ/Döndür, Tekerlek = İmlece Yakınlaş).
  - `OttomanMapEngine.ts`: Tüm alt sistemleri birleştiren ana sahne sınıfı.
- **`src/components/`**: Taşınabilir paneller (`DraggablePanel`), etkileşimli kategori lejantı (`LegendFilterBar`), harita navigasyon kontrolleri (`MapNavigationControls`), sekmeli fihrist & sefer listesi (`DirectoryPanel`), zaman çizelgesi (`TimelineDock`), detay kartı (`SettlementInspector`) ve kayıt ekleme/düzenleme modalı (`RecordFormModal`).

## Kurulum ve Çalıştırma

```bash
cd ottoman-atlas-3d
npm install
npm run dev
```

Üretim derlemesi ve tip denetimi:

```bash
npm run typecheck
npm run build
```
