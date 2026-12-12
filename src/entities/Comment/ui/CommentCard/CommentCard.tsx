import { getRouteProfile } from '@/shared/const/router';
import { classNames } from '@/shared/lib/classNames/classNames';
import { ToggleFeatures } from '@/shared/lib/features';
import { AppLink as AppLinkDeprecated } from '@/shared/ui/deprecated/AppLink';
import { Avatar as AvatarDeprecated } from '@/shared/ui/deprecated/Avatar';
import { Skeleton as SkeletonDeprecated } from '@/shared/ui/deprecated/Skeleton';
import { Text as TextDeprecated } from '@/shared/ui/deprecated/Text';
import { AppLink } from '@/shared/ui/redesigned/AppLink';
import { Avatar } from '@/shared/ui/redesigned/Avatar';
import { Card } from '@/shared/ui/redesigned/Card';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';
import { HStack, VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import cls from './CommentCard.module.scss';
import { Comment } from '../../model/types/comment';

interface CommentCardProps {
    className?: string;
    comment?: Comment;
    isLoading?: boolean;
}

export const CommentCard = (props: CommentCardProps) => {
    const { comment, isLoading, className } = props;

    if (isLoading) {
        return (
            <VStack
                max
                gap="8"
                className={classNames(cls.commentCard, {}, [className, cls.loading])}
                data-testid="CommentCard.Loading"
            >
                <ToggleFeatures
                    feature="isAppRedesigned"
                    off={
                        <div className={cls.header}>
                            <SkeletonDeprecated width={30} height={30} border="50%" />
                            <SkeletonDeprecated width={100} height={16} className={cls.username} />
                        </div>
                    }
                    on={
                        <div className={cls.header}>
                            <Skeleton width={30} height={30} border="50%" />
                            <Skeleton width={100} height={16} className={cls.username} />
                        </div>
                    }
                />
                <ToggleFeatures
                    feature="isAppRedesigned"
                    off={<SkeletonDeprecated width={'100%'} height={50} className={cls.text} />}
                    on={<Skeleton width={'100%'} height={50} className={cls.text} />}
                />
            </VStack>
        );
    }

    if (!comment) {
        return null;
    }

    return (
        <ToggleFeatures
            feature="isAppRedesigned"
            off={
                <VStack
                    max
                    gap="8"
                    className={classNames(cls.commentCard, {}, [className])}
                    data-testid="CommentCard.Content"
                >
                    <AppLinkDeprecated className={cls.header} to={getRouteProfile(comment.user.id)}>
                        {comment.user.avatar && <AvatarDeprecated size={30} src={comment.user.avatar} />}
                        <Text className={cls.username} title={comment.user.username} />
                    </AppLinkDeprecated>
                    <TextDeprecated className={cls.text} text={comment.text} />
                </VStack>
            }
            on={
                <Card padding="24" border="partial_border" max>
                    <VStack
                        max
                        gap="8"
                        className={classNames(cls.commentCardRedesigned, {}, [className])}
                        data-testid="CommentCard.Content"
                    >
                        <AppLink to={getRouteProfile(comment.user.id)} className={cls.appLinkRedesigned}>
                            <HStack gap="8">
                                {comment.user.avatar && <Avatar size={30} src={comment.user.avatar} />}
                                <Text title={comment.user.username} bold className={cls.textRedesigned} />
                            </HStack>
                        </AppLink>
                        <Text text={comment.text} />
                    </VStack>
                </Card>
            }
        />
    );
};
