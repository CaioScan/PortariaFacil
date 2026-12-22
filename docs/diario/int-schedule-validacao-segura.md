# Schedule n8n — recorte seguro de a4ba34b

Data: 11/12/2026. Caio autorizou uma PR a partir da main limpa, sem desativar a autenticação do WAHA. Base: `154ffea480df51531fcaf046add205ee540492d0`; referência: [commit de Aldenir](https://github.com/CaioScan/PortariaFacil/commit/a4ba34b42e56e10aa76dbe98adf533378988baf5).

Foi reaproveitada a exigência de legibilidade booleana da validação de etiqueta, adaptada ao grafo existente. A consolidação só aceita o literal `true`; uma resposta posterior da IA não pode suprir esse sinal. O IF de saída usa um valor booleano estrito e conserva as saídas de preparação e reprovação da main.

O commit divergente não foi mesclado nem importado. Não entraram a remoção da autenticação e do Header Auth de mídia, a ativação do workflow, troca de modelos, novos envios ou alterações de rotas e SQL. `docker-compose.yml`, `.env.example` e o grafo de conexões não foram alterados.

Os testes locais do schedule aprovaram os cinco casos determinísticos, incluindo a validação e as proteções do WAHA; a integração PostgreSQL não foi configurada. Na suíte local ampla, os cinco testes de servidor do protótipo não conseguiram se conectar ao loopback (`EACCES` do sandbox). O CI da PR registra o resultado independente da suíte completa. Nenhum serviço foi ativado, nenhuma mensagem foi enviada e nenhum banco real foi acessado.
