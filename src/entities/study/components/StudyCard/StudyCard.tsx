import React from 'react';
import type { StudyCardProps } from '../../types';
import { Divider, Tag, Stack } from 'rsuite';
import { mapOllStatusToText } from '../../config';
import { useNavigate } from 'react-router-dom';
import { Routes } from '@/app/router/router';

/** Возвращает цвет фона карточки по статусу исследования */
const getStatusColor = (status: string) => {
    switch (status) {
        case 'RECRUITING':
        case 'ENROLLING_BY_INVITATION':
            return 'bg-green-50';
        case 'ACTIVE_NOT_RECRUITING':
        case 'AVAILABLE':
            return 'bg-blue-50';
        case 'COMPLETED':
        case 'NO_LONGER_AVAILABLE':
            return 'bg-gray-100';
        case 'TERMINATED':
        case 'WITHDRAWN':
            return 'bg-red-50';
        case 'SUSPENDED':
        case 'TEMPORARILY_NOT_AVAILABLE':
            return 'bg-yellow-50';
        default:
            return 'bg-white';
    }
};

/** Обрезает строку до указанной длины и добавляет "..." */
const truncate = (text: string, maxLength: number) =>
    text.length > maxLength ? text.slice(0, maxLength) + '...' : text;

export const StudyCard: React.FC<StudyCardProps> = (props) => {
    const navigate = useNavigate()
    const { briefTitle,
        acronym,
        officialTitle,
        organization,
        startDate,
        phases,
        hasResults,
        overallStatus, nctId } = props

    const onCardClick = () => {
        navigate(Routes.STUDY + `/${nctId}`)
    }

    return (
        <div className={`p-4 ${getStatusColor(overallStatus)} rounded-lg shadow-sm border border-gray-200 max-w-[430px] w-full`} onClick={onCardClick}>
            <Stack spacing={10} alignItems="center" justifyContent="space-between" className="mb-2">
                <p className="text-md font-bold">{truncate(briefTitle, 50)}</p>
                {acronym && <Tag color="blue" className="text-xs whitespace-nowrap">{acronym}</Tag>}
            </Stack>

            {officialTitle && <p className="mb-2 text-xs text-gray-700">{truncate(officialTitle, 80)}</p>}

            <Divider />

            <Stack direction="column" spacing={1} className="mt-2 text-xs">
                <p>
                    <strong>Организация:</strong> {organization.fullName}
                </p>
                <p>
                    <strong>Статус:</strong> {mapOllStatusToText[overallStatus]}
                </p>
                {startDate && (
                    <p>
                        <strong>Дата начала:</strong> {startDate}
                    </p>
                )}
                {phases && phases.length > 0 && (
                    <p>
                        <strong>Фаза:</strong> {phases.join(', ')}
                    </p>
                )}
                <p>
                    <strong>Результаты:</strong> {hasResults ? 'Есть' : 'Нет'}
                </p>
            </Stack>
        </div>
    );
};
