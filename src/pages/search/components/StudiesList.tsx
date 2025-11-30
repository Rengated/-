import { mapStudyToCard, StudyCard } from '@/entities/study';
import type { Study } from '@/shared/types';
import { type FC } from 'react'
import { Grid, Row } from 'rsuite';

interface StudiesListProps {
    studies: Study[]
}
export const StudiesList: FC<StudiesListProps> = (props) => {
    const { studies } = props
    return (
        <Grid fluid gap={16}>
            <Row gap={16} justify="space-between">
                {studies.map((s: Study, index) => {
                    const mappedStudy = mapStudyToCard(s);
                    return <StudyCard key={index} {...mappedStudy} />;
                })}
            </Row>
        </Grid>

    )
}
