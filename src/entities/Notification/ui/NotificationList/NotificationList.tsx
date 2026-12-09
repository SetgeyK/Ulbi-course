import { classNames } from '@/shared/lib/classNames/classNames';
import { ToggleFeatures } from '@/shared/lib/features';
import { Skeleton as SkeletonDeprecated } from '@/shared/ui/deprecated/Skeleton';
import { Skeleton as SkeletonRedesigned } from '@/shared/ui/redesigned/Skeleton';
import { VStack } from '@/shared/ui/redesigned/Stack';

import cls from './NotificationList.module.scss';
import { useNotifications } from '../../api/notificationApi';
import { NotificationItem } from '../NotificationItem/NotificationItem';

interface NotificationListProps {
    className?: string;
}

export const NotificationList = (props: NotificationListProps) => {
    const { className } = props;
    const { data, isLoading } = useNotifications(null, {
        pollingInterval: 7000,
    });

    if (isLoading) {
        return (
            <ToggleFeatures
                feature={'isAppRedesigned'}
                off={
                    <VStack max gap="16" className={classNames(cls.notificationList, {}, [className])}>
                        <SkeletonDeprecated width={'100%'} border={'8px'} height={'80px'} />
                        <SkeletonDeprecated width={'100%'} border={'8px'} height={'80px'} />
                        <SkeletonDeprecated width={'100%'} border={'8px'} height={'80px'} />
                    </VStack>
                }
                on={
                    <VStack max gap="16" className={classNames(cls.notificationList, {}, [className])}>
                        <SkeletonRedesigned width={'100%'} border={'8px'} height={'64px'} />
                        <SkeletonRedesigned width={'100%'} border={'8px'} height={'64px'} />
                        <SkeletonRedesigned width={'100%'} border={'8px'} height={'64px'} />
                        <SkeletonRedesigned width={'100%'} border={'8px'} height={'64px'} />
                    </VStack>
                }
            />
        );
    }

    return (
        <VStack max gap="16" className={classNames(cls.notificationList, {}, [className])}>
            {data?.map((item) => (
                <NotificationItem key={item.id} item={item} />
            ))}
        </VStack>
    );
};
