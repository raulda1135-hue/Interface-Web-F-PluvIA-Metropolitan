# src/lib/multiplayer

Sala de operação do Mapa de Alertas: um P2P híbrido por WebRTC.

| Arquivo | Papel |
| --- | --- |
| `p2p.ts` | Conexão entre os navegadores: sinalização por `/api/rtc`, STUN do Google e da Cloudflare e dois canais de dados por par (`state`, rápido e sem retransmissão, usado no ping; `reliable`, ordenado e confiável, usado na visão do mapa) |
| `use-sala-operacao.ts` | Hook da sala: envia a visão do mapa na hora em que muda e a cada 5 s, e valida com zod as visões recebidas |
| `index.ts` | Exportações |

O servidor só apresenta os pares; a visão do mapa vai direto entre os navegadores. Não há servidor TURN, então redes muito restritivas podem impedir a conexão direta.
