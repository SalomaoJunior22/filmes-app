
# Catálogo de Filmes

App multi-página feito com React, React Router e Tailwind CSS.

## Tecnologias

- React (Vite)
- React Router (`react-router-dom`)
- Tailwind CSS

## Rotas

| Rota        | Página                                    |
| ----------- | ----------------------------------------- |
| `/`         | Home                                      |
| `/listagem` | Listagem de filmes                        |
| `/item/:id` | Detalhes do filme (usa `useParams`)       |

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão: HTML tradicional x SPA com React Router

No roteamento tradicional do HTML, cada página é um arquivo `.html` separado (`index.html`, `sobre.html`, etc.). Quando o usuário clica em um link, o navegador faz uma nova requisição ao servidor, recebe o arquivo da outra página e **recarrega tudo**: HTML, CSS e JavaScript são carregados de novo, e a tela pisca durante a troca.

Em uma SPA (Single Page Application) com React Router, existe **apenas um arquivo HTML**. O navegador carrega o aplicativo uma única vez, e o React Router troca os componentes exibidos de acordo com a URL, usando a History API do navegador. Ao clicar em um `Link` ou `NavLink`, a página **não recarrega**: só a parte que muda é atualizada (como o conteúdo dentro do `Outlet`), enquanto elementos fixos, como a NavBar, continuam na tela. Isso deixa a navegação mais rápida e fluida e permite usar parâmetros de URL, como `/item/:id`, lidos com `useParams`.
