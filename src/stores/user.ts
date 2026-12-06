import api from '@/lib/api';
import { Auth } from '@/features/auth/models/Auth';
import { create } from 'zustand';
import { Register } from '@/features/register/models/Register';
import { isAxiosError } from 'axios';

interface UserState {
    token: string | null;
    isLoading: boolean;
    register: (registerData: Register) => Promise<boolean>;
    login: (authData: Auth) => Promise<string>;
}

export const useUserStore = create<UserState>((set) => ({
    token: null,
    isLoading: false,
    login: async (authInput: Auth) => {
        set({
            isLoading: true
        });
        try {
            const response = await api.post('/api/user/login', authInput);
            if (response.data.access_token) {
                set({
                    token: response.data.access_token,
                })
            }
            return 'success';
        } catch (error) {
            if (isAxiosError(error)) {
                const message = error.response?.data?.message;
                if (typeof message === 'string') {
                    return message;
                }
                return error.message;
            }
            return 'Login error.';
        } finally {
            set({
                isLoading: false
            })
        }
    },
    register: async (registerInput: Register) => {
        set({
            isLoading: true
        });
        try {
            await api.post('/api/user/register', registerInput);
            return true;
        } catch {
            return false;
        } finally {
            set({
                isLoading: false
            })
        }
    }
}))