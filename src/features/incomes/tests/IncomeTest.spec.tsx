import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { ToastProvider } from '@/components/ui/toast';
import { useUserStore } from '@/stores/user';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View as mockView } from 'react-native';
import { mockIncomes } from '../mocks/mockIncomesResponse';
import { IncomeView } from '../views/IncomeView';
import { IncomeRepository } from '../repositories/IncomeRepository';
import { AxiosHeaders } from 'axios';

jest.mock('react-native-reanimated', () => ({
  get View() {
    return mockView;
  },
  SlideInRight: { duration: jest.fn() },
  createAnimatedComponent: jest.fn(),
}));

jest.mock('@/features/incomes/repositories/IncomeRepository', () => ({
  IncomeRepository: {
    fetchUserIncomes: jest.fn().mockImplementation(async () => ({
      data: {
        incomes: mockIncomes,
        monthlyResult: 1370,
      },
    })),
  },
}));

const makeSut = () =>
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 320, height: 640 },
        insets: { top: 0, bottom: 0, left: 0, right: 0 },
      }}
    >
      <ToastProvider>
        <IncomeView />
      </ToastProvider>
    </SafeAreaProvider>
  );

describe('IncomeTest', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(async () => {
    jest.useRealTimers();
    await act(() => {
      useUserStore.setState({
        isLoading: false,
        monthlyResult: null,
        userIncomes: null,
      });
    });
  });

  it('should be able to fetch user incomes', async () => {
    await makeSut();

    const monthlyResultText = screen.getByTestId('monthlyResultText');
    expect(monthlyResultText.props.children.replace(/\u00a0/g, ' ')).toBe(
      '+R$ 1.370,00'
    );
    mockIncomes.forEach((income) => {
      const descriptionText = screen.getByTestId(`description-${income.id}`);
      expect(descriptionText.props.children.replace(/\u00a0/g, ' ')).toBe(
        income.description
      );
    });
  });

  it('should be able to change dates', async () => {
    jest.setSystemTime(new Date(2026, 10, 1));
    await makeSut();

    const monthlyResultText = screen.getByTestId('monthResultTextDescription');
    expect(IncomeRepository.fetchUserIncomes).toHaveBeenCalledWith(
      11,
      2026,
      null
    );
    expect(monthlyResultText.props.children.replace(/\u00a0/g, ' ')).toBe(
      'Resultado do mês de novembro, 2026'
    );

    const februaryButton = screen.getByText('fev.');
    await fireEvent.press(februaryButton);

    expect(monthlyResultText.props.children.replace(/\u00a0/g, ' ')).toBe(
      'Resultado do mês de fevereiro, 2026'
    );

    expect(IncomeRepository.fetchUserIncomes).toHaveBeenCalledWith(
      2,
      2026,
      null
    );
  });

  it('should show no data text when there are no incomes available', async () => {
    jest.mocked(IncomeRepository.fetchUserIncomes).mockResolvedValue({
      data: {
        incomes: [],
        monthlyResult: 0,
      },
      status: 200,
      statusText: 'OK',
      headers: new AxiosHeaders(),
      config: {
        headers: new AxiosHeaders(),
      },
    });

    await makeSut();

    const noDataTextElement = screen.getByTestId('noDataText');
    expect(noDataTextElement).toBeVisible();
  });

  it('should show the calendar years when calendar icon is pressed', async () => {
    jest.setSystemTime(new Date(2026, 10, 1));
    await makeSut();

    const calendarIcon = screen.getByTestId('calendarIcon');
    await fireEvent.press(calendarIcon);

    expect(screen.getByText('2026')).toBeVisible();
    expect(screen.getByText('2025')).toBeVisible();
  });
});
