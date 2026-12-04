import '../global.css'
import { Stack } from 'expo-router'
import { useColorScheme } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function RootLayout() {
    const colorScheme = useColorScheme()

    return (
        <SafeAreaProvider>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: {
                        backgroundColor: colorScheme === 'dark' ? '#171717' : '#ffffff',
                    },
                }}
            />
        </SafeAreaProvider>
    )
}
