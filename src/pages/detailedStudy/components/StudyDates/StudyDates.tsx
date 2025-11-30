import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List } from "rsuite";

interface StudyDatesProps {
    study: DetailedStudy;
}

export const StudyDates = ({ study }: StudyDatesProps) => {
    const { statusModule } = study.protocolSection;

    const formatDate = (dateStr?: string) => (dateStr ? new Date(dateStr).toLocaleDateString() : "-");

    const dates = [
        { label: "Дата проверки статуса", value: formatDate(statusModule.statusVerifiedDate) },
        { label: "Дата начала", value: statusModule.startDateStruct?.date || "-" },
        { label: "Дата первичного завершения", value: statusModule.primaryCompletionDateStruct?.date || "-" },
        { label: "Дата завершения", value: statusModule.completionDateStruct?.date || "-" },
        { label: "Первоначальная отправка", value: formatDate(statusModule.studyFirstSubmitDate) },
        { label: "Первоначальная публикация", value: statusModule.studyFirstPostDateStruct?.date || "-" },
        ...(study.hasResults ? [
            { label: "Результаты впервые отправлены", value: formatDate(statusModule.resultsFirstSubmitDate) },
            { label: "Результаты впервые опубликованы", value: statusModule.resultsFirstPostDateStruct?.date || "-" },
        ] : []),
        { label: "Последнее обновление", value: statusModule.lastUpdatePostDateStruct?.date || "-" },
    ];

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Даты исследования</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <List bordered>
                    {dates.map((item, idx) => (
                        <List.Item key={idx} className="flex justify-between py-2">
                            <span className="font-semibold">{item.label}</span>
                            <span className="text-gray-700">{item.value}</span>
                        </List.Item>
                    ))}
                </List>
            </Panel>
        </section>
    );
};
