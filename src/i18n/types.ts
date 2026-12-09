import type {
  AcquisitionMethod,
  MapCategoryFilter,
  OttomanPeriodId,
  OttomanRegion,
  SettlementStatusAtYear,
} from '../types/ottoman';
import type { ChronicleCategory } from '../data/ottomanChronicle';

export type LocaleCode = 'tr' | 'en' | 'ar' | 'fr' | 'ru';
export type TextDirection = 'ltr' | 'rtl';

export interface LocaleMeta {
  code: LocaleCode;
  shortLabel: string;
  nativeName: string;
  dir: TextDirection;
}

export interface TranslationDictionary {
  meta: LocaleMeta;
  brandTitle: string;
  documentTitle: string;
  empireTitles: {
    beylik: string;
    state: string;
    empire: string;
  };
  header: {
    territoriesCount: string; // "{count} toprak"
    basemap: {
      eu5: string;
      satellite: string;
      relief: string;
    };
    campaignsToggle: string;
    labelsToggle: string;
    ledgerToggle: string;
    timelineToggle: string;
    inspectorToggle: string;
    resetLayout: string;
    languageAria: string;
  };
  legend: {
    groupAria: string;
    all: string;
    highlightHint: string; // "{label} bölgelerini vurgula"
  };
  categories: Record<Exclude<MapCategoryFilter, 'ALL'>, { label: string; shortLabel: string }>;
  chronicleCategories: Record<ChronicleCategory, string>;
  periods: Record<OttomanPeriodId, { label: string; description: string }>;
  regions: Record<OttomanRegion, string>;
  statuses: Record<SettlementStatusAtYear, string>;
  nav: {
    zoomIn: string;
    zoomOut: string;
    toAngled: string;
    toTopdown: string;
    resetCamera: string;
  };
  panel: {
    dragHint: string;
    dragAria: string; // "{title} panelini taşı..."
    expand: string;
    collapse: string;
    close: string;
  };
  timeline: {
    title: string;
    prevCampaign: string;
    nextCampaign: string;
    prevYear: string;
    nextYear: string;
    play: string;
    pause: string;
    speedAria: string;
    sliderAria: string;
    lostTag: string;
    failedTag: string;
  };
  directory: {
    title: string; // "Devlet Defteri · {year}"
    tabsAria: string;
    tabChronicle: string;
    tabPlaces: string;
    tabCampaigns: string;
    developmentsHeading: string; // "{year} Gelişmeleri"
    activeCampaignsHeading: string; // "{year} Süren Seferler"
    territoryMovesHeading: string; // "{year} Toprak Hareketleri ({count})"
    recentPastHeading: string; // "Yakın Geçmiş ({year} Öncesi)"
    searchPlaceholder: string; // "{year} itibarıyla toprak ara..."
    allMethods: string;
    allStatuses: string;
    allRegions: string;
    statusActive: string;
    statusFailed: string;
    statusLost: string;
    addRecord: string;
    exportJson: string;
    importJson: string;
    resetDefault: string;
    noRecords: string;
    noCampaigns: string;
    campaignsAll: string; // "Tümü ({count})"
    campaignsSuccess: string;
    campaignsFailed: string;
    lostShort: string; // "Kaybı: {year}"
    activeShort: string;
  };
  inspector: {
    defaultTitle: string;
    emptyHint: string;
    campaignYear: string;
    joinYear: string;
    result: string;
    statusAtYear: string; // "{year} Durumu"
    commanderLabel: string;
    eventLabel: string;
    failedReasonLabel: string;
    lossEventLabel: string;
    jumpToYear: string; // "{year} Yılına Git"
    focusOnMap: string;
    editRecord: string;
    deleteRecord: string;
  };
  modal: {
    editTitle: string;
    createTitle: string;
    nameLabel: string;
    provinceLabel: string;
    districtLabel: string;
    conqueredYearLabel: string;
    lostYearLabel: string;
    latLabel: string;
    lngLabel: string;
    methodLabel: string;
    regionLabel: string;
    importanceLabel: string;
    periodLabel: string;
    sultanLabel: string;
    battleLabel: string;
    lossEventLabel: string;
    summaryLabel: string;
    importanceProvince: string;
    importanceDistrict: string;
    importanceCapital: string;
    cancel: string;
    save: string;
    errorRequired: string;
    errorConqueredRange: string;
    errorLostRange: string;
    errorCoords: string;
  };
  notices: {
    recordSaved: string;
    recordDeleted: string;
    exported: string;
    imported: string;
    resetDone: string;
  };
  methods: Record<AcquisitionMethod, string>;
}
