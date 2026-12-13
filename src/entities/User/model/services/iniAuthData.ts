import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from '@/app/providers/StoreProvider';
import { LOCAL_STORAGE_LAST_DESIGNED_KEY, USER_LOCALSTORAGE_KEY } from '@/shared/const/localstorage';

import { getUserDataByIdQuery } from '../../api/userApi';
import { User } from '../types/user';

export const initAuthData = createAsyncThunk<User, void, ThunkConfig<string>>(
    'user/initAuthData',
    async (_, thunkApi) => {
        const { rejectWithValue, dispatch } = thunkApi;
        const userId = localStorage.getItem(USER_LOCALSTORAGE_KEY);

        if (!userId) {
            return rejectWithValue('');
        }

        try {
            const paresdUserId = JSON.parse(userId);
            const response = await dispatch(getUserDataByIdQuery(paresdUserId)).unwrap();

            localStorage.setItem(LOCAL_STORAGE_LAST_DESIGNED_KEY, response.features?.isAppRedesigned ? 'new' : 'old');

            return response;
        } catch (e) {
            console.log(e);
            return rejectWithValue('беда');
        }
    },
);
