# ImobiUX

Interface web para uma plataforma imobiliária, desenvolvida como um protótipo de experiência do usuário. O projeto apresenta a identidade visual da ImobiUX e serve como base para a construção das telas de navegação, anúncios e perfil.

> Projeto em desenvolvimento. A versão atual renderiza a tela inicial com a barra superior da aplicação, campo de nome e botão de interação.

## Tecnologias

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 7
- [Tailwind CSS](https://tailwindcss.com/) 3
- ESLint

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Como executar

1. Clone o repositório e entre na pasta do projeto:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd imobi-project
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador a URL exibida pelo Vite, normalmente `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run build` | Gera a versão de produção na pasta `dist`. |
| `npm run preview` | Executa localmente a versão de produção. |
| `npm run lint` | Verifica problemas de lint no projeto. |

## Estrutura do projeto

```text
src/
├── components/  # Componentes reutilizáveis da interface
├── pages/       # Telas da aplicação
├── assets/      # Recursos importados pelo código
├── App.jsx      # Componente principal
├── index.css    # Estilos globais e configuração do Tailwind
└── main.jsx     # Ponto de entrada da aplicação
public/          # Arquivos públicos e imagens estáticas
```

## Próximos passos

- Implementar as telas de login, cadastro, perfil e sobre.
- Adicionar navegação entre as páginas.
- Construir listagem, filtros e detalhes de imóveis.
- Conectar a aplicação a uma API ou serviço de dados.
- Adicionar testes automatizados e responsividade completa.

## Licença

Este projeto ainda não possui uma licença definida.
