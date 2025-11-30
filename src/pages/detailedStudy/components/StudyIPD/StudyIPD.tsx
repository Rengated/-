import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyIPDProps {
    study: DetailedStudy;
}

export const StudyIPD = ({ study }: StudyIPDProps) => {
    const ipd = study.protocolSection.ipdSharingStatementModule;

    if (!ipd) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Заявление о совместном использовании ИДП</h2>

            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                    <div>
                        <span className="font-semibold">Статус:</span>
                        <Tag color="blue" className="ml-2">{ipd.ipdSharing || "Неизвестно"}</Tag>
                    </div>

                    {ipd.description && (
                        <div className="pt-2 border-t">
                            <div className="font-semibold mb-1">Описание</div>
                            <p className="text-gray-700 text-sm whitespace-pre-line">{ipd.description}</p>
                        </div>
                    )}

                    {ipd.infoTypes && ipd.infoTypes.length > 0 && (
                        <div className="pt-2 border-t">
                            <div className="font-semibold mb-2">Типы информации</div>
                            <div className="flex flex-wrap gap-2">
                                {ipd.infoTypes.map((type, idx) => (
                                    <Tag key={idx} color="cyan">{type}</Tag>
                                ))}
                            </div>
                        </div>
                    )}

                    {ipd.timeFrame && (
                        <div className="pt-2 border-t">
                            <span className="font-semibold">Период времени:</span> {ipd.timeFrame}
                        </div>
                    )}

                    {ipd.accessCriteria && (
                        <div className="pt-2 border-t">
                            <div className="font-semibold mb-1">Критерии доступа</div>
                            <p className="text-gray-700 text-sm whitespace-pre-line">{ipd.accessCriteria}</p>
                        </div>
                    )}

                    {ipd.url && (
                        <div className="pt-2 border-t">
                            <span className="font-semibold">URL:</span>
                            <a href={ipd.url} className="text-blue-600 underline ml-2 text-sm" target="_blank" rel="noreferrer">
                                {ipd.url}
                            </a>
                        </div>
                    )}
                </div>
            </Panel>
        </section>
    );
};
