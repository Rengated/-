import { OverallStatus } from "@/shared/types";

/** Отображение статусов исследования на русском */
export const mapOllStatusToText: Record<OverallStatus, string> = {
  [OverallStatus.ACTIVE_NOT_RECRUITING]: 'Активное, но не рекрутирует',
  [OverallStatus.COMPLETED]: 'Завершено',
  [OverallStatus.ENROLLING_BY_INVITATION]: 'Набор по приглашению',
  [OverallStatus.NOT_YET_RECRUITING]: 'Еще не начат набор',
  [OverallStatus.RECRUITING]: 'Рекрутинг идет',
  [OverallStatus.SUSPENDED]: 'Приостановлено',
  [OverallStatus.TERMINATED]: 'Прекращено',
  [OverallStatus.WITHDRAWN]: 'Отозвано',
  [OverallStatus.AVAILABLE]: 'Доступно',
  [OverallStatus.NO_LONGER_AVAILABLE]: 'Больше не доступно',
  [OverallStatus.TEMPORARILY_NOT_AVAILABLE]: 'Временно не доступно',
  [OverallStatus.APPROVED_FOR_MARKETING]: 'Одобрено для маркетинга',
  [OverallStatus.WITHHELD]: 'Скрыто',
  [OverallStatus.UNKNOWN]: 'Неизвестно',
};
