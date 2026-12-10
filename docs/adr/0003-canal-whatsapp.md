# ADR 0003 — Canal WhatsApp e fronteira da automação

- Data: 10/12/2026. Tarefa: CP04-03 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsável pelo registro: Caio, Tech Lead, com apoio do agente; validação operacional futura com Aldenir e validação do fluxo com Renildo.
- **Status: aceito por Caio, Tech Lead, em 10/12/2026.** Evidência nesta conversa: "Aprovo os ADRs técnicos." Não atribuir aceite aos demais integrantes ou ao professor. Não autoriza ativação, envio, contratação, publicação ou exposição de Docker.

## Contexto e evidências

O painel registra encomendas e chamados, mas não dispara WhatsApp. O [C2](../../architecture/containers.c4) distingue o painel da automação. A [main](../../schedule_n8n/README.md) tem estudo n8n/WAHA, export inativo, Redis exigido e ausente do Compose, além de callback cuja rota precisa ser validada. O estudo [WAHA/bridge](../../whatsapp-estudos-export/waha/README.md) é outra referência, não um serviço simultâneo comprovado.

## Alternativas

| Opção | Benefício | Limite/custo |
| --- | --- | --- |
| Painel com operação manual, sem mensageria | Permite demonstrar cadastro, recebimento e retirada sem integração fictícia | Não resolve sozinho o aviso remoto ao morador |
| n8n + WAHA em ambiente de teste controlado | Reaproveita estudos existentes e permite investigar o fluxo | Sessão, operação e segurança precisam ser mantidas; canal não oficial, com risco de bloqueio |
| WhatsApp Business Platform Cloud API | Alternativa oficial para mensageria programática | Exige habilitação, políticas e configuração próprias; avaliar condições e custo vigentes antes de contratar/migrar |

## Decisão proposta

Manter o painel funcional sem dependência de WhatsApp e limitar WAHA/n8n a **experimento separado**, com conta/destinatários de teste autorizados. Para uma oferta comercial, avaliar prioritariamente a Cloud API antes de prometer confiabilidade; esta recomendação não é migração nem garantia de disponibilidade.

Antes de implementar envio, definir contrato de evento com identificador da encomenda/chamado, destinatário autorizado, correlação e idempotência. Persistir o registro de negócio independentemente do resultado do aviso; distinguir pendente de envio, solicitação aceita pelo provedor, falha, entrega e leitura quando houver evento verificável. Reenvio não deve criar nova encomenda nem significar retirada.

## Consequências e controles

- Reduz acoplamento e evita que indisponibilidade do canal impeça registrar uma encomenda. Exige implementação posterior de estados, retentativas limitadas e reconciliação; **não há outbox ou garantia de entrega criada por este ADR**.
- Não enviar dados de outro morador. Vincular identidade à unidade completa e cadastro autorizado; texto/IA não decide a autorização.
- Credenciais no cofre/runtime; confirmar rotação separadamente. Webhook público só após autenticação, HTTPS, validação de origem/evento e revisão de segurança. Não abrir túnel como atalho de demonstração.
- Não usar dados reais ou números de terceiros sem autorização. Minimizar conteúdo, registrar consentimento apropriado e não interpretar resposta HTTP como entrega.

## Critérios para aceite e implementação

Aceite técnico de Caio registrado; Renildo ainda deve confirmar conteúdo e destinatários do fluxo. Aldenir deve comprovar provisionamento de Redis ou alternativa, callback correto, autenticação e ambiente isolado. Em tarefa posterior, testar falha, duplicação, reenvio e evento de entrega, com evidências sem segredos. Nenhuma dessas validações operacionais ocorreu nesta entrega.

## Fontes

Consultadas em 10/12/2026: documentação do próprio projeto [WAHA — introdução](https://waha.devlike.pro/docs/overview/introduction/) e [alertas sobre bloqueio](https://waha.devlike.pro/docs/overview/how-to-avoid-blocking/); documentação oficial da [WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/about-the-platform); [segurança do n8n](https://docs.n8n.io/hosting/securing/overview/). Não foram cotados preços nem testadas contas.
