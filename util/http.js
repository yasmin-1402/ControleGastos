// Troque pela URL do seu Realtime Database (sem a barra no final)
export const BASE_URL = 'https://controle-gastos-60d8d-default-rtdb.firebaseio.com';

export async function buscarGastos() {
  const resposta = await fetch(BASE_URL + '/gastos.json');

  if (!resposta.ok) {
    throw new Error('Erro ' + resposta.status + ' ao buscar os gastos');
  }

  const dados = await resposta.json();

  // quando o banco está vazio o Firebase devolve null
  if (!dados) {
    return [];
  }

  // o Firebase devolve um objeto { chave: gasto }, então transformo em lista
  const gastos = [];
  for (const chave in dados) {
    gastos.push({
      id: chave,
      descricao: dados[chave].descricao,
      valor: Number(dados[chave].valor),
      categoria: dados[chave].categoria,
      data: dados[chave].data,
    });
  }

  return gastos;
}

export async function salvarGasto(gasto) {
  const resposta = await fetch(BASE_URL + '/gastos.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(gasto),
  });

  if (!resposta.ok) {
    throw new Error('Erro ' + resposta.status + ' ao salvar o gasto');
  }

  // no POST o Firebase responde { name: "id-gerado" }
  const dados = await resposta.json();
  return dados.name;
}

export async function apagarGasto(id) {
  const resposta = await fetch(BASE_URL + '/gastos/' + id + '.json', {
    method: 'DELETE',
  });

  if (!resposta.ok) {
    throw new Error('Erro ' + resposta.status + ' ao apagar o gasto');
  }
}
