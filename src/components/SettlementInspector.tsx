import React from 'react';
import {
  Calendar,
  Crown,
  Edit3,
  History,
  MapPin,
  Navigation,
  Swords,
  Trash2,
} from 'lucide-react';
import { ConquestRepository } from '../domain/ConquestRepository';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import type { PanelPosition, SettlementRecord } from '../types/ottoman';
import { DraggablePanel } from './DraggablePanel';

interface SettlementInspectorProps {
  record: SettlementRecord | null;
  year: number;
  defaultPosition: PanelPosition;
  resetSignal: number;
  zIndex: number;
  onFocus: (id: string) => void;
  onClose: () => void;
  onJumpToYear: (year: number) => void;
  onFlyTo: (record: SettlementRecord) => void;
  onEdit: (record: SettlementRecord) => void;
  onDelete: (record: SettlementRecord) => void;
}

export const SettlementInspector: React.FC<SettlementInspectorProps> = ({
  record,
  year,
  defaultPosition,
  resetSignal,
  zIndex,
  onFocus,
  onClose,
  onJumpToYear,
  onFlyTo,
  onEdit,
  onDelete,
}) => {
  const status = record ? ConquestRepository.getStatusAtYear(record, year) : null;
  const methodStyle = record ? MAP_CATEGORIES[record.acquisitionMethod] : null;

  return (
    <DraggablePanel
      id="inspector"
      title={record ? record.name : 'Yerleşim Detayı'}
      subtitle={
        record
          ? `${record.province} / ${record.district}`
          : 'Haritadan bir il, ilçe veya kuşatma seçin'
      }
      icon={<MapPin className="h-4 w-4" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[348px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      {!record || !methodStyle ? (
        <div className="py-6 text-center text-xs text-slate-400">
          Haritadaki herhangi bir ile, ülkeye veya kuşatma noktasına sol tıklayarak detayları görebilirsiniz.
        </div>
      ) : (
        <div className="space-y-3">
          {/* Acquisition Method & Current Year Status */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${methodStyle.cssBadge}`}
            >
              {methodStyle.label}
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                status === 'conquered'
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  : status === 'failed_attempt'
                    ? 'border-red-400/45 bg-red-500/15 text-red-200'
                    : status === 'lost_recent'
                      ? 'border-orange-400/50 bg-orange-500/20 text-orange-200'
                      : status === 'lost'
                        ? 'border-slate-500/40 bg-slate-800/70 text-slate-300'
                        : 'border-slate-700 bg-slate-900/70 text-slate-400'
              }`}
            >
              {year}:{' '}
              {status === 'conquered'
                ? 'Osmanlı Hakimiyetinde'
                : status === 'failed_attempt'
                  ? 'Kuşatıldı — Alınamadı'
                  : status === 'lost_recent'
                    ? 'Bu Dönem Kaybedildi'
                    : status === 'lost'
                      ? 'Hakimiyetten Çıktı'
                      : 'Henüz Olay Gerçekleşmedi'}
            </span>
          </div>

          {/* Core Facts Grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <Calendar className="h-3 w-3 text-emerald-400" />
                {record.acquisitionMethod === 'failed_attempt' ? 'Sefer / Kuşatma' : 'Katılım Yılı'}
              </div>
              <div className="mt-0.5 font-display text-lg font-bold text-white tabular-nums">
                {record.conqueredYear}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-slate-900/60 p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-slate-400">
                <History className="h-3 w-3 text-slate-400" />
                {record.acquisitionMethod === 'failed_attempt' ? 'Sonuç' : `${year} Durumu`}
              </div>
              <div className="mt-0.5 font-display text-sm font-bold text-slate-100 tabular-nums">
                {record.acquisitionMethod === 'failed_attempt'
                  ? 'Alınamadı'
                  : status === 'lost' || status === 'lost_recent'
                    ? `Kaybı: ${record.lostYear}`
                    : status === 'conquered'
                      ? 'Aktif Hakimiyet'
                      : 'Henüz Girmedi'}
              </div>
            </div>
          </div>

          {/* Sultan & Events (Strict no-future-spoilers: hide future loss event until lostYear) */}
          <div className="space-y-2 rounded-lg border border-white/10 bg-slate-900/50 p-2.5 text-xs">
            <div className="flex items-start gap-2">
              <Crown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <div>
                <span className="text-slate-400">Padişah / Komutan: </span>
                <span className="font-medium text-white">{record.sultan}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Swords className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
              <div>
                <span className="text-slate-400">Olay / Antlaşma: </span>
                <span className="text-slate-200">{record.battleOrTreaty}</span>
              </div>
            </div>
            {(record.acquisitionMethod === 'failed_attempt' ||
              status === 'lost' ||
              status === 'lost_recent') && (
              <div className="flex items-start gap-2">
                <History className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                <div>
                  <span className="text-slate-400">
                    {record.acquisitionMethod === 'failed_attempt'
                      ? 'Neden Alınamadı: '
                      : 'Kayıp Olayı: '}
                  </span>
                  <span className="text-slate-300">{record.lossEvent}</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-xs leading-relaxed text-slate-300">{record.summary}</p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5">
            <button
              type="button"
              onClick={() => onJumpToYear(record.conqueredYear)}
              className="flex-1 rounded-lg border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/25 transition-colors"
            >
              {record.conqueredYear} Yılına Git
            </button>
            <button
              type="button"
              onClick={() => onFlyTo(record)}
              title="Haritada odaklan"
              className="rounded-lg border border-white/10 bg-slate-900/80 p-1.5 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors"
            >
              <Navigation className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onEdit(record)}
              title="Kaydı düzenle"
              className="rounded-lg border border-white/10 bg-slate-900/80 p-1.5 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors"
            >
              <Edit3 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(record)}
              title="Kaydı sil"
              className="rounded-lg border border-white/10 bg-slate-900/80 p-1.5 text-slate-300 hover:border-red-500/50 hover:text-red-300 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </DraggablePanel>
  );
};
