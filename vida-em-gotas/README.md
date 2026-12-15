# Vida em Gotas

Aplicativo mobile (React Native / Expo Snack) de incentivo à doação voluntária de sangue.
Projeto Final de **Desenvolvimento para Dispositivos Móveis I** — Centro Paula Souza.

- **Turma:** DDM I-2A-N-TEC-ANP Informática para Internet-295-20262
- **Integrantes:**
  - Ester Fidelis Macedo
  - Gabriel Patricio Rocha
  - Giovanna Baltieri de Souza
  - Gustavo Alves Rodrigues
  - Rafael Oliveira Rodrigues

## Objetivo
Aproximar pessoas interessadas em doar sangue de informações confiáveis e dos hemocentros de referência.

## Público-alvo
Pessoas que desejam conhecer o processo de doação de sangue, tirar dúvidas e encontrar onde doar.

## Problema atendido
A falta de informação clara sobre como doar, quais são os tipos sanguíneos e onde procurar um
serviço de coleta afasta possíveis doadores.

## Funcionalidades
- **Início:** logotipo, passos para ajudar (vindos do JSON) e atalho para o "Sobre".
- **Como doar:** botões Antes / Durante / Depois que filtram as etapas da doação.
- **Tipos sanguíneos:** lista dos 8 tipos e tela de detalhes com "pode receber de" e "pode doar para".
- **Locais:** busca de hemocentros por nome, cidade ou estado.
- **Cadastro simulado:** formulário com validações. Os dados ficam só na memória do app (estado `usuario` no `App.js`) e são usados na Início, que mostra "Olá, nome!" e um atalho para o tipo sanguíneo escolhido.
- **Sobre:** objetivo, público-alvo, integrantes, tecnologias e aviso de saúde.

## Tecnologias
React Native, Expo Snack (SDK 58), JavaScript, `useState` e JSON. Além do React Native, usa só
`react-native-safe-area-context` (margens seguras da tela no Android).

## Telas
Início · Como doar · Tipos · Detalhe do tipo · Locais · Cadastro · Sobre

## Navegação
Feita sem biblioteca externa, só com `useState` no `App.js`:
- `tela` guarda qual tela está aparecendo e `tipoId` guarda o tipo sanguíneo escolhido na lista.
- `navegar(destino, id)` troca a tela. As telas recebem essa função por props.
- A barra de abas (`components/BarraAbas.js`) tem 5 abas: Início, Como doar, Tipos, Locais e Cadastro.
- Em todas as telas, menos a Início, o topo (`components/Topo.js`) tem um botão de voltar: o detalhe volta
  para a lista de tipos e as demais voltam para a Início. O botão voltar do Android faz o mesmo (`BackHandler`).

## Uso do JSON (pasta `data/`)
| Arquivo | Onde é usado |
|---|---|
| `tiposSanguineos.json` | Lista de tipos (`FlatList`), detalhes e compatibilidade, opções do cadastro |
| `hemocentros.json` | Lista com busca (`FlatList`) |
| `etapas.json` | Etapas da doação (filtradas por Antes / Durante / Depois) |
| `passos.json` | Cartões "Como você pode ajudar?" da tela inicial |

Métodos usados nos dados: `map()` (mostrar listas), `filter()` (busca, etapas e "pode doar para")
e `find()` (localizar o tipo na tela de detalhes).

## Estrutura de pastas
```
App.js            # navegação (useState), topo, tela atual e abas
screens/          # telas do aplicativo
components/       # Topo, BarraAbas, Cabecalho, Card, Botao, Campo
data/             # dados em JSON
assets/           # ícones e logotipo
```

## Estados, eventos e validações
- **Estados (`useState`):** tela atual, tipo escolhido e cadastro do usuário (`App.js`), grupo escolhido em Como doar, texto da busca em Locais e todos os campos,
  erros e a confirmação do formulário de Cadastro.
- **Eventos:** `onPress`, `onChangeText` e `onValueChange`.
- **Validações do cadastro:** nome obrigatório com mínimo de 3 letras; e-mail com `@` e `.`;
  idade numérica entre 16 e 69; tipo sanguíneo obrigatório; aceite obrigatório. Cada erro mostra
  uma mensagem abaixo do campo. Os campos de texto têm limite de caracteres (`maxLength`).

## Como executar no Expo Snack
1. Crie um Snack novo e crie os arquivos com os mesmos caminhos desta pasta.
2. Cole o conteúdo de cada arquivo (inclusive os `.json`) e envie as imagens da pasta `assets/`.
3. Abra no Expo Go (Android) ou no emulador do Snack.

## Participação de cada integrante
Cada integrante ficou responsável por uma parte do aplicativo: testar, entender e ser capaz de
explicar o código e os dados JSON dessa parte.

| Integrante | Responsabilidade | Arquivos principais |
|---|---|---|
| Rafael Oliveira Rodrigues | Navegação entre telas, integração e revisão geral do código, testes no Expo Go | `App.js`, `components/BarraAbas.js`, `components/Topo.js` |
| Gustavo Alves Rodrigues | Tela de Cadastro: formulário e validações | `screens/Cadastro.js`, `components/Campo.js` |
| Giovanna Baltieri de Souza | Locais: lista de hemocentros e busca | `screens/Locais.js`, `data/hemocentros.json` |
| Ester Fidelis Macedo | Como doar e Tipos sanguíneos (lista, detalhes e compatibilidade) | `screens/ComoDoar.js`, `screens/Tipos.js`, `screens/TipoDetalhe.js`, `data/etapas.json`, `data/tiposSanguineos.json` |
| Gabriel Patricio Rocha | Início e Sobre, identidade visual, ícone e materiais da loja | `screens/Home.js`, `screens/Sobre.js`, `components/Card.js`, `components/Botao.js`, `components/Cabecalho.js`, `data/passos.json`, `assets/`, `PLAY_STORE.md` |

## Dificuldades e soluções
- **Transformar o site em aplicativo.** O projeto original era uma página web (HTML, CSS e JavaScript).
  Foi preciso trocar as tags por componentes do React Native, o CSS por `StyleSheet` e pensar a
  navegação. *Solução:* organizar o conteúdo em telas e componentes reutilizáveis, com os dados em JSON.
- **Organização das pastas no Expo Snack.** O preview mostrava a tela padrão do Snack ou o erro
  "Unable to resolve module", porque os arquivos tinham ficado dentro de uma subpasta. *Solução:*
  colocar o `App.js` e todas as pastas diretamente na raiz do projeto.
- **Cadastro sem servidor.** O site original enviava o cadastro a um servidor, mas o projeto não exige
  API nem armazenamento. *Solução:* tornar o cadastro simulado, com validações, guardando os dados
  apenas na memória do aplicativo.

## Uso de Inteligência Artificial
Utilizamos ferramentas de IA (Claude e outro agente) como apoio na conversão do nosso projeto web
para React Native, na revisão do código e na documentação. Todo o código foi revisado, testado no
Expo Snack e adaptado pelo grupo, e todos os integrantes sabem explicar as partes do aplicativo
(telas, navegação, componentes, estados, eventos, validações e dados JSON).

## Observação sobre os dados
A lista de `hemocentros.json` reúne algumas instituições de referência, com nome, cidade e estado.
O aplicativo orienta o usuário a confirmar horários e agendamento diretamente com a instituição.
