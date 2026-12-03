import './global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LoginView } from '@/features/auth/views/LoginView';

export default function App() {
  return (
    <SafeAreaProvider>
      <LoginView />
    </SafeAreaProvider>
  );
}
