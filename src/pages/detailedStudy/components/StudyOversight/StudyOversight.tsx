import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";
import CheckIcon from "@rsuite/icons/Check";
import CloseIcon from "@rsuite/icons/Close";

interface StudyOversightProps {
    study: DetailedStudy;
}

export const StudyOversight = ({ study }: StudyOversightProps) => {
    const { oversightModule } = study.protocolSection;

    if (!oversightModule) return null;

    const items = [
        { label: "Data Safety Monitoring Board (DSMB)", value: oversightModule.oversightHasDmc },
        { label: "FDA регулируемый препарат", value: oversightModule.isFdaRegulatedDrug },
        { label: "FDA регулируемое устройство", value: oversightModule.isFdaRegulatedDevice },
        { label: "Не одобренное устройство", value: oversightModule.isUnapprovedDevice },
        { label: "PPSD статус", value: oversightModule.isPpsd },
        { label: "Экспорт из США", value: oversightModule.isUsExport },
        { label: "FDAAA 801 нарушение", value: oversightModule.fdaaa801Violation },
    ];

    const activeItems = items.filter(item => item.value !== undefined && item.value !== null);

    if (activeItems.length === 0) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Надзор и регулирование</h2>
            <Panel bordered className="hover:shadow-md transition-shadow">
                <List bordered>
                    {activeItems.map((item, idx) => (
                        <List.Item key={idx} className="flex justify-between items-center py-2">
                            <span className="font-semibold">{item.label}</span>
                            <Tag color={item.value ? "green" : "red"}>
                                {item.value ? (
                                    <>
                                        <CheckIcon style={{ marginRight: "4px" }} />
                                        Да
                                    </>
                                ) : (
                                    <>
                                        <CloseIcon style={{ marginRight: "4px" }} />
                                        Нет
                                    </>
                                )}
                            </Tag>
                        </List.Item>
                    ))}
                </List>
            </Panel>
        </section>
    );
};
