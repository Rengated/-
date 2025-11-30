import type { ReactNode } from "react";

/** Формат ответа API */
export type StudiesFormat = "json" | "csv";

/** Формат разметки полей */
export type MarkupFormat = "markdown" | "legacy";

/** Направление сортировки */
export type SortDirection = "asc" | "desc";

/** Опция сортировки по полю - строка в формате "field:direction" */
export type SortOption = string;

/** Статусы исследования */
export enum OverallStatus {
  /** Активное, но не рекрутирует */
  ACTIVE_NOT_RECRUITING = "ACTIVE_NOT_RECRUITING",
  /** Завершено */
  COMPLETED = "COMPLETED",
  /** Набор по приглашению */
  ENROLLING_BY_INVITATION = "ENROLLING_BY_INVITATION",
  /** Еще не начат набор */
  NOT_YET_RECRUITING = "NOT_YET_RECRUITING",
  /** Рекрутинг идет */
  RECRUITING = "RECRUITING",
  /** Приостановлено */
  SUSPENDED = "SUSPENDED",
  /** Прекращено */
  TERMINATED = "TERMINATED",
  /** Отозвано */
  WITHDRAWN = "WITHDRAWN",
  /** Доступно */
  AVAILABLE = "AVAILABLE",
  /** Больше не доступно */
  NO_LONGER_AVAILABLE = "NO_LONGER_AVAILABLE",
  /** Временно не доступно */
  TEMPORARILY_NOT_AVAILABLE = "TEMPORARILY_NOT_AVAILABLE",
  /** Одобрено для маркетинга */
  APPROVED_FOR_MARKETING = "APPROVED_FOR_MARKETING",
  /** Скрыто */
  WITHHELD = "WITHHELD",
  /** Неизвестно */
  UNKNOWN = "UNKNOWN",
}

/** Географическое расстояние */
export interface GeoDistance {
  lat: number;
  lng: number;
  distance: string; // Например, "50mi"
}

/** Настройка географического спада (proximity) */
export interface GeoDecay {
  func: "gauss" | "exp" | "linear";
  scale: string; // "300mi"
  offset: string; // "0mi"
  decay: number; // 0.5
}

/** Параметры запроса по ключевым полям */
export interface QueryParams {
  cond?: string;
  term?: string;
  locn?: string;
  titles?: string;
  intr?: string;
  outc?: string;
  spons?: string;
  lead?: string;
  id?: string;
  patient?: string;
}

/** Фильтры поиска */
export interface FilterParams {
  overallStatus?: OverallStatus[];
  geo?:
    | {
        lat: number;
        lon: number;
        distance: string; // Например: "50mi" или "80km"
      }
    | {
        zip: string;
        distance: string;
      };
  ids?: string[];
  advanced?: string;
  synonyms?: string[];
}

/** Сущность исследования */
export interface Study {
  title: ReactNode;
  status: any;
  phase: any;
  id: ReactNode;
  conditions: boolean;
  /** Основная информация об исследовании */
  protocolSection: {
    designModule: any;
    /** Идентификация исследования */
    identificationModule: {
      /** NCT ID (11 символов) */
      nctId: string;
      /** Алиасы NCT ID */
      nctIdAliases: string[];
      /** Вторичные идентификаторы */
      secondaryIdInfos?: {
        id: string;
        type:
          | "NIH"
          | "FDA"
          | "VA"
          | "CDC"
          | "AHRQ"
          | "SAMHSA"
          | "OTHER_GRANT"
          | "EUDRACT_NUMBER"
          | "CTIS"
          | "REGISTRY"
          | "OTHER";
        domain: string;
        link: string;
      }[];
      /** Краткое название исследования */
      briefTitle: string;
      /** Полное название */
      officialTitle?: string;
      /** Аббревиатура */
      acronym?: string;
      /** Организация, проводящая исследование */
      organization: {
        fullName: string;
        class:
          | "NIH"
          | "FED"
          | "OTHER_GOV"
          | "INDIV"
          | "INDUSTRY"
          | "NETWORK"
          | "AMBIG"
          | "OTHER"
          | "UNKNOWN";
      };
    };
    /** Статус исследования */
    statusModule: {
      startDateStruct: any;
      /** Дата подтверждения статуса */
      statusVerifiedDate?: string;
      /** Общий статус исследования */
      overallStatus: OverallStatus;
      /** Последний известный статус */
      lastKnownStatus: OverallStatus;
      /** Причина остановки исследования */
      whyStopped?: string;
    };
  };
  /** Есть ли результаты исследования */
  hasResults: boolean;
}

/** Ответ API поиска исследований */
export interface StudiesResponse {
  /** Список исследований */
  studies: Study[];
  /** Общее количество исследований */
  totalCount: number;
  /** Токен следующей страницы */
  nextPageToken?: string;
}
