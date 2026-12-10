# ADR 0005 — PostgreSQL, dados existentes e limite de isolamento

- Data: 10/12/2026. Tarefa: CP04-03 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsável pelo registro: Caio, com apoio do agente; conferência operacional futura por Aldenir e validação da origem/uso dos dados com Renildo/POD.
- **Status: aceito por Caio, Tech Lead, em 10/12/2026.** Evidência nesta conversa: "Aprovo os ADRs técnicos." Não atribuir aceite aos demais integrantes ou ao professor. Sem migração, seed, consulta ou alteração de banco nesta entrega.

## Contexto e evidências

O painel já usa PostgreSQL Neon: [conexão local](../../web/db.mjs), [repositório nativo](../../web/native.mjs) e [driver hospedado](../../hosting/gpt-sites/src/db.mjs). As tabelas legadas de negócio são fonte de dados; `moradores` usa chave composta bloco/andar/apartamento e WhatsApp único. O schema auxiliar contém sessões, operadores, unidades e controles.

`native_binding` associa a base nativa a um condomínio por vínculo singleton; registros legados não possuem automaticamente `condominium_id` como parte da chave. Ter identificador de condomínio em tabelas auxiliares não demonstra multi-tenancy irrestrita na base legada. O alvo do banco de negócio do n8n também não foi comprovado; seu PostgreSQL interno guarda metadados da ferramenta, conforme [C2](../../architecture/README.md).

## Alternativas

| Opção | Benefício | Limite/custo |
| --- | --- | --- |
| Preservar PostgreSQL/Neon e adaptar tabelas existentes | Reaproveita integração e histórico, reduz mudança imediata | Mantém restrições da chave e exige vínculo/isolamento explícitos |
| Migrar todas as tabelas para modelo multi-condomínio | Permite redesenhar chaves e autorização de ponta a ponta | Exige plano de migração, backup, testes de colisão, reconciliação e aprovação |
| Novo banco ou arquivos locais para substituir os cadastros | Pode simplificar uma demo isolada | Criaria fonte paralela, reconciliação e risco de perder coerência com dados existentes |

## Decisão proposta

Manter PostgreSQL/Neon como persistência do painel e conservar as chaves e dados existentes sem migração silenciosa. Usar o vínculo nativo para um condomínio por base legada configurada; **não vender a instalação atual como isolamento multi-condomínio completo**. Uma futura arquitetura multi-tenant requer outro aceite e testes próprios.

Para demonstração/avaliação, usar ambiente isolado e dados sintéticos. O [ADR de origem](0001-origem-e-reaproveitamento.md) continua condicionando uso de dados reais à autorização adequada; existência prévia não é consentimento nem prova de dados fictícios. Sem copiar a base para Git, dataset de IA ou relatório.

## Consequências e controles

- Preservar bloco, andar e apartamento na identificação. Não localizar/autorizar morador só pelo apartamento nem permitir colisão entre unidades.
- Toda operação deve verificar sessão, papel e vínculo de condomínio na camada de aplicação. O banco e o modelo de dados não substituem autorização. Integrações devem aplicar o mesmo limite.
- Manter operações correlatas em transação e tratar unicidade/concorrência. Importação deve preservar prévia, confirmação e proteção contra repetição; o ADR não altera esses contratos.
- Conexão privada por ambiente: `pg` com TLS no Node e driver Neon serverless na adaptação Worker. Segredos não entram em frontend, fonte, exports ou links de documentação.
- Não executar setup/seed no Worker publicado. Backup, restauração, privilégios mínimos e rotação precisam de verificação operacional antes de migração/uso ampliado; nada disso foi certificado nesta tarefa.
- PostgreSQL interno do n8n, Redis e banco de negócio do workflow são responsabilidades distintas; não unificá-los por suposição de hostname ou credencial.

## Critérios para aceite e implementação

Revisar o limite de um condomínio por vínculo nativo e registrar o ambiente de teste sem credenciais. Antes de ampliar o escopo, comprovar em ambiente isolado: recusa de acesso cruzado, unidade inexistente/inativa, colisão de WhatsApp/chave, concorrência de retirada, duplicação de importação e rollback. Uma nova migração precisa de backup/retorno e autorização específicos. Aceite documental não comprova esses testes nem revogação de segredos antigos.

## Fontes

Evidências locais acima e [guia do painel](../../web/README.md). Documentação oficial consultada em 10/12/2026: [driver Neon serverless](https://neon.com/docs/serverless/serverless-driver), que distingue transporte HTTP/WebSocket do driver PostgreSQL tradicional. Não foram medidas performance, disponibilidade ou custo do serviço.
