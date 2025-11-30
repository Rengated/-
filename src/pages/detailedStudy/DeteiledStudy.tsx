import { useStudy } from "@/features/searchDetailedStudy/model"
import { useParams } from "react-router-dom"
import { StudyHeader } from "./components/StudyHeader/StudyHeader"
import { StudyTags } from "./components/StudyTags/StudyTags"
import { StudyDescription } from "./components/StudyDescription/StudyDescription"
import { StudyDesign } from "./components/StudyDesign/StudyDesign"
import { StudyOutcomes } from "./components/StudyOutcomes/StudyOutcomes"
import { StudyEligibility } from "./components/StudyEligibility/StudyEligibility"
import { StudyArms } from "./components/StudyArms/StudyArms"
import { StudyInterventions } from "./components/StudyInterventions/StudyInterventions"
import { StudyLocations } from "./components/StudyLocations/StudyLocations"
import { StudyContacts } from "./components/StudyContacts/StudyContacts"
import { StudyIdentifiers } from "./components/StudyIdentifiers/StudyIdentifiers"
import { StudyDates } from "./components/StudyDates/StudyDates"
import { StudyDocuments } from "./components/StudyDocuments/StudyDocuments"
import { StudyIPD } from "./components/StudyIPD/StudyIPD"
import { StudyReferences } from "./components/StudyReferences/StudyReferences"
import { StudyOversight } from "./components/StudyOversight/StudyOversight"
import { StudyResponsibleParty } from "./components/StudyResponsibleParty/StudyResponsibleParty"
import { StudyCollaborators } from "./components/StudyCollaborators/StudyCollaborators"
import { StudyKeywords } from "./components/StudyKeywords/StudyKeywords"
import { StudyEnrollment } from "./components/StudyEnrollment/StudyEnrollment"
import { StudyBrowse } from "./components/StudyBrowse/StudyBrowse"
import { StudyResults } from "./components/StudyResults/StudyResults"
import { Sidenav, Nav } from "rsuite"

const partsList = [
    { Component: StudyHeader, label: "Заголовок", id: "StudyHeader" },
    { Component: StudyTags, label: "Теги", id: "StudyTags" },
    { Component: StudyDescription, label: "Описание", id: "StudyDescription" },
    { Component: StudyDesign, label: "Дизайн", id: "StudyDesign" },
    { Component: StudyKeywords, label: "Ключевые слова", id: "StudyKeywords" },
    { Component: StudyResponsibleParty, label: "Ответственная сторона", id: "StudyResponsibleParty" },
    { Component: StudyCollaborators, label: "Соавторы", id: "StudyCollaborators" },
    { Component: StudyOversight, label: "Надзор", id: "StudyOversight" },
    { Component: StudyEnrollment, label: "Параметры", id: "StudyEnrollment" },
    { Component: StudyEligibility, label: "Критерии участия", id: "StudyEligibility" },
    { Component: StudyArms, label: "Группы исследования", id: "StudyArms" },
    { Component: StudyInterventions, label: "Вмешательства", id: "StudyInterventions" },
    { Component: StudyOutcomes, label: "Результаты", id: "StudyOutcomes" },
    { Component: StudyLocations, label: "Места проведения", id: "StudyLocations" },
    { Component: StudyContacts, label: "Контакты", id: "StudyContacts" },
    { Component: StudyIdentifiers, label: "Идентификаторы", id: "StudyIdentifiers" },
    { Component: StudyDates, label: "Даты", id: "StudyDates" },
    { Component: StudyDocuments, label: "Документы", id: "StudyDocuments" },
    { Component: StudyIPD, label: "IPD", id: "StudyIPD" },
    { Component: StudyBrowse, label: "Классификация", id: "StudyBrowse" },
    { Component: StudyReferences, label: "Ссылки", id: "StudyReferences" },
    { Component: StudyResults, label: "Статистика", id: "StudyResults" },
]

export const DeteiledStudy = () => {
    const { id } = useParams()
    const { study } = useStudy(id)


    if (!study) {
        return null
    }

    const handleSectionClick = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <div className="flex pl-[320px] ">
            <Sidenav
                className="fixed inset-0 h-screen max-w-[300px] pl-3 py-2"

            >
                <Sidenav.Body>
                    <Nav vertical>
                        {partsList.map((part) => (
                            <Nav.Item
                                key={part.id}
                                onClick={() => handleSectionClick(part.id)}
                            >
                                {part.label}
                            </Nav.Item>
                        ))}
                    </Nav>
                </Sidenav.Body>
            </Sidenav>
            <div className="flex px-5 py-2">
                <div className="space-y-2">
                    {partsList.map((part) => (
                        <div key={part.id} id={part.id}>
                            <part.Component study={study} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}