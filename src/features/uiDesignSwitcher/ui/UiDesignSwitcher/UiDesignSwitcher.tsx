import { memo, useState } from 'react';
import { useSelector } from 'react-redux';

import { getUserAuthData } from '@/entities/User';
import { getFeaturesFlag, updateFeatureFlags } from '@/shared/lib/features';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch/useAppDispatch';
import { Listbox } from '@/shared/ui/redesigned/Popups';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';
import { HStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

interface UiDesignSwitcherProps {
    className?: string;
}

export const UiDesignSwitcher = memo((props: UiDesignSwitcherProps) => {
    const { className } = props;
    const dispatch = useAppDispatch();
    const authData = useSelector(getUserAuthData);
    const [isLoading, setIsLoading] = useState(false);

    const isAppRedesigned = getFeaturesFlag('isAppRedesigned');
    const items = [
        {
            content: 'Новый',
            value: 'new',
        },
        {
            content: 'Старый',
            value: 'old',
        },
    ];

    const onChange = async (value: string) => {
        if (authData) {
            setIsLoading(true);
            await dispatch(
                updateFeatureFlags({
                    userId: authData?.id,
                    newFeatures: {
                        isAppRedesigned: value === 'new' ? true : false,
                    },
                }),
            ).unwrap();
            setIsLoading(false);
        }
    };

    return (
        <HStack gap="16">
            <Text text="Вариант интерфейса" />
            {isLoading ? (
                <Skeleton width={100} height={40} />
            ) : (
                <Listbox
                    className={className}
                    value={isAppRedesigned ? 'new' : 'old'}
                    items={items}
                    onChange={onChange}
                />
            )}
        </HStack>
    );
});

UiDesignSwitcher.displayName = 'UiDesignSwitcher';
