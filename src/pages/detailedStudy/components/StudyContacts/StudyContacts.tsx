import type { DetailedStudy } from "@/shared/types/detailedStudy";
import { List } from "rsuite";

interface StudyContactsProps {
    study: DetailedStudy;
}

export const StudyContacts = ({ study }: StudyContactsProps) => {
    const { contactsLocationsModule } = study.protocolSection;

    const centralContacts = contactsLocationsModule?.centralContacts || [];
    const overallOfficials = contactsLocationsModule?.overallOfficials || [];

    if (centralContacts.length === 0 && overallOfficials.length === 0) {
        return null;
    }

    return (
        <section className="mt-6 space-y-4">
            <h2 className="!text-[25px] font-bold">Контакты</h2>

            {centralContacts.length > 0 && (
                <div>
                    <h3 className="font-semibold !text-[22px] mb-3">Центральные контакты</h3>
                    <List bordered>
                        {centralContacts.map((contact, idx) => (
                            <List.Item key={idx}>
                                <div className="py-2">
                                    <div className="font-semibold">{contact.name}</div>
                                    {contact.role && <div className="text-sm text-gray-500">{contact.role}</div>}
                                    {contact.phone && <div className="text-sm">{contact.phone}{contact.phoneExt ? ` доб. ${contact.phoneExt}` : ""}</div>}
                                    {contact.email && <div className="text-sm text-blue-600">{contact.email}</div>}
                                </div>
                            </List.Item>
                        ))}
                    </List>
                </div>
            )}

            {overallOfficials.length > 0 && (
                <div>
                    <h3 className="font-semibold !text-[22px] mb-3">Руководители исследования</h3>
                    <List bordered>
                        {overallOfficials.map((official, idx) => (
                            <List.Item key={idx}>
                                <div className="py-2">
                                    <div className="font-semibold">{official.name}</div>
                                    {official.role && <div className="text-sm text-gray-500">{official.role}</div>}
                                    {official.affiliation && <div className="text-sm text-gray-600">{official.affiliation}</div>}
                                </div>
                            </List.Item>
                        ))}
                    </List>
                </div>
            )}
        </section>
    );
};
