# MoSCoW — Portaria Fácil (CP02-02)

Status: **proposta do PO para aprovação do POD**. Base: processo-e-escopo.md §7, PRD v0 e lean canvas. Retirar funcionalidades não dispensa a exigência de IA da disciplina.

| Classe | Item | Justificativa / história |
|---|---|---|
| **Must** | Vínculo morador–unidade aprovado e número verificado | US01; base de privacidade |
| Must | Registro de encomenda pela portaria + solicitação de aviso WhatsApp | US02, US03 |
| Must | Reaviso sem duplicar encomenda | US04 |
| Must | Retirada com recebedor, operador e data/hora | US05 |
| Must | Abertura de chamado com descrição/local, confirmação e protocolo | US06 |
| Must | **IA**: resumo/categoria e dados faltantes com confirmação humana e alternativa guiada | US07; exigência da disciplina |
| Must | Atribuição de responsável, andamento, resolução com descrição, reabertura justificada | US08–US10 |
| Must | Isolamento por condomínio/perfil e deduplicação de eventos | US11, US12 |
| Must | Painel web com listas/filtros e URL pública | requisito do curso |
| **Should** | Foto opcional no chamado | desejável no PRD |
| Should | Indicadores básicos de pendências e tempos | métricas do PRD |
| Should | Aviso ao morador a cada mudança de status do chamado | RF11 |
| **Could** | Importação CSV/XLSX de moradores | já existe no painel `web/` |
| Could | Leitura assistida de etiquetas por IA | evolução futura, decisão do POD |
| **Won't (agora)** | Reservas, agenda, financeiro/boletos, pagamentos | fora do MVP |
| Won't | Comunicados coletivos, aprovação de comunicados, mural interno | futuro (demo Painel de Comunicação) |
| Won't | Prestadores externos, biometria, assinatura desenhada, automação de emergências, app obrigatório | fora do MVP |

## Decisões a confirmar pelo POD
1. Leitura de etiquetas fica **Could** (IA concentrada em chamados) — alinhado ao PRD v0 e processo-e-escopo.
2. Importação CSV fica **Could** mesmo já implementada.
3. Aviso de mudança de status do chamado: Should ou Must?
