# Registro de decisões de arquitetura

Registro para os slides 53, 70 e 73 e a [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9). Atualizado em 10/12/2026. Preparar ou versionar um ADR não equivale a aceite humano nem implementação.

## Índice e estado

| ADR | Estado e limite |
| --- | --- |
| [0001 — Origem e reaproveitamento](0001-origem-e-reaproveitamento.md) | Caio aprovou a proposta nesta conversa, conforme [diário consolidado](../diario/checkpoint-03.md). O texto original mantém condições de alinhamento com POD/professor; autorização de dados e aceite acadêmico não comprovados |
| [0002 — Design system](0002-design-system.md) | Aceito por Caio em 10/12/2026: Material Design 3 como referência, sem migração de stack; implementação visual não declarada concluída |
| [0003 — Canal WhatsApp](0003-canal-whatsapp.md) | Proposto: experimento WAHA/n8n separado; avaliar canal oficial antes de oferta comercial; nenhuma ativação autorizada |
| [0004 — IA assistiva nos chamados](0004-ia-assistiva-chamados.md) | Proposto: confirmação humana e fallback manual; provedor/modelo condicionado à avaliação, não escolhido |
| [0005 — PostgreSQL e isolamento](0005-postgresql-e-isolamento.md) | Proposto: preservar dados/chaves e vínculo nativo; não declarar multi-condomínio irrestrito |
| [0006 — Hospedagem e publicação](0006-hospedagem-e-publicacao.md) | Proposto: Node local e Worker como variantes; CI/build não publicam automaticamente o site |

Os quatro últimos ADRs compõem CP04-03 e aguardam revisão. Seu registro não fecha automaticamente decisões pendentes, skeleton, deploy ou checkpoint 04. Recorte do MVP e MoSCoW continuam responsabilidade de produto/POD, não foram decididos implicitamente neste pacote.

Status sugeridos: proposto, aceito, rejeitado ou substituído. Não preencher a decisão humana por suposição. Depois do aceite, atualizar AGENTS, LikeC4, specs e README afetados.
