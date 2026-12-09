# Osmanlı Atlası 3D (1299–1922)

**Canlı Demo:** https://umutc4n.github.io/ottoman-atlas-3d/ · **Son Sürüm:** [v2.0.0](https://github.com/umutc4n/ottoman-atlas-3d/releases/tag/v2.0.0)

[![Osmanlı Atlası 3D — Canlı Demo Önizleme](docs/preview.png)](https://umutc4n.github.io/ottoman-atlas-3d/)

### Tanıtım Videosu (1299–1918 Canlı Timelapse)

https://github.com/umutc4n/ottoman-atlas-3d/releases/download/v2.0.0/ottoman-atlas-v2-linkedin.mp4

> Tarayıcı oynatıcısı görünmezse videoyu doğrudan buradan izleyebilir veya indirebilirsiniz: [ottoman-atlas-v2-linkedin.mp4](https://github.com/umutc4n/ottoman-atlas-3d/releases/download/v2.0.0/ottoman-atlas-v2-linkedin.mp4)

---

Osmanlı Devleti'nin kuruluşundan (1299) Saltanatın kaldırılmasına (1922) kadar **askeri fetihleri, çeyiz/miras katılımlarını, diplomasi/satın alma yoluyla savaşsız alınan toprakları, başarısız kuşatmaları ve toprak kayıplarını** **React 19 + TypeScript + Tailwind CSS + Three.js** ile yüksek çözünürlüklü kuşbakışı harita üzerinde yönetmenizi sağlayan modüler, nesne yönelimli açık kaynak tarih atlası.

## Öne Çıkan Özellikler

- **6 Tarihsel Durum Kodlaması:**
  - **Askeri Fetih** (Yeşil) — Bursa, Edirne, İstanbul, Trabzon, Belgrad, Budin, Bağdat, Kahire, Kıbrıs, Girit, Kamaniçe.
  - **Çeyiz / Miras / Vasiyet** (Mor) — Germiyanoğulları çeyizi (Kütahya, Uşak · 1381) ve II. Yakub Bey vasiyeti (Afyonkarahisar · 1429).
  - **Diplomasi / Satın Alma / Savaşsız Teslim** (Mavi) — Çimpe Kalesi (1353), Hamitoğulları'ndan 80.000 altına satın alma (Isparta, Burdur · 1381), Eflak/Kırım himayesi, İdris-i Bitlisi diplomasisi (Diyarbakır · 1515), Kudüs savaşsız teslimi (1516), Hicaz/Mekke-Medine bağlılığı (1517), Barbaros'un Cezayir katılımı (1533).
  - **Denenmiş / Alınamamış Seferler** (Kırmızı kesikli şerit + `×`) — Belgrad (1456), Rodos (1480), Otranto (1480–1481), I. Viyana (1529), Korfu (1537), Büyük Malta Kuşatması (1565), Astarhan (1569), Hotin (1621), II. Viyana Kuşatması (1683).
  - **Bu Dönem Kaybedilen** (Turuncu) & **Önceki Kayıp** (Gri) — Karlofça (1699), Küçük Kaynarca (1774), Edirne (1829), Berlin (1878), Balkan Savaşları (1912), Mondros (1918).
- **Kesin Kronolojik Gizlilik (Gelecekten Spoiler Yok):** Hangi yıldaysanız `Devlet Defteri` (Yıllık, Toprak, Sefer) yalnızca o yıla kadar yaşanmış siyasi, idari, ekonomik, kültürel ve askeri olayları gösterir.
- **Gerçek GeoJSON Sınırlar & 3 Harita Modu:** Türkiye'nin 81 ili (`public/geo/tr-provinces.json`) + 30'dan fazla ülke (`public/geo/world-countries.json`) üzerinde **Politik (EU5 tarzı)**, **Uydu** ve **Topo** harita görünümleri.
- **Dünya Haritası Gezinmesi & Taşınabilir Paneller:** Sol sürükle kaydır, sağ sürükle 3B eğ/döndür, tekerlek imlece yakınlaş; tüm paneller fare ve klavye ok tuşlarıyla taşınabilir.

## Modüler OOP Mimari

- **`src/data/`**: Bildirime dayalı tarihsel kayıtlar (`ottomanConquests.ts`), 81 il + ülke GeoJSON kuralları (`ottomanTerritories.ts`), 39 sefer rotası (`ottomanCampaigns.ts`), 40 siyasi/idari/kültürel dönüm noktası (`ottomanChronicle.ts`), dönem/padişah/başkent verisi (`ottomanPeriods.ts`).
- **`src/domain/`**: `ConquestRepository` (CRUD, `localStorage`, JSON içe/dışa aktarma, kronolojik filtreleme), `TimelineController`.
- **`src/engine/`** (Saf Three.js Motoru): `MapPalette`, `GeoProjection`, `BasemapTileLayer`, `GeoTerritoryLayer`, `CampaignArrowLayer` (düz kartografik şerit oklar), `SettlementLayer`, `CameraController`, `OttomanMapEngine`.
- **`src/components/`**: `DraggablePanel`, `TopHeaderBar`, `TimelineDock`, `DirectoryPanel`, `SettlementInspector`, `LegendFilterBar`, `MapNavigationControls`, `OttomanMapCanvas`, `RecordFormModal`.

## Yerel Kurulum

```bash
git clone https://github.com/umutc4n/ottoman-atlas-3d.git
cd ottoman-atlas-3d
npm install
npm run dev
```

Üretim derlemesi ve tip denetimi:

```bash
npm run typecheck
npm run build
```

## Lisans

[MIT](LICENSE)
