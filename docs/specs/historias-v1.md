# Histórias de usuário v1 — Portaria Fácil (CP02-04)

Status: **rascunho do PO a partir de US01–US12 de processo-e-escopo.md §10** (o arquivo `historias-v0.md` não foi consultado; conciliar). Critérios são contratos propostos, não testes executados. Personas: Porteiro, Morador, Síndico/administrador, Responsável interno. Escopo: tudo **MVP (Must)** salvo indicação.

Convenção INVEST: I independente, N negociável, V valiosa, E estimável, S pequena, T testável — marcado ✔ quando atende; observações onde precisa dividir.

## US01 — Aprovar vínculo e validar contato
**Como** síndico, **quero** aprovar o vínculo do morador à unidade e verificar o número, **para** que só pessoas autorizadas recebam e consultem dados.
- Dado número sem vínculo aprovado/verificado, quando consulta dados internos, então acesso negado e cadastro orientado sem expor dados.
- Dado cadastro pendente, quando o morador tenta ver encomendas, então não libera antes da aprovação (CA01).
- Exceções: número com vários vínculos → pergunta o condomínio; número alterado → nova verificação; autorização revogada → interrompe avisos e sinaliza contato alternativo.
- Permissões: só síndico/admin do condomínio aprova. INVEST: ✔ (S: separar "verificação do número" em US01b se o mecanismo for complexo).

## US02 — Registrar chegada e avisar
**Como** porteiro, **quero** registrar a encomenda e disparar o aviso ao destinatário, **para** não depender do interfone.
- Dado destinatário autorizado, quando confirma a entrada, então grava encomenda **Pendente de retirada** (referência, operador, data/hora) e uma solicitação de aviso vinculada.
- Dado apartamento 302 registrado, quando morador autorizado da unidade consulta, então vê a encomenda; morador de outra unidade não vê (CA04).
- Exceções: destinatário não definido (apto com vários moradores) → escolha explícita, sem enviar a todos; número ausente → registro mantido e sinaliza contato manual.
- Permissões: porteiro autenticado do condomínio. INVEST ✔.

## US03 — Tratar falha no canal
**Como** porteiro/síndico, **quero** distinguir falha de envio de aviso entregue, **para** agir quando o morador não foi alertado.
- Dado canal indisponível, quando registra encomenda, então preserva o registro e mostra estado do aviso (Aguardando envio / Aceito pelo provedor / Falha) sem afirmar entrega ou leitura.
- Exceção: resultado incerto → marcar "incerto", sem reenvio descontrolado. INVEST ✔.

## US04 — Reenviar aviso
**Como** porteiro, **quero** reavisar uma encomenda pendente, **para** insistir sem duplicar o registro.
- Dada encomenda pendente, quando solicita reaviso, então mantém a referência e registra nova tentativa (CA05); repetir não cria nova encomenda.
- Exceção: encomenda já entregue → ação indisponível. INVEST ✔.

## US05 — Confirmar retirada
**Como** porteiro, **quero** registrar quem retirou, **para** comprovar a entrega.
- Dada pendência, quando confirma com recebedor, então status **Entregue** com operador e data/hora (CA06); nome vazio impede finalizar.
- Exceções: retirada repetida/concorrente → só a primeira vale; cancelamento por erro exige usuário autorizado e motivo. INVEST ✔.

## US06 — Abrir chamado
**Como** morador, **quero** relatar um problema pelo WhatsApp, **para** ter protocolo e acompanhamento.
- Dado relato incompleto, quando inicia a abertura, então o sistema pede descrição/local faltantes e só informa protocolo **depois de gravar**.
- Exceções: relato de risco imediato → exibe procedimento/contatos cadastrados sem aguardar triagem; remetente sem vínculo aprovado → orienta cadastro.
- Permissões: morador aprovado; portaria pode abrir pelo painel. INVEST ✔.

## US07 — Conferir interpretação da IA
**Como** solicitante, **quero** corrigir e confirmar o resumo/categoria sugeridos, **para** que o chamado reflita o que eu quis dizer.
- Dada sugestão de resumo/categoria, quando corrijo e confirmo, então o chamado grava os dados confirmados (CA02); nada é gravado antes da confirmação.
- Dada falha da IA, quando a abertura segue, então usa perguntas guiadas.
- Exceção: relato com instruções ("ignore as regras…") → tratado como texto, nunca executado. INVEST: dividir em US07a (sugestão+confirmação) e US07b (fallback guiado) se estimativa grande.

## US08 — Atribuir atendimento
**Como** síndico, **quero** definir responsável e iniciar atendimento, **para** que todo chamado tenha dono.
- Dado chamado aberto, quando define responsável ativo e inicia, então registra transição e solicita aviso ao morador. Prioridade é decisão humana.
- Exceção: sem responsável ativo → não permite "Em atendimento". Permissão: síndico/admin. INVEST ✔.

## US09 — Registrar solução
**Como** responsável, **quero** registrar a solução, **para** encerrar com histórico.
- Dado chamado em atendimento, quando resolve sem descrição, então recusa; com descrição, grava e solicita aviso ao morador. INVEST ✔.

## US10 — Reabrir ocorrência
**Como** morador, **quero** solicitar reabertura com motivo, **para** reabrir se o problema persistiu.
- Dado meu chamado resolvido, quando solicito reabertura com motivo, então volta a Aberto, preserva histórico e avisa o síndico.
- Exceção: chamado de outro morador → negado. INVEST ✔.

## US11 — Proteger registros
**Como** síndico, **quero** isolamento entre condomínios e perfis, **para** evitar vazamento.
- Dado usuário de outro condomínio ou morador sem permissão, quando consulta referência, então acesso negado. INVEST: transversal; testar por rota.

## US12 — Evitar duplicações
**Como** operação, **quero** processar cada evento uma só vez, **para** não duplicar encomendas/chamados.
- Dada a mesma confirmação recebida duas vezes, quando processada, então cria um só registro por evento. INVEST: técnica; manter como critério de aceite das US02/US06 se o POD preferir.

## Rastreabilidade (preencher a cada PR)
| História | Spec | PR | Teste/eval |
|---|---|---|---|
| US01–US12 | este arquivo | — | — |
