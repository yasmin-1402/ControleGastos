import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatarData, formatarValor } from '../util/formatar';
import { cores } from '../util/cores';

export default function GastoItem({ gasto, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.item, pressed && styles.pressionado]}
      onPress={onPress}
    >
      <View style={styles.esquerda}>
        <Text style={styles.descricao}>{gasto.descricao}</Text>
        <Text style={styles.info}>
          {gasto.categoria} · {formatarData(gasto.data)}
        </Text>
      </View>
      <Text style={styles.valor}>{formatarValor(gasto.valor)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.branco,
    padding: 14,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: cores.principal,
  },
  pressionado: {
    opacity: 0.6,
  },
  esquerda: {
    flex: 1,
  },
  descricao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.texto,
  },
  info: {
    fontSize: 13,
    color: cores.cinza,
    marginTop: 2,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: cores.vermelho,
  },
});
