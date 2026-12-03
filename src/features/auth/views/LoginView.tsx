import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Text as ButtonText } from '@/components/ui/text'
import { Text, View } from 'react-native'

export const LoginView = () => {
    return (
        <View className="flex p-4 gap-4 min-h-screen items-center justify-center">
            <Text className='text-4xl font-bold'>MoneyManager</Text>
            <Text>Faça seu login para continuar</Text>
            <Input placeholder='Nome' />
            <Input placeholder='Senha' secureTextEntry />
            <Button>
                <ButtonText>Entrar</ButtonText>
            </Button>
        </View>
    )
}
