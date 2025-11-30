import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyOutcomesProps {
    study: DetailedStudy;
}

export const StudyOutcomes = ({ study }: StudyOutcomesProps) => {
    const { outcomesModule } = study.protocolSection;

    if (!outcomesModule) return null;

    const renderOutcomeList = (title: string, outcomes?: typeof outcomesModule.primaryOutcomes, color?: string) => {
        if (!outcomes || outcomes.length === 0) return null;
        return (
            <div>
                <div className="!text-[22px] font-semibold mb-3">
                    {title}
                </div>
                <div className="space-y-2">
                    {outcomes.map((o, idx) => (
                        <Panel key={idx} bordered className="hover:shadow-md transition-shadow">
                            <div className="space-y-2">
                                <div className="font-semibold">{o.measure}</div>
                                {o.timeFrame && (
                                    <Tag color={color || "blue"}>{o.timeFrame}</Tag>
                                )}
                                {o.description && (
                                    <div className="text-sm text-gray-700 text-justify">{o.description}</div>
                                )}
                            </div>
                        </Panel>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section className="mt-6 space-y-6">
            <h2 className="!text-[25px] font-bold">Результаты исследования</h2>

            {renderOutcomeList("Первичные результаты", outcomesModule.primaryOutcomes, "red")}
            {renderOutcomeList("Вторичные результаты", outcomesModule.secondaryOutcomes, "orange")}
            {renderOutcomeList("Другие результаты", outcomesModule.otherOutcomes, "cyan")}
        </section>
    );
};
