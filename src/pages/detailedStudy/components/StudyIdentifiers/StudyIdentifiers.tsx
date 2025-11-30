import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";

interface StudyIdentifiersProps {
    study: DetailedStudy;
}

export const StudyIdentifiers = ({ study }: StudyIdentifiersProps) => {
    const { identificationModule } = study.protocolSection;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Идентификаторы</h2>

            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                    <div>
                        <div className="!text-[22px] font-semibold mb-2">NCT ID</div>
                        <Tag color="blue" className="text-base px-3 py-1">{identificationModule.nctId}</Tag>
                        {identificationModule.nctIdAliases?.length ? (
                            <div className="mt-2 text-sm">
                                <span className="font-semibold">Альтернативные:</span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {identificationModule.nctIdAliases.map((alias, idx) => (
                                        <Tag key={idx} color="cyan">{alias}</Tag>
                                    ))}
                                </div>
                            </div>
                        ) : null}
                    </div>

                    {identificationModule.orgStudyIdInfo && (
                        <div className="border-t pt-3">
                            <div className="!text-[22px] font-semibold mb-2">ID организации</div>
                            <List bordered>
                                <List.Item className="flex flex-col py-2">
                                    <span className="font-semibold">{identificationModule.orgStudyIdInfo.id}</span>
                                    <span className="text-sm text-gray-600">{identificationModule.orgStudyIdInfo.type}</span>
                                    {identificationModule.orgStudyIdInfo.link && (
                                        <a href={identificationModule.orgStudyIdInfo.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-sm mt-1">
                                            Открыть ссылку
                                        </a>
                                    )}
                                </List.Item>
                            </List>
                        </div>
                    )}
                </div>
            </Panel>

            {Array.isArray(identificationModule?.secondaryIdInfos) && identificationModule.secondaryIdInfos.length > 0 && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Вторичные ID</div>
                        <List bordered>
                            {identificationModule.secondaryIdInfos.map((sec, idx) => (
                                <List.Item key={idx} className="flex flex-col py-2">
                                    <span className="font-semibold">{sec.id}</span>
                                    <span className="text-sm text-gray-600">{sec.type} • {sec.domain}</span>
                                    {sec.link && (
                                        <a href={sec.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline text-sm mt-1">
                                            Открыть ссылку
                                        </a>
                                    )}
                                </List.Item>
                            ))}
                        </List>
                    </div>
                </Panel>
            )}
        </section>
    );
};
