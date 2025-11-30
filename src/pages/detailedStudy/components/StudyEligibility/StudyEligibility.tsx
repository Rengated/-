import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag, List } from "rsuite";

interface StudyEligibilityProps {
    study: DetailedStudy;
}

export const StudyEligibility = ({ study }: StudyEligibilityProps) => {
    const { eligibilityModule } = study.protocolSection;

    if (!eligibilityModule) return null;

    const formatAge = (age?: string) => age || "N/A";

    const eligibilityDetails = [
        { label: "Здоровые добровольцы", value: eligibilityModule.healthyVolunteers ? "Да" : "Нет" },
        { label: "Пол", value: eligibilityModule.sex ?? "Все" },
        ...(eligibilityModule.genderBased && eligibilityModule.genderDescription ? [
            { label: "Особенности по полу", value: eligibilityModule.genderDescription }
        ] : []),
        { label: "Минимальный возраст", value: formatAge(eligibilityModule.minimumAge) },
        { label: "Максимальный возраст", value: formatAge(eligibilityModule.maximumAge) },
    ];

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Критерии участия</h2>

            {eligibilityModule.eligibilityCriteria && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Критерии</div>
                        <p className="text-gray-700 whitespace-pre-line">{eligibilityModule.eligibilityCriteria}</p>
                    </div>
                </Panel>
            )}

            <Panel bordered className="hover:shadow-md transition-shadow">
                <List bordered>
                    {eligibilityDetails.map((item, idx) => (
                        <List.Item key={idx} className="flex justify-between py-2">
                            <span className="font-semibold">{item.label}</span>
                            <span className="text-gray-700">{item.value}</span>
                        </List.Item>
                    ))}
                </List>
            </Panel>

            {eligibilityModule.stdAges && eligibilityModule.stdAges.length > 0 && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Группы возраста</div>
                        <div className="flex flex-wrap gap-2">
                            {eligibilityModule.stdAges.map((age, idx) => (
                                <Tag key={idx} color="cyan">{age}</Tag>
                            ))}
                        </div>
                    </div>
                </Panel>
            )}

            {eligibilityModule.studyPopulation && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Популяция исследования</div>
                        <p className="text-gray-700 whitespace-pre-line">{eligibilityModule.studyPopulation}</p>
                    </div>
                </Panel>
            )}

            {eligibilityModule.samplingMethod && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Метод выборки</div>
                        <p className="text-gray-700">{eligibilityModule.samplingMethod}</p>
                    </div>
                </Panel>
            )}
        </section>
    );
};
