import { ActivityIndicator } from 'react-native';

export const Spinner = () => {
  return (
    <ActivityIndicator
      size="large"
      color="#f59e0b"
      accessibilityLabel="Carregando"
    />
  );
};
