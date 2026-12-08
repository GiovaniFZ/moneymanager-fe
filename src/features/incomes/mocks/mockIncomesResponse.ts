import { EIncomeType, EPeriodType, Income } from "../models/Income"

export const mockIncomes: Income[] = [
    {
        id: 'income-1',
        description: 'Salário',
        amount: 1200,
        incomeType: EIncomeType.RECEIPT,
        periodType: EPeriodType.FIXED,
        date: '2026-12-01T00:00:00.000Z',
    },
    {
        id: 'income-2',
        description: 'Freelance',
        amount: 350,
        incomeType: EIncomeType.RECEIPT,
        periodType: EPeriodType.VARIABLE,
        date: '2026-12-10T00:00:00.000Z',
    },
    {
        id: 'income-3',
        description: 'Conta de energia',
        amount: 180,
        incomeType: EIncomeType.PAYMENT,
        periodType: EPeriodType.VARIABLE,
        date: '2026-12-12T00:00:00.000Z',
    },
];