import { memo, useCallback } from 'react';
import { useSelector } from 'react-redux';

import { classNames } from '@/shared/lib/classNames/classNames';
import { DynamicModuleLoader, ReducersList } from '@/shared/lib/components/DynamicModuleLoader/DynamicModuleLoader';
import { ToggleFeatures } from '@/shared/lib/features';
import { useAppDispatch } from '@/shared/lib/hooks/useAppDispatch/useAppDispatch';
import { Button as ButtonDeprecated, ButtonsSize, ButtonTheme } from '@/shared/ui/deprecated/Button';
import { Input as InputDeprecated } from '@/shared/ui/deprecated/Input';
import { Text as TextDeprecated, TextTheme } from '@/shared/ui/deprecated/Text';
import { Button } from '@/shared/ui/redesigned/Button';
import { Input } from '@/shared/ui/redesigned/Input';
import { VStack } from '@/shared/ui/redesigned/Stack';
import { Text } from '@/shared/ui/redesigned/Text';

import cls from './LoginForm.module.scss';
import { getLoginError } from '../../model/selectors/getLoginError/getLoginError';
import { getLoginIsLoading } from '../../model/selectors/getLoginIsLoading/getLoginIsLoading';
import { getLoginPassword } from '../../model/selectors/getLoginPassword/getLoginPassword';
import { getLoginUsername } from '../../model/selectors/getLoginUsername/getLoginUsername';
import { loginByUsername } from '../../model/services/loginByUsername/loginByUsername';
import { loginActions, loginReducer } from '../../model/slice/loginSlice';
interface LoginFormProps {
    className?: string;
    onSuccess: () => void;
}

const initialReducers: ReducersList = {
    loginForm: loginReducer,
};

const LoginForm = memo(({ className, onSuccess }: LoginFormProps) => {
    const dispatch = useAppDispatch();
    const username = useSelector(getLoginUsername);
    const password = useSelector(getLoginPassword);
    const isLoading = useSelector(getLoginIsLoading);
    const error = useSelector(getLoginError);

    const onChangeUsename = useCallback(
        (value: string) => {
            dispatch(loginActions.setUsername(value));
        },
        [dispatch],
    );

    const onChangePassword = useCallback(
        (value: string) => {
            dispatch(loginActions.setPassword(value));
        },
        [dispatch],
    );

    const onLoginClick = useCallback(async () => {
        const result = await dispatch(loginByUsername({ username, password }));
        if (result.meta.requestStatus === 'fulfilled') {
            onSuccess();
        }
    }, [dispatch, username, password, onSuccess]);

    return (
        <DynamicModuleLoader reducers={initialReducers} removeAfterUnmount>
            <ToggleFeatures
                feature="isAppRedesigned"
                off={
                    <div className={classNames(cls.loginForm, {}, [className])}>
                        <TextDeprecated title="Форма авторизации" />
                        {error && <TextDeprecated text={error} theme={TextTheme.ERROR} />}
                        <InputDeprecated
                            placeholder="Введите логин"
                            className={cls.input}
                            autofocus
                            value={username}
                            onChange={onChangeUsename}
                        />
                        <InputDeprecated
                            placeholder="Введите пароль"
                            className={cls.input}
                            value={password}
                            onChange={onChangePassword}
                        />
                        <ButtonDeprecated
                            size={ButtonsSize.M}
                            onClick={onLoginClick}
                            className={cls.loginBtn}
                            theme={ButtonTheme.CLEAR}
                            disabled={isLoading}
                        >
                            Login
                        </ButtonDeprecated>
                    </div>
                }
                on={
                    <VStack gap="16" className={classNames(cls.loginForm, {}, [className])}>
                        <Text title="Форма авторизации" />
                        {error && <Text text={error} variant="error" />}
                        <Input
                            placeholder="Введите логин"
                            className={cls.input}
                            autofocus
                            value={username}
                            onChange={onChangeUsename}
                        />
                        <Input
                            placeholder="Введите пароль"
                            className={cls.input}
                            value={password}
                            onChange={onChangePassword}
                        />
                        <Button size="m" onClick={onLoginClick} className={cls.loginBtnRedesigned} disabled={isLoading}>
                            Войти
                        </Button>
                    </VStack>
                }
            />
        </DynamicModuleLoader>
    );
});

LoginForm.displayName = 'LoginForm';

export default LoginForm;
