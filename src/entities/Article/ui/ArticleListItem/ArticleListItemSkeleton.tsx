import { memo } from 'react';

import { classNames } from '@/shared/lib/classNames/classNames';
import { toggleFeatures, ToggleFeatures } from '@/shared/lib/features';
import { Card as CardDeprecated } from '@/shared/ui/deprecated/Card';
import { Skeleton as SkeletonDeprecated } from '@/shared/ui/deprecated/Skeleton';
import { Card } from '@/shared/ui/redesigned/Card';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';

import cls from './ArticleListItem.module.scss';
import { ArticleView } from '../../modal/consts/articleConsts';

interface ArticleListItemSkeletonProps {
    className?: string;
    view: ArticleView;
}

export const ArticleListItemSkeleton = memo((props: ArticleListItemSkeletonProps) => {
    const { className, view } = props;

    const mainClass = toggleFeatures({
        name: 'isAppRedesigned',
        off: () => cls.articleListItem,
        on: () => cls.articleListItemRedesigned,
    });

    if (view === ArticleView.LIST) {
        return (
            <ToggleFeatures
                feature={'isAppRedesigned'}
                off={
                    <div className={classNames(mainClass, {}, [className, cls[view]])}>
                        <CardDeprecated>
                            <div className={cls.header}>
                                <SkeletonDeprecated border={'50%'} width={30} height={30} />
                                <SkeletonDeprecated width={150} height={16} className={cls.username} />
                                <SkeletonDeprecated width={150} height={16} className={cls.date} />
                            </div>
                            <SkeletonDeprecated width={250} height={24} className={cls.title} />
                            <SkeletonDeprecated height={200} className={cls.img} />
                            <div className={cls.footer}>
                                <SkeletonDeprecated width={200} height={36} />
                            </div>
                        </CardDeprecated>
                    </div>
                }
                on={
                    <div className={classNames(mainClass, {}, [className, cls[view]])}>
                        <Card>
                            <div className={cls.header}>
                                <Skeleton border={'50%'} width={30} height={30} />
                                <Skeleton width={150} height={16} className={cls.username} />
                                <Skeleton width={150} height={16} className={cls.date} />
                            </div>
                            <Skeleton width={250} height={24} className={cls.title} />
                            <Skeleton height={200} className={cls.img} />
                            <div className={cls.footer}>
                                <Skeleton width={200} height={36} />
                            </div>
                        </Card>
                    </div>
                }
            />
        );
    }

    return (
        <ToggleFeatures
            feature={'isAppRedesigned'}
            off={
                <div className={classNames(mainClass, {}, [className, cls[view]])}>
                    <CardDeprecated>
                        <div className={cls.imageWrapper}>
                            <SkeletonDeprecated width={200} height={200} className={cls.img} />
                        </div>
                        <div className={cls.infoWrapper}>
                            <SkeletonDeprecated width={130} height={16} />
                        </div>
                        <SkeletonDeprecated width={150} height={16} className={cls.title} />
                    </CardDeprecated>
                </div>
            }
            on={
                <div className={classNames(mainClass, {}, [className, cls[view]])}>
                    <Card>
                        <div className={cls.imageWrapper}>
                            <Skeleton width={200} height={200} className={cls.img} />
                        </div>
                        <div className={cls.infoWrapper}>
                            <Skeleton width={130} height={16} />
                        </div>
                        <Skeleton width={150} height={16} className={cls.title} />
                    </Card>
                </div>
            }
        />
    );
});

ArticleListItemSkeleton.displayName = 'ArticleListItem';
