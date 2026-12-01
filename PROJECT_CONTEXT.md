# 🚀 PROJECT_CONTEXT: Portal TI · Better Group

> **Objetivo deste documento**: Guia completo de contexto técnico, arquitetura, infraestrutura e credenciais para agentes de IA e engenheiros trabalhando neste projeto. Leia antes de qualquer modificação.

---

## 1. 📌 Visão Geral do Projeto

- **Nome do Projeto:** Portal TI — Better Group (também chamado de Linktree TI)
- **Descrição do Negócio:** Portal interno de acesso centralizado aos sistemas e ferramentas da equipe de TI do Frigorífico Better Beef / Agropecuária Vista Alegre. Funciona como um "linktree" interno — exibe cards com links para sistemas internos (Horas Extras, Dashboard de Abate, ITSM, Câmeras, etc.) organizados por seções. Usuários da TI acessam via browser na rede interna.
- **Status Atual:** Produção estável — rodando 24/7 no servidor Linux.
- **Repositório:** `https://github.com/luanhbonfim/linktree-beef`
- **Branch principal:** `main`

---

## 2. 🛠️ Stack Tecnológica & Dependências

- **Linguagens:**
  - Frontend: HTML5, CSS3, JavaScript ES2020 (vanilla, sem framework)
  - Backend: Python 3.9+ (stdlib pura + psycopg2)
- **Frameworks:** Nenhum — propositalmente simples para máxima portabilidade
- **Gerenciador de pacotes:** `pip`
- **Bibliotecas críticas:**
  - `psycopg2-binary >= 2.9` — driver PostgreSQL
  - Python `http.server` (stdlib) — servidor HTTP embutido
- **Dependências de sistema:** Python 3.9+ instalado no Linux
- **Fontes:** Poppins auto-hospedada em `/fonts/` (400, 500, 600, 700 woff2) — sem CDN externo

### Estrutura de arquivos
```
/opt/portal-ti/
├── index.html              # Shell HTML; JS renderiza tudo via API
├── logo.png                # Logotipo Better Group
├── server.py               # Servidor HTTP + API /api/data (GET/POST)
├── requirements.txt        # psycopg2-binary>=2.9
├── .env                    # Credenciais (GITIGNORED)
├── .gitignore
├── scripts/
│   └── main.js             # Toda a lógica: render, CRUD, drag-and-drop, tema, picker de ícones
├── styles/
│   ├── tokens.css          # Variáveis CSS (cores dark/light, tipografia, radius)
│   ├── base.css            # Reset e estilos base
│   ├── header.css          # Cabeçalho (logo, título)
│   ├── sections.css        # Cards e seções (drag handles, status dots, botões)
│   ├── controls.css        # Modal, botões de ação, seletor de ícone, toggle de tema
│   └── footer.css          # Rodapé
└── fonts/
    ├── poppins-400.woff2
    ├── poppins-500.woff2
    ├── poppins-600.woff2
    └── poppins-700.woff2
```

---

## 3. 🗄️ Bancos de Dados & Armazenamento

- **Banco utilizado em produção:** PostgreSQL (porta **5433** — não é a padrão 5432)
- **Driver:** `psycopg2-binary`
- **Banco de dados:** `linktree`
- **Proprietário/usuário:** `horasrh`
- **Servidor PostgreSQL:** mesmo servidor Linux (compartilhado com o projeto HORAS-EXTRAS)
- **ORM:** Nenhum — SQL puro via psycopg2

### Schema (banco `linktree`, schema `public`)

```sql
CREATE TABLE sections (
    id       TEXT PRIMARY KEY,
    label    TEXT NOT NULL,
    position INT  NOT NULL DEFAULT 0
);

CREATE TABLE links (
    id          TEXT PRIMARY KEY,
    section_id  TEXT NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
    icon        TEXT NOT NULL DEFAULT 'link',   -- chave do picker de ícones
    title       TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    url         TEXT NOT NULL DEFAULT '#',
    status      TEXT NOT NULL DEFAULT 'online', -- 'online' | 'amber' | 'offline'
    position    INT  NOT NULL DEFAULT 0
);
```

### Fallback para dev (sem banco configurado)
Se `DB_NAME` não estiver definido no `.env`, o servidor usa `data.json` local como persistência. Útil para desenvolvimento sem PostgreSQL.

### Migrations
Não há ferramenta de migration — `server.py` executa `CREATE TABLE IF NOT EXISTS` no startup (`pg_init()`). Alterações no schema precisam ser feitas manualmente via psql.

---

## 4. ⚙️ Ambientes

### 💻 A. Dev Local (Windows)

```bash
# 1. Clonar o projeto
git clone https://github.com/luanhbonfim/linktree-beef
cd linktree-beef

# 2. Instalar dependência (opcional — só se quiser usar PostgreSQL local)
pip install psycopg2-binary

# 3. Criar .env (opcional — sem ele usa data.json)
# DB_NAME=linktree
# DB_HOST=localhost
# DB_PORT=5433
# DB_USER=horasrh
# DB_PASS=fbb2026

# 4. Rodar
python server.py
```

- **URL local:** `http://localhost:8181`
- **Sem `.env`:** usa `data.json` como banco (criado automaticamente no primeiro uso)
- **Com `.env`:** conecta ao PostgreSQL

### 🐧 B. Produção (Servidor Linux)

| Campo | Valor |
|---|---|
| IP / Host | `10.10.1.168` |
| Hostname | `SRVFBB-OCS` |
| Caminho do projeto | `/opt/portal-ti` |
| Usuário SSH | `root` |
| URL pública (rede interna) | `http://10.10.1.168:8181` |
| Gerenciador de processos | `systemd` |
| Nome do serviço | `portal-ti` |
| Arquivo de serviço | `/etc/systemd/system/portal-ti.service` |

**Comandos de controle do serviço:**
```bash
systemctl start portal-ti
systemctl stop portal-ti
systemctl restart portal-ti
systemctl status portal-ti
journalctl -u portal-ti -n 50 --no-pager   # ver logs
```

**Não há proxy reverso (NGINX/Apache)** — o Python serve diretamente na porta 8181.  
**Não há SSL** — HTTP puro (rede interna apenas).

---

## 5. 🔑 Acessos, Credenciais & Variáveis de Ambiente

> ⚠️ Nunca commitar o `.env`. Está no `.gitignore`.

### Arquivo `.env` em produção: `/opt/portal-ti/.env`

```env
DB_NAME=linktree
DB_HOST=localhost
DB_PORT=5433
DB_USER=horasrh
DB_PASS=fbb2026
```

### Tabela de variáveis

| Variável | Descrição | Dev Local | Produção |
|:---|:---|:---|:---|
| `DB_NAME` | Nome do banco PostgreSQL | `linktree` (ou vazio para JSON) | `linktree` |
| `DB_HOST` | Host do PostgreSQL | `localhost` | `localhost` |
| `DB_PORT` | Porta do PostgreSQL | `5433` | `5433` ⚠️ não é 5432 |
| `DB_USER` | Usuário do banco | `horasrh` | `horasrh` |
| `DB_PASS` | Senha do banco | `fbb2026` | `fbb2026` |
| `PORT` | Porta HTTP do servidor | `8181` | `8181` |

### Acesso SSH
```bash
ssh root@10.10.1.168
```

### Acesso direto ao banco (via terminal no servidor)
```bash
psql -U horasrh -h localhost -p 5433 -d linktree
```

### Acesso via DBeaver (de fora do servidor)
- **Aba SSH:** Host `10.10.1.168`, porta `22`, usuário `root`
- **Aba Main:** Host `localhost`, porta `5433`, banco `linktree`, user `horasrh`, senha `fbb2026`

### Banco compartilhado HORAS-EXTRAS
O PostgreSQL na porta 5433 é compartilhado. O banco `horasrh` pertence ao projeto Django de Horas Extras (`/opt/horasrh`). Suas credenciais estão em `/opt/horasrh/.env`.

---

## 6. 🔄 Rotinas, Jobs & Integrações

- **Cron:** Nenhum
- **Filas:** Nenhuma
- **APIs externas:** Nenhuma
- **Autenticação:** Nenhuma — portal aberto na rede interna (sem login)
- **Backup do banco:** Não automatizado — fazer manualmente via `pg_dump` se necessário

```bash
# Backup manual
pg_dump -U horasrh -h localhost -p 5433 -d linktree > /tmp/linktree_backup_$(date +%Y%m%d).sql
```

---

## 7. 🚀 Fluxo de Deploy & Atualização

```bash
# 1. Conectar no servidor
ssh root@10.10.1.168

# 2. Entrar na pasta e puxar o código
cd /opt/portal-ti
git pull origin main

# 3. Reiniciar o serviço (não precisa instalar dependências — psycopg2 já está instalado)
systemctl restart portal-ti

# 4. Verificar se subiu corretamente
systemctl status portal-ti
journalctl -u portal-ti -n 15 --no-pager
```

### Logs
```bash
journalctl -u portal-ti -f          # tempo real
journalctl -u portal-ti -n 100      # últimas 100 linhas
```

### Alterar schema do banco (sem migration tool)
```bash
psql -U horasrh -h localhost -p 5433 -d linktree
# executar DDL manualmente
```

---

## 8. ⚠️ Regras de Ouro, Gotchas & Particularidades

### 🔴 Crítico
1. **PostgreSQL na porta 5433, não 5432.** O servidor roda com porta customizada. Todo cliente (DBeaver, psql, .env) deve usar `5433`.
2. **Banco `linktree` é separado do banco `horasrh`.** O projeto HORAS-EXTRAS usa o banco `horasrh`. O Portal TI usa o banco `linktree`. Ambos no mesmo PostgreSQL, mesmo usuário `horasrh`.
3. **Sem autenticação.** O portal não tem login. Qualquer pessoa na rede interna pode editar os links no modo edição. Não expor na internet.
4. **`server.py` inicia o PostgreSQL no startup.** `pg_init()` cria as tabelas se não existirem. Não precisa rodar migration separado.

### 🟡 Atenção
5. **`.env` é lido via loader próprio** (não python-dotenv). O loader usa `os.environ.setdefault` — variáveis já definidas no ambiente do sistema têm prioridade sobre o `.env`.
6. **Sem `DB_NAME` no `.env` → fallback para `data.json`.** Se `DB_NAME` estiver vazio ou ausente, o servidor usa arquivo JSON local. Comportamento intencional para dev sem banco.
7. **Migração automática `data.json → PostgreSQL`.** Na primeira execução com banco configurado, se existir `data.json` com dados e o banco estiver vazio, os dados são migrados automaticamente e o arquivo é renomeado para `data.json.migrated`.
8. **Drag-and-drop só funciona no modo edição.** O botão "Editar" no canto superior direito ativa o modo. Fora dele os handles de drag não aparecem.
9. **Ícones são chaves de string** armazenadas no campo `icon` da tabela `links` (ex: `'clock'`, `'monitor'`, `'camera'`). O JavaScript mapeia a chave para o SVG correspondente. Valores inválidos fazem fallback para o ícone `link`.
10. **Tema claro/escuro salvo em `localStorage`** do navegador, não no servidor. Cada usuário tem sua preferência independente.
11. **Fontes auto-hospedadas.** A pasta `/fonts/` deve sempre estar presente — o site não carrega fontes de CDN externo.
12. **Sem proxy reverso.** Se o Python cair, o site fica offline. O systemd faz restart automático (`Restart=always`).

### 🟢 Convenções
13. **IDs de seções e links** são gerados com `uid()` = `Date.now().toString(36) + random`. Únicos mas não UUIDs.
14. **Ordenação** é controlada pela coluna `position` (INT, zero-based) em ambas as tabelas.
15. **Commits** seguem o padrão `feat:`, `fix:`, `refactor:` no estilo Conventional Commits.

---

## 9. 🧩 Funcionalidades do Frontend (main.js)

| Funcionalidade | Detalhe |
|---|---|
| Render dinâmico | JS busca `GET /api/data` e renderiza seções + cards |
| Criar link | Modal com título, descrição, URL, status e picker de ícone |
| Editar link | Mesmo modal, pré-preenchido com dados do card |
| Excluir link | Modal de confirmação antes de deletar |
| Criar / renomear / excluir seção | Botões visíveis no modo edição |
| Drag-and-drop cards | Arrastar entre seções ou reordenar dentro da mesma |
| Drag-and-drop seções | Reordenar seções inteiras |
| Picker de ícones | 29 ícones SVG selecionáveis (relógio, câmera, servidor, etc.) |
| Modo claro/escuro | Botão sol/lua; salvo em `localStorage` |
| Status do link | `online` (verde), `amber` (amarelo), `offline` (cinza) |
| Links em nova aba | `target="_blank" rel="noopener"` em todos os cards |

---

## 10. 🗂️ Estrutura de Pastas

```
linktree-beef/                        ← raiz do repositório (local: LINKTREE-TI/)
│
├── index.html                        ← página principal; apenas o shell HTML — todo conteúdo é injetado pelo JS via /api/data
├── logo.png                          ← logotipo Better Group exibido no cabeçalho
├── server.py                         ← servidor HTTP Python: serve arquivos estáticos + endpoints GET/POST /api/data
├── requirements.txt                  ← única dependência externa: psycopg2-binary (driver PostgreSQL)
├── start.bat                         ← atalho Windows para iniciar o servidor (double-click ou terminal)
├── start.sh                          ← atalho Linux/Mac para iniciar o servidor
├── README_DEPLOY.txt                 ← instruções rápidas de deploy para o servidor Linux
├── PROJECT_CONTEXT.md                ← este documento
├── data.json                         ← persistência local (apenas dev/fallback; gitignored em prod)
├── .env                              ← variáveis de ambiente com credenciais (NUNCA commitado — gitignored)
├── .gitignore                        ← ignora .env, data.json, data.json.migrated, __pycache__
│
├── scripts/
│   └── main.js                       ← toda a lógica do frontend:
│                                         • fetchData() / saveData() — comunicação com a API
│                                         • renderSections() / cardHTML() — geração do HTML dos cards
│                                         • openAddModal() / handleAddSave() — CRUD de links
│                                         • buildIconPicker() — grid de 29 ícones SVG selecionáveis
│                                         • drag-and-drop de cards e seções (HTML5 DnD API)
│                                         • initTheme() / toggleTheme() — tema claro/escuro via localStorage
│                                         • SVG{} — objeto com todos os ícones inline (sem sprite externo)
│
├── styles/
│   ├── tokens.css                    ← variáveis CSS globais: paleta de cores dark/light, tipografia, border-radius, sombras
│   │                                     (aplicadas via data-theme="dark" / data-theme="light" no <html>)
│   ├── fonts.css                     ← declarações @font-face para Poppins auto-hospedada (aponta para /fonts/)
│   ├── base.css                      ← reset CSS, box-sizing, body, scroll, seleção de texto
│   ├── header.css                    ← layout e estilo do cabeçalho: logo, título, subtítulo da empresa
│   ├── sections.css                  ← cards de link, seções, drag handles, dots de status, botões de edição inline
│   ├── controls.css                  ← botões de ação fixos (Editar, toggle de tema), modal, icon picker, inputs do formulário
│   └── footer.css                    ← rodapé da página
│
└── fonts/
    ├── poppins-400.woff2             ← Poppins Regular (peso 400) — texto normal e descrições
    ├── poppins-500.woff2             ← Poppins Medium (peso 500) — labels e elementos de interface
    ├── poppins-600.woff2             ← Poppins SemiBold (peso 600) — títulos dos cards e seções
    └── poppins-700.woff2             ← Poppins Bold (peso 700) — nome da empresa no cabeçalho
```

> **Por que as fontes estão auto-hospedadas?**  
> O servidor Linux não tem acesso à internet — a rede interna da Better Beef é isolada. Fontes de CDN externo (Google Fonts, etc.) não carregariam. Por isso, os arquivos `.woff2` ficam no repositório e são servidos diretamente pelo `server.py` junto com os demais arquivos estáticos.
