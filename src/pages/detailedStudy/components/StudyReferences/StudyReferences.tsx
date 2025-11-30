import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag, Button } from "rsuite";

interface StudyReferencesProps {
    study: DetailedStudy;
}

export const StudyReferences = ({ study }: StudyReferencesProps) => {
    const { referencesModule } = study.protocolSection;

    if (!referencesModule) return null;

    const hasReferences = referencesModule.references && referencesModule.references.length > 0;
    const hasSeeAlsoLinks = referencesModule.seeAlsoLinks && referencesModule.seeAlsoLinks.length > 0;
    const hasAvailIpds = referencesModule.availIpds && referencesModule.availIpds.length > 0;

    if (!hasReferences && !hasSeeAlsoLinks && !hasAvailIpds) return null;

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Ссылки и статьи</h2>

            {hasReferences && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Цитируемые статьи</div>
                        <List bordered>
                            {referencesModule.references!.map((ref, idx) => (
                                <List.Item key={idx} className="py-2">
                                    <div className="space-y-2">
                                        {ref.citation && (
                                            <p className="text-sm text-gray-700">{ref.citation}</p>
                                        )}
                                        <div className="flex items-center gap-2 flex-wrap">
                                            {ref.pmid && (
                                                <Tag color="blue">PMID: {ref.pmid}</Tag>
                                            )}
                                            {ref.type && (
                                                <Tag color="cyan">{ref.type}</Tag>
                                            )}
                                            {ref.pmid && (
                                                <Button
                                                    as="a"
                                                    href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    size="xs"
                                                    appearance="link"
                                                >
                                                    Открыть PubMed
                                                </Button>
                                            )}
                                        </div>
                                        {ref.retractions && ref.retractions.length > 0 && (
                                            <div className="mt-2 p-2 bg-red-50 border-l-2 border-red-400">
                                                <div className="text-xs font-semibold text-red-700">⚠️ Retraction</div>
                                                {ref.retractions.map((ret, ridx) => (
                                                    <div key={ridx} className="text-xs text-red-600">
                                                        PMID: {ret.pmid} ({ret.source})
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </List.Item>
                            ))}
                        </List>
                    </div>
                </Panel>
            )}

            {hasSeeAlsoLinks && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">Связанные ссылки</div>
                        <List bordered>
                            {referencesModule.seeAlsoLinks!.map((link, idx) => (
                                <List.Item key={idx}>
                                    <Button
                                        as="a"
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        appearance="link"
                                    >
                                        {link.label}
                                    </Button>
                                </List.Item>
                            ))}
                        </List>
                    </div>
                </Panel>
            )}

            {hasAvailIpds && (
                <Panel bordered className="hover:shadow-md transition-shadow">
                    <div className="space-y-3">
                        <div className="!text-[22px] font-semibold">IPD доступность</div>
                        <List bordered>
                            {referencesModule.availIpds!.map((ipd, idx) => (
                                <List.Item key={idx} className="py-2">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold">{ipd.id}</span>
                                            <Tag color="orange">{ipd.type}</Tag>
                                        </div>
                                        {ipd.comment && (
                                            <p className="text-sm text-gray-600">{ipd.comment}</p>
                                        )}
                                        <Button
                                            as="a"
                                            href={ipd.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            size="xs"
                                            appearance="link"
                                        >
                                            Открыть
                                        </Button>
                                    </div>
                                </List.Item>
                            ))}
                        </List>
                    </div>
                </Panel>
            )}
        </section>
    );
};
