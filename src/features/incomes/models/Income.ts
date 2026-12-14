import { z } from 'zod';

export enum EIncomeType {
  PAYMENT = 'PAYMENT',
  RECEIPT = 'RECEIPT',
}

export enum EPeriodType {
  FIXED = 'FIXED',
  VARIABLE = 'VARIABLE',
}

export interface Income {
  description: string;
  id: string;
  amount: number;
  incomeType: EIncomeType;
  periodType: EPeriodType;
  date: string;
}

export interface GetIncomeByUserIdResponse {
  incomes: Income[];
  monthlyResult: number;
}

export const createIncomeSchema = z
  .object({
    description: z
      .string()
      .min(1, { message: 'A descrição não pode ser vazia' }),
    amount: z.coerce.number({ message: 'O número deve ser válido' }),
    incomeType: z.enum(EIncomeType, {
      message: 'Selecione um tipo de lançamento',
    }),
    periodType: z.enum(EPeriodType, {
      message: 'Selecione um tipo de período',
    }),
  })
  .refine((data) => data.amount !== 0, {
    message: 'Valor não pode ser zero',
    path: ['amount'],
  });

export type CreateIncomeInput = z.input<typeof createIncomeSchema>;
