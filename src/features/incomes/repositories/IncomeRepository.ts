import httpClient from "@/core/api/httpClient";
import { GetIncomeByUserIdResponse } from "../models/Income";

export class IncomeRepository {
    static async fetchUserIncomes(month: number, year: number, token: string | null) {
        return await httpClient.get<GetIncomeByUserIdResponse>('/api/income', {
            params: {
                month,
                year
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
}