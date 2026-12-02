// aceita "12,50" ou "12.50"
export function converterValor(texto) {
  return Number(texto.trim().replace(',', '.'));
}

export function dataValida(texto) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) {
    return false;
  }

  const [dia, mes, ano] = texto.split('/').map(Number);
  const data = new Date(ano, mes - 1, dia);

  // se o dia não existe (ex: 31/02) o Date "pula" para o mês seguinte
  return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
}

export function validarGasto(dados) {
  const erros = {};

  if (dados.descricao.trim().length < 3) {
    erros.descricao = 'A descrição precisa ter pelo menos 3 letras.';
  }

  const valor = converterValor(dados.valor);
  if (dados.valor.trim() === '' || isNaN(valor)) {
    erros.valor = 'Digite um valor, por exemplo 25,90.';
  } else if (valor <= 0) {
    erros.valor = 'O valor precisa ser maior que zero.';
  }

  if (!dados.categoria) {
    erros.categoria = 'Escolha uma categoria.';
  }

  if (!dataValida(dados.data.trim())) {
    erros.data = 'Data inválida. Use o formato DD/MM/AAAA.';
  }

  return erros;
}
