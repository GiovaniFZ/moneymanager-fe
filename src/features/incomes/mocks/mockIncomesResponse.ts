import { EIncomeType, EPeriodType, GetIncomeByUserIdResponse, Income } from "../models/Income"

const mockIncomes: Income[] = [
    {
        description: 'Salário',
        amount: 1200,
        incomeType: EIncomeType.RECEIPT,
        periodType: EPeriodType.FIXED,
        date: '2026-12-01',
    },
    {
        description: 'Freelance',
        amount: 350,
        incomeType: EIncomeType.RECEIPT,
        periodType: EPeriodType.VARIABLE,
        date: '2026-12-10',
    },
    {
        description: 'Conta de energia',
        amount: 180,
        incomeType: EIncomeType.PAYMENT,
        periodType: EPeriodType.VARIABLE,
        date: '2026-12-12',
    },
]

export const mockResponse: GetIncomeByUserIdResponse = {
    incomes: mockIncomes,
    monthlyResult: 1300
}