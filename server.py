#!/usr/bin/env python3
"""
Portal TI · Better Group
Servidor interno: arquivos estáticos + persistência via data.json

Endpoints:
  GET  /api/data  → retorna data.json (ou {} se não existir ainda)
  POST /api/data  → salva o JSON recebido em data.json

Uso:
  python server.py
  (ou como serviço Windows via NSSM — veja README_DEPLOY.txt)
"""
import json
import os
import socket
from http.server import HTTPServer, SimpleHTTPRequestHandler

PORT      = 8181
BASE_DIR  = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, 'data.json')


def local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '127.0.0.1'


class PortalHandler(SimpleHTTPRequestHandler):

    # ── GET ──────────────────────────────────────────────────────
    def do_GET(self):
        if self.path == '/api/data':
            self._serve_data()
        else:
            super().do_GET()

    # ── POST ─────────────────────────────────────────────────────
    def do_POST(self):
        if self.path == '/api/data':
            length = int(self.headers.get('Content-Length', 0))
            raw    = self.rfile.read(length)
            try:
                payload = json.loads(raw)
                with open(DATA_FILE, 'w', encoding='utf-8') as f:
                    json.dump(payload, f, ensure_ascii=False, indent=2)
                self._json(200, {'ok': True})
            except Exception as exc:
                self._json(400, {'error': str(exc)})
        else:
            self.send_error(404)

    # ── OPTIONS (preflight CORS) ──────────────────────────────────
    def do_OPTIONS(self):
        self.send_response(200)
        self._cors_headers()
        self.end_headers()

    # ── Helpers ──────────────────────────────────────────────────
    def _serve_data(self):
        if os.path.exists(DATA_FILE):
            with open(DATA_FILE, 'r', encoding='utf-8') as f:
                body = f.read().encode('utf-8')
        else:
            body = b'{}'                          # primeiro acesso: JS salva os defaults

        self.send_response(200)
        self.send_header('Content-Type',   'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self._cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def _json(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type',   'application/json')
        self.send_header('Content-Length', str(len(body)))
        self._cors_headers()
        self.end_headers()
        self.wfile.write(body)

    def _cors_headers(self):
        self.send_header('Access-Control-Allow-Origin',  '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def log_message(self, fmt, *args):
        print(f'[Portal TI] {self.address_string()} — {fmt % args}', flush=True)


if __name__ == '__main__':
    os.chdir(BASE_DIR)
    ip   = local_ip()
    httpd = HTTPServer(('0.0.0.0', PORT), PortalHandler)
    print(f'Portal TI rodando em:')
    print(f'  Local  → http://localhost:{PORT}')
    print(f'  Rede   → http://{ip}:{PORT}')
    print('Ctrl+C para encerrar\n')
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nServidor encerrado.')
