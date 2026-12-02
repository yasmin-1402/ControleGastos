import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useGastos } from '../context/GastosContext';
import GastoItem from '../components/GastoItem';
import Carregando from '../components/Carregando';
import MensagemErro from '../components/MensagemErro';
import Botao from '../components/Botao';
import { formatarValor } from '../util/formatar';
import { cores } from '../util/cores';

export default function ListaScreen({ navigation }) {
  const { gastos, carregando, erro, carregarGastos } = useGastos();

  // só mostra a tela cheia de carregando na primeira vez (lista vazia)
  if (carregando && gastos.length === 0) {
    return <Carregando mensagem="Buscando seus gastos..." />;
  }

  if (erro) {
    return <MensagemErro mensagem={erro} onTentarDeNovo={carregarGastos} />;
  }

  const total = gastos.reduce((soma, gasto) => soma + gasto.valor, 0);

  return (
    <View style={styles.container}>
      <View style={styles.resumo}>
        <Text style={styles.resumoTitulo}>Total gasto</Text>
        <Text style={styles.resumoValor}>{formatarValor(total)}</Text>
        <Text style={styles.resumoQuantidade}>
          {gastos.length} {gastos.length === 1 ? 'gasto cadastrado' : 'gastos cadastrados'}
        </Text>
      </View>

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GastoItem
            gasto={item}
            onPress={() => navigation.navigate('Detalhe', { id: item.id })}
          />
        )}
        contentContainerStyle={styles.lista}
        refreshing={carregando}
        onRefresh={carregarGastos}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum gasto ainda. Toque em "Novo gasto" para cadastrar o primeiro.
          </Text>
        }
      />

      <View style={styles.rodape}>
        <Botao titulo="+ Novo gasto" onPress={() => navigation.navigate('Cadastro')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  resumo: {
    backgroundColor: cores.principal,
    padding: 20,
    alignItems: 'center',
  },
  resumoTitulo: {
    color: cores.branco,
    fontSize: 14,
  },
  resumoValor: {
    color: cores.branco,
    fontSize: 32,
    fontWeight: 'bold',
  },
  resumoQuantidade: {
    color: cores.branco,
    fontSize: 13,
  },
  lista: {
    padding: 12,
  },
  vazio: {
    textAlign: 'center',
    color: cores.cinza,
    fontSize: 16,
    marginTop: 40,
  },
  rodape: {
    padding: 12,
    backgroundColor: cores.branco,
  },
});
