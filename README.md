# MiniProj2 — Animalec - Replicação local Adelino Magalhães

Replicação local do projeto Animalec (livro recomendado da UC), com duas entidades novas no painel de administração:

- **Sponsors** — patrocinadores associados a animais (lista, ver, adicionar, editar, remover).
- **Experts** — especialistas científicos de espécies/famílias de animais (lista, ver, adicionar, editar, remover).

A interface de gestão segue os mockups feitos para a tarefa 3.1

## Estrutura

```
Animalec/
├── Back-end/    API REST (Node.js, Express, Mongoose) — porta 8080
└── Front-end/   Aplicação Vue 2 (Vuex, Vue Router, BootstrapVue) — porta 8081
```

## Requisitos

- **Node.js 16 a 22.** Versões mais recentes (por exemplo 26) não funcionam: o `jsonwebtoken` depende de um módulo que deixou de arrancar.
- **MongoDB Community** a correr em `localhost:27017`.
- Opcional: Studio 3T e Postman

## 1. Base de dados

O back-end liga-se a `mongodb://localhost:27017/test` (definido em `Back-end/config/config.js`).

1. Criar a base de dados local `test` e copiar para ela as coleções da base do projeto
   (no Studio 3T: *Copy all collections* na base original e *Paste collections* na `test` local).
   Se o Studio 3T não deixar copiar, usar `mongodump` na origem e `mongorestore` no destino.
2. Confirmar que existem as coleções `users`, `animals`, `quizzes`, `questions`, etc.

## 2. Back-end

```
cd Animalec/Back-end
npm install
npm run fix-keys
npm start
```

- `npm run fix-keys` atribui chaves de autenticação (`auth.public_key` e `auth.private_key`) aos utilizadores que não as têm.
  É necessário quando a base foi copiada sem essas chaves; sem elas o login falha.
  Só altera utilizadores sem chaves, por isso pode ser repetido sem problema.
- No fim do arranque deve aparecer `Your app is listening on 8080`.
- Os avisos sobre dependências circulares e `ensureIndex` são inofensivos.
- API disponível em http://localhost:8080.


## 3. Front-end

```
cd Animalec/Front-end
npm install
npm run serve
```

Com Node 17 ou superior, definir primeiro (na mesma janela do terminal):

```
set NODE_OPTIONS=--openssl-legacy-provider
```

Sem isto aparece o erro `ERR_OSSL_EVP_UNSUPPORTED`.

A aplicação abre em http://localhost:8081. O endereço da API está em `Front-end/src/api/config.js`.

## 4. Utilização

1. Em **LOGIN**, entrar com `admin` / `admin` (deve aparecer "Bem-vindo, Admin!").
2. Em **ADMIN** estão as áreas de gestão, incluindo **Sponsors** e **Experts**.

| Área     | Rotas do front-end                                                        | Rotas da API                       |
|----------|---------------------------------------------------------------------------|------------------------------------|
| Sponsors | `/admin/sponsors`, `/admin/sponsors/add`, `/admin/sponsors/:id`, `.../edit` | `GET/POST /sponsors`, `GET/PUT/DELETE /sponsors/:id` |
| Experts  | `/admin/experts`, `/admin/experts/add`, `/admin/experts/:id`, `.../edit`    | `GET/POST /experts`, `GET/PUT/DELETE /experts/:id`   |

As rotas de sponsors e experts da API exigem autenticação e perfil de administrador (cabeçalho `Authorization` com o token devolvido por `POST /auth`).

### Campos

**Sponsor:** nome (obrigatório), email, website, logótipo (URL), animais associados, descrição.

**Expert:** nome (obrigatório), email, instituição, especialidade científica, espécie ou família, fotografia (URL), animais relacionados, biografia.

## Resolução de problemas

| Sintoma | Causa provável |
|---|---|
| `Cannot read properties of undefined (reading 'prototype')` ao arrancar o back-end | Node demasiado recente; usar Node 16 a 22 |
| `ERR_OSSL_EVP_UNSUPPORTED` no front-end | Definir `NODE_OPTIONS=--openssl-legacy-provider` |
| Login falha ou o back-end fecha ao fazer login | Utilizadores sem chaves; correr `npm run fix-keys` |
| Página sem estilos após refresh numa rota com vários níveis | Confirmar que `public/index.html` usa `<%= BASE_URL %>css/animalec.css` |
