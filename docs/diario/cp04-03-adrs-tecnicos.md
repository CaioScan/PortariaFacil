# CP04-03 — Propostas de decisões técnicas

Data: 10/12/2026. Caio aprovou o C2 e autorizou executar a próxima pendência, validar e entregar em commit separado, mostrando antes de continuar. Selecionada CP04-03: ADRs de WhatsApp, IA, banco e hospedagem.

## Executado

Preparados ADRs 0003–0006 no [índice de decisões](../adr/README.md), cada um com contexto/evidências, alternativas, proposta, consequências, status, responsáveis e critérios de aceite. Atualizado o [guia de arquitetura](../../architecture/README.md) com o aceite explícito do C2 e links às propostas. O índice de ADRs era um rascunho local não versionado; foi atualizado e incluído apenas por pertencer a esta tarefa, sem incluir outros rascunhos da issue.

O agente recomendou mensageria experimental separada, IA assistiva com fallback, preservação de PostgreSQL/chaves e variantes Node/Worker sem migração. Não selecionou modelo por configuração de nó, não tratou base legada como multi-tenant completa, não afirmou que PostgreSQL interno do n8n é o banco de negócio e não confundiu CI/build com deploy automatizado. Propostas continuam aguardando revisão; preparação não simula decisão do POD.

## Validação e limites

Conferidos código de conexão local/hospedada, repositório nativo e seu vínculo singleton, fluxo de build e configuração CI, além de Canvas, C2 e estudos já versionados. Consultadas fontes oficiais de Neon, Meta, n8n e documentação do projeto WAHA; não foram cotados preços, benchmarks ou garantias de disponibilidade. Fontes e data estão nos ADRs pertinentes.

Verificados estrutura dos quatro ADRs, estados propostos e ausência de padrões de credenciais nos documentos novos. `npx --yes likec4@1.61.1 validate architecture --max-warnings 0` aprovou os dois arquivos sem erros ou avisos; suas fontes não foram alteradas. Conferidos links locais contra conteúdo versionado/incluído neste commit e escopo exclusivo de sete arquivos. Não foram necessárias migrações ou testes de aplicação para validar estes documentos.

Não foram acessados banco, dados reais, segredos, contas de provedores ou configurações do hosting. Não houve chamada de IA, envio de WhatsApp, execução Docker, rotação, instalação, alteração de runtime, push, PR, merge, tag ou deploy. O aceite de C2 veio de Caio nesta conversa, não de outros integrantes ou do professor.

## Entrega

Commit local exclusivo com quatro ADRs, índice, guia e diário. CP04-03 documentalmente preparada, mas dependente de aceite; escolha de modelo, comprovação de isolamento ampliado, segurança operacional e release continuam condicionadas às evidências. Aguardar revisão de Caio antes de outra pendência; não iniciar walking skeleton implicitamente.
