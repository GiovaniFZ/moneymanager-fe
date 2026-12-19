import { Text } from '@/components/ui/text';
import { Pressable, View } from 'react-native';
import { EIncomeType } from '../models/Income';
import { Button } from '@/components/ui/button';
import { Calendar, PencilIcon, Plus, Trash2 } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { useUserStore } from '@/stores/user';
import { getMonthList } from 'month-list';
import { useRouter } from 'expo-router';
import { DateFormatter } from '@/utils/dateFormatter';
import { Popover } from '@/components/ui/popover';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { EToastVariants, useToast } from '@/components/ui/toast';

export const IncomeView = () => {
  const { fetchUserIncomes, userIncomes, monthlyResult, deleteUserIncome } =
    useUserStore();

  const { showToast } = useToast();

  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);

  const router = useRouter();

  useEffect(() => {
    fetchUserIncomes(month, year);
  }, [fetchUserIncomes, month, year]);

  const months = getMonthList('pt', 'short');
  const monthsLong = getMonthList('pt');

  const handleAddIncomeButton = () => {
    router.push('/incomes/create');
  };

  const handleCalendarClick = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  const onDelete = async (id: string) => {
    const result = await deleteUserIncome(id);
    if (result !== 'success') {
      showToast({
        message: 'Erro ao excluir o lançamento!',
        variant: EToastVariants.ERROR,
      });
    } else {
      showToast({
        message: 'Excluído com sucesso!',
        variant: EToastVariants.SUCCESS,
      });
    }
  };

  const handleYearCalendarPress = (y: number) => {
    setYear(y);
    setIsCalendarOpen(false);
  };

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 20 }, (_, index) => currentYear - index);
  }, []);

  return (
    <>
      <View className="flex items-center justify-center mt-3">
        <Text
          variant="h3"
          testID="monthResultTextDescription"
        >{`Resultado do mês de ${monthsLong[month - 1]}, ${year}`}</Text>
        {monthlyResult ? (
          <Text
            variant="h1"
            className={`${(monthlyResult ?? 0) < 0 ? 'text-destructive' : 'text-primary-foreground'}`}
            testID="monthlyResultText"
          >
            {monthlyResult.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
              signDisplay: 'always',
            })}
          </Text>
        ) : (
          <Text variant="h1" testID="noDataText">
            Sem dados
          </Text>
        )}
        <View className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300">
          <Pressable
            testID="calendarIcon"
            onPress={handleCalendarClick}
            accessibilityRole="button"
            accessibilityLabel="Selecionar ano"
          >
            <Calendar size={18} />
          </Pressable>
        </View>
        {isCalendarOpen && (
          <Popover className="grid grid-cols-3 gap-2 m-4 p-2 border border-secondary rounded-2xl">
            {years.map((y) => (
              <View key={y}>
                <Button onPress={() => handleYearCalendarPress(y)}>
                  <Text>{y}</Text>
                </Button>
              </View>
            ))}
          </Popover>
        )}
        <View className="mt-4 flex flex-row gap-4 items-center">
          {months.map((m, index) => (
            <Button
              variant={index + 1 === month ? 'active' : 'default'}
              onPress={() => setMonth(index + 1)}
              key={m}
            >
              <Text>{m}</Text>
            </Button>
          ))}
        </View>
      </View>
      <View className="mt-2 gap-3 px-4">
        {userIncomes &&
          userIncomes.map((income) => {
            const isReceipt = income.incomeType === EIncomeType.RECEIPT;

            return (
              <View
                key={income.id}
                className="flex-row items-center justify-between rounded-md border border-border bg-background p-4"
              >
                <View>
                  <Text
                    testID={`description-${income.id}`}
                    className="font-medium"
                  >
                    {income.description}
                  </Text>
                  <Text variant="muted" testID="receiptDetails">
                    {isReceipt ? 'Entrada' : 'Pagamento'}
                    {' · '}
                    {DateFormatter.formatDateToSlash(income.date)}
                  </Text>
                </View>
                <View className="flex flex-row gap-8 items-center">
                  <Text
                    className={`font-semibold ${isReceipt ? 'text-primary-foreground' : 'text-destructive'}`}
                  >
                    {isReceipt ? '+' : '-'}
                    {income.amount.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </Text>
                  <PencilIcon size={18} />
                  <AlertDialog>
                    <AlertDialogTrigger>
                      <Trash2 size={18} />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Tem certeza que deseja excluir esse lançamento?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Essa ação não pode ser desfeita.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>
                          <Text>Cancelar</Text>
                        </AlertDialogCancel>
                        <AlertDialogAction onPress={() => onDelete(income.id)}>
                          <Text>Excluir</Text>
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </View>
              </View>
            );
          })}
        <Button variant="secondary" onPress={handleAddIncomeButton}>
          <View className="flex-row items-center gap-1">
            <View style={{ transform: [{ translateY: 1 }] }}>
              <Plus size={18} color="#8a811e" strokeWidth={2} />
            </View>
            <Text>Adicionar lançamento</Text>
          </View>
        </Button>
      </View>
    </>
  );
};

export default IncomeView;
