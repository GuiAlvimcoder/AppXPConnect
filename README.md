# AppXPConnect — Passo 0 (Base do Projeto Angular)

Projeto base da **XP Connect** para a disciplina **Desenvolvimento Web Front-End (Universidade FUMEC — Prof. Dr. Air Rabelo)**, preparado para os 3 integrantes trabalharem em paralelo sem conflitos.

## Como rodar o projeto

1. **Instale as dependências** (uma única vez após baixar/descompactar):
   ```bash
   npm install
   ```
2. **Inicie a API REST (JSON-Server)** em um terminal (porta `3000`):
   ```bash
   npx json-server --watch db.json --port 3000
   ```
3. **Inicie o Angular** em outro terminal (porta `4200`):
   ```bash
   npx ng serve
   ```
4. Acesse no navegador: `http://localhost:4200`

---

## Pastas de cada Integrante

- **Integrante 1 (Navegação, Login, Home e Sobre):**
  - `src/app/app.routes.ts`
  - `src/app/componentes/header/`
  - `src/app/componentes/footer/`
  - `src/app/componentes/login/`
  - `src/app/componentes/home/`
  - `src/app/componentes/sobre/`

- **Integrante 2 (Catálogo de Experiências + CRUD + Modal):**
  - `src/app/servicos/experiencia.service.ts`
  - `src/app/componentes/experiencia/experiencias/`
  - `src/app/componentes/experiencia/experiencias-item/`
  - `src/app/componentes/experiencia/experiencias-dados/`

- **Integrante 3 (Cadastros de Usuário/Empresa + Relatório PDF):**
  - `src/app/servicos/usuario.service.ts`
  - `src/app/componentes/usuario/usuarios-dados/`
  - `src/app/componentes/empresa/cadastro-empresa/`
