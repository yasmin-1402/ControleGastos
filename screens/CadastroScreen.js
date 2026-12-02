import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIAS } from '../types';
import { useGastos } from '../context/GastosContext';
import Botao from '../components/Botao';
import { converterValor, validarGasto } from '../util/validacao';
import { dataDeHoje, dataParaSalvar } from '../util/formatar';
import { cores } from '../util/cores';

export default function CadastroScreen({ navigation }) {
  const { adicionarGasto } = useGastos();

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState(null);
  const [data, setData] = useState(dataDeHoje());

  const [erros, setErros] = useState({});
  const [salvando, setSalvando] = useState(false);
  const [erroSalvar, setErroSalvar] = useState(null);

  async function salvar() {
    setErroSalvar(null);

    const errosEncontrados = validarGasto({ descricao, valor, categoria, data });
    setErros(errosEncontrados);

    // se tiver qualquer erro, não manda nada para o Firebase
    if (Object.keys(errosEncontrados).length > 0 || !categoria) {
      return;
    }

    setSalvando(true);
    try {
      await adicionarGasto({
        descricao: descricao.trim(),
        valor: converterValor(valor),
        categoria,
        data: dataParaSalvar(data.trim()),
      });
      navigation.goBack();
    } catch (e) {
      console.log(e);
      setErroSalvar('Não foi possível salvar. Confira sua internet e tente de novo.');
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, erros.descricao && styles.inputErro]}
        placeholder="Ex: Lanche na cantina"
        value={descricao}
        onChangeText={setDescricao}
        maxLength={40}
      />
      {erros.descricao && <Text style={styles.erro}>{erros.descricao}</Text>}

      <Text style={styles.label}>Valor (R$)</Text>
      <TextInput
        style={[styles.input, erros.valor && styles.inputErro]}
        placeholder="Ex: 12,50"
        value={valor}
        onChangeText={setValor}
        keyboardType="decimal-pad"
      />
      {erros.valor && <Text style={styles.erro}>{erros.valor}</Text>}

      <Text style={styles.label}>Categoria</Text>
      <View style={styles.categorias}>
        {CATEGORIAS.map((item) => (
          <Pressable
            key={item}
            style={[styles.categoria, categoria === item && styles.categoriaSelecionada]}
            onPress={() => setCategoria(item)}
          >
            <Text
              style={[
                styles.categoriaTexto,
                categoria === item && styles.categoriaTextoSelecionada,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
      {erros.categoria && <Text style={styles.erro}>{erros.categoria}</Text>}

      <Text style={styles.label}>Data (DD/MM/AAAA)</Text>
      <TextInput
        style={[styles.input, erros.data && styles.inputErro]}
        placeholder="Ex: 25/11/2026"
        value={data}
        onChangeText={setData}
        keyboardType="numbers-and-punctuation"
        maxLength={10}
      />
      {erros.data && <Text style={styles.erro}>{erros.data}</Text>}

      {erroSalvar && (
        <View style={styles.caixaErro}>
          <Text style={styles.caixaErroTexto}>{erroSalvar}</Text>
        </View>
      )}

      <View style={styles.botoes}>
        <Botao
          titulo={salvando ? 'Salvando...' : 'Salvar gasto'}
          onPress={salvar}
          desabilitado={salvando}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: cores.texto,
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    backgroundColor: cores.branco,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  inputErro: {
    borderColor: cores.vermelho,
  },
  erro: {
    color: cores.vermelho,
    fontSize: 13,
    marginTop: 4,
  },
  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoria: {
    borderWidth: 1,
    borderColor: cores.principal,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: cores.branco,
  },
  categoriaSelecionada: {
    backgroundColor: cores.principal,
  },
  categoriaTexto: {
    color: cores.principal,
  },
  categoriaTextoSelecionada: {
    color: cores.branco,
    fontWeight: 'bold',
  },
  caixaErro: {
    backgroundColor: cores.fundoErro,
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
  },
  caixaErroTexto: {
    color: cores.vermelho,
    textAlign: 'center',
  },
  botoes: {
    marginTop: 24,
  },
});
