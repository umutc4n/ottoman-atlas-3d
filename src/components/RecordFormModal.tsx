import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  OTTOMAN_MAX_YEAR,
  OTTOMAN_MIN_YEAR,
  OTTOMAN_PERIODS,
  REGION_LIST,
} from '../data/ottomanPeriods';
import { useI18n } from '../i18n/I18nContext';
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
  const { dict, format } = useI18n();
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
      setError(dict.modal.errorRequired);
      return;
    }
    if (
      Number.isNaN(cYear) ||
      cYear < OTTOMAN_MIN_YEAR ||
      cYear > OTTOMAN_MAX_YEAR
    ) {
      setError(dict.modal.errorConqueredRange);
      return;
    }
    if (Number.isNaN(lYear) || lYear < cYear || lYear > OTTOMAN_MAX_YEAR) {
      setError(dict.modal.errorLostRange);
      return;
    }
    if (
      Number.isNaN(latNum) ||
      latNum < 13 ||
      latNum > 52 ||
      Number.isNaN(lngNum) ||
      lngNum < -8 ||
      lngNum > 54
    ) {
      setError(dict.modal.errorCoords);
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
      sultan: sultan.trim() || '—',
      period,
      battleOrTreaty: battleOrTreaty.trim() || '—',
      lossEvent: lossEvent.trim() || '1922',
      lat: latNum,
      lng: lngNum,
      summary: summary.trim() || `${province.trim()} / ${name.trim()}`,
      capitalRange: initialRecord?.capitalRange,
    });
  };

  const modalTitle = initialRecord
    ? format(dict.modal.editTitle, { name: initialRecord.name })
    : dict.modal.createTitle;

  const inputCls =
    'w-full rounded-md border border-[#e7dfd1]/14 bg-[#1c1a17] px-2.5 py-1.5 text-[#f4efe6] focus:border-[#c8a45d]/65 focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-lg border border-[#e7dfd1]/16 bg-[#141311] shadow-2xl text-start">
        <div className="flex items-center justify-between border-b border-[#e7dfd1]/12 px-4 py-3">
          <h2 className="font-display text-sm font-bold tracking-wider text-[#f4efe6] uppercase">
            {modalTitle}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label={dict.panel.close}
            className="rounded-md p-1 text-[#8c8479] hover:bg-[#f4efe6]/8 hover:text-[#f4efe6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] space-y-3 overflow-y-auto p-4 text-xs">
          {error && (
            <div className="rounded-md border border-[#c0544f]/50 bg-[#1c1a17] px-3 py-2 text-[#f4efe6]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.nameLabel} *</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.provinceLabel} *</span>
              <input
                required
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.districtLabel}</span>
              <input
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.conqueredYearLabel} *</span>
              <input
                type="number"
                min={OTTOMAN_MIN_YEAR}
                max={OTTOMAN_MAX_YEAR}
                value={conqueredYear}
                onChange={(e) => setConqueredYear(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.lostYearLabel} *</span>
              <input
                type="number"
                min={OTTOMAN_MIN_YEAR}
                max={OTTOMAN_MAX_YEAR}
                value={lostYear}
                onChange={(e) => setLostYear(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.latLabel} *</span>
              <input
                type="number"
                step="0.0001"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.lngLabel} *</span>
              <input
                type="number"
                step="0.0001"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.methodLabel}</span>
              <select
                value={acquisitionMethod}
                onChange={(e) => setAcquisitionMethod(e.target.value as AcquisitionMethod)}
                className={inputCls}
              >
                <option value="conquest">{dict.methods.conquest}</option>
                <option value="dowry">{dict.methods.dowry}</option>
                <option value="diplomacy">{dict.methods.diplomacy}</option>
                <option value="failed_attempt">{dict.methods.failed_attempt}</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.regionLabel}</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as OttomanRegion)}
                className={inputCls}
              >
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {dict.regions[r]}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.importanceLabel}</span>
              <select
                value={importance}
                onChange={(e) => setImportance(e.target.value as SettlementImportance)}
                className={inputCls}
              >
                <option value="province">{dict.modal.importanceProvince}</option>
                <option value="district">{dict.modal.importanceDistrict}</option>
                <option value="capital">{dict.modal.importanceCapital}</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.periodLabel}</span>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as OttomanPeriodId)}
                className={inputCls}
              >
                {OTTOMAN_PERIODS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {dict.periods[p.id]?.label ?? p.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.sultanLabel}</span>
              <input
                value={sultan}
                onChange={(e) => setSultan(e.target.value)}
                className={inputCls}
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#a8a095]">{dict.modal.battleLabel}</span>
              <input
                value={battleOrTreaty}
                onChange={(e) => setBattleOrTreaty(e.target.value)}
                className={inputCls}
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-[#a8a095]">{dict.modal.lossEventLabel}</span>
            <input
              value={lossEvent}
              onChange={(e) => setLossEvent(e.target.value)}
              className={inputCls}
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[#a8a095]">{dict.modal.summaryLabel}</span>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className={inputCls}
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-[#e7dfd1]/12 pt-3">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-md border border-[#e7dfd1]/14 bg-[#1c1a17] px-3 py-1.5 text-[#c7bfb2] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
            >
              {dict.modal.cancel}
            </button>
            <button
              type="submit"
              className="rounded-md border border-[#c8a45d]/60 bg-[#c8a45d]/18 px-4 py-1.5 font-semibold text-[#f4efe6] hover:bg-[#c8a45d]/28 transition-colors"
            >
              {dict.modal.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
