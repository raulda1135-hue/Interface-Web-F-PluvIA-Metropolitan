# scripts/importacao

Scripts que transformaram os resultados do notebook em migrações SQL e conferiram o que foi carregado.

| Arquivo | Para quê |
| --- | --- |
| `gerar_0006_dados_referencia.py` | Gera a migração 0006 (municípios, métodos, regra do artigo) |
| `gerar_0008_previsoes_destaques.py` | Gera a migração 0008 a partir dos CSVs exportados pelo notebook |
| `georreferenciar_imagem_rmf.py`, `gerar_entorno_mapa.py` | Preparam a imagem de satélite e o contorno do mapa da RMF |
| `validar_0007.mjs`, `validar_0008.mjs`, `validar_0009.mjs` | Conferem as migrações num banco de teste |
| `validar_alertas.mjs`, `validar_regras.mjs` | Conferem os CRUDs de alertas e de regras |
