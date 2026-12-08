# Contrato de autenticação presumido

O backend é desconhecido; os endpoints e formatos abaixo são hipóteses ainda não validadas e devem ser ajustados ao contrato real. A URL base é `REACT_APP_API_URL`, ou `http://localhost:8080/` por padrão.

- `POST /api/auth/register`: `{ nome, email, senha }`; sucesso permite seguir para login.
- `POST /api/auth/login`: `{ email, senha }`; resposta `{ token: "..." }`.
- `GET /api/auth/me`: cabeçalho `Authorization: Bearer <token>`; resposta com objeto de usuário contendo `nome` e `email`. Respostas 401/403 encerram a sessão.
- `PUT /api/auth/me`: mesmo cabeçalho e corpo `{ nome, email }`; resposta com o usuário atualizado.

O token é armazenado em sessionStorage durante a sessão da aba. `src/service/api.js` fornece o cliente Axios compartilhado, cujo interceptor o lê a cada requisição. Os demais serviços devem importar esse cliente como `import api from "./api"` (ajustando o caminho). A proteção de rotas no navegador não substitui autenticação e autorização no servidor; o servidor deve validar token e permissões em cada operação. Armazenamento acessível por JavaScript é vulnerável a XSS; avaliar cookies HttpOnly com o backend.
