import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { Panel, List, Tag } from "rsuite";
import LocationIcon from "@rsuite/icons/Location";

interface StudyLocationsProps {
    study: DetailedStudy;
}

export const StudyLocations = ({ study }: StudyLocationsProps) => {
    const { contactsLocationsModule } = study.protocolSection;

    if (!contactsLocationsModule?.locations || contactsLocationsModule.locations.length === 0) {
        return null;
    }

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Места проведения</h2>
            <div className="grid gap-4">
                {contactsLocationsModule.locations.map((location, idx) => (
                    <Panel key={idx} bordered className="hover:shadow-lg transition-shadow">
                        <div className="space-y-3">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="font-semibold text-lg flex items-center gap-2">
                                        <LocationIcon /> {location.facility || "Н/Д"}
                                    </div>
                                    <div className="text-sm text-gray-500 mt-1">
                                        {location.city}, {location.state}, {location.country}
                                    </div>
                                </div>
                            </div>

                            {location.zip && (
                                <div className="text-sm">
                                    <span className="font-semibold">Почтовый индекс:</span> {location.zip}
                                </div>
                            )}

                            {location.geoPoint && (
                                <Tag color="blue">
                                    {location.geoPoint.lat.toFixed(4)}, {location.geoPoint.lon.toFixed(4)}
                                </Tag>
                            )}

                            {location.contacts && location.contacts.length > 0 && (
                                <div className="border-t pt-3">
                                    <div className="font-semibold mb-2">Контакты:</div>
                                    <List>
                                        {location.contacts.map((contact, cIdx) => (
                                            <List.Item key={cIdx}>
                                                <div className="text-sm">
                                                    <div className="font-medium">{contact.name}</div>
                                                    {contact.role && <div className="text-gray-500">{contact.role}</div>}
                                                    {contact.email && <div className="text-blue-600">{contact.email}</div>}
                                                </div>
                                            </List.Item>
                                        ))}
                                    </List>
                                </div>
                            )}
                        </div>
                    </Panel>
                ))}
            </div>
        </section>
    );
};
