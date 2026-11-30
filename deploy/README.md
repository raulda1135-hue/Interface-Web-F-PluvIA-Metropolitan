# deploy

Implantação numa VM Ubuntu da Oracle Cloud (Always Free), com Postgres, Caddy (HTTPS automático) e `systemd`.

| Arquivo | Para quê |
| --- | --- |
| `instalar.sh` | Roda uma vez: instala Node 22, Postgres e Caddy, abre as portas 80 e 443 no iptables, cria swap se faltar memória, gera o `.env` com senhas novas, instala o serviço e faz a primeira compilação. Uso: `bash deploy/instalar.sh SEU-SUBDOMINIO.duckdns.org` |
| `atualizar.sh` | Depois de qualquer mudança no código ou no `.env`: instala dependências, compila, aplica migrações e reinicia. Uso: `bash deploy/atualizar.sh` |
| `fpluvia.service` | Modelo do serviço `systemd`, preenchido pelo instalador |
| `Caddyfile` | Modelo do Caddy (HTTPS e repasse para a porta 3000), preenchido pelo instalador |

Antes de instalar: abrir as portas 80 e 443 na Security List da Oracle e apontar o subdomínio DuckDNS para o IP da VM. Depois da instalação, preencher `ADMIN_EMAIL`, `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` no `.env` e rodar `atualizar.sh`. O `.env` gerado nunca deve ir para o repositório.
