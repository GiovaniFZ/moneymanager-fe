import './global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthView } from '@/features/auth/views/AuthView';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthView />
    </SafeAreaProvider>
  );
}
