# CP04-05 — Swagger e central de testes no snapshot de homologação

Data: 10/12/2026. Caio solicitou reunir as diferenças do site existente, validar o build e o CI em uma PR e mostrar o resultado antes de merge ou publicação.

- Base GitHub: `3438f446129233006cbe2ab3f88d9e3ccf8e8532`. Fonte consultada: versão 3 da homologação, commit gerenciado `2e287ee1f3befb0de8d9312a49a64410bde493de`.
- Recuperados Swagger, OpenAPI, central de testes, assets e downloads compatíveis. O modelo de ambiente só tem valores vazios. Não foram versionados assets gerados, credenciais ou dados de sessão.
- A central distingue a referência histórica do pacote n8n da versão do Worker em execução. O roteiro usa registros sintéticos sem autorização de avisos. Não houve mudança de domínio, público, banco, fluxo WhatsApp ou execução do Docker.
- Instalação pelo lockfile, checagem e build locais aprovados. Oito testes passaram, incluindo a validação OpenAPI, as comportas de mutação do Swagger, rotas estáticas do Worker empacotado e o conteúdo dos downloads, sem acesso a PostgreSQL. O CI executa a mesma suíte após o build.

Este resultado prepara a publicação, mas ainda não prova o funcionamento da nova versão no ambiente hospedado. Após revisar a PR e autorizar a publicação, registrar o SHA GitHub integrado, o SHA da fonte gerenciada, a versão/deploy retornados e o novo teste com dados sintéticos. Não confundir o manifesto histórico do pacote n8n com essa evidência.
