import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { cores } from '../util/cores';

export default function Carregando({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={cores.principal} />
      <Text style={styles.texto}>{mensagem}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: cores.fundo,
  },
  texto: {
    marginTop: 12,
    fontSize: 16,
    color: cores.cinza,
  },
});
