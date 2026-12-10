# CP04-04 — Recorte proposto do walking skeleton

Data: 10/12/2026. Caio aprovou os ADRs técnicos e pediu a próxima pendência, com execução, validação e commit separado antes de continuar. CP04-04 é decisão do POD: o agente preparou uma proposta técnica para revisão, sem atribuir aceite antecipado a Caio, Renildo ou Aldenir.

## Executado

Preparado [recorte do skeleton](../specs/walking-skeleton-v0.md): login de operador, chegada de uma encomenda para morador sintético previamente cadastrado, consulta após reload e logout. O fluxo atravessa navegador, API e banco; não tenta demonstrar todo o MVP.

Incluídos seis critérios Dado/Quando/Então, endpoints existentes, evidências a coletar e condições para CP04-05. Delimitadas cobertura parcial de US02/US11 e ausência de garantia US12, sem confundir reload sem nova criação com POST idempotente. Retirada, notificações, WhatsApp, IA e chamados ficam fora deste recorte; essa exclusão não os remove do produto nem dispensa exigências futuras da disciplina.

Registrado nos ADRs 0003–0006 e no índice o aceite técnico explícito de Caio em 10/12/2026. Modelo de IA, operação/segurança e execução continuam condicionados às evidências dos próprios ADRs. Atualizado o guia de arquitetura com ligação ao recorte, sem modificar fontes LikeC4 ou funcionalidades.

## Validação

Conferidos os contratos de login/sessão/logout, rotas e códigos de criação/recusa no servidor e repositório nativo, histórias existentes e teste de integração. A conferência automatizada estática aprovou seis critérios únicos WS01–WS06, rotas/contratos existentes e aceite consistente nos quatro ADRs. Links locais foram conferidos contra conteúdo versionado/incluído no commit, assim como escopo exclusivo de oito arquivos e diff sem problemas de espaços. As fontes C1/C2 e o código funcional permaneceram inalterados.

Nenhum teste de aplicação/banco ou smoke online foi executado: esta tarefa define o que medir, não comprova a jornada funcionando. Não foram abertos segredos nem usados dados reais. Não houve seed, migração, envio de mensagens, chamada de IA, execução Docker, push, PR, merge, tag ou deploy.

## Entrega e próxima decisão

Commit local exclusivo com spec do skeleton, atualização do aceite dos quatro ADRs/índice, guia e diário. CP04-04 preparada para revisão específica do recorte; não declarar decisão coletiva nem CP04-05 concluída. Mostrar a Caio e aguardar aprovação antes de implementar, testar com banco ou publicar.
