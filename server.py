#!/usr/bin/env python3
"""
Portal TI · Better Group
Servidor: arquivos estáticos + persistência em PostgreSQL (schema linkthree).
Fallback automático para data.json se o banco não estiver configurado.

Endpoints:
  GET  /api/data  → retorna os dados
  POST /api/data  → salva os dados

Configuração (variáveis de ambiente ou arquivo .env):
  DB_NAME   nome do banco      (default: horasrh)
  DB_HOST   host do postgres   (default: localhost)
  DB_PORT   porta              (default: 5432)
  DB_USER   usuário            (default: postgres)
  DB_PASS   senha              (default: vazio)
  PORT      porta HTTP         (default: 8181)
"""
import json, os, socket
from http.server import HTTPServer, SimpleHTTPRequestHandler

# ── .env loader simples ──────────────────────────────────────────
def _load_dotenv(path):
    if not os.path.exists(path):
        return
    with open(path, encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                os.environ.setdefault(k.strip(), v.strip())

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
_load_dotenv(os.path.join(BASE_DIR, '.env'))

PORT      = int(os.environ.get('PORT', 8181))
DATA_FILE = os.path.join(BASE_DIR, 'data.json')

# ── Configuração PostgreSQL ──────────────────────────────────────
DB_NAME = os.environ.get('DB_NAME', '')   # vazio = usar JSON
DB_HOST = os.environ.get('DB_HOST', 'localhost')
DB_PORT = int(os.environ.get('DB_PORT', 5432))
DB_USER = os.environ.get('DB_USER', 'postgres')
DB_PASS = os.environ.get('DB_PASS', '')

USE_PG = bool(DB_NAME)   # True se DB_NAME estiver definido

# ── PostgreSQL helpers ───────────────────────────────────────────
def _pg_conn():
    import psycopg2
    return psycopg2.connect(
        host=DB_HOST, port=DB_PORT,
        dbname=DB_NAME, user=DB_USER, password=DB_PASS
    )

def pg_init():
    """Cria schema e tabelas se não existirem."""
    with _pg_conn() as conn:
        with conn.cursor() as cur:
            cur.execute("""
                CREATE SCHEMA IF NOT EXISTS linkthree;

                CREATE TABLE IF NOT EXISTS linkthree.sections (
                    id       TEXT PRIMARY KEY,
                    label    TEXT NOT NULL,
                    position INT  NOT NULL DEFAULT 0
                );

                CREATE TABLE IF NOT EXISTS linkthree.links (
                    id          TEXT PRIMARY KEY,
                    section_id  TEXT NOT NULL
                                    REFERENCES linkthree.sections(id)
                                    ON DELETE CASCADE,
                    icon        TEXT NOT NULL DEFAULT 'link',
                    title       TEXT NOT NULL,
                    description TEXT NOT NULL DEFAULT '',
                    url         TEXT NOT NULL DEFAULT '#',
                    status      TEXT NOT NULL DEFAULT 'online',
                    position    INT  NOT NULL DEFAULT 0
                );
            """)
        conn.commit()
    print('[Portal TI] PostgreSQL: schema linkthree OK.')

def pg_load():
    """Lê banco e retorna dict no formato da API."""
    with _pg_conn() as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, label FROM linkthree.sections ORDER BY position, id"
            )
            sections = []
            for sec_id, label in cur.fetchall():
                conn.cursor().close()
                cur2 = conn.cursor()
                cur2.execute(
                    """SELECT id, icon, title, description, url, status
                       FROM linkthree.links
                       WHERE section_id = %s
                       ORDER BY position, id""",
                    (sec_id,)
                )
                links = [
                    {'id': r[0], 'icon': r[1], 'title': r[2],
                     'desc': r[3], 'url': r[4], 'status': r[5]}
                    for r in cur2.fetchall()
                ]
                sections.append({'id': sec_id, 'label': label, 'links': links})
    return {'sections': sections}

def pg_save(data):
    """Salva dict no banco (upsert completo)."""
    sections     = data.get('sections', [])
    all_sec_ids  = [s['id'] for s in sections]
    all_link_ids = [l['id'] for s in sections for l in s.get('links', [])]

    with _pg_conn() as conn:
        with conn.cursor() as cur:
            # Upsert seções
            for pos, sec in enumerate(sections):
                cur.execute("""
                    INSERT INTO linkthree.sections(id, label, position)
                    VALUES (%s, %s, %s)
                    ON CONFLICT(id) DO UPDATE
                        SET label=EXCLUDED.label, position=EXCLUDED.position
                """, (sec['id'], sec['label'], pos))

            # Remove seções excluídas (cascade apaga os links)
            if all_sec_ids:
                cur.execute(
                    "DELETE FROM linkthree.sections WHERE id NOT IN %s",
                    (tuple(all_sec_ids),)
                )
            else:
                cur.execute("DELETE FROM linkthree.sections")

            # Upsert links
            for pos_s, sec in enumerate(sections):
                for pos_l, link in enumerate(sec.get('links', [])):
                    cur.execute("""
                        INSERT INTO linkthree.links
                            (id, section_id, icon, title, description, url, status, position)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                        ON CONFLICT(id) DO UPDATE SET
                            section_id  = EXCLUDED.section_id,
                            icon        = EXCLUDED.icon,
                            title       = EXCLUDED.title,
                            description = EXCLUDED.description,
                            url         = EXCLUDED.url,
                            status      = EXCLUDED.status,
                            position    = EXCLUDED.position
                    """, (
                        link['id'], sec['id'],
                        link.get('icon', 'link'),
                        link.get('title', ''),
                        link.get('desc', ''),
                        link.get('url', '#'),
                        link.get('status', 'online'),
                        pos_l
                    ))

            # Remove links excluídos
            if all_link_ids:
                cur.execute(
                    "DELETE FROM linkthree.links WHERE id NOT IN %s",
                    (tuple(all_link_ids),)
                )
            else:
                cur.execute("DELETE FROM linkthree.links")

        conn.commit()

def pg_migrate_json():
    """Se data.json existir e o banco estiver vazio, migra os dados."""
    if not os.path.exists(DATA_FILE):
        return
    try:
        with _pg_conn() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT COUNT(*) FROM linkthree.sections")
                count = cur.fetchone()[0]
        if count > 0:
            print('[Portal TI] Banco já tem dados; data.json ignorado.')
            return
        with open(DATA_FILE, encoding='utf-8') as f:
            data = json.load(f)
        if data.get('sections'):
            pg_save(data)
            migrated = DATA_FILE + '.migrated'
            os.rename(DATA_FILE, migrated)
            print(f'[Portal TI] data.json migrado para PostgreSQL → {migrated}')
    except Exception as exc:
        print(f'[Portal TI] Aviso: migração do data.json falhou: {exc}')

# ── JSON helpers (fallback) ──────────────────────────────────────
def json_load():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, encoding='utf-8') as f:
            return f.read().encode('utf-8')
    return b'{}'

def json_save(payload):
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

# ── HTTP handler ─────────────────────────────────────────────────
class PortalHandler(SimpleHTTPRequestHandler):

    def do_GET(self):
        if self.path == '/api/data':
            self._serve_data()
        else:
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/data':
            length  = int(self.headers.get('Content-Length', 0))
            raw     = self.rfile.read(length)
            try:
                payload = json.loads(raw)
                if USE_PG:
                    pg_save(payload)
                else:
                    json_save(payload)
                self._json(200, {'ok': True})
            except Exception as exc:
                self._json(400, {'error': str(exc)})
        else:
            self.send_error(404)

    def do_OPTIONS(self):
        self.send_response(200)
        self._cors()
        self.end_headers()

    def _serve_data(self):
        try:
            if USE_PG:
                data = pg_load()
                body = json.dumps(data, ensure_ascii=False).encode('utf-8')
            else:
                body = json_load()
        except Exception as exc:
            print(f'[Portal TI] Erro ao ler dados: {exc}')
            body = b'{}'
        self.send_response(200)
        self.send_header('Content-Type',   'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    def _json(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type',   'application/json')
        self.send_header('Content-Length', str(len(body)))
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    def _cors(self):
        self.send_header('Access-Control-Allow-Origin',  '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def log_message(self, fmt, *args):
        print(f'[Portal TI] {self.address_string()} — {fmt % args}', flush=True)


def local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '127.0.0.1'


if __name__ == '__main__':
    os.chdir(BASE_DIR)

    if USE_PG:
        print(f'[Portal TI] PostgreSQL: {DB_USER}@{DB_HOST}:{DB_PORT}/{DB_NAME}')
        try:
            pg_init()
            pg_migrate_json()
        except Exception as exc:
            print(f'[Portal TI] ERRO PostgreSQL: {exc}')
            print('[Portal TI] Verifique as variáveis DB_* ou o arquivo .env')
            raise SystemExit(1)
    else:
        print('[Portal TI] Modo JSON (data.json) — defina DB_NAME para usar PostgreSQL.')

    ip    = local_ip()
    httpd = HTTPServer(('0.0.0.0', PORT), PortalHandler)
    print(f'Portal TI rodando em:')
    print(f'  Local  -> http://localhost:{PORT}')
    print(f'  Rede   -> http://{ip}:{PORT}')
    print('Ctrl+C para encerrar\n')
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nServidor encerrado.')
