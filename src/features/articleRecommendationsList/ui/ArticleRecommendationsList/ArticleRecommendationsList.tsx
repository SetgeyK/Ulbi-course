import { memo } from 'react';

import { ArticleList } from '@/entities/Article';
import { classNames } from '@/shared/lib/classNames/classNames';
import { ToggleFeatures } from '@/shared/lib/features';
import { Text as TextDeprecated, TextSize } from '@/shared/ui/deprecated/Text';
import { VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import { useArticleRecommendationsList } from '../../api/articleRecommendationsApi';

interface ArticleRecommendationsListProps {
    className?: string;
}

export const ArticleRecommendationsList = memo((props: ArticleRecommendationsListProps) => {
    const { className } = props;
    const { isLoading, data: articles, error } = useArticleRecommendationsList(3);
    if (isLoading || error || !articles) {
        return null;
    }

    return (
        <VStack gap="8" className={classNames('', {}, [className])} data-testid="ArticleRecommendationsList">
            <ToggleFeatures
                feature="isAppRedesigned"
                off={<TextDeprecated size={TextSize.L} title="Рекомендуем" className={''} />}
                on={<Text size="l" title="Рекомендуем" className={''} />}
            />
            <ArticleList articles={articles} isLoading={false} target="_blank" />
        </VStack>
    );
});

ArticleRecommendationsList.displayName = 'ArticleRecommendationsList';
