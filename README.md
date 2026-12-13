# HelpDesk API

API REST para gestão de chamados de suporte — projeto da Residência Interna (Bolsa Futuro Digital).

## Stack
Node.js · Express · MySQL (mysql2/promise) · JWT · bcrypt · dotenv

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/ricardordias/projeto-helpdesk
cd projeto-helpdesk
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env` com as credenciais do MySQL (veja [Variáveis de ambiente](#variáveis-de-ambiente)):
```bash
cp .env.example .env      # ajuste as credenciais
```

4. Crie o banco de dados e as tabelas a partir de `sql/schema.sql`:
```bash
mysql -u root -p < src/database/create_database.sql
mysql -u root -p db_helpdesk < sql/schema.sql
```

5. Popule os dados de demonstração com `scripts/seed.js`, que gera os hashes das senhas:
```bash
npm run seed
```

## Variáveis de ambiente

O arquivo `.env` deve ter o seguinte conteúdo:

```env
PORT=3000
BASE=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=db_helpdesk
JWT_SECRET=sua_chave_secreta_super_segura
JWT_EXPIRES_IN=8h
```

## Dados de demonstração

Depois de rodar `npm run seed`, as contas abaixo ficam disponíveis (todas com a senha `senha123`):

| Perfil | E-mail de login |
|---|---|
| ADMIN | admin@helpdesk.com |
| SOLICITANTE | ana.souza@empresa.com |
| SOLICITANTE | bruno.lima@empresa.com |
| TECNICO | carlos.pereira@helpdesk.com |
| TECNICO | daniela.rocha@helpdesk.com |

## Login

O `POST /auth/login` recebe e-mail e senha e retorna um token JWT. Nas demais rotas, envie o token no cabeçalho `Authorization: Bearer <token>`.

## Execução

```bash
npm start      # inicia a API
npm run dev    # inicia com nodemon (reinicia ao salvar)
```

A API sobe em `http://localhost:3000` (ou na porta definida em `PORT`).

## Endpoints

| Requisito | Método | Rota | Acesso |
|---|---|---|---|
| RF01 | POST | `/auth/login` | Público |
| RF02 | GET | `/auth/me` | Todos os perfis |
| RF03 | GET | `/solicitantes` | ADMIN |
| RF03 | GET | `/solicitantes/:id` | ADMIN |
| RF03 | POST | `/solicitantes` | ADMIN |
| RF03 | PUT | `/solicitantes/:id` | ADMIN |
| RF03 | DELETE | `/solicitantes/:id` | ADMIN |
| RF04 | GET | `/categorias` | Todos os perfis |
| RF04 | GET | `/tecnicos` | TECNICO e ADMIN |
| RF05 | POST | `/chamados` | SOLICITANTE |
| RF06 / RF09 | GET | `/chamados` | Todos (escopo por perfil) |
| RF06 | GET | `/chamados/:id` | Todos (escopo por perfil) |
| RF07 | PUT | `/chamados/:id` | TECNICO (atribuídos) e ADMIN |
| RF08 | DELETE | `/chamados/:id` | ADMIN |
| RF10 | GET | `/relatorios/chamados-por-status` | Todos (escopo por perfil) |

Filtros de `GET /chamados`:

```text
/chamados?status=ABERTO
/chamados?prioridade=ALTA
/chamados?status=ABERTO&prioridade=ALTA
```

## Testes

As requisições ficam em `requests/` e são executadas com a extensão **REST Client** do VS Code (ou importadas no Insomnia/Postman).

1. Suba a API com `npm start`.
2. Abra o arquivo desejado e execute os blocos de **login** primeiro — os tokens são capturados automaticamente da resposta e reaproveitados nas requisições seguintes.
3. Cada requisição indica o resultado esperado no comentário (ex.: `esperado: 401`).

| Arquivo | Requisitos cobertos |
|---|---|
| `requests/auth.http` | RF01, RF02, token ausente/inválido/expirado e login inválido |
| `requests/solicitantes.http` | RF03 e RN12 (CRUD restrito ao ADMIN) |
| `requests/categorias.http` | RF04 (categorias) |
| `requests/tecnicos.http` | RF04 (técnicos) |
| `requests/chamados.http` | RF05, RF06, RF07, RF08 e RF09 |
| `requests/relatorios.http` | RF10 |

## Configurar nome e e-mail do git
```bash
git config user.name "Teu Nome"
git config user.email "teu_email_do_git"
```

## Como vai funcionar
```text
main   ← produção (não mexer direto)
  └── dev   ← branch de integração do time (fazer push aqui)
        ├── nataniel
        ├── rodrigo
        └── ricardo
```
Cada um trabalha só na sua branch pessoal. A dev só recebe merge quando a tarefa estiver funcionando. A main só recebe merge quando a dev estiver estável.


1. Ir para a dev e atualizar
```bash
git checkout dev
git pull origin dev
```

2. Criar a branch pessoal a partir da dev atualizada
```bash
git checkout -b nome_do_usuario (usar teu nome para identificar a branch)
```

## Como usar depois de adicionar algo funcional
1. Ver o que mudou
```bash
git status
```

2. Adicionar arquivos alterados
```bash
git add .
```

3. Commitar com mensagem clara
```bash
git commit -m "feat: implementa chamados"
```

4. Enviar a branch para o GitHub
```bash
git push -u origin rodrigo (branch do usuário)
```
O ```-u``` só é necessário na primeira vez que enviam a branch. Depois basta git push

## Quando a implementação estiver ok → merge da branch pessoal para a ```dev```
1. Ir para a dev e atualizar (pega o que os colegas já subiram)
```bash
git checkout dev
git pull origin dev
```

2. Fazer o merge da SUA branch para a dev
```bash
git merge rodrigo
```

3. Subir a dev atualizada para o GitHub
```bash
git push origin dev
```

4. Depois do merge, volte para a sua branch e sincronize:
```bash
git checkout rodrigo
git merge dev
```