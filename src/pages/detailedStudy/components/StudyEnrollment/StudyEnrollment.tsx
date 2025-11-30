import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";

interface StudyEnrollmentProps {
    study: DetailedStudy;
}

export const StudyEnrollment = ({ study }: StudyEnrollmentProps) => {
    const { designModule } = study.protocolSection;

    if (!designModule) return null;

    const enrollmentInfo = designModule.enrollmentInfo;
    const targetDuration = designModule.targetDuration;

    if (!enrollmentInfo && !targetDuration) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Параметры исследования</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <List bordered>
                    {enrollmentInfo && (
                        <List.Item className="py-3">
                            <div className="flex justify-between items-center w-full">
                                <div>
                                    <div className="font-semibold">Количество участников</div>
                                    <div className="text-sm text-gray-600">
                                        {enrollmentInfo.type === "ESTIMATED" && "Ожидаемое"}
                                        {enrollmentInfo.type === "ACTUAL" && "Фактическое"}
                                    </div>
                                </div>
                                <Tag color="blue" style={{ fontSize: "16px", padding: "8px 16px" }}>
                                    {enrollmentInfo.count || "N/A"}
                                </Tag>
                            </div>
                        </List.Item>
                    )}
                    {targetDuration && (
                        <List.Item className="py-3">
                            <div className="flex justify-between items-center w-full">
                                <span className="font-semibold">Целевая длительность</span>
                                <span className="text-gray-700">{targetDuration}</span>
                            </div>
                        </List.Item>
                    )}
                </List>
            </Panel>
        </section>
    );
};
