import EyeIcon from '@/shared/assets/icons/eye.svg';
import { getRouteArticleDetail } from '@/shared/const/router';
import { classNames } from '@/shared/lib/classNames/classNames';
import { AppImage } from '@/shared/ui/redesigned/AppImage';
import { AppLink } from '@/shared/ui/redesigned/AppLink';
import { Avatar } from '@/shared/ui/redesigned/Avatar';
import { Button } from '@/shared/ui/redesigned/Button';
import { Card } from '@/shared/ui/redesigned/Card';
import { Icon } from '@/shared/ui/redesigned/Icon';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';
import { HStack, VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import cls from './ArticleListItemRedesigned.module.scss';
import { ArticleView } from '../../../modal/consts/articleConsts';
import { ArticleTextBlock } from '../../../modal/types/article';
import { ArticleListItemProps } from '../ArticleListItem';

export const ArticleListItemRedesigned = (props: ArticleListItemProps) => {
    const { className, article, view, target } = props;

    const userInfo = (
        <>
            <Avatar size={32} src={article.user.avatar} className={cls.avatar} />
            <Text text={article.user.username} bold />
        </>
    );
    const views = (
        <HStack gap="8">
            <Icon Svg={EyeIcon} />
            <Text text={String(article.views)} className={cls.views} />
        </HStack>
    );

    if (view === ArticleView.LIST) {
        const textBlock = article.blocks.find((block) => block.type === 'TEXT') as ArticleTextBlock;
        return (
            <Card
                max
                padding="24"
                className={classNames(cls.articleListItem, {}, [className, cls[view]])}
                data-testid="ArticleListItem"
            >
                <VStack max gap="16">
                    <HStack max gap="8">
                        {userInfo}
                        <Text text={article.createdAt} />
                    </HStack>
                    <Text title={article.title} bold />
                    <Text title={article.subtitle} size={'s'} />
                    <AppImage
                        src={article.img}
                        className={cls.img}
                        alt={article.title}
                        fallback={<Skeleton width={'100%'} height={250} />}
                    />
                    {textBlock?.paragraphs && (
                        <Text text={textBlock.paragraphs.slice(0, 2).join(' ')} className={cls.textBlock} />
                    )}
                    <HStack max justify={'between'}>
                        <AppLink to={getRouteArticleDetail(article.id)} target={target}>
                            <Button variant="outline">Читать далее...</Button>
                        </AppLink>
                        {views}
                    </HStack>
                </VStack>
            </Card>
        );
    }

    return (
        <AppLink
            to={getRouteArticleDetail(article.id)}
            className={classNames(cls.articleListItem, {}, [className, cls[view]])}
            target={target}
            data-testid="ArticleListItem"
        >
            <Card className={cls.card} border={'round_border'} padding="0">
                <AppImage
                    className={cls.img}
                    src={article.img}
                    alt={article.title}
                    fallback={<Skeleton width={'100%'} height={200} />}
                />
                <VStack className={cls.info} gap="4">
                    <Text text={article.title} className={cls.title} />
                    <VStack gap="4" className={cls.footer} max>
                        <HStack justify={'between'} max>
                            <Text text={article.createdAt} className={cls.date} />
                            {views}
                        </HStack>
                        <HStack gap="4">{userInfo}</HStack>
                    </VStack>
                </VStack>
            </Card>
        </AppLink>
    );
};
