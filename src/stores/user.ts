import httpClient from '@/core/api/httpClient';
import { Auth } from '@/features/auth/models/Auth';
import { create } from 'zustand';
import { Register } from '@/features/register/models/Register';
import { isAxiosError } from 'axios';
import { GetIncomeByUserIdResponse, Income } from '@/features/incomes/models/Income';

interface UserState {
    token: string | null;
    isLoading: boolean;
    register: (registerData: Register) => Promise<string>;
    login: (authData: Auth) => Promise<string>;
    fetchUserIncomes: (month: number, year: number) => Promise<string>;
    userIncomes: Income[] | null;
    monthlyResult: number | null;
}

function handleError(error: unknown): string {
    if (isAxiosError(error)) {
        const message = error.response?.data?.message;
        if (typeof message === 'string') {
            return message;
        }
        return error.message;
    }
    return 'Login error.';
}

export const useUserStore = create<UserState>((set, get) => ({
    token: null,
    monthlyResult: null,
    userIncomes: null,
    isLoading: false,
    login: async (authInput: Auth) => {
        set({
            isLoading: true
        });
        try {
            const response = await httpClient.post('/api/user/login', authInput);
            if (response.data.access_token) {
                set({
                    token: response.data.access_token,
                })
            }
            return 'success';
        } catch (error) {
            return handleError(error)
        } finally {
            set({
                isLoading: false
            })
        }
    },
    register: async (registerInput: Register) => {
        set({ isLoading: true });
        try {
            await httpClient.post('/api/user/register', registerInput);
            return 'success';
        } catch (error) {
            return handleError(error);
        } finally {
            set({ isLoading: false })
        }
    },
    fetchUserIncomes: async (month: number, year: number) => {
        try {
            set({ isLoading: true })
            const result = await httpClient.get<GetIncomeByUserIdResponse>('/api/income', {
                params: {
                    month,
                    year
                },
                headers: {
                    Authorization: `Bearer ${get().token}`
                }
            });
            const { incomes, monthlyResult } = result.data
            set({
                userIncomes: incomes,
                monthlyResult
            });
            return 'success';
        } catch (error) {
            return handleError(error);
        } finally {
            set({ isLoading: false })
        }
    }
}))