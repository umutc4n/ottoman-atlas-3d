# Osmanlı Atlası 3D (1299–1922)

**Canlı Demo:** https://umutc4n.github.io/ottoman-atlas-3d/ · **Son Sürüm:** [v2.2.1](https://github.com/umutc4n/ottoman-atlas-3d/releases/tag/v2.2.1)

[![Osmanlı Atlası 3D — Canlı Demo Önizleme](docs/preview.png)](https://umutc4n.github.io/ottoman-atlas-3d/)

### Tanıtım Videosu (1299–1922 Canlı Hareketli Harita)

https://github.com/umutc4n/ottoman-atlas-3d/releases/download/v2.2.1/ottoman-atlas-launch-v2.2.mp4

> Tarayıcı oynatıcısı görünmezse videoyu doğrudan buradan izleyebilir veya indirebilirsiniz: [ottoman-atlas-launch-v2.2.mp4](https://github.com/umutc4n/ottoman-atlas-3d/releases/download/v2.2.1/ottoman-atlas-launch-v2.2.mp4)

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
- **272 Kayıtlı Sefer (5 Dönem · 10 Modüler Arşiv):** Kuruluş (56), Yükselme (78 — Kanuni'nin 13 Sefer-i Hümayunu dahil), Duraklama (47), Gerileme (36) ve Dağılma (55) dönemlerindeki kara, deniz, kuşatma, diplomasi ve cephe seferleri + anlık arama.
- **5 Dilde %100 Yerelleştirme & Gerçek Arapça RTL:** Türkçe (`tr`), İngilizce (`en`), Arapça (`ar` — tam RTL panel aynalama), Fransızca (`fr`) ve Rusça (`ru`) — tüm arayüz, 3B harita etiketleri, 40 yıllık olayı, 272 sefer ve 89 yerleşim kaydı.
- **Dünya Haritası Gezinmesi & Taşınabilir Paneller:** Sol sürükle kaydır, sağ sürükle 3B eğ/döndür, tekerlek imlece yakınlaş; tüm paneller fare ve klavye ok tuşlarıyla taşınabilir.

## Modüler OOP Mimari

- **`src/data/`**: Bildirime dayalı tarihsel kayıtlar (`ottomanConquests.ts`), 81 il + ülke GeoJSON kuralları (`ottomanTerritories.ts`), 272 seferlik 10 modüler dönem arşivi (`campaigns/` + `ottomanCampaigns.ts`), 40 siyasi/idari/kültürel dönüm noktası (`ottomanChronicle.ts`), dönem/padişah/başkent verisi (`ottomanPeriods.ts`).
- **`src/i18n/`**: `LocalizationService`, `HistoricalContentLocalizer`, 5 dil arayüz sözlüğü (`locales/`) ve tam tarih verisi çeviri paketleri (`content/`).
- **`src/domain/`**: `ConquestRepository` (CRUD, `localStorage`, JSON içe/dışa aktarma, kronolojik filtreleme), `CampaignRepository`, `TimelineController`.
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
