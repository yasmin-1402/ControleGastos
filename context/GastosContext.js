import { createContext, useContext, useRef, useState } from 'react';

const GastosContext = createContext(null);

function ordenarPorData(lista) {
  return [...lista].sort((a, b) => b.data.localeCompare(a.data));
}

export function GastosProvider({ children }) {
  const [gastos, setGastos] = useState([]);
  const proximoId = useRef(1);

  async function adicionarGasto(gasto) {
    const id = String(proximoId.current++);
    setGastos((atuais) => ordenarPorData([...atuais, { ...gasto, id }]));
  }

  async function removerGasto(id) {
    setGastos((atuais) => atuais.filter((gasto) => gasto.id !== id));
  }

  return (
    <GastosContext.Provider value={{ gastos, adicionarGasto, removerGasto }}>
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
