import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";

interface StudyCollaboratorsProps {
    study: DetailedStudy;
}

export const StudyCollaborators = ({ study }: StudyCollaboratorsProps) => {
    const { sponsorCollaboratorsModule } = study.protocolSection;

    const collaborators = sponsorCollaboratorsModule?.collaborators;

    if (!collaborators || collaborators.length === 0) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Соавторы</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <List bordered>
                    {collaborators.map((collab, idx) => (
                        <List.Item key={idx} className="py-2">
                            <div className="flex items-start justify-between w-full">
                                <div className="flex-1">
                                    <div className="font-semibold">{collab.name}</div>
                                    <div className="text-sm text-gray-600">{collab.class}</div>
                                </div>
                                <Tag color="purple">{collab.class}</Tag>
                            </div>
                        </List.Item>
                    ))}
                </List>
            </Panel>
        </section>
    );
};
