import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Text } from '@/components/ui/text';
import { EToastVariants, useToast } from '@/components/ui/toast';
import {
  createIncomeSchema,
  CreateIncomeInput,
  EIncomeType,
  EPeriodType,
} from '@/features/incomes/models/Income';
import { useUserStore } from '@/stores/user';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

export const CreateIncomeView = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateIncomeInput>({
    resolver: zodResolver(createIncomeSchema),
    defaultValues: {
      description: '',
      amount: 0,
      periodType: EPeriodType.FIXED,
      incomeType: EIncomeType.RECEIPT,
    },
  });

  const { createUserIncome } = useUserStore();
  const { showToast } = useToast();
  const router = useRouter();

  const incomeTypes = [
    {
      label: 'Pagamento de valor',
      value: EIncomeType.PAYMENT,
    },
    {
      label: 'Recebimento de valor',
      value: EIncomeType.RECEIPT,
    },
  ];

  const periodTypes = [
    {
      label: 'Fixo',
      value: EPeriodType.FIXED,
    },
    {
      label: 'Variado',
      value: EPeriodType.VARIABLE,
    },
  ];

  const onSubmit = async (data: CreateIncomeInput) => {
    const result = await createUserIncome(data);
    if (result === 'success') {
      showToast({
        message: 'Criado com sucesso!',
        variant: EToastVariants.SUCCESS,
      });
      router.push('/income');
    } else {
      showToast({
        message: result,
        variant: EToastVariants.ERROR,
      });
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View className="flex flex-col flex-1 items-center justify-center p-5 gap-2">
      <Text variant="h1">Criar novo lançamento</Text>
      <Text className="w-full text-left ml-1">Descrição</Text>
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            placeholder="Descrição do lançamento"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            testID="descriptionInput"
          />
        )}
      />
      {errors.description && (
        <Text variant="destructive">{errors.description.message}</Text>
      )}
      <Text className="w-full text-left ml-1">Valor</Text>
      <Controller
        control={control}
        name="amount"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            placeholder="Valor"
            onBlur={onBlur}
            onChangeText={(text) => onChange(text)}
            keyboardType="number-pad"
            value={String(value)}
            testID="valueInput"
          />
        )}
      />
      {errors.amount && (
        <Text variant="destructive">{errors.amount.message}</Text>
      )}
      <Text className="w-full text-left ml-1">Tipo de lançamento</Text>
      <Controller
        control={control}
        name="incomeType"
        render={({ field: { onChange, value } }) => (
          <Select
            className="w-full"
            onValueChange={(option) => onChange(option?.value)}
            value={incomeTypes.find((option) => option.value === value)}
          >
            <SelectTrigger className="w-full" testID="incomeTypeSelect">
              <SelectValue placeholder="Recebimento de valor" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Tipo de lançamento</SelectLabel>
                {incomeTypes.map((incomeType) => (
                  <SelectItem
                    key={incomeType.value}
                    label={incomeType.label}
                    value={incomeType.value}
                  >
                    {incomeType.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      {errors.incomeType && (
        <Text variant="destructive">{errors.incomeType.message}</Text>
      )}
      <Text className="w-full text-left ml-1">Tipo de período</Text>
      <Controller
        control={control}
        name="periodType"
        render={({ field: { onChange, value } }) => (
          <Select
            className="w-full"
            onValueChange={(option) => onChange(option?.value)}
            value={periodTypes.find((option) => option.value === value)}
          >
            <SelectTrigger className="w-full" testID="periodTypeSelect">
              <SelectValue placeholder="Selecione um tipo de período" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Período</SelectLabel>
                {periodTypes.map((periodType) => (
                  <SelectItem
                    key={periodType.value}
                    label={periodType.label}
                    value={periodType.value}
                  >
                    {periodType.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
      {errors.periodType && (
        <Text variant="destructive">{errors.periodType.message}</Text>
      )}
      <Button className="w-full" onPress={() => handleSubmit(onSubmit)()}>
        <Text>Criar</Text>
      </Button>
      <Button className="w-full" variant="secondary" onPress={handleBack}>
        <Text>Voltar</Text>
      </Button>
    </View>
  );
};
