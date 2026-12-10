# CP04-05 — Validação local do walking skeleton

Data: 10/12/2026. Caio aprovou o [recorte](../specs/walking-skeleton-v0.md) e pediu executar com dados de teste, entregar em commit separado e apresentar antes de publicar ou continuar.

## Executado

Estendido o [teste de integração existente](../../web/tests/integration.test.mjs), sem alterações no runtime do painel. A validação usou um cluster temporário PostgreSQL 17, iniciado exclusivamente em loopback, com autenticação SCRAM, TLS e certificado efêmero confiado só no processo Node de teste. O teste criou e removeu seu schema isolado com fixtures sintéticas. O cluster foi encerrado após a execução. Nenhum `.env` do projeto, Neon, cadastro real ou integração externa foi acessado.

## Evidências observadas

| Critério | Resultado local |
| --- | --- |
| WS01 | Login e sessão retornaram 200; identidade do operador e presença de CSRF conferidas |
| WS02 | Operador consultou moradores; criação retornou 201 e estado pendente |
| WS03 | Nova sessão consultou a API e reencontrou o mesmo ID, protocolo e unidade; persistência verificada, sem simular clique ou reload no navegador |
| WS04 | Descrição vazia retornou 400; unidade de morador inexistente retornou 404; nenhuma encomenda adicional apareceu |
| WS05 | CSRF vazio e incorreto retornaram 403; a lista permaneceu com a mesma encomenda |
| WS06 | Logout retornou 200; sessão e lista protegida passaram a responder 401 |

`node --test web/tests/*.test.mjs`: **18 aprovados, zero falhas e zero ignorados**. `npm run web:check` e `npm run web:build` também passaram. O teste exercitou HTTP e PostgreSQL reais na variante Node local; o build empacota o frontend, mas não comprova interação no navegador. Os casos de retirada, importação e chamados rodaram por já fazerem parte da suíte, sem ampliar o escopo aprovado do skeleton.

## Limites da entrega

Sem push, CI remoto, publicação, smoke no Worker ou teste de usabilidade. A CP04-05 online permanece pendente de revisão independente, execução verde vinculada ao commit/artefato e ambiente hospedado de teste autorizado. Não publicar nem prosseguir antes de apresentar este resultado a Caio.
