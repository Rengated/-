import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";

interface StudyResultsProps {
    study: DetailedStudy;
}

export const StudyResults = ({ study }: StudyResultsProps) => {
    const { resultsSection } = study;

    if (!resultsSection) return null;

    const pf = resultsSection.participantFlowModule;
    const baseline = resultsSection.baselineCharacteristicsModule;
    const outcomes = resultsSection.outcomeMeasuresModule;
    const adverseEvents = resultsSection.adverseEventsModule;

    if (!pf && !baseline && !outcomes && !adverseEvents) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Результаты исследования</h2>

            {pf && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Участники</div>
                        {pf.preAssignmentDetails && (
                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                    До распределения
                                </div>
                                <p className="text-sm text-gray-700">{pf.preAssignmentDetails}</p>
                            </div>
                        )}
                        {pf.recruitmentDetails && (
                            <div>
                                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                                    Детали набора
                                </div>
                                <p className="text-sm text-gray-700">{pf.recruitmentDetails}</p>
                            </div>
                        )}
                    </div>
                </Panel>
            )}

            {baseline && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Базовые характеристики</div>
                        {baseline.populationDescription && (
                            <p className="text-sm text-gray-700">{baseline.populationDescription}</p>
                        )}
                        {baseline.measures && baseline.measures.length > 0 && (
                            <div className="space-y-2">
                                {baseline.measures.map((measure, idx) => (
                                    <div key={idx} className="p-2 bg-gray-50 rounded">
                                        <div className="font-semibold text-sm">{measure.title}</div>
                                        {measure.description && (
                                            <div className="text-xs text-gray-600 mt-1">{measure.description}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </Panel>
            )}

            {outcomes && outcomes.outcomeMeasures && outcomes.outcomeMeasures.length > 0 && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Измеренные исходы</div>
                        <List bordered>
                            {outcomes.outcomeMeasures.map((om, idx) => (
                                <List.Item key={idx} className="py-2">
                                    <div className="space-y-2">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="font-semibold">{om.title}</div>
                                                {om.type && (
                                                    <Tag color={om.type === "PRIMARY" ? "red" : "blue"} className="mt-1">
                                                        {om.type}
                                                    </Tag>
                                                )}
                                            </div>
                                            {om.reportingStatus && (
                                                <Tag color={om.reportingStatus === "POSTED" ? "green" : "orange"}>
                                                    {om.reportingStatus}
                                                </Tag>
                                            )}
                                        </div>
                                        {om.description && (
                                            <p className="text-xs text-gray-600">{om.description}</p>
                                        )}
                                        {om.timeFrame && (
                                            <div className="text-xs text-gray-600">
                                                <span className="font-semibold">Период:</span> {om.timeFrame}
                                            </div>
                                        )}
                                    </div>
                                </List.Item>
                            ))}
                        </List>
                    </div>
                </Panel>
            )}

            {adverseEvents && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Нежелательные события</div>
                        {adverseEvents.description && (
                            <p className="text-sm text-gray-700">{adverseEvents.description}</p>
                        )}
                        {adverseEvents.frequencyThreshold && (
                            <div>
                                <span className="font-semibold text-sm">Порог частоты:</span> {adverseEvents.frequencyThreshold}
                            </div>
                        )}
                        {adverseEvents.timeFrame && (
                            <div>
                                <span className="font-semibold text-sm">Период:</span> {adverseEvents.timeFrame}
                            </div>
                        )}
                        {adverseEvents.seriousEvents && adverseEvents.seriousEvents.length > 0 && (
                            <div className="mt-3">
                                <div className="font-semibold text-sm mb-2">Серьезные события</div>
                                <List bordered size="sm">
                                    {adverseEvents.seriousEvents.map((event, idx) => (
                                        <List.Item key={idx} className="py-1 text-xs">
                                            {event.term} ({event.organSystem})
                                        </List.Item>
                                    ))}
                                </List>
                            </div>
                        )}
                    </div>
                </Panel>
            )}
        </section>
    );
};
