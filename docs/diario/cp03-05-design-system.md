# CP03-05 — Proposta de design system

Data: 10/12/2026. Caio aprovou o mapa de telas e autorizou executar a próxima pendência, validar e entregar em commit separado antes de continuar.

## Executado

Preparado o [ADR 0002](../adr/0002-design-system.md), comparando shadcn/ui, Material Design 3 e Carbon, conforme as opções do slide 53. Recomendado M3 como referência de padrões sobre HTML/CSS/JavaScript existentes, sem instalação de biblioteca ou migração de stack. Atualizada a regra do [AGENTS.md](../../AGENTS.md) para referenciar a proposta e condicionar a adoção ao aceite.

O agente separou marca inspirada em Positivus, design system, biblioteca MUI e implementação efetivamente existente. Registrou custos de manutenção própria, contrato de componentes e critérios futuros de acessibilidade, sem afirmar conformidade ou testes humanos inexistentes.

## Validado

Conferidos dependências e tokens do CSS atual, instruções aplicáveis, fontes oficiais das alternativas, links locais e escopo do diff. Executada a verificação de sintaxe existente `npm run web:check`. Nenhuma tela ou contrato de API foi alterado. As páginas M3 exigem JavaScript para extração textual; não foi feita auditoria completa de suas especificações.

Não foram executados testes de usabilidade, auditoria de acessibilidade, consultas/mutações no banco, chamadas de IA ou envio de WhatsApp. Não houve instalação, push, PR, merge, tag ou deploy.

## Entrega e decisão pendente

Commit local exclusivo com ADR, regra no AGENTS e este diário. **CP03-05 aguarda aceite de Caio/POD**: preparar a proposta não equivale a aprová-la. A aprovação do mapa de telas foi registrada nesta conversa, sem atribuir revisão aos demais integrantes.

Mostrar a entrega e aguardar aprovação antes de iniciar outra pendência ou implementar o tema.
