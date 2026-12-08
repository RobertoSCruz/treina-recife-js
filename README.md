# Treina Recife

Interface React para gestão de prospects, alunos, cursos, professores e turmas.

## Requisitos e execução

É necessário Node.js, npm e um backend compatível. Instale e execute:

```bash
npm ci
npm start
```

A aplicação estará em http://localhost:3000. Configure a origem do backend em `.env.local` (reinicie o servidor após alterar):

```dotenv
REACT_APP_API_URL=http://localhost:8080
```

Sem configuração, é usado `http://localhost:8080/`. O navegador precisa ter acesso ao backend, que deve permitir a origem da aplicação via CORS. Em produção, use HTTPS e configure o servidor web para retornar `index.html` nas rotas do React Router.

## Contrato de API presumido

**Este repositório não contém o backend nem seu contrato.** Os caminhos e formatos abaixo são hipóteses de integração, não foram validados com um servidor real e podem precisar de ajustes.

- CRUD em `/api/prospect`, `/api/aluno`, `/api/curso`, `/api/professor` e `/api/turma`: GET e POST na coleção; GET, PUT e DELETE em `/{id}` quando necessário.
- Listagens aceitam arrays ou respostas paginadas com `content` e `totalPages`, com parâmetros `page` (base zero) e `size`. A busca nas telas filtra apenas os registros da página carregada.
- Autenticação em `/api/auth/login`, `/api/auth/register` e `/api/auth/me`; detalhes em [AUTENTICACAO.md](src/pages/usuario/AUTENTICACAO.md).
- Campos e demais hipóteses acadêmicas estão em [GestaoAcademica.md](src/service/GestaoAcademica.md).

O servidor deve validar os dados e aplicar autenticação e autorização em todas as operações; a proteção de rotas no navegador não é uma barreira de segurança. A sessão usa `sessionStorage`, acessível por JavaScript; antes de produção avalie com o backend uma solução com cookies HttpOnly, proteção contra CSRF e política contra XSS.

## Verificações

```bash
npm test -- --watchAll=false --runInBand
npm run build
npm audit
```

A ferramenta Create React App e suas dependências possuem alertas de segurança; revise `npm audit` e planeje atualização ou migração antes de publicar. A correção automática com `--force` pode introduzir mudanças incompatíveis.
