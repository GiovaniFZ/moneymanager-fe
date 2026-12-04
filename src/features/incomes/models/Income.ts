export enum EIncomeType {
    PAYMENT = 'PAYMENT',
    RECEIPT = 'RECEIPT'
}

export enum EPeriodType {
    FIXED = 'FIXED',
    VARIABLE = 'VARIABLE'
}

export interface Income {
    description: string;
    amount: number;
    incomeType: EIncomeType;
    periodType: EPeriodType;
    date: string;
}

export interface GetIncomeByUserIdResponse {
    incomes: Income[];
    monthlyResult: number;
}