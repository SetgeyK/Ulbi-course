import { memo, useEffect } from 'react';
import { useSelector } from 'react-redux';

import CalendarIcon from '@/shared/assets/icons/calendar-20-20.svg';
import EyeIcon from '@/shared/assets/icons/eye-20-20.svg';
import { classNames } from '@/shared/lib/classNames/classNames';
import { DynamicModuleLoader, ReducersList } from '@/shared/lib/components/DynamicModuleLoader/DynamicModuleLoader';
import { ToggleFeatures } from '@/shared/lib/features';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch/useAppDispatch';
import { Avatar as AvatarDeprecated } from '@/shared/ui/deprecated/Avatar';
import { Icon as IconDeprecated } from '@/shared/ui/deprecated/Icon';
import { Skeleton as SkeletonDeprecated } from '@/shared/ui/deprecated/Skeleton';
import { Text as TextDeprecated, TextAlign, TextSize } from '@/shared/ui/deprecated/Text';
import { AppImage } from '@/shared/ui/redesigned/AppImage';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';
import { HStack, VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import cls from './ArticleDetails.module.scss';
import { renderArticleBlock } from './renderBlock';
import {
    getArticleDetailsData,
    getArticleDetailsError,
    getArticleDetailsIsLoading,
} from '../../modal/selectors/articleDetails';
import { fetchArticleById } from '../../modal/services/fetchArticleById/fetchArticleById';
import { articleDetailsReducer } from '../../modal/slice/articleDetailsSlice';

interface ArticleDetailsProps {
    id: string;
    className?: string;
}

const reducers: ReducersList = {
    articleDetails: articleDetailsReducer,
};

const Deprecated = () => {
    const article = useSelector(getArticleDetailsData);

    return (
        <>
            <HStack max justify="center" className={cls.avatarWrapper}>
                <AvatarDeprecated size={200} src={article?.img || undefined} className={cls.avatar} />
            </HStack>
            <VStack gap="4" max data-testid="ArticleDetails.Info">
                <TextDeprecated
                    className={cls.title}
                    title={article?.title}
                    text={article?.subtitle}
                    size={TextSize.L}
                />
                <HStack gap="8" className={cls.articleInfo}>
                    <IconDeprecated Svg={EyeIcon} className={cls.icon} />
                    <TextDeprecated text={String(article?.views)} />
                </HStack>
                <HStack gap="8" className={cls.articleInfo}>
                    <IconDeprecated Svg={CalendarIcon} className={cls.icon} />
                    <TextDeprecated text={article?.createdAt} />
                </HStack>
            </VStack>
            {article?.blocks.map(renderArticleBlock)}
        </>
    );
};

const Redesigned = () => {
    const article = useSelector(getArticleDetailsData);

    return (
        <>
            <Text title={article?.title} size={'l'} bold />
            <Text title={article?.subtitle} />
            <AppImage
                className={cls.img}
                src={article?.img}
                fallback={<Skeleton width={'100%'} height={420} border="16" />}
            />
            {article?.blocks.map(renderArticleBlock)}
        </>
    );
};

export const ArticleDetails = memo(({ className, id }: ArticleDetailsProps) => {
    const dispatch = useAppDispatch();
    const isLoading = useSelector(getArticleDetailsIsLoading);
    const error = useSelector(getArticleDetailsError);

    useEffect(() => {
        dispatch(fetchArticleById(id));
    }, [dispatch, id]);

    let content;

    if (isLoading) {
        content = (
            <ToggleFeatures
                feature="isAppRedesigned"
                off={
                    <>
                        <SkeletonDeprecated className={cls.avatar} width={200} height={200} border={'50%'} />
                        <SkeletonDeprecated className={cls.title} width={300} height={32} />
                        <SkeletonDeprecated className={cls.skeleton} width={600} height={24} />
                        <SkeletonDeprecated className={cls.skeleton} width="100%" height={200} />
                        <SkeletonDeprecated className={cls.skeleton} width="100%" height={200} />
                    </>
                }
                on={
                    <VStack gap="16" max>
                        <Skeleton className={cls.avatar} width={200} height={200} border={'50%'} />
                        <Skeleton className={cls.title} width={300} height={32} />
                        <Skeleton className={cls.skeleton} width={600} height={24} />
                        <Skeleton className={cls.skeleton} width="100%" height={200} />
                        <Skeleton className={cls.skeleton} width="100%" height={200} />
                    </VStack>
                }
            />
        );
    } else if (error) {
        content = (
            <ToggleFeatures
                feature="isAppRedesigned"
                off={<TextDeprecated title="Произошла ошибка при загрузке страницы" align={TextAlign.CENTER} />}
                on={<Text title="Произошла ошибка при загрузке страницы" align="center" />}
            />
        );
    } else {
        content = <ToggleFeatures feature={'isAppRedesigned'} off={<Deprecated />} on={<Redesigned />} />;
    }

    return (
        <DynamicModuleLoader reducers={reducers} removeAfterUnmount>
            <VStack gap="16" max className={classNames(cls.articleDetails, {}, [className])}>
                {content}
            </VStack>
        </DynamicModuleLoader>
    );
});

ArticleDetails.displayName = 'ArticleDetails';
