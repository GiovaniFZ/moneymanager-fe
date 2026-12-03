import { Button } from '@/components/ui/button'
import { Text as ButtonText } from '@/components/ui/text'
import { Text, View } from 'react-native'

function onSubmit() {
    console.log('submit')
}

export const LoginView = () => {
    return (
        <View className="flex items-center justify-center">
            <Text className='text-2xl'>MoneyManager</Text>
            <Button>
                <ButtonText>Testando botão</ButtonText>
            </Button>
        </View>
    )
}
