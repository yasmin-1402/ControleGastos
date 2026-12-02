export function formatarValor(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

// AAAA-MM-DD -> DD/MM/AAAA
export function formatarData(data) {
  const [ano, mes, dia] = data.split('-');
  return dia + '/' + mes + '/' + ano;
}

// DD/MM/AAAA -> AAAA-MM-DD
export function dataParaSalvar(data) {
  const [dia, mes, ano] = data.split('/');
  return ano + '-' + mes + '-' + dia;
}

export function dataDeHoje() {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, '0');
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  return dia + '/' + mes + '/' + hoje.getFullYear();
}
