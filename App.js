import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { GastosProvider } from './context/GastosContext';

export default function App() {
  return (
    <GastosProvider>
      <View style={styles.container}>
        <Text>Controle de Gastos</Text>
        <StatusBar style="auto" />
      </View>
    </GastosProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
