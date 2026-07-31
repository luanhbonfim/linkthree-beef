========================================================
  Portal TI · Better Group — Guia de Implantação
========================================================

MODO RÁPIDO (qualquer SO)
--------------------------
  python3 server.py          # Linux / Mac
  python  server.py          # Windows

O terminal exibe o IP da rede interna e a porta.
Os dados ficam salvos em data.json (mesmo diretório).


══════════════════════════════════════════════════════
  LINUX  (recomendado — systemd)
══════════════════════════════════════════════════════

1. Copie a pasta para o servidor, ex:
      /opt/portal-ti/

2. Crie o arquivo de serviço:
      sudo nano /etc/systemd/system/portal-ti.service

   Cole o conteúdo abaixo (ajuste o caminho e usuário):

   --------------------------------------------------
   [Unit]
   Description=Portal TI Better Group
   After=network.target

   [Service]
   Type=simple
   User=ubuntu
   WorkingDirectory=/opt/portal-ti
   ExecStart=/usr/bin/python3 /opt/portal-ti/server.py
   Restart=always
   RestartSec=5

   [Install]
   WantedBy=multi-user.target
   --------------------------------------------------

3. Ative e inicie:
      sudo systemctl daemon-reload
      sudo systemctl enable portal-ti
      sudo systemctl start portal-ti

4. Verifique:
      sudo systemctl status portal-ti

5. Ver logs:
      journalctl -u portal-ti -f

6. Libere a porta no firewall:
      sudo ufw allow 8181


══════════════════════════════════════════════════════
  WINDOWS  (NSSM)
══════════════════════════════════════════════════════

1. Baixe NSSM: https://nssm.cc/download
   Extraia nssm.exe para C:\Tools\

2. Prompt como Administrador:
      C:\Tools\nssm.exe install PortalTI

3. Na janela:
   - Path:        C:\Python3XX\python.exe
   - Startup dir: C:\...\LINKTREE-TI
   - Arguments:   server.py

4. Instale e inicie:
      net start PortalTI

5. Libere no firewall:
      netsh advfirewall firewall add rule name="Portal TI" ^
        dir=in action=allow protocol=TCP localport=8181


══════════════════════════════════════════════════════
  ESTRUTURA DE ARQUIVOS
══════════════════════════════════════════════════════
LINKTREE-TI/
├── index.html          ← página principal
├── server.py           ← servidor HTTP + API
├── data.json           ← criado automaticamente (1ª execução)
├── start.sh            ← atalho Linux
├── start.bat           ← atalho Windows
├── logo.png
├── fonts/
├── styles/
└── scripts/
    └── main.js


ACESSO NA REDE INTERNA
-----------------------
Compartilhe:  http://<IP-do-servidor>:8181

Todos na rede veem os mesmos links.
Edições feitas pelo modo "Editar" persistem para todos.
