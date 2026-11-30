# src/routes

Cada arquivo é uma página; o nome do arquivo é o endereço (`admin.db.tsx` → `/admin/db`). As páginas só montam a tela: o conteúdo fica em `src/components/` e as regras em `src/lib/`.

| Arquivo | Página | Quem acessa |
| --- | --- | --- |
| `__root.tsx` | Moldura de todas as páginas; manda para `/login` quem não tem sessão, exceto nas páginas públicas | Todos |
| `index.tsx`, `login.tsx` | Tela de entrada: e-mail e senha ou Google | Público |
| `privacidade.tsx`, `termos.tsx` | Política de Privacidade e Termos de Serviço | Público |
| `inicio.tsx` | Início | Logado |
| `mapa.tsx` | Mapa de Alertas, com a sala de operação P2P | Logado (sala: operador, pesquisador, administrador) |
| `previsoes.tsx` | Previsões por município e método | Logado |
| `alertas.tsx` | Alertas: emitir, editar e encerrar | Logado (emitir: operador ou administrador) |
| `dados.tsx` | Dados e gráficos | Logado |
| `modelo.tsx` | Modelo de IA (VQGAN + Transformer) | Logado |
| `f-pluvia-vq.tsx` | F-PluvIA-VQ, outros modelos e F1 na RMF | Logado |
| `vistas-explodidas.tsx` | Vistas explodidas da arquitetura do modelo | Logado |
| `base.tsx` | Base de dados: esquema e informações | Logado |
| `configuracoes.tsx` | Configurações e regras de limiar | Logado (regras: administrador) |
| `perfil.tsx` | Meu perfil | Logado |
| `usuarios.tsx`, `perfil-usuario.$userId.tsx` | Gerenciar usuários e o perfil de cada um | Administrador |
| `admin.db.tsx` | Inspeção do banco de dados | Administrador |
| `admin.logs.tsx` | Logs de alertas emitidos | Administrador |
| `api/` | Rotas de API (sem página) | Ver `api/README.md` |

As permissões são conferidas de novo no servidor, em cada função; esconder um botão na tela é só conveniência.
