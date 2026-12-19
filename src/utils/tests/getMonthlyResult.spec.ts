import { mockIncomes } from '@/features/incomes/mocks/mockIncomesResponse';
import { getMonthlyResult } from '../getMonthlyResult';

describe('getMonthlyResult', () => {
  it('should be able to calculate monthlyResult correctly', () => {
    const result = getMonthlyResult(mockIncomes);
    expect(result).toBe(1370);
  });
  it('should return 0 when incomes are null', () => {
    const result = getMonthlyResult(null);
    expect(result).toBe(0);
  });
});
