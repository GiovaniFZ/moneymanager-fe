import { act, render, screen } from '@testing-library/react-native'
import { ToastProvider } from '@/components/ui/toast'
import { useUserStore } from '@/stores/user'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { View as mockView } from 'react-native'
import { mockIncomes } from '../mocks/mockIncomesResponse'
import { IncomeView } from '../views/IncomeView'

jest.mock('react-native-reanimated', () => ({
    get View() {
        return mockView
    },
    SlideInRight: { duration: jest.fn() },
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
}))

const makeSut = () =>
    render(
        <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } }}>
            <ToastProvider>
                <IncomeView />
            </ToastProvider>
        </SafeAreaProvider>
    )

describe('IncomeTest', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    })

    afterEach(async () => {
        await act(() => {
            useUserStore.setState({
                isLoading: false,
                monthlyResult: null,
                userIncomes: null
            })
        })
    })

    it('should be able to fetch user incomes', async () => {
        await makeSut();

        const monthlyResultText = screen.getByTestId("monthlyResultText");
        expect(monthlyResultText.props.children.replace(/\u00a0/g, ' '))
            .toBe('+R$ 1.370,00')
        mockIncomes.forEach((income) => {
            const descriptionText = screen.getByTestId(`description-${income.id}`);
            expect(descriptionText.props.children.replace(/\u00a0/g, ' ')).toBe(income.description)
        })
    })
})