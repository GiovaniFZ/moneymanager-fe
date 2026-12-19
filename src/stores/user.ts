import { Auth } from '@/features/auth/models/Auth';
import { create } from 'zustand';
import { Register } from '@/features/register/models/Register';
import { isAxiosError } from 'axios';
import { CreateIncomeInput, Income } from '@/features/incomes/models/Income';
import { RegisterRepository } from '@/features/register/repositories/RegisterRepository';
import { IncomeRepository } from '@/features/incomes/repositories/IncomeRepository';
import { AuthRepository } from '@/features/auth/repositories/AuthRepository';
import { getMonthlyResult } from '@/utils/getMonthlyResult';

interface UserState {
  token: string | null;
  isLoading: boolean;
  userIncomes: Income[] | null;
  monthlyResult: number | null;
  register: (registerData: Register) => Promise<string>;
  login: (authData: Auth) => Promise<string>;
  fetchUserIncomes: (month: number, year: number) => Promise<string>;
  createUserIncome: (params: CreateIncomeInput) => Promise<string>;
  deleteUserIncome: (id: string) => Promise<string>;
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
      isLoading: true,
    });
    try {
      const result = await AuthRepository.authenticate(authInput);
      set({
        token: result.data.access_token,
      });
      return 'success';
    } catch (error) {
      return handleError(error);
    } finally {
      set({
        isLoading: false,
      });
    }
  },
  register: async (registerInput: Register) => {
    set({ isLoading: true });
    try {
      await RegisterRepository.register(registerInput);
      return 'success';
    } catch (error) {
      return handleError(error);
    } finally {
      set({ isLoading: false });
    }
  },
  fetchUserIncomes: async (month: number, year: number) => {
    try {
      set({ isLoading: true });
      const result = await IncomeRepository.fetchUserIncomes(
        month,
        year,
        get().token
      );
      const { incomes, monthlyResult } = result.data;
      set({
        userIncomes: incomes,
        monthlyResult,
      });
      return 'success';
    } catch (error) {
      return handleError(error);
    } finally {
      set({ isLoading: false });
    }
  },
  createUserIncome: async (params: CreateIncomeInput) => {
    try {
      set({ isLoading: true });
      await IncomeRepository.createUserIncome(params, get().token);
      return 'success';
    } catch (error) {
      return handleError(error);
    } finally {
      set({ isLoading: false });
    }
  },
  deleteUserIncome: async (id: string) => {
    try {
      set({ isLoading: true });
      await IncomeRepository.deleteUserIncome(id, get().token);
      const userIncomesFiltered =
        get().userIncomes?.filter((income) => income.id !== id) ?? null;
      set(() => ({
        userIncomes: userIncomesFiltered,
        monthlyResult: getMonthlyResult(userIncomesFiltered),
      }));
      return 'success';
    } catch (error) {
      return handleError(error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
