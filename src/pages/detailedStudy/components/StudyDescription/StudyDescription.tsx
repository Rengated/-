import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel } from "rsuite";

interface StudyDescriptionProps {
    study: DetailedStudy;
}

export const StudyDescription = ({ study }: StudyDescriptionProps) => {
    const { descriptionModule } = study.protocolSection;

    const { briefTitle, officialTitle } = study.protocolSection.identificationModule;

    if (!descriptionModule && !briefTitle && !officialTitle) return null;

    return (
        <section className="mt-6 space-y-4">
            {/* {briefTitle && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Краткое название</div>
                        <p className="text-gray-700">{briefTitle}</p>
                    </div>
                </Panel>
            )}

            {officialTitle && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Официальное название</div>
                        <p className="text-gray-700">{officialTitle}</p>
                    </div>
                </Panel>
            )} */}

            {descriptionModule?.briefSummary && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Краткое резюме</div>
                        <p className="text-gray-700 whitespace-pre-line">
                            {descriptionModule.briefSummary}
                        </p>
                    </div>
                </Panel>
            )}

            {descriptionModule?.detailedDescription && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-2">
                        <div className="!text-[22px] font-semibold">Подробное описание</div>
                        <p className="text-gray-700 whitespace-pre-line">
                            {descriptionModule.detailedDescription}
                        </p>
                    </div>
                </Panel>
            )}
        </section>
    );
};
