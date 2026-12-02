import { createContext, useContext, useEffect, useState } from 'react';
import { apagarGasto, buscarGastos, salvarGasto } from '../util/http';

const GastosContext = createContext(null);

// mais recentes primeiro
function ordenarPorData(lista) {
  return [...lista].sort((a, b) => b.data.localeCompare(a.data));
}

export function GastosProvider({ children }) {
  const [gastos, setGastos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarGastos() {
    setCarregando(true);
    setErro(null);
    try {
      const lista = await buscarGastos();
      setGastos(ordenarPorData(lista));
    } catch (e) {
      console.log(e);
      setErro('Não foi possível carregar os gastos. Confira sua internet e a URL do Firebase.');
    }
    setCarregando(false);
  }

  // o erro aqui é tratado na tela de cadastro, por isso não uso try/catch
  async function adicionarGasto(gasto) {
    const id = await salvarGasto(gasto);
    setGastos((atuais) => ordenarPorData([...atuais, { ...gasto, id }]));
  }

  async function removerGasto(id) {
    await apagarGasto(id);
    setGastos((atuais) => atuais.filter((gasto) => gasto.id !== id));
  }

  // GET quando o app abre
  useEffect(() => {
    carregarGastos();
  }, []);

  return (
    <GastosContext.Provider
      value={{ gastos, carregando, erro, carregarGastos, adicionarGasto, removerGasto }}
    >
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  const contexto = useContext(GastosContext);
  if (!contexto) {
    throw new Error('useGastos precisa estar dentro do GastosProvider');
  }
  return contexto;
}
