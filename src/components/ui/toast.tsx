import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';
import { Pressable, Text, View } from 'react-native';
import Animated, { SlideInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CircleCheck, X, XCircle } from 'lucide-react-native';

export enum EToastVariants {
  SUCCESS = 'success',
  ERROR = 'error',
}

type ToastOptions = {
  message: string;
  variant: EToastVariants;
};

type ToastContextValue = {
  showToast: (toast: ToastOptions) => void;
  dismissToast: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);
const toastEntering = SlideInRight.duration(300);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastOptions | null>(null);
  const insets = useSafeAreaInsets();

  const showToast = useCallback((options: ToastOptions) => {
    setToast({ ...options });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(dismissToast, 4000);
    return () => clearTimeout(timeout);
  }, [toast, dismissToast]);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {toast && (
        <View
          pointerEvents="box-none"
          className="absolute left-4 right-4 z-[1000] items-end"
          style={{ top: insets.top + 16 }}
        >
          <Animated.View
            role="alert"
            accessibilityLiveRegion="polite"
            entering={toastEntering}
            className={cn(
              'w-full max-w-[360px] flex-row items-start gap-3 rounded-lg border p-4',
              toast.variant === 'success'
                ? 'border-[#16a34a] bg-[#f0fdf4]'
                : 'border-[#dc2626] bg-[#fef2f2]'
            )}
          >
            <View className="flex-row flex-1 gap-2">
              {toast.variant === EToastVariants.ERROR && <XCircle size={18} />}
              {toast.variant === EToastVariants.SUCCESS && (
                <CircleCheck size={18} />
              )}
              <Text className="text-[#171717]">{toast.message}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Fechar notificação"
              onPress={dismissToast}
              hitSlop={8}
            >
              <X size={18} />
            </Pressable>
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast deve ser usado dentro de ToastProvider.');
  }
  return context;
}
