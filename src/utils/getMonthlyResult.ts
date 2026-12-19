import { EIncomeType, Income } from '@/features/incomes/models/Income';

export const getMonthlyResult = (incomes: Income[] | null) => {
  if (!incomes) {
    return 0;
  }
  let result = 0;
  incomes.map((income) => {
    if (income.incomeType === EIncomeType.PAYMENT) {
      result -= income.amount;
    } else {
      result += income.amount;
    }
  });
  return result;
};
