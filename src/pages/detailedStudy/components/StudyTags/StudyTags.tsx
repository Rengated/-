import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Tag } from "rsuite";

interface StudyTagsProps {
    study: DetailedStudy;
}

export const StudyTags = ({ study }: StudyTagsProps) => {
    const statusModule = study.protocolSection.statusModule;
    const designModule = study.protocolSection.designModule;

    const phase = designModule?.phases ?? [];
    const statuses = statusModule?.overallStatus;
    const studyType = designModule?.studyType;
    const conditions = study.protocolSection.conditionsModule?.conditions ?? [];

    const tags = [
        ...(phase.length ? phase.map(p => ({ text: p, color: "cyan" })) : []),
        statuses ? { text: statuses, color: "blue" } : [],
        studyType ? { text: studyType, color: "orange" } : [],
        ...conditions.map(c => ({ text: c, color: "green" })),
    ].filter(Boolean) as Array<{ text: string; color: string }>;

    if (tags.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-2 my-4">
            {tags.map((tag, idx) => (
                <Tag key={idx} color={tag.color as any}>
                    {tag.text}
                </Tag>
            ))}
        </div>
    );
};
