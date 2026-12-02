# Controle de Gastos

App para estudantes anotarem os gastos do mês (lanche, ônibus, lazer...) e verem quanto já gastaram no total. Os dados ficam salvos no Firebase, então nada se perde ao fechar o app.

## Telas

| Lista com o total | Cadastro | Validação do formulário | Detalhe |
| :---: | :---: | :---: | :---: |
| <img src="prints/lista.png" width="200"> | <img src="prints/cadastro.png" width="200"> | <img src="prints/validacao.png" width="200"> | <img src="prints/detalhe.png" width="200"> |

## Como rodar

```bash
git clone <url do repositório>
cd ControleGastos
npm install
npm start
```

Depois leia o QR code com o Expo Go.

O app já vem apontando para o meu Firebase, então dá para rodar direto. Se quiser usar o seu próprio banco, abra `util/http.js` e troque a `BASE_URL` pela URL do seu Firebase Realtime Database (sem a barra `/` no final):

```js
export const BASE_URL = 'https://SEU-PROJETO-default-rtdb.firebaseio.com';
```

Se a URL estiver errada ou as regras do banco tiverem vencido, o app mostra a mensagem "Algo deu errado" com um botão para tentar de novo.

### Criando o banco no Firebase

1. Entre no [console do Firebase](https://console.firebase.google.com/) e crie um projeto.
2. No menu, vá em **Realtime Database** → **Criar banco de dados** → escolha **modo de teste**.
3. Copie a URL que aparece no topo (algo como `https://nome-do-projeto-default-rtdb.firebaseio.com`) e cole no `util/http.js`, no lugar da que já está lá.
4. O modo de teste vence em uns 30 dias. Se o app parar de salvar, vá na aba **Regras**, coloque uma data futura no `.read`/`.write` e clique em **Publicar**.

Use só dados inventados, porque o banco em modo de teste fica aberto.

## O que dá para fazer no app

- Cadastrar um gasto com descrição, valor, categoria e data
- Ver a lista de gastos, do mais recente para o mais antigo
- Ver o total gasto e quantos gastos foram cadastrados
- Abrir o detalhe de um gasto
- Apagar um gasto (com confirmação)
- Puxar a lista para baixo para atualizar

O formulário não deixa salvar se:

- a descrição tiver menos de 3 letras
- o valor estiver vazio, não for número ou for zero/negativo (aceita `12,50` ou `12.50`)
- nenhuma categoria for escolhida
- a data não existir ou não estiver no formato DD/MM/AAAA (ex: `31/02/2026` é recusada)

## Como os dados são guardados

Firebase Realtime Database por HTTP, usando `fetch`:

| Ação | Requisição |
| --- | --- |
| Abrir o app | `GET /gastos.json` |
| Salvar um gasto | `POST /gastos.json` |
| Apagar um gasto | `DELETE /gastos/<id>.json` |

Cada gasto é salvo assim:

```json
{
  "descricao": "Lanche na cantina",
  "valor": 12.5,
  "categoria": "Alimentação",
  "data": "2026-11-25"
}
```

A data é guardada como `AAAA-MM-DD` para dar para ordenar a lista e é mostrada na tela como `DD/MM/AAAA`.

## Organização do código

```
App.js                   -> junta o Provider e a navegação
navigation/AppStack.js   -> Stack com as 3 telas
screens/                 -> ListaScreen, CadastroScreen, DetalheScreen
components/              -> GastoItem, Botao, Carregando, MensagemErro
context/GastosContext.js -> estado global (lista, carregando, erro) e funções de salvar/apagar
util/http.js             -> chamadas ao Firebase (GET, POST, DELETE)
util/validacao.js        -> regras do formulário
util/formatar.js         -> formata valor (R$) e data
types/index.js           -> lista de categorias
```

## O que eu faria com mais tempo

- Editar um gasto já cadastrado
- Filtrar a lista por mês e por categoria
- Mostrar quanto foi gasto em cada categoria
- Escolher a data num calendário em vez de digitar

## Autores

Yasmin de Oliveira Gonçalves e Maria Eduarda Regasso — 4º ano, IFSP Araraquara.
