import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyDesignProps {
    study: DetailedStudy;
}

export const StudyDesign = ({ study }: StudyDesignProps) => {
    const { designModule } = study.protocolSection;

    if (!designModule) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Дизайн исследования</h2>

            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                    {designModule.studyType && (
                        <div>
                            <div className="font-semibold text-sm mb-1">Тип исследования:</div>
                            <Tag color="blue">{designModule.studyType}</Tag>
                        </div>
                    )}

                    {designModule.phases && designModule.phases.length > 0 && (
                        <div>
                            <div className="font-semibold text-sm mb-1">Фазы:</div>
                            <div className="flex flex-wrap gap-2">
                                {designModule.phases.map((phase, idx) => (
                                    <Tag key={idx} color="cyan">{phase}</Tag>
                                ))}
                            </div>
                        </div>
                    )}

                    {designModule.designInfo && (
                        <div className="space-y-2 border-t pt-3">
                            {designModule.designInfo.allocation && (
                                <div>
                                    <span className="font-semibold">Распределение:</span> {designModule.designInfo.allocation}
                                </div>
                            )}

                            {designModule.designInfo.interventionModel && (
                                <div>
                                    <span className="font-semibold">Модель вмешательства:</span> {designModule.designInfo.interventionModel}
                                </div>
                            )}

                            {designModule.designInfo.primaryPurpose && (
                                <div>
                                    <span className="font-semibold">Основная цель:</span> {designModule.designInfo.primaryPurpose}
                                </div>
                            )}

                            {designModule.designInfo.maskingInfo && (
                                <div>
                                    <span className="font-semibold">Маскирование:</span> {designModule.designInfo.maskingInfo.masking}
                                    {designModule.designInfo.maskingInfo.maskingDescription && (
                                        <> ({designModule.designInfo.maskingInfo.maskingDescription})</>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {designModule.bioSpec && (
                        <div className="border-t pt-3">
                            <span className="font-semibold">Сохранение образцов:</span> {designModule.bioSpec.retention || "Н/Д"}
                            {designModule.bioSpec.description && <div className="text-sm text-gray-600 mt-1">{designModule.bioSpec.description}</div>}
                        </div>
                    )}

                    {designModule.enrollmentInfo && (
                        <div className="border-t pt-3">
                            <span className="font-semibold">Количество участников:</span> {designModule.enrollmentInfo.count || "Н/Д"} ({designModule.enrollmentInfo.type || "Н/Д"})
                        </div>
                    )}
                </div>
            </Panel>
        </section>
    );
};
