import { Text } from "@/components/ui/text"
import { PrimaryLink } from "@/components/ui/primary-link"
import { View } from "react-native"
import { EIncomeType } from "../models/Income"
import { Button } from "@/components/ui/button"
import { Plus } from 'lucide-react'
import { useEffect } from "react"
import { useUserStore } from "@/stores/user"
import { getMonthList } from 'month-list'

export const IncomeView = () => {
    const { fetchUserIncomes, userIncomes, monthlyResult } = useUserStore();

    useEffect(() => {
        fetchUserIncomes(12, 2026);
    }, [fetchUserIncomes]);

    const months = getMonthList('pt', 'short')

    return (
        <>
            <View className="flex items-center justify-center mt-3">
                <Text variant="h3">Resultado do mês:</Text>
                <Text
                    variant="h1"
                    className={`${(monthlyResult ?? 0) < 0 ? 'text-destructive' : 'text-primary-foreground'}`}
                    testID="monthlyResultText"
                >
                    {monthlyResult ? monthlyResult.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                        signDisplay: 'always',
                    }) : <Text>Sem dados</Text>}
                </Text>
                <View className="mt-4 flex flex-row gap-4 items-center">
                    {months.map((m) =>
                        <PrimaryLink href='/' key={m}>{m}</PrimaryLink>
                    )}
                </View>
                <Text className="mt-4">Confira os lançamentos desse mês:</Text>
            </View>
            <View className="mt-2 gap-3 px-4">
                {userIncomes && userIncomes.map((income) => {
                    const isReceipt = income.incomeType === EIncomeType.RECEIPT

                    return (
                        <View
                            key={income.id}
                            className="flex-row items-center justify-between rounded-md border border-border bg-background p-4"
                        >
                            <View>
                                <Text testID={`description-${income.id}`} className="font-medium">{income.description}</Text>
                                <Text variant="muted" testID="receiptDetails">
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