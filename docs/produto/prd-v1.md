# PRD v1 — Portaria Fácil (CP02-05)

Status: **rascunho do PO para revisão do POD**. Evolui o PRD v0 mantendo os seis blocos. Metas separam meta, linha de base e resultado medido; **nada foi medido até aqui**.

Artefatos preparados: [MoSCoW](moscow.md), [histórias US01-US12](../specs/historias-v1.md), [roteiro de discovery](discovery/roteiro-entrevistas.md), [roteiro de testes](testes-usuarios/roteiro-teste.md) e [casos de IA](../../evals/casos-chamados.json). Nenhum desses artefatos substitui evidência humana ou aceite do POD.

## 1. Visão e objetivo
Organizar avisos de encomendas e chamados de condomínio via WhatsApp, com gestão em painel web. A IA sugere resumo/categoria dos relatos e pede dados faltantes, **sempre com confirmação humana**. Leitura de etiquetas é Could/evolução.
Problema (relatado pelo proponente, ainda sem discovery concluído): caderno + interfone + assinatura; relatos de manutenção dispersos sem protocolo.

## 2. Público-alvo
Porteiro, Morador, Síndico/administrador, Responsável interno (personas a validar com o discovery; sem entrevistas realizadas até agora).

## 3. Escopo funcional
Must: RF01–RF12 do PRD v0 (vínculo, autenticação, canal verificado, encomenda, aviso, reaviso, retirada, chamado, IA com confirmação, atribuição/resolução/reabertura, notificações de andamento, histórico e deduplicação). A [priorização MoSCoW proposta](moscow.md), o [resumo do processo](processo-e-escopo.md#7-escopo-priorizado) e as [histórias US01–US12](processo-e-escopo.md#10-histórias-e-critérios-de-aceite) continuam sujeitas à revisão do POD.
**Propostas de decisão:** WhatsApp como canal do morador; app próprio não obrigatório; IA só em chamados; prioridade e encerramento sempre humanos; foto = Should.

## 4. Requisitos não funcionais
- Privacidade: morador só vê o vínculo autorizado; admin só o seu condomínio; sem dados reais em repositório/eval.
- Integridade: IA não grava nem decide prioridade/resolução.
- Comunicação: falha de aviso distinguível de envio e leitura.
- Disponibilidade/desempenho: metas após observar operação (sem número inventado).
- Entrega: fluxo em URL pública; CI verde; sem segredos versionados.

## 5. Critérios de aceite
CA01–CA06 do PRD v0 + critérios por história em [processo-e-escopo.md](processo-e-escopo.md#10-histórias-e-critérios-de-aceite).

## 6. Métricas de sucesso
| Métrica | Meta proposta | Linha de base | Medido |
|---|---|---|---|
| Categoria aceitável (eval, 20 casos) | ≥80% | n/a | — |
| Resumo fiel (avaliação separada) | ≥80% | n/a | — |
| Dado inventado / exposição de terceiros | 0 casos | n/a | — |
| Instruções do relato executadas | 0 casos | n/a | — |
| Retiradas com recebedor e data/hora | 100% no teste | n/a | — |
| Chamados com descrição e local | ≥90% (a validar) | a medir | — |
| Tempo de abertura IA × guiado | reduzir (valor após baseline) | a medir | — |
| Contatos manuais por encomenda | reduzir (valor após baseline) | a medir | — |

## Decisões abertas para o POD
1. **Meta de IA:** hipótese = 80% por dimensão; `fechamento-checkpoint-01.md` = 18/20 saídas úteis (90%). Escolher uma e registrar. O slide 46 não fixa 80%; não atribuir ao professor.
2. Nome: Portaria Fácil × CondoBot.
3. Verificação do número, retenção de dados, foto no MVP, horários de atendimento.
4. Workflow n8n atual (prioridade por IA, abertura sem confirmação) × regra do PRD.
