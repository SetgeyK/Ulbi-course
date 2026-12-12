import { useCallback } from 'react';
import { useSelector } from 'react-redux';

import { getUserAuthData } from '@/entities/User';
import { classNames } from '@/shared/lib/classNames/classNames';
import { ToggleFeatures } from '@/shared/lib/features';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch/useAppDispatch';
import { Button as ButtonDeprecated, ButtonTheme } from '@/shared/ui/deprecated/Button';
import { Text as TextDeprecated } from '@/shared/ui/deprecated/Text';
import { Button } from '@/shared/ui/redesigned/Button';
import { Card } from '@/shared/ui/redesigned/Card';
import { HStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import { getProfileData } from '../../model/selectors/getProfileData/getProfileData';
import { getProfileReadonly } from '../../model/selectors/getProfileReadonly/getProfileReadonly';
import { updateProfileData } from '../../model/services/updateProfileData/updateProfileData';
import { profileActions } from '../../model/slice/ProfileSlice';

interface EditableProfileCardHeaderProps {
    className?: string;
}

export const EditableProfileCardHeader = ({ className }: EditableProfileCardHeaderProps) => {
    const authData = useSelector(getUserAuthData);
    const profileData = useSelector(getProfileData);
    const canEdit = authData?.id === profileData?.id;
    const readonly = useSelector(getProfileReadonly);
    const dispatch = useAppDispatch();

    const onEdit = useCallback(() => {
        dispatch(profileActions.setReadonly(false));
    }, [dispatch]);

    const onCancelEdit = useCallback(() => {
        dispatch(profileActions.cancelEdit());
    }, [dispatch]);

    const onSave = useCallback(() => {
        dispatch(updateProfileData());
    }, [dispatch]);

    return (
        <ToggleFeatures
            feature="isAppRedesigned"
            off={
                <HStack max justify="between" className={classNames('', {}, [className])}>
                    <TextDeprecated title="Профиль" />

                    {canEdit && (
                        <>
                            {readonly ? (
                                <ButtonDeprecated
                                    theme={ButtonTheme.OUTLINE}
                                    onClick={onEdit}
                                    data-testid={'EditableProfileCardHeader.EditButton'}
                                >
                                    Редактировать
                                </ButtonDeprecated>
                            ) : (
                                <HStack gap="8">
                                    <ButtonDeprecated
                                        theme={ButtonTheme.OUTLINE_RED}
                                        onClick={onCancelEdit}
                                        data-testid={'EditableProfileCardHeader.CancelButton'}
                                    >
                                        Отменить
                                    </ButtonDeprecated>
                                    <ButtonDeprecated
                                        theme={ButtonTheme.OUTLINE_GREEN}
                                        onClick={onSave}
                                        data-testid={'EditableProfileCardHeader.SaveButton'}
                                    >
                                        Сохранить
                                    </ButtonDeprecated>
                                </HStack>
                            )}
                        </>
                    )}
                </HStack>
            }
            on={
                <Card border="partial_border" padding="24" max>
                    <HStack max justify="between" className={classNames('', {}, [className])}>
                        <Text title="Профиль" />

                        {canEdit && (
                            <>
                                {readonly ? (
                                    <Button
                                        variant="outline"
                                        onClick={onEdit}
                                        data-testid={'EditableProfileCardHeader.EditButton'}
                                    >
                                        Редактировать
                                    </Button>
                                ) : (
                                    <HStack gap="8">
                                        <Button
                                            variant="outline"
                                            color="error"
                                            onClick={onCancelEdit}
                                            data-testid={'EditableProfileCardHeader.CancelButton'}
                                        >
                                            Отменить
                                        </Button>
                                        <Button
                                            variant="outline"
                                            color="success"
                                            onClick={onSave}
                                            data-testid={'EditableProfileCardHeader.SaveButton'}
                                        >
                                            Сохранить
                                        </Button>
                                    </HStack>
                                )}
                            </>
                        )}
                    </HStack>
                </Card>
            }
        />
    );
};
