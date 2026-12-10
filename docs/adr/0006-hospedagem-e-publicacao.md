# ADR 0006 — Hospedagem, variantes local/Worker e publicação

- Data: 10/12/2026. Tarefa: CP04-03 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsável pelo registro: Caio, com apoio do agente; revisão operacional futura por Aldenir.
- **Status: aceito por Caio, Tech Lead, em 10/12/2026.** Evidência nesta conversa: "Aprovo os ADRs técnicos." Não atribuir aceite aos demais integrantes ou ao professor. Não autoriza push, deploy, abertura de acesso ou contratação.

## Contexto e evidências

O [C2](../../architecture/containers.c4), aprovado por Caio nesta conversa, mostra duas variantes do painel: [Node local](../../web/server.mjs) e [Worker do snapshot GPT Sites](../../hosting/gpt-sites/worker/index.mjs). A [documentação hospedada](../../hosting/gpt-sites/README.md) distingue o GitHub do repositório gerenciado pelo Sites: push não publica automaticamente o site.

O [CI versionado](../../.github/workflows/ci.yml) executa verificações, testes e builds; não há nessa configuração etapa de publicação do site. Sua existência não comprova execução verde no commit desta entrega. O snapshot pode divergir da fonte efetivamente publicada; nem o C2 nem a URL existente comprovam paridade atual ou disponibilidade.

## Alternativas

| Opção | Benefício | Limite/custo |
| --- | --- | --- |
| Node local para desenvolvimento e demonstração | Reaproveita servidor existente e facilita testes | Não oferece acesso público só por estar executando no computador |
| Preservar adaptação Worker no GPT Sites | Reaproveita publicação anterior e arquitetura de assets/API | Exige conferir fonte gerenciada, segredos, compatibilidade e limites; Docker não executa nessa variante |
| Migrar painel e automação para servidor externo | Pode permitir topologia própria com processos persistentes | Nova infraestrutura, operação, segurança, custos e migração; não aprovada nesta tarefa |

## Decisão proposta

Manter Node para trabalho local e preservar a variante Worker como candidata à demonstração online do painel, sem trocar hospedagem nesta etapa. São alternativas de execução do mesmo produto, não dois backends que precisam chamar um ao outro. Nenhuma seta Worker → localhost deve ser implementada como atalho.

Tratar n8n/WAHA e dependências como ambiente separado. Integração remota só após ADR/contrato aprovados e servidor seguro acessível ao ambiente publicado. Manter a operação de cadastro/recebimento/retirada independente da automação, conforme [ADR 0003](0003-canal-whatsapp.md).

## Consequências e controles

- Exige comparar e sincronizar mudanças entre fonte GitHub, snapshot e fonte gerenciada do Sites antes de publicar; builds distintos podem divergir. Registrar o SHA/artefato e versão real do deploy.
- Preservar autenticação de aplicação, permissões, cookies seguros no HTTPS, CSRF e headers. Configuração de público/privado do hosting é independente do login de operador; conferir estado efetivo, sem inferi-lo do README histórico.
- Variáveis privadas por ambiente; nenhum segredo no bundle de assets. Worker não deve executar migração/seed nem depender de volumes Docker ou sessão WAHA local.
- Build local, teste unitário, integração com banco, eval e smoke online são evidências distintas. Teste ignorado por falta de configuração não conta como integração aprovada.
- Reversão requer versão anterior conhecida e conferência de compatibilidade do banco; não prometer rollback comprovado sem executá-lo em ambiente apropriado.

## Critérios para aceite e publicação futura

Definir jornada pequena com POD; selecionar commit revisado; comprovar CI no mesmo commit; comparar snapshot/fonte gerenciada; validar pacote sem segredos; confirmar segredos no runtime; publicar somente quando autorizado. Depois, registrar versão e smoke de login, sessão, permissão, operação da jornada e logout, com dados sintéticos autorizados. O painel online não prova WhatsApp/IA ponta a ponta.

Nenhuma dessas etapas de release ocorreu nesta entrega. O walking skeleton, deploy automatizado/CI e sua validação permanecem tarefas próprias; este ADR não cria workflow de deploy nem tag.

## Fontes e limites

Fontes locais: [guia hospedado](../../hosting/gpt-sites/README.md), [build do Worker](../../hosting/gpt-sites/scripts/build.mjs), [conexão hospedada](../../hosting/gpt-sites/src/db.mjs) e [CI](../../.github/workflows/ci.yml). Referência externa consultada em 10/12/2026: [driver Neon serverless](https://neon.com/docs/serverless/serverless-driver). Não foram acessados painel do hosting, segredos ou configuração de público/privado nesta tarefa.
