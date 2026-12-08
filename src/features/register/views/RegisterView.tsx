import { Text } from "@/components/ui/text"
import { View } from "react-native"
import { Register, registerSchema } from "../models/Register";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "expo-router";
import { useUserStore } from "@/stores/user";
import { EToastVariants, useToast } from "@/components/ui/toast";

export const RegisterView = () => {
    const { control, handleSubmit, formState: { errors } } = useForm<Register>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            passwordConfirm: ''
        }
    });

    const { register } = useUserStore();
    const { showToast } = useToast();

    const router = useRouter();

    const onSubmit = async (data: Register) => {
        const registerResponse = await register(data);
        if (registerResponse === 'success') {
            showToast({
                message: 'Usuário criado com sucesso',
                variant: EToastVariants.SUCCESS
            });
            router.push('/');
            return;
        }
        showToast({
            message: registerResponse,
            variant: EToastVariants.ERROR
        });
    }

    const handleBackButton = () => {
        router.back();
    }

    return (
        <View className="flex flex-col flex-1 items-center justify-center p-5">
            <Text variant="h1">Cadastro</Text>
            <Text className="text-center">Cadastre-se no MoneyManager! É rápido, seguro e grátis.</Text>
            <Text className="w-full text-left ml-1">Nome</Text>
            <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='John Doe'
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        className="mb-2"
                        testID="name"
                    />
                )}
            />
            {errors.name && <Text variant="destructive">{errors.name.message}</Text>}
            <Text className="w-full text-left ml-1">E-Mail</Text>
            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='Seu e-mail'
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        className="mb-2"
                        testID="email"
                    />
                )}
            />
            {errors.email && <Text variant="destructive">{errors.email.message}</Text>}
            <Text className="w-full text-left ml-1">Senha</Text>
            <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='Nova senha'
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry
                        className="mb-2"
                        testID="newPassword"
                    />
                )}
            />
            <Text className="w-full text-left ml-1">Repita a senha</Text>
            {errors.password && <Text variant="destructive">{errors.password.message}</Text>}
            <Controller
                control={control}
                name="passwordConfirm"
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        placeholder='Nova senha'
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry
                        testID="repeatPassword"
                    />
                )}
            />
            {errors.passwordConfirm && <Text variant="destructive">{errors.passwordConfirm.message}</Text>}
            <Button className="mt-4" onPress={() => handleSubmit(onSubmit)()}>
                <Text>Confirmar cadastro</Text>
            </Button>
            <Button variant="secondary" className="mt-4" onPress={() => handleBackButton()}>
                <Text>Voltar</Text>
            </Button>
        </View>
    )
}