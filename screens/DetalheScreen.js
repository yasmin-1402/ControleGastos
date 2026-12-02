import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGastos } from '../context/GastosContext';
import Botao from '../components/Botao';
import { formatarData, formatarValor } from '../util/formatar';
import { cores } from '../util/cores';

export default function DetalheScreen({ route, navigation }) {
  const { gastos, removerGasto } = useGastos();
  const gasto = gastos.find((item) => item.id === route.params.id);

  const [confirmando, setConfirmando] = useState(false);
  const [apagando, setApagando] = useState(false);
  const [erro, setErro] = useState(null);

  if (!gasto) {
    return (
      <View style={styles.container}>
        <Text style={styles.aviso}>Esse gasto não foi encontrado.</Text>
      </View>
    );
  }

  async function apagar() {
    if (!gasto) return;
    setApagando(true);
    setErro(null);
    try {
      await removerGasto(gasto.id);
      navigation.goBack();
    } catch (e) {
      console.log(e);
      setErro('Não foi possível apagar. Tente de novo.');
      setApagando(false);
      setConfirmando(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>
        <Text style={styles.valor}>{formatarValor(gasto.valor)}</Text>
        <Text style={styles.descricao}>{gasto.descricao}</Text>

        <View style={styles.linha}>
          <Text style={styles.rotulo}>Categoria</Text>
          <Text style={styles.texto}>{gasto.categoria}</Text>
        </View>
        <View style={styles.linha}>
          <Text style={styles.rotulo}>Data</Text>
          <Text style={styles.texto}>{formatarData(gasto.data)}</Text>
        </View>
      </View>

      {erro && <Text style={styles.erro}>{erro}</Text>}

      {/* confirmação na própria tela, porque o Alert com botões não funciona na web */}
      {!confirmando ? (
        <Botao titulo="Apagar gasto" cor={cores.vermelho} onPress={() => setConfirmando(true)} />
      ) : (
        <View>
          <Text style={styles.pergunta}>Tem certeza que quer apagar?</Text>
          <View style={styles.botoes}>
            <View style={styles.botao}>
              <Botao
                titulo="Cancelar"
                cor={cores.cinza}
                onPress={() => setConfirmando(false)}
                desabilitado={apagando}
              />
            </View>
            <View style={styles.botao}>
              <Botao
                titulo={apagando ? 'Apagando...' : 'Sim, apagar'}
                cor={cores.vermelho}
                onPress={apagar}
                desabilitado={apagando}
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    padding: 16,
  },
  aviso: {
    textAlign: 'center',
    fontSize: 16,
    color: cores.cinza,
    marginTop: 40,
  },
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
  },
  valor: {
    fontSize: 34,
    fontWeight: 'bold',
    color: cores.vermelho,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 20,
    color: cores.texto,
    textAlign: 'center',
    marginBottom: 16,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#eeeeee',
  },
  rotulo: {
    fontSize: 15,
    color: cores.cinza,
  },
  texto: {
    fontSize: 15,
    color: cores.texto,
    fontWeight: 'bold',
  },
  erro: {
    color: cores.vermelho,
    textAlign: 'center',
    marginBottom: 12,
  },
  pergunta: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 10,
  },
  botoes: {
    flexDirection: 'row',
    gap: 10,
  },
  botao: {
    flex: 1,
  },
});
