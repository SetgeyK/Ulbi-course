import { useParams } from 'react-router';

import { ArticleDetails } from '@/entities/Article';
import { classNames } from '@/shared/lib/classNames/classNames';
import { Card } from '@/shared/ui/redesigned/Card';
import { Page } from '@/widgets/Page';

interface DetailsContainerProps {
    className?: string;
}

export const DetailsContainer = ({ className }: DetailsContainerProps) => {
    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <Page className={classNames('', {}, [className])}>Статья не найдена :/</Page>;
    }

    return (
        <Card className={className} padding="24" border={'round_border'} max>
            <ArticleDetails id={id} />
        </Card>
    );
};
