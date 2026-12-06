import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native'
import { AuthView } from '../views/AuthView'
import { ToastProvider } from '@/components/ui/toast'
import { useUserStore } from '@/stores/user'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { View as mockView } from 'react-native'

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

const loginMock = jest.fn().mockResolvedValue('success')
const loginErrorMock = jest.fn().mockResolvedValue('error');
const originalLogin = useUserStore.getState().login

const makeSut = () =>
    render(
        <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 320, height: 640 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } }}>
            <ToastProvider>
                <AuthView />
            </ToastProvider>
        </SafeAreaProvider>
    )

describe('AuthTest', () => {
    beforeEach(() => {
        loginMock.mockClear()
        loginErrorMock.mockClear()
        mockPush.mockClear()
    })

    afterEach(async () => {
        await act(() => {
            useUserStore.setState({ login: originalLogin, isLoading: false })
        })
    })

    it('should be able to authenticate', async () => {
        useUserStore.setState({ login: loginMock, isLoading: false })
        await makeSut()

        await fireEvent.changeText(screen.getByPlaceholderText('Nome'), 'John Doe')
        await fireEvent.changeText(screen.getByPlaceholderText('Senha'), '1234567')
        await fireEvent.press(screen.getByText('Entrar'))

        await waitFor(() => {
            expect(loginMock).toHaveBeenCalledWith({
                name: 'John Doe',
                password: '1234567',
            });
            expect(mockPush).toHaveBeenCalledWith('/income');
        })
    })

    it('should not push if api returns error', async () => {
        useUserStore.setState({ login: loginErrorMock, isLoading: false })
        await makeSut();

        await fireEvent.changeText(screen.getByPlaceholderText('Nome'), 'John Doe')
        await fireEvent.changeText(screen.getByPlaceholderText('Senha'), '1234567')
        await fireEvent.press(screen.getByText('Entrar'))

        expect(await screen.findByText('error')).toBeTruthy()
        expect(loginErrorMock).toHaveBeenCalledWith({ name: 'John Doe', password: '1234567' })
        expect(mockPush).not.toHaveBeenCalled()
    })
})