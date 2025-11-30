import { OverallStatus } from '@/shared/types';

/** Карточка исследования для отображения в списке поиска */
export interface StudyCardProps {
  /** Идентификатор NCT (11 символов) */
  nctId: string;
  /** Краткое название исследования */
  briefTitle: string;
  /** Полное название исследования */
  officialTitle?: string;
  /** Аббревиатура исследования */
  acronym?: string;
  /** Организация, проводящая исследование */
  organization: {
    fullName: string;
    class: string; // Можно оставить как строку, либо типизировать через отдельный enum
  };
  /** Общий статус исследования */
  overallStatus: OverallStatus;
  /** Дата начала исследования */
  startDate?: string;
  /** Фаза исследования (если есть) */
  phases?: string[];
  /** Есть ли результаты */
  hasResults: boolean;
}
