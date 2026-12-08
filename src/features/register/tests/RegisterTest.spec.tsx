import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native'
import { ToastProvider } from '@/components/ui/toast'
import { useUserStore } from '@/stores/user'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { View as mockView } from 'react-native'
import { RegisterView } from '@/features/register/views/RegisterView'

jest.mock('react-native-reanimated', () => ({
    get View() {
        return mockView
    },
    SlideInRight: { duration: jest.fn() },
}))

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: mockPush }),
}));

const registerMock = jest.fn().mockResolvedValue('success')
const loginErrorMock = jest.fn().mockResolvedValue('error');
const originalRegister = useUserStore.getState().register

const makeSut = () =>
    render(
        <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } }}>
            <ToastProvider>
                <RegisterView />
            </ToastProvider>
        </SafeAreaProvider>
    )

describe('RegisterTest', () => {
    beforeEach(() => {
        registerMock.mockClear()
        loginErrorMock.mockClear()
        mockPush.mockClear()
    })

    afterEach(async () => {
        await act(() => {
            useUserStore.setState({ register: originalRegister, isLoading: false })
        })
    })

    it('should be able to register successfully', async () => {
        useUserStore.setState({ register: registerMock, isLoading: false })
        await makeSut();

        await fireEvent.changeText(screen.getByTestId('name'), 'John Doe')
        await fireEvent.changeText(screen.getByTestId('email'), 'john@example.com')
        await fireEvent.changeText(screen.getByTestId('newPassword'), '1234567')
        await fireEvent.changeText(screen.getByTestId('repeatPassword'), '1234567')
        await fireEvent.press(screen.getByText('Confirmar cadastro'))

        await waitFor(() => {
            expect(registerMock).toHaveBeenCalled();
            expect(mockPush).toHaveBeenCalledWith('/');
            expect(screen.getByText('Usuário criado com sucesso')).toBeTruthy();
        })
    })

    it('should not be able to register if passwords are different', async () => {
        useUserStore.setState({ register: registerMock, isLoading: false })
        await makeSut();

        await fireEvent.changeText(screen.getByTestId('name'), 'John Doe')
        await fireEvent.changeText(screen.getByTestId('email'), 'john@example.com')
        await fireEvent.changeText(screen.getByTestId('newPassword'), '1234567')
        await fireEvent.changeText(screen.getByTestId('repeatPassword'), '12345678')
        await fireEvent.press(screen.getByText('Confirmar cadastro'))

        await waitFor(() => {
            expect(registerMock).not.toHaveBeenCalled();
            expect(screen.getByText('Senhas não são iguais')).toBeTruthy()
        })
    })
})