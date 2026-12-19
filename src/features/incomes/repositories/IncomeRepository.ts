import httpClient from '@/core/api/httpClient';
import { CreateIncomeInput, GetIncomeByUserIdResponse } from '../models/Income';

export class IncomeRepository {
  static async fetchUserIncomes(
    month: number,
    year: number,
    token: string | null
  ) {
    return await httpClient.get<GetIncomeByUserIdResponse>('/api/income', {
      params: {
        month,
        year,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  static async createUserIncome(
    params: CreateIncomeInput,
    token: string | null
  ) {
    return await httpClient.post('/api/income/create', params, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  static async deleteUserIncome(id: string, token: string | null) {
    return await httpClient.delete(`/api/income/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
