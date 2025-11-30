import type { DetailedStudy } from "@/shared/types/detailedStudy";
import type { FC } from "react";
import { Tag, Panel, Divider } from "rsuite";

interface StudyHeaderProps {
    study: DetailedStudy;
}

export const StudyHeader: FC<StudyHeaderProps> = ({ study }) => {
    const {
        identificationModule: id,
        statusModule: status,
        conditionsModule,
        sponsorCollaboratorsModule,
        descriptionModule,
    } = study.protocolSection;

    const title =
        id.officialTitle ||
        id.briefTitle ||
        id.acronym ||
        "Без названия";

    const sponsorName = sponsorCollaboratorsModule?.leadSponsor?.name;
    const phases = study.protocolSection.designModule?.phases;

    return (
        <div className="space-y-4">
            {/* MAIN TITLE */}
            <div>
                <h1 className="text-3xl font-bold leading-tight text-gray-900">
                    {title}
                </h1>
                <p className="text-sm text-gray-500 mt-1 font-mono">
                    {id.nctId}
                </p>
            </div>

            {/* STATUS & PHASE BADGES */}
            <div className="flex flex-wrap gap-2">
                {status.overallStatus && (
                    <Tag color="blue" style={{ padding: "6px 12px" }}>
                        {status.overallStatus}
                    </Tag>
                )}

                {phases?.length ? (
                    <Tag color="green" style={{ padding: "6px 12px" }}>
                        Фаза: {phases.join(", ")}
                    </Tag>
                ) : null}
            </div>

            {/* DESCRIPTION & DETAILS PANEL */}
            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-4">
                    {/* CONDITIONS */}
                    {conditionsModule?.conditions?.length ? (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                Состояния исследования
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {conditionsModule.conditions.map((condition, idx) => (
                                    <Tag key={idx} color="orange">
                                        {condition}
                                    </Tag>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {/* SPONSOR */}
                    {sponsorName && (
                        <>
                            <Divider />
                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                    Спонсор
                                </div>
                                <p className="text-base font-medium text-gray-800">
                                    {sponsorName}
                                </p>
                            </div>
                        </>
                    )}

                    {/* SUMMARY */}
                    {descriptionModule?.briefSummary && (
                        <>
                            <Divider />
                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                    Описание
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    {descriptionModule.briefSummary}
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </Panel>
        </div>
    );
}
