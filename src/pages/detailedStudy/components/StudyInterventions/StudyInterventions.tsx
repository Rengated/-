import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag, Badge } from "rsuite";

interface StudyInterventionsProps {
    study: DetailedStudy;
}

export const StudyInterventions = ({ study }: StudyInterventionsProps) => {
    const { armsInterventionsModule } = study.protocolSection;

    if (!armsInterventionsModule?.interventions || armsInterventionsModule.interventions.length === 0) {
        return null;
    }

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Вмешательства</h2>
            <div className="grid gap-4">
                {armsInterventionsModule.interventions.map((intervention) => (
                    <Panel key={intervention.name} bordered className="hover:shadow-lg transition-shadow">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="font-semibold text-lg">{intervention.name}</div>
                                <Badge content={intervention.type.replace(/_/g, " ")} color="blue" />
                            </div>

                            {intervention.description && (
                                <div className="text-sm text-gray-700 bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                                    {intervention.description}
                                </div>
                            )}

                            {intervention.armGroupLabels && intervention.armGroupLabels.length > 0 && (
                                <div>
                                    <div className="text-sm font-semibold mb-2">Группы исследования:</div>
                                    <div className="flex flex-wrap gap-2">
                                        {intervention.armGroupLabels.map((label, idx) => (
                                            <Tag key={idx} color="green">{label}</Tag>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {intervention.otherNames && intervention.otherNames.length > 0 && (
                                <div>
                                    <div className="text-sm font-semibold mb-2">Синонимы:</div>
                                    <div className="flex flex-wrap gap-2">
                                        {intervention.otherNames.map((name, idx) => (
                                            <Tag key={idx} color="orange">{name}</Tag>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </Panel>
                ))}
            </div>
        </section>
    );
};
