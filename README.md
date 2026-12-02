# Mini Loja — Mini E-commerce com React e JSON Server

Trabalho da Avaliação Semestral (AS) da disciplina **Aplicações Frontend** — ULBRA Campus Torres, curso ADS.
Formato: **individual**.

## 1. Descrição do projeto

Aplicação frontend que simula uma pequena loja virtual. Permite listar produtos, ver detalhes, montar um carrinho respeitando o estoque, cadastrar e excluir produtos. Os dados vêm de uma API simulada com JSON Server (não há backend próprio).

### Tecnologias e versões

| Tecnologia | Versão |
|---|---|
| React / React DOM | 19.3.x |
| Vite | 8.4.x |
| react-router-dom | 7.18.x |
| TailwindCSS (plugin `@tailwindcss/vite`) | 4.3.x |
| JSON Server | **0.17.4** (fixada no `package.json`; usa ids numéricos) |
| Node.js usado no desenvolvimento | 24.x |

Requisições com `fetch` nativo (sem axios, React Query ou SWR). Estilização somente com Tailwind (sem bibliotecas de componentes).

## 2. Como rodar

Pré-requisito: Node.js 18 ou superior.

```bash
# 1. instalar as dependências
npm install

# 2. (opcional) criar o arquivo de ambiente com o endereço da API
cp .env.example .env        # no Windows: copy .env.example .env

# 3. terminal 1 — iniciar a API (JSON Server em http://localhost:3001)
npm run server

# 4. terminal 2 — iniciar o frontend (http://localhost:5173)
npm run dev
```

- O endereço da API é definido em um único lugar: `src/services/api.js`, que lê `VITE_API_URL` (padrão `http://localhost:3001`).
- Os dados ficam em `db.json` (versionado). O JSON Server grava as alterações nesse arquivo, então cadastros e exclusões feitos na aplicação o modificam.

## 3. Estrutura de pastas

```
├── db.json                     # dados da API (JSON Server)
├── .env.example                # modelo da variável VITE_API_URL
├── index.html
├── vite.config.js
└── src
    ├── main.jsx                # BrowserRouter + CarrinhoProvider
    ├── App.jsx                 # definição das rotas
    ├── index.css               # Tailwind + estilo de foco
    ├── utils.js                # formatação de preço e imagem substituta
    ├── components
    │   ├── Layout.jsx          # cabeçalho + <Outlet />
    │   ├── ProdutoCard.jsx
    │   ├── ProdutoForm.jsx     # formulário com validação (cadastro)
    │   ├── ConfirmDialog.jsx   # confirmação de exclusão
    │   ├── Loading.jsx
    │   └── ErrorMessage.jsx
    ├── pages
    │   ├── Home.jsx
    │   ├── ProdutoDetalhes.jsx
    │   ├── Carrinho.jsx
    │   ├── Cadastro.jsx
    │   └── NotFound.jsx
    ├── context
    │   └── CarrinhoContext.jsx
    ├── hooks
    │   ├── useCarrinho.js
    │   └── useFetch.js
    └── services
        ├── api.js              # URL base da API
        └── produtosService.js  # todas as chamadas fetch
```

### Fluxo de navegação

| Rota | Página | Para onde vai |
|---|---|---|
| `/` | Home (listagem) | `/produto/:id`, `/carrinho`, `/cadastro` |
| `/produto/:id` | Detalhes | adiciona ao carrinho; volta para `/` |
| `/carrinho` | Carrinho | volta para `/` |
| `/cadastro` | Cadastro de produto | após sucesso, redireciona para `/` |
| `*` | 404 | link para `/` |

Todas as páginas ficam dentro do componente `Layout`, que renderiza o cabeçalho (Home, Carrinho com contador de itens, Novo produto) e a página atual por meio de `<Outlet />`.

## 4. Uso do Context API

- **Criação:** `src/context/CarrinhoContext.jsx` cria o contexto e exporta `CarrinhoProvider`, que envolve a aplicação em `main.jsx`.
- **Acesso:** o hook próprio `useCarrinho()` (`src/hooks/useCarrinho.js`) usa `useContext` e lança erro se usado fora do provider.
- **Dados guardados:** `itens` (cada item: `id`, `nome`, `preco`, `imagem`, `estoque`, `quantidade`), `aviso` (mensagem de estoque), `totalItens` e `totalGeral`.
- **Operações:** `adicionar`, `aumentar`, `diminuir`, `remover`, `limpar` e `quantidadeDoProduto`. Todas comparam ids com `String(a) === String(b)`, para funcionar com ids numéricos ou texto.
- **Consumidores:** `Layout` (contador no cabeçalho), `Home` (remove do carrinho ao excluir produto), `ProdutoDetalhes` (adicionar e bloqueios) e `Carrinho` (quantidades, subtotais e total).

## 5. Consumo da API

Endpoints (JSON Server em `http://localhost:3001`), todos acessados somente por `src/services/produtosService.js`:

| Ação | Método e endpoint | Usado em |
|---|---|---|
| Listar | `GET /produtos` | Home |
| Buscar um | `GET /produtos/:id` | Detalhes |
| Criar | `POST /produtos` | Cadastro |
| Atualizar | `PUT /produtos/:id` | disponível no service (tela de edição não exigida no formato individual) |
| Excluir | `DELETE /produtos/:id` | Home |

Exemplos:

```js
// GET
fetch(`${API_URL}/produtos`)

// POST
fetch(`${API_URL}/produtos`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome, descricao, preco, imagem, estoque }),
})

// PUT
fetch(`${API_URL}/produtos/${id}`, { method: 'PUT', headers: {...}, body: JSON.stringify(produto) })

// DELETE
fetch(`${API_URL}/produtos/${id}`, { method: 'DELETE' })
```

**Tratamento de erros e loading:**
- A função `request` do service lança erro quando `response.ok` é falso; para 404 o erro leva `status = 404`.
- O hook `useFetch(fn, deps)` controla `data`, `loading` e `error`, cancela a requisição com `AbortController` na limpeza do `useEffect` e expõe `reload` para o botão "Tentar novamente".
- Home e Detalhes tratam os estados: **carregando** (`Loading`), **erro** (`ErrorMessage` com botão de nova tentativa), **vazio** e **produto não encontrado** (404).

## 6. Funcionalidades implementadas

- Listagem de produtos com imagem, nome, preço, botão **Ver detalhes** e **Excluir**; selo **Esgotado** quando o estoque é zero; imagem substituta no `onError`.
- Página de detalhes com imagem, nome, descrição, preço e estoque; mensagem para produto inexistente.
- Carrinho global com aumentar, diminuir (mínimo 1), remover, total geral e limpar carrinho; carrinho vazio com link para a Home.
- Cadastro de produto via `POST`, com validação, botão desativado durante o envio e redirecionamento com `useNavigate`.
- Exclusão com confirmação (`ConfirmDialog`) e remoção do produto também do carrinho.
- Página 404 com link para a Home.
- Layout responsivo (grade de 1, 2, 3 ou 4 colunas conforme a largura) e acessível (labels, `alt`, foco visível, `role="alert"`).

### Regra de estoque

- Produto com estoque zero: botão **Adicionar ao carrinho** desativado nos detalhes.
- Produto já no carrinho com quantidade igual ao estoque: botão desativado e mensagem **"Estoque máximo atingido"**.
- No carrinho, o botão **+** não ultrapassa o estoque e exibe mensagem de aviso; **−** não passa de 1.
- O estoque da API não é alterado ao adicionar ao carrinho (não há finalização de compra).
- Conforme o enunciado, no formato individual não foram implementados o ajuste do carrinho ao editar estoque nem a tela de edição.

### Validação do formulário

| Campo | Regra |
|---|---|
| Nome | Obrigatório, mínimo de 3 caracteres |
| Descrição | Obrigatória |
| Preço | Número válido maior que zero |
| URL da imagem | Obrigatória, iniciada por `http://` ou `https://` |
| Estoque | Inteiro maior ou igual a zero |

A mensagem de erro aparece abaixo do campo (`role="alert"`, ligada ao campo por `aria-describedby`). Com erro, o envio é bloqueado e o foco vai para o primeiro campo inválido usando `useRef`. Se o `POST` falhar, uma mensagem é exibida e os valores digitados são mantidos.

## 7. Capturas de tela

**1. Home com a listagem de produtos, incluindo um produto esgotado** — verifica o selo "Esgotado".

![Home com listagem](docs/screenshots/01-home.png)

**2. Home em tela de celular (375 px)** — verifica a responsividade.

![Home no celular](docs/screenshots/02-home-mobile.png)

**3. Detalhes de um produto**

![Detalhes do produto](docs/screenshots/03-detalhes.png)

**4. Cadastro com o formulário preenchido corretamente**

![Cadastro preenchido](docs/screenshots/04-cadastro-preenchido.png)

**5. Cadastro com erros de validação exibidos** — verifica mensagens abaixo dos campos e foco no primeiro inválido.

![Cadastro com erros](docs/screenshots/05-cadastro-erros.png)

**6. Confirmação de exclusão de um produto**

![Confirmação de exclusão](docs/screenshots/06-exclusao.png)

**7. Carrinho com itens adicionados** — verifica subtotais e total geral.

![Carrinho com itens](docs/screenshots/07-carrinho.png)

**8. Carrinho com a mensagem de estoque máximo atingido** — verifica a regra de estoque.

![Estoque máximo](docs/screenshots/08-estoque-maximo.png)

**9. Estado de erro da API (JSON Server desligado)**

![Erro da API](docs/screenshots/09-erro-api.png)

**10. Página 404**

![Página 404](docs/screenshots/10-404.png)

## 8. Decisões técnicas e dificuldades encontradas

Nenhuma dificuldade, apenas consultar sintaxes e relembrar como utilizar o JSON server

## 9. Declaração de uso de ferramentas de IA

Foi utilizado o assistente de código **Claude Code** (Anthropic) como apoio:

- no **desenvolvimento** do projeto (estrutura inicial, componentes, páginas, Context API e serviços);
- na **correção** de erros e ajustes do código;
- na **escrita do README**.

Todo o código entregue foi revisado e é de responsabilidade do autor, que se compromete a explicá-lo na arguição.

## 10. Funcionalidades opcionais implementadas

Nenhuma até o momento.
# as-frontend
