import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  OTTOMAN_MAX_YEAR,
  OTTOMAN_MIN_YEAR,
  OTTOMAN_PERIODS,
  REGION_LIST,
} from '../data/ottomanPeriods';
import type {
  AcquisitionMethod,
  OttomanPeriodId,
  OttomanRegion,
  SettlementImportance,
  SettlementRecord,
} from '../types/ottoman';

interface RecordFormModalProps {
  initialRecord: SettlementRecord | null;
  onSave: (record: SettlementRecord) => void;
  onCancel: () => void;
}

export const RecordFormModal: React.FC<RecordFormModalProps> = ({
  initialRecord,
  onSave,
  onCancel,
}) => {
  const [name, setName] = useState(initialRecord?.name ?? '');
  const [province, setProvince] = useState(initialRecord?.province ?? '');
  const [district, setDistrict] = useState(initialRecord?.district ?? '');
  const [region, setRegion] = useState<OttomanRegion>(initialRecord?.region ?? 'Anadolu');
  const [importance, setImportance] = useState<SettlementImportance>(
    initialRecord?.importance ?? 'district'
  );
  const [acquisitionMethod, setAcquisitionMethod] = useState<AcquisitionMethod>(
    initialRecord?.acquisitionMethod ?? 'conquest'
  );
  const [conqueredYear, setConqueredYear] = useState(
    String(initialRecord?.conqueredYear ?? 1453)
  );
  const [lostYear, setLostYear] = useState(String(initialRecord?.lostYear ?? 1922));
  const [sultan, setSultan] = useState(initialRecord?.sultan ?? 'Fatih Sultan Mehmed');
  const [period, setPeriod] = useState<OttomanPeriodId>(initialRecord?.period ?? 'yukselme');
  const [battleOrTreaty, setBattleOrTreaty] = useState(initialRecord?.battleOrTreaty ?? '');
  const [lossEvent, setLossEvent] = useState(
    initialRecord?.lossEvent ?? 'Saltanatın Kaldırılması (1922)'
  );
  const [lat, setLat] = useState(String(initialRecord?.lat ?? 39.9));
  const [lng, setLng] = useState(String(initialRecord?.lng ?? 32.85));
  const [summary, setSummary] = useState(initialRecord?.summary ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cYear = Number(conqueredYear);
    const lYear = Number(lostYear);
    const latNum = Number(lat);
    const lngNum = Number(lng);

    if (!name.trim() || !province.trim()) {
      setError('Yerleşim adı ve İl/Eyalet alanı zorunludur.');
      return;
    }
    if (
      Number.isNaN(cYear) ||
      cYear < OTTOMAN_MIN_YEAR ||
      cYear > OTTOMAN_MAX_YEAR
    ) {
      setError(`Fetih yılı ${OTTOMAN_MIN_YEAR}–${OTTOMAN_MAX_YEAR} aralığında olmalıdır.`);
      return;
    }
    if (Number.isNaN(lYear) || lYear < cYear || lYear > OTTOMAN_MAX_YEAR) {
      setError('Hakimiyet sonu yılı fetih yılından küçük ve 1922’den büyük olamaz.');
      return;
    }
    if (Number.isNaN(latNum) || latNum < 13 || latNum > 52 || Number.isNaN(lngNum) || lngNum < -8 || lngNum > 54) {
      setError('Koordinatlar Osmanlı harita sınırları (Enlem 13–52, Boylam -8–54) içinde olmalıdır.');
      return;
    }

    const slug =
      initialRecord?.id ??
      `${name
        .toLowerCase()
        .replace(/[^a-z0-9ğüşöçı]+/g, '-')
        .replace(/^-|-$/g, '')}-${Date.now()}`;

    onSave({
      id: slug,
      name: name.trim(),
      province: province.trim(),
      district: district.trim() || 'Merkez',
      region,
      importance,
      acquisitionMethod,
      conqueredYear: Math.round(cYear),
      lostYear: Math.round(lYear),
      sultan: sultan.trim() || 'Belirtilmedi',
      period,
      battleOrTreaty: battleOrTreaty.trim() || 'Tarihi Kayıt',
      lossEvent: lossEvent.trim() || 'Saltanatın Kaldırılması (1922)',
      lat: latNum,
      lng: lngNum,
      summary: summary.trim() || `${province.trim()} / ${name.trim()} Osmanlı hakimiyet kaydı.`,
      capitalRange: initialRecord?.capitalRange,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initialRecord ? 'Tarihsel Kaydı Düzenle' : 'Yeni İl / İlçe Kaydı Ekle'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-xl border border-amber-500/35 bg-[#0c131f] shadow-2xl">
        <div className="flex items-center justify-between border-b border-amber-500/20 px-4 py-3">
          <h2 className="font-display text-sm font-bold tracking-wider text-amber-100 uppercase">
            {initialRecord ? `Kaydı Düzenle: ${initialRecord.name}` : 'Yeni İl / İlçe Fetih Kaydı'}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Kapat"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-amber-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] space-y-3 overflow-y-auto p-4 text-xs">
          {error && (
            <div className="rounded-lg border border-red-500/50 bg-red-950/50 px-3 py-2 text-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1">
              <span className="text-slate-300">Yerleşim Adı *</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn. Gebze"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">İl / Eyalet *</span>
              <input
                required
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                placeholder="Örn. Kocaeli"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">İlçe / Sancak</span>
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Örn. Gebze"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <label className="space-y-1">
              <span className="text-slate-300">Fetih Yılı *</span>
              <input
                type="number"
                min={OTTOMAN_MIN_YEAR}
                max={OTTOMAN_MAX_YEAR}
                value={conqueredYear}
                onChange={(e) => setConqueredYear(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Çıkış Yılı *</span>
              <input
                type="number"
                min={OTTOMAN_MIN_YEAR}
                max={OTTOMAN_MAX_YEAR}
                value={lostYear}
                onChange={(e) => setLostYear(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Enlem (Lat) *</span>
              <input
                type="number"
                step="0.0001"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Boylam (Lng) *</span>
              <input
                type="number"
                step="0.0001"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <label className="space-y-1">
              <span className="text-slate-300">Edinim Türü</span>
              <select
                value={acquisitionMethod}
                onChange={(e) => setAcquisitionMethod(e.target.value as AcquisitionMethod)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                <option value="conquest">Askeri Fetih</option>
                <option value="dowry">Çeyiz / Miras</option>
                <option value="diplomacy">Diplomasi / Satın Alma</option>
                <option value="failed_attempt">Başarısız Kuşatma</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Bölge</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as OttomanRegion)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Kademe</span>
              <select
                value={importance}
                onChange={(e) => setImportance(e.target.value as SettlementImportance)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                <option value="province">İl / Eyalet</option>
                <option value="district">İlçe / Sancak</option>
                <option value="capital">Başkent</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Dönem</span>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as OttomanPeriodId)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-100 focus:border-emerald-500 focus:outline-none"
              >
                {OTTOMAN_PERIODS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-slate-300">Padişah</span>
              <input
                value={sultan}
                onChange={(e) => setSultan(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Fetih Olayı / Antlaşma</span>
              <input
                value={battleOrTreaty}
                onChange={(e) => setBattleOrTreaty(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-slate-300">Hakimiyetten Çıkış Olayı</span>
            <input
              value={lossEvent}
              onChange={(e) => setLossEvent(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-slate-300">Tarihsel Özet</span>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-amber-50 focus:border-amber-500 focus:outline-none"
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-amber-500/20 pt-3">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-300 hover:bg-slate-800"
            >
              İptal
            </button>
            <button
              type="submit"
              className="rounded-lg border border-amber-500/60 bg-gradient-to-r from-red-800 to-amber-700 px-4 py-1.5 font-semibold text-amber-50 hover:from-red-700 hover:to-amber-600"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
