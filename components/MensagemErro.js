import { StyleSheet, Text, View } from 'react-native';
import Botao from './Botao';
import { cores } from '../util/cores';

export default function MensagemErro({ mensagem, onTentarDeNovo }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Algo deu errado</Text>
      <Text style={styles.texto}>{mensagem}</Text>
      {onTentarDeNovo && <Botao titulo="Tentar de novo" onPress={onTentarDeNovo} />}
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
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: cores.vermelho,
    marginBottom: 8,
  },
  texto: {
    fontSize: 16,
    color: cores.texto,
    textAlign: 'center',
    marginBottom: 16,
  },
});
