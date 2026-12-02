import { Pressable, StyleSheet, Text } from 'react-native';
import { cores } from '../util/cores';

export default function Botao({ titulo, onPress, cor = cores.principal, desabilitado = false }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.botao,
        { backgroundColor: cor },
        (pressed || desabilitado) && styles.apagado,
      ]}
      onPress={onPress}
      disabled={desabilitado}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  apagado: {
    opacity: 0.6,
  },
  texto: {
    color: cores.branco,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
