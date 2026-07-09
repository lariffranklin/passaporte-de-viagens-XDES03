# 🌍 Diário de Destinos

Aplicação web para montar sua lista de países dos sonhos: explore países do mundo
todo e salve os que você quer visitar, com anotações pessoais. Cada usuário tem a
sua própria lista, protegida por login.

> Projeto final da disciplina **XDES03 — Programação Web** (UNIFEI, 2026.1).

## 📸 Telas

### Minha Lista
![Tela Minha Lista](screenshots/minha-lista.png)

### Explorar países
![Tela Explorar países](screenshots/explorar.png)

### Login
![Tela de Login](screenshots/login.png)

## ✨ Funcionalidades

- **Cadastro e login** de usuários (senha com hash + JWT em cookie `httpOnly`).
- **Rotas protegidas**: cada usuário só acessa a própria lista (middleware valida o token).
- **Explorar países** através de uma API externa e **salvar** na sua lista.
- **CRUD completo** dos países salvos: adicionar, listar, editar anotação e excluir.
- **E-mail e usuário únicos**: não permite cadastro duplicado.

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js (React) + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Banco de dados | SQLite + Prisma |
| Autenticação | JWT em cookie `httpOnly` + bcrypt |
| Validação (frontend) | Zod |
| API externa | [World Bank API](https://api.worldbank.org/) + [flagcdn](https://flagcdn.com/) (bandeiras) |

> **Observação:** o projeto usaria a RestCountries, mas ela foi descontinuada durante o
> desenvolvimento. Migrei para a **API do World Bank** (gratuita, sem chave), usando o
> [flagcdn](https://flagcdn.com/) para as bandeiras.

## 📁 Estrutura do projeto

```
passaporte-de-viagens-XDES03/
├── backend/                 API Express + Prisma
│   ├── prisma/              schema e migrations
│   └── src/
│       ├── routes/          rotas (auth, paises)
│       ├── controller/      recebe a requisição (req/res)
│       ├── services/        regras de negócio + acesso ao banco (Prisma)
│       ├── middleware/      autenticação (valida o JWT do cookie)
│       ├── tipos/           tipos TypeScript
│       └── prisma/          conexão com o banco
│
└── frontend/                app Next.js
    └── src/
        ├── app/             páginas (cada pasta = uma rota)
        ├── componentes/     Header, Footer, Cards, Formulários...
        ├── services/        funções fetch (backend + World Bank)
        └── tipos/           interfaces
```

## 🔐 Fluxo de autenticação (resumo)

1. **Cadastro** → a senha é convertida em *hash* (bcrypt) antes de ser salva no banco.
2. **Login** → confere a senha; se estiver correta, gera um **JWT** e o devolve dentro de um cookie `httpOnly`.
3. **Rotas de países** → o `middleware` lê o cookie, valida o JWT e identifica o usuário; só então o `controller` responde. Sem token válido, a requisição é barrada.

## ▶️ Como rodar

**Pré-requisito:** [Node.js](https://nodejs.org/) instalado.

### 1. Backend

```bash
cd backend
npm install
```

Crie um arquivo `backend/.env` com:

```
DATABASE_URL="file:./app.db"
JWT_SECRET="uma_chave_secreta_bem_grande_e_aleatoria"
```

Aplique a migração do banco e inicie o servidor:

```bash
npx prisma migrate dev
npm run dev
```

O backend sobe em `http://localhost:3001`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Crie um arquivo `frontend/.env.local` com:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Inicie o app:

```bash
npm run dev
```

O frontend sobe em `http://localhost:3000`.

## 👩‍💻 Integrantes

- [Larissa Faustino — 2018016327](https://github.com/lariffranklin)
