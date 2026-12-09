import { fireEvent, render, screen } from '@testing-library/react-native';
import { PortalHost } from '@rn-primitives/portal';
import { ToastProvider } from '@/components/ui/toast';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View as mockView } from 'react-native';
import { CreateIncomeView } from '../views/CreateIncomeView';

jest.mock('react-native-reanimated', () => ({
  get View() {
    return mockView;
  },
  FadeIn: { reduceMotion: jest.fn(() => ({})) },
  FadeOut: { reduceMotion: jest.fn(() => ({})) },
  ReduceMotion: { System: 'system' },
  SlideInRight: { duration: jest.fn(() => ({})) },
  createAnimatedComponent: jest.fn((component) => component),
}));

jest.mock('@/features/incomes/repositories/IncomeRepository', () => ({
  IncomeRepository: {
    createUserIncome: jest.fn().mockImplementation(async () => ({
      data: {},
    })),
  },
}));

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush }),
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
        <CreateIncomeView />
        <PortalHost />
      </ToastProvider>
    </SafeAreaProvider>
  );

describe('CreateIncomeTest', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(async () => {
    jest.useRealTimers();
  });

  it('should be able to create user income', async () => {
    await makeSut();
    const descriptionInput = screen.getByTestId('descriptionInput');
    const valueInput = screen.getByTestId('valueInput');

    await fireEvent.changeText(descriptionInput, 'Freelancer');
    await fireEvent.changeText(valueInput, '1');

    const submitButton = await screen.findByText('Criar');
    await fireEvent.press(submitButton);

    const success = await screen.findByText('Criado com sucesso!');
    expect(success).toBeVisible();
    expect(mockPush).toHaveBeenCalledWith('/income');
  });

  it('should not be able to create user income if input value is 0', async () => {
    await makeSut();
    const descriptionInput = screen.getByTestId('descriptionInput');
    const valueInput = screen.getByTestId('valueInput');

    await fireEvent.changeText(descriptionInput, 'Freelancer');
    await fireEvent.changeText(valueInput, '0');

    const submitButton = await screen.findByText('Criar');
    await fireEvent.press(submitButton);

    const error = await screen.findByText('Valor não pode ser zero');
    expect(error).toBeVisible();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should not be able to create user income if input value is not a number', async () => {
    await makeSut();
    const descriptionInput = screen.getByTestId('descriptionInput');
    const valueInput = screen.getByTestId('valueInput');

    await fireEvent.changeText(descriptionInput, 'Freelancer');
    await fireEvent.changeText(valueInput, 'a');

    const submitButton = await screen.findByText('Criar');
    await fireEvent.press(submitButton);

    const error = await screen.findByText('O número deve ser válido');
    expect(error).toBeVisible();
    expect(mockPush).not.toHaveBeenCalled();
  });
});
