import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyDocumentsProps {
    study: DetailedStudy;
}

export const StudyDocuments = ({ study }: StudyDocumentsProps) => {
    const docs = study.documentSection?.largeDocumentModule?.largeDocs || [];

    if (!docs.length) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Документы исследования</h2>
            <div className="grid gap-3">
                {docs.map((doc, idx) => (
                    <Panel key={idx} bordered className="hover:shadow-md transition-shadow">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div className="font-semibold text-lg">{doc.label || doc.typeAbbrev}</div>
                            </div>

                            <div className="space-y-1 text-sm text-gray-700">
                                {doc.date && <div><span className="font-semibold">Дата:</span> {doc.date}</div>}
                                {doc.filename && (
                                    <div>
                                        <span className="font-semibold">Файл:</span> {doc.filename}
                                        {doc.size && <span className="text-gray-500"> ({doc.size} байт)</span>}
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2">
                                {doc.hasProtocol && <Tag color="red">Протокол</Tag>}
                                {doc.hasSap && <Tag color="orange">ПАП</Tag>}
                                {doc.hasIcf && <Tag color="green">ИФО</Tag>}
                            </div>
                        </div>
                    </Panel>
                ))}
            </div>
        </section>
    );
};
