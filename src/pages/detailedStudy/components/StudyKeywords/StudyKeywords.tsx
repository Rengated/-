import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyKeywordsProps {
    study: DetailedStudy;
}

export const StudyKeywords = ({ study }: StudyKeywordsProps) => {
    const { conditionsModule } = study.protocolSection;

    const keywords = conditionsModule?.keywords;

    if (!keywords || keywords.length === 0) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Ключевые слова</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, idx) => (
                        <Tag key={idx} color="cyan" style={{ padding: "8px 12px" }}>
                            {keyword}
                        </Tag>
                    ))}
                </div>
            </Panel>
        </section>
    );
};
