import React from 'react';
import {
  Calendar,
  Edit3,
  History,
  MapPin,
  Navigation,
  Swords,
  Trash2,
  User,
} from 'lucide-react';
import { ConquestRepository } from '../domain/ConquestRepository';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import { useI18n } from '../i18n/I18nContext';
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
  const { dict, format } = useI18n();
  const status = record ? ConquestRepository.getStatusAtYear(record, year) : null;
  const methodStyle = record ? MAP_CATEGORIES[record.acquisitionMethod] : null;

  return (
    <DraggablePanel
      id="inspector"
      title={record ? record.name : dict.inspector.defaultTitle}
      icon={<MapPin className="h-3.5 w-3.5" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[316px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      {!record || !methodStyle || !status ? (
        <div className="py-6 text-center text-xs text-[#8c8479]">
          {dict.inspector.emptyHint}
        </div>
      ) : (
        <div className="space-y-3 text-start">
          <div className="text-[11px] text-[#8c8479]">
            {record.province} · {record.district}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10.5px] font-medium ${methodStyle.cssBadge}`}>
              <span className={`h-1.5 w-1.5 rounded-full border ${methodStyle.cssDot}`} />
              {dict.categories[record.acquisitionMethod].label}
            </span>
            <span className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] px-2 py-0.5 text-[10.5px] text-[#c7bfb2]">
              {year}: {dict.statuses[status]}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8c8479]">
                <Calendar className="h-3 w-3 text-[#c8a45d]" />
                {record.acquisitionMethod === 'failed_attempt'
                  ? dict.inspector.campaignYear
                  : dict.inspector.joinYear}
              </div>
              <div className="mt-0.5 font-display text-base font-bold text-[#f4efe6] tabular-nums">
                {record.conqueredYear}
              </div>
            </div>

            <div className="rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8c8479]">
                <History className="h-3 w-3 text-[#8c8479]" />
                {record.acquisitionMethod === 'failed_attempt'
                  ? dict.inspector.result
                  : format(dict.inspector.statusAtYear, { year })}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[#e7dfd1] tabular-nums pt-0.5">
                {record.acquisitionMethod === 'failed_attempt'
                  ? dict.timeline.failedTag
                  : status === 'lost' || status === 'lost_recent'
                    ? format(dict.directory.lostShort, { year: record.lostYear })
                    : dict.statuses[status]}
              </div>
            </div>
          </div>

          <div className="space-y-2 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5 text-xs">
            <div className="flex items-start gap-2">
              <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8a45d]" />
              <div>
                <span className="text-[#8c8479]">{dict.inspector.commanderLabel}: </span>
                <span className="font-medium text-[#f4efe6]">{record.sultan}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Swords className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a8a095]" />
              <div>
                <span className="text-[#8c8479]">{dict.inspector.eventLabel}: </span>
                <span className="text-[#e7dfd1]">{record.battleOrTreaty}</span>
              </div>
            </div>
            {(record.acquisitionMethod === 'failed_attempt' ||
              status === 'lost' ||
              status === 'lost_recent') && (
              <div className="flex items-start gap-2">
                <History className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a8a095]" />
                <div>
                  <span className="text-[#8c8479]">
                    {record.acquisitionMethod === 'failed_attempt'
                      ? `${dict.inspector.failedReasonLabel}: `
                      : `${dict.inspector.lossEventLabel}: `}
                  </span>
                  <span className="text-[#d6cec0]">{record.lossEvent}</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-xs leading-relaxed text-[#b8b0a3]">{record.summary}</p>

          <div className="flex items-center gap-1.5 border-t border-[#e7dfd1]/10 pt-2.5">
            <button
              type="button"
              onClick={() => onJumpToYear(record.conqueredYear)}
              className="flex-1 rounded-md border border-[#c8a45d]/50 bg-[#c8a45d]/15 px-2.5 py-1.5 text-xs font-semibold text-[#f4efe6] hover:bg-[#c8a45d]/25 transition-colors"
            >
              {format(dict.inspector.jumpToYear, { year: record.conqueredYear })}
            </button>
            <button
              type="button"
              onClick={() => onFlyTo(record)}
              title={dict.inspector.focusOnMap}
              aria-label={dict.inspector.focusOnMap}
              className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
            >
              <Navigation className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onEdit(record)}
              title={dict.inspector.editRecord}
              aria-label={dict.inspector.editRecord}
              className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
            >
              <Edit3 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(record)}
              title={dict.inspector.deleteRecord}
              aria-label={dict.inspector.deleteRecord}
              className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </DraggablePanel>
  );
};
