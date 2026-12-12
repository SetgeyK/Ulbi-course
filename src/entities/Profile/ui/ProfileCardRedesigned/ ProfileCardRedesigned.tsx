import { memo } from 'react';

import { CountrySelect } from '@/entities/Country';
import { CurrencySelect } from '@/entities/Currency';
import { Avatar } from '@/shared/ui/redesigned/Avatar';
import { Card } from '@/shared/ui/redesigned/Card';
import { Input } from '@/shared/ui/redesigned/Input';
import { Skeleton } from '@/shared/ui/redesigned/Skeleton';
import { HStack, VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import { ProfileCardProps } from '../ProfileCard/ProfileCard';

export const ProfileCardRedesignedError = () => {
    return (
        <HStack max justify="center">
            <Text
                variant={'error'}
                title="Произошла ошибка при загрузке профиля"
                text="Попробуйте обновить страницу"
                align={'center'}
            />
        </HStack>
    );
};

export const ProfileCardRedesignedSkeleton = () => {
    return (
        <Card padding="24" max>
            <VStack gap="32" max>
                <HStack max justify={'center'}>
                    <Skeleton border={'100%'} width={128} height={128} />
                </HStack>
                <HStack gap="24" max>
                    <VStack gap="16" max>
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                    </VStack>
                    <VStack gap="16" max>
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                        <Skeleton width={'100%'} height={38} />
                    </VStack>
                </HStack>
            </VStack>
        </Card>
    );
};

export const ProfileCardRedesigned = memo((props: ProfileCardProps) => {
    const {
        className,
        data,
        readonly,
        onChangeFirstname,
        onChangeLastname,
        onChangeAge,
        onChangeCity,
        onChangeAvatar,
        onChangeUsername,
        onChangeCurrency,
        onChangeCountry,
    } = props;

    return (
        <Card border="partial_border" className={className} max padding="24">
            <VStack gap="32">
                {data?.avatar && (
                    <HStack justify="center" max>
                        <Avatar src={data?.avatar} size={128} />
                    </HStack>
                )}
                <HStack gap="24" max>
                    <VStack gap="16" max>
                        <Input
                            value={data?.first}
                            label="Имя"
                            onChange={onChangeFirstname}
                            readonly={readonly}
                            data-testid={'ProfileCard.firstname'}
                        />
                        <Input
                            value={data?.lastname}
                            label="Фамилия"
                            onChange={onChangeLastname}
                            readonly={readonly}
                            data-testid={'ProfileCard.lastname'}
                        />
                        <Input value={data?.age} label="Возраст" onChange={onChangeAge} readonly={readonly} />
                        <Input value={data?.city} label="Город" onChange={onChangeCity} readonly={readonly} />
                    </VStack>
                    <VStack gap="16" max>
                        <Input
                            value={data?.username}
                            label="Пользователь"
                            onChange={onChangeUsername}
                            readonly={readonly}
                        />
                        <Input
                            value={data?.avatar}
                            label="Ссылка на аватар"
                            onChange={onChangeAvatar}
                            readonly={readonly}
                        />
                        <CurrencySelect value={data?.currency} onChange={onChangeCurrency} readonly={readonly} />
                        <CountrySelect value={data?.country} onChange={onChangeCountry} readonly={readonly} />
                    </VStack>
                </HStack>
            </VStack>
        </Card>
    );
});

ProfileCardRedesigned.displayName = 'ProfileCardRedesigned';
