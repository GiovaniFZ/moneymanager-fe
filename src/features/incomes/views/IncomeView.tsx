import { Text } from "@/components/ui/text"
import { PrimaryLink } from "@/components/ui/primary-link"
import { View } from "react-native"
import { EIncomeType, EPeriodType, GetIncomeByUserIdResponse, type Income } from "../models/Income"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'

export const IncomeView = () => {
    const mockIncomes: Income[] = [
        {
            description: 'Salário',
            amount: 1200,
            incomeType: EIncomeType.RECEIPT,
            periodType: EPeriodType.FIXED,
            date: '2026-12-01',
        },
        {
            description: 'Freelance',
            amount: 350,
            incomeType: EIncomeType.RECEIPT,
            periodType: EPeriodType.VARIABLE,
            date: '2026-12-10',
        },
        {
            description: 'Conta de energia',
            amount: 180,
            incomeType: EIncomeType.PAYMENT,
            periodType: EPeriodType.VARIABLE,
            date: '2026-12-12',
        },
    ]

    const mockResponse: GetIncomeByUserIdResponse = {
        incomes: mockIncomes,
        monthlyResult: 1300
    }

    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN']

    return (
        <>
            <View className="flex items-center justify-center mt-3">
                <Text variant="h3">Resultado do mês:</Text>
                <Text variant="h1" className="text-primary-foreground">
                    {mockResponse.monthlyResult.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                        signDisplay: 'always',
                    })}
                </Text>
                <View className="mt-4 flex flex-row gap-4 items-center">
                    {months.map((m) =>
                        <PrimaryLink href='/' key={m}>{m}</PrimaryLink>
                    )}
                </View>
                <Text className="mt-4">Confira os lançamentos desse mês:</Text>
            </View>
            <View className="mt-2 gap-3 px-4">
                {mockResponse.incomes.map((income) => {
                    const isReceipt = income.incomeType === EIncomeType.RECEIPT

                    return (
                        <View
                            key={`${income.date}-${income.description}`}
                            className="flex-row items-center justify-between rounded-md border border-border bg-background p-4"
                        >
                            <View>
                                <Text className="font-medium">{income.description}</Text>
                                <Text variant="muted">
                                    {isReceipt ? 'Entrada' : 'Pagamento'}
                                    {' · '}
                                    {income.date}
                                </Text>
                            </View>
                            <Text className={`font-semibold ${isReceipt ? 'text-primary-foreground' : 'text-destructive'}`}>
                                {isReceipt ? '+' : '-'}
                                {income.amount.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL',
                                })}
                            </Text>
                        </View>
                    )
                })}
                <Button variant="secondary">
                    <View className="flex-row items-center gap-1">
                        <View style={{ transform: [{ translateY: 1 }] }}>
                            <Plus size={18} color="#8a811e" strokeWidth={2} />
                        </View>
                        <Text>Adicionar despesa</Text>
                    </View>
                </Button>
            </View >
        </>
    )
}

export default IncomeView