# >_ felipe-site — Portfólio Pessoal (Vue 3 + TypeScript + Vite)

Portfólio pessoal de desenvolvedor **Backend & Full Stack** construído no estilo **Dev / Terminal**, com terminal interativo integrado, busca em tempo real de repositórios da API do GitHub e deploy automatizado para o **GitHub Pages**.

## Funcionalidades

- **Tema Dev / Terminal**: Visual escuro inspirado em editores e terminais modernos (`JetBrains Mono` + `Inter`).
- **Terminal Interativo**: Visitantes podem digitar comandos (`help`, `whoami`, `skills`, `projects`, `contact`, `clear`) ou usar os botões de atalho.
- **Projetos em Destaque + GitHub Live**: Exibe projetos selecionados e também consulta automaticamente os repositórios públicos mais recentes de `@felipecarvalho-back` via API do GitHub.
- **Edição em Arquivo Único**: Todos os textos, links, tecnologias, projetos e experiências ficam centralizados em `src/data/profile.ts`.
- **Deploy Automático (CI/CD)**: Workflow pronto em `.github/workflows/deploy.yml` para publicar no GitHub Pages a cada `git push` na branch `main`.

---

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (http://localhost:5173)
npm run dev

# Gerar build de produção (checa TypeScript + empacota com Vite)
npm run build

# Visualizar build localmente
npm run preview
```

---

## Como personalizar seus dados

Abra o arquivo **`src/data/profile.ts`** e edite:
- `name`, `role`, `headline`, `location`, `about`
- `socials` (seu LinkedIn, e-mail e link opcional para currículo em PDF colocado na pasta `public/`)
- `skills` (suas linguagens, bancos de dados e ferramentas)
- `projects` (seus principais projetos)
- `timeline` (suas experiências profissionais e formação acadêmica)

---

## Como ativar a hospedagem gratuita no GitHub Pages

1. No seu repositório no GitHub (`https://github.com/felipecarvalho-back/felipe-site`), clique na aba **Settings** (Configurações).
2. No menu lateral esquerdo, clique em **Pages**.
3. Em **Build and deployment** -> **Source**, troque de `Deploy from a branch` para **`GitHub Actions`**.
4. Suba suas alterações para a branch `main`:
   ```bash
   git add .
   git commit -m "feat: estrutura base do portfolio e deploy github pages"
   git push origin main
   ```
5. Acompanhe a aba **Actions** no GitHub — em ~1 minuto seu site estará no ar em:
   **`https://felipecarvalho-back.github.io/felipe-site/`**

> **Dica:** Se no futuro você renomear o repositório para `felipecarvalho-back.github.io`, o `vite.config.ts` detecta automaticamente e ajusta a rota raiz para `https://felipecarvalho-back.github.io/` sem precisar alterar código!
