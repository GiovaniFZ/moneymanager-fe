import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { View } from 'react-native'
import { Controller, useForm } from 'react-hook-form'
import { Auth, authSchema } from '../models/Auth'
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useUserStore } from '@/stores/user'
import { Spinner } from '@/components/spinner'
import { EToastVariants, useToast } from '@/components/ui/toast'

export const LoginView = () => {
    const { control, handleSubmit, formState: { errors } } = useForm<Auth>({
        resolver: zodResolver(authSchema),
        defaultValues: {
            name: '',
            password: ''
        }
    });

    const { showToast } = useToast();

    const { login, isLoading } = useUserStore();
    const router = useRouter();

    const onSubmit = async (data: Auth) => {
        const loginResponse = await login(data);
        if (loginResponse === 'success') {
            router.push('/income');
            return;
        }
        showToast({
            message: loginResponse,
            variant: EToastVariants.ERROR
        });
    };

    const handleRegisterButton = () => {
        router.push('/register');
    }


    return (
        <View className="flex p-4 gap-4 min-h-screen items-center justify-center">
            <Text className='text-4xl font-bold'>MoneyManager</Text>
            <Text>Faça seu login para continuar</Text>
            <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='Nome'
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
            />
            {errors.name && <Text variant="destructive">{errors.name.message}</Text>}
            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='Senha'
                        secureTextEntry
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                    />
                )}
            />
            {errors.password && <Text variant="destructive">{errors.password.message}</Text>}
            <Button onPress={() => handleSubmit(onSubmit)()} disabled={isLoading}>
                <Text>Entrar</Text>
            </Button>
            <Button variant="secondary" onPress={() => handleRegisterButton()} disabled={isLoading}>
                <Text>Fazer cadastro</Text>
            </Button>
            {isLoading && <Spinner />}
        </View>
    )
}
