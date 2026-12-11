# Portaria Fácil no GPT Sites

Fonte sanitizada da versão publicada em https://portaria-facil-gestao.scannn.chatgpt.site. O repositório de fonte gerenciado pelo Sites é separado deste GitHub; um push no GitHub não publica automaticamente uma nova versão do Site. Para atualizar o Site, use seu project_id existente no manifest e o fluxo de publicação do Sites.

Após `npm ci`, execute `npm run check && npm run build && npm test`. Os testes conferem o Worker empacotado sem credenciais de banco. O arquivo `worker/assets.generated.mjs` é gerado pelo build e não precisa ser editado nem versionado nesta cópia.

Adaptação do painel existente: interface Positivus, login, PostgreSQL Neon, moradores, síndicos, encomendas, chamados e importação CSV/XLSX.

A audiência é configurada no GPT Sites e deve ser preservada ao atualizar a homologação. O login de operador continua obrigatório para operações protegidas do painel. A credencial do banco é um segredo do runtime, nunca um arquivo de código ou asset.

As tabelas existentes public.moradores, public.responsaveis, public.encomendas e public.chamados continuam como fonte dos registros. O schema portaria_facil preserva sessões, permissões e campos complementares. Nenhuma migração ou seed é executada pelo Worker publicado.

Build: npm run build. O artefato é um Worker ES module em dist/server/index.js. Usa o driver Neon serverless com HTTP/WebSocket para preservar transações sem conexões TCP do Node. Imports de Excel são lidos dentro dos limites do Worker; permanecem limitados a 2 MB e 500 linhas, com prévia e confirmação.

Variáveis de runtime: DATABASE_URL (segredo), DATABASE_SCHEMA e DATA_SCHEMA. Não configure credenciais no manifest, fonte ou frontend.

WhatsApp e IA não são disparados automaticamente por este painel. Alterações nesta versão hospedada devem preservar as regras operacionais e os testes do projeto original.

## Swagger, central de testes e rastreabilidade

- `/swagger` utiliza assets locais e o contrato de `/openapi.json`. Operações da API continuam sujeitas às mesmas regras do painel; mutações pela interface Swagger pedem confirmação e usam CSRF da sessão quando necessário.
- `/testes` disponibiliza roteiro e conferência de sessão/conexão sem gravação. Para testar fluxos que gravam, use somente dados sintéticos no ambiente de homologação.
- `/downloads/` publica apenas os arquivos listados no Worker, incluindo um modelo de configuração com valores vazios e o fluxo n8n sanitizado e inativo. Esses downloads não ativam a integração. `/downloads/version.json` descreve o pacote histórico da PR #8, não a versão do Worker em execução.
- A origem das páginas e dos downloads é a versão 3 da homologação (fonte gerenciada `2e287ee1f3befb0de8d9312a49a64410bde493de`). A sincronização deste código no GitHub não é publicação.
- Para uma publicação autorizada, use o commit integrado e aprovado, construa a partir dele, preserve audiência e segredos de homologação e registre a cadeia SHA GitHub → SHA gerenciado → versão publicada, acompanhada da execução CI e do novo teste online com dados sintéticos.
