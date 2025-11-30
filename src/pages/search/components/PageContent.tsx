import type { Study } from '@/shared/types'
import { type FC } from 'react'
import { Center, Button } from 'rsuite'
import { StudiesList } from './StudiesList'


interface PageContentProps {
    studies: Study[]
    total: number,
    showLoadButton: boolean
    onLoadClick: () => void
    loading: boolean

}
export const PageContent: FC<PageContentProps> = (props) => {
    const { total, studies, showLoadButton, onLoadClick, loading } = props;
    return (

        <div className='flex flex-col w-full'>
            <p className="my-2">
                Найдено: {total} исследований
            </p>
            <StudiesList studies={studies} />
            {showLoadButton && (
                <Center className="mt-2">
                    <Button appearance="ghost"
                        onClick={onLoadClick}
                        className="mx-auto"
                        loading={loading}

                    >
                        Загрузить еще
                    </Button>
                </Center>

            )}
        </div>
    )
}