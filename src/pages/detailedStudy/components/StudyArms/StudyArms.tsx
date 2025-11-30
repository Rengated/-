import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyArmsProps {
    study: DetailedStudy;
}

export const StudyArms = ({ study }: StudyArmsProps) => {
    const { armsInterventionsModule } = study.protocolSection;

    if (!armsInterventionsModule?.armGroups || armsInterventionsModule.armGroups.length === 0) {
        return null;
    }

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Группы исследования</h2>
            <div className="grid gap-4">
                {armsInterventionsModule.armGroups.map((arm) => (
                    <Panel key={arm.label} bordered className="hover:shadow-lg transition-shadow">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="font-semibold text-lg">{arm.label}</div>
                                <Tag color="cyan">{arm.type?.replace(/_/g, " ")}</Tag>
                            </div>

                            {arm.description && (
                                <div className="text-sm text-gray-700 border-l-4 border-blue-400 pl-3">
                                    {arm.description}
                                </div>
                            )}

                            {arm.interventionNames && arm.interventionNames.length > 0 && (
                                <div>
                                    <div className="font-semibold text-sm mb-2">Вмешательства:</div>
                                    <div className="flex flex-wrap gap-2">
                                        {arm.interventionNames.map((name, idx) => (
                                            <Tag key={idx} color="green">{name}</Tag>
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
