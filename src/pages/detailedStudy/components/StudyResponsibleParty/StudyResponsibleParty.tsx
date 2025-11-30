import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, Tag } from "rsuite";

interface StudyResponsiblePartyProps {
    study: DetailedStudy;
}

export const StudyResponsibleParty = ({ study }: StudyResponsiblePartyProps) => {
    const { sponsorCollaboratorsModule } = study.protocolSection;

    if (!sponsorCollaboratorsModule?.responsibleParty) return null;

    const rp = sponsorCollaboratorsModule.responsibleParty;

    const typeLabel = {
        SPONSOR: "Спонсор",
        PRINCIPAL_INVESTIGATOR: "Главный исследователь",
        SPONSOR_INVESTIGATOR: "Спонсор-исследователь",
    }[rp.type];

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Ответственная сторона</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="font-semibold text-lg">Статус</div>
                        <Tag color="blue">{typeLabel}</Tag>
                    </div>

                    {rp.investigatorFullName && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                Имя исследователя
                            </div>
                            <p className="text-gray-700">{rp.investigatorFullName}</p>
                        </div>
                    )}

                    {rp.investigatorTitle && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                Должность
                            </div>
                            <p className="text-gray-700">{rp.investigatorTitle}</p>
                        </div>
                    )}

                    {rp.investigatorAffiliation && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                Аффилиация
                            </div>
                            <p className="text-gray-700">{rp.investigatorAffiliation}</p>
                        </div>
                    )}

                    {rp.oldNameTitle && (
                        <div className="pt-2 border-t">
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                Предыдущее наименование
                            </div>
                            <p className="text-gray-600 text-sm">{rp.oldNameTitle}</p>
                        </div>
                    )}

                    {rp.oldOrganization && (
                        <div>
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                Предыдущая организация
                            </div>
                            <p className="text-gray-600 text-sm">{rp.oldOrganization}</p>
                        </div>
                    )}
                </div>
            </Panel>
        </section>
    );
};
