import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";

interface StudyBrowseProps {
    study: DetailedStudy;
}

export const StudyBrowse = ({ study }: StudyBrowseProps) => {
    const { derivedSection } = study;

    if (!derivedSection) return null;

    const conditionBrowse = derivedSection.conditionBrowseModule;
    const interventionBrowse = derivedSection.interventionBrowseModule;

    if (!conditionBrowse && !interventionBrowse) return null;

    const renderBrowseModule = (title: string, module: any) => {
        if (!module) return null;

        const hasMeshes = module.meshes && module.meshes.length > 0;
        const hasBrowseLeaves = module.browseLeaves && module.browseLeaves.length > 0;

        if (!hasMeshes && !hasBrowseLeaves) return null;

        return (
            <Panel key={title} bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                    <div className="!text-[22px] font-semibold">{title}</div>

                    {hasMeshes && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                MeSH термины
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {module.meshes!.map((mesh: any, idx: number) => (
                                    <Tag key={idx} color="blue">
                                        {mesh.term}
                                    </Tag>
                                ))}
                            </div>
                        </div>
                    )}

                    {hasBrowseLeaves && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                Категории
                            </div>
                            <List bordered>
                                {module.browseLeaves!.map((leaf: any, idx: number) => (
                                    <List.Item key={idx} className="py-2">
                                        <div className="flex justify-between items-start w-full">
                                            <div className="flex-1">
                                                <div className="font-semibold">{leaf.name}</div>
                                                {leaf.asFound && (
                                                    <div className="text-xs text-gray-600 mt-1">
                                                        Найдено как: {leaf.asFound}
                                                    </div>
                                                )}
                                            </div>
                                            <Tag
                                                color={leaf.relevance === "HIGH" ? "orange" : "cyan"}
                                                style={{ marginLeft: "8px" }}
                                            >
                                                {leaf.relevance}
                                            </Tag>
                                        </div>
                                    </List.Item>
                                ))}
                            </List>
                        </div>
                    )}
                </div>
            </Panel>
        );
    };

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Классификация (MeSH)</h2>
            <div className="space-y-3">
                {renderBrowseModule("Условия", conditionBrowse)}
                {renderBrowseModule("Вмешательства", interventionBrowse)}
            </div>
        </section>
    );
};
