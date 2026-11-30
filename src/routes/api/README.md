# src/routes/api

Rotas de API, chamadas pelo navegador.

| Arquivo | Para quê |
| --- | --- |
| `auth/` | Encaminha `/api/auth/*` para o Better Auth: login, cadastro, sessão, saída e o retorno do Google (`/api/auth/callback/google`) |
| `rtc.ts` | Servidor de sinalização da sala de operação P2P: confere sessão e papel, guarda quem está na sala e repassa oferta, resposta e candidatos ICE. Guarda tudo em memória, o que serve para um servidor só |
