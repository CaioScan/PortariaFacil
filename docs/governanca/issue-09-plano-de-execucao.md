# Issue #9 — plano de execução por checkpoint

Leitura inicial: 09/12/2026. Estado conferido no GitHub em 11/12/2026, após a publicação da tag `checkpoint-04`.

- Feedback: https://github.com/CaioScan/PortariaFacil/issues/9
- Fonte da disciplina: `Bootcamp · Software Engineering Project — Aula 01 (1).pdf`, 86 páginas, fornecido por Caio.
- Base de código conferida: `main`, commit `f1c2e4d9771e2e253fdd85cffe340819f8fd16d5`.
- Regra de leitura: usar o número impresso no rodapé do slide. Neste PDF, ele coincide com a página, contando a primeira como 1.

## 1. Correção das referências antes de executar

Algumas referências numéricas da issue não coincidem com o arquivo anexado. O pedido do professor é preservado; a tabela abaixo aponta onde buscar o conteúdo neste PDF. Não concluir que um requisito deixou de existir apenas porque a referência estava deslocada.

| Assunto mencionado no feedback | Onde está no PDF anexado | Aplicação ao trabalho |
| --- | --- | --- |
| Quadro de entregas dos checkpoints 01–03 | Slide 72, Checkpoints (1/2) | Produto, protótipo e recuperação das entregas anteriores |
| Checkpoint 04, referido na issue como slide 72 | **Slide 73**, Checkpoints (2/2) | LikeC4 C1/C2, ADRs e walking skeleton com deploy e CI |
| Checkpoints 05 e 06 | Slide 73 | Fluxo público, testes/eval, rastreabilidade, diário e pitch |
| Estrutura das pastas | Slide 70 | Artefatos nos caminhos indicados, não apenas no chat |
| Proteção da main, tags e diário | Slide 71 | PR com revisão de outro membro e CI; tag por encontro; diário versionado |
| Horário do checkpoint | Slide 9; reforço no 71 | Tag até 22h40 do encontro; registrar a data verdadeira |
| AI Canvas | **Slide 45**; o 44 apresenta regras gerais | Por que IA, dados, medição e riscos; preencher no ai-canva.startse.com e salvar em docs/produto |
| Teste comum versus eval | Slide 46 | Taxa de acerto de saída de IA, não só teste determinístico |
| C1 e C2 | **Slide 51** | Pessoas/sistemas no contexto; tecnologias e comunicação nos containers; coerência com o que roda |
| Prototipação e teste do fluxo | **Slide 52** | Histórias → HTML simples → usuários → ajustes do fluxo → design system |
| Escolha de design system | **Slide 53** | Avaliar shadcn/ui, Material Design 3 e Carbon; decisão em ADR e regra no AGENTS.md |
| User stories e INVEST | Slide 37 | Persona, ação, benefício e histórias pequenas/testáveis |
| Critérios de aceite | Slides 38–39 | Dado/Quando/Então e resultados verificáveis |
| Evidências e rastreabilidade | Slides 50 e 60 | História → spec → PR → teste; registrar governança e erros |
| Ciclo com aprovação humana e harness | Slides 58–59 | IA propõe; POD aprova; agente executa; POD valida; AGENTS evolui |
| Papéis e revisão cruzada | Slides 66–67 | Responsáveis pelos artefatos; todos operam/revisam; máximo de duas PRs abertas |
| Avaliação pela tag | **Slide 81**; o 80 cobra explicar código e sua história | Não apresentar tag criada agora como cumprimento de prazo anterior |
| Conteúdo do pitch | Slides 74–79 | Fonte Markdown, PDF derivado, roteiro e demonstração pública |

## 2. Estado verificado e limites

- **GitHub:** Renildo aprovou e integrou a [PR #10](https://github.com/CaioScan/PortariaFacil/pull/10) no commit `257b514`, em 10/12, após [CI aprovado](https://github.com/CaioScan/PortariaFacil/actions/runs/48639950387). Renildo também aprovou e integrou a [PR #14](https://github.com/CaioScan/PortariaFacil/pull/14), com o diário da versão 4, em `f1c2e4d` em 11/12; o [CI do merge](https://github.com/CaioScan/PortariaFacil/actions/runs/48886571714) passou. A [PR #15](https://github.com/CaioScan/PortariaFacil/pull/15) trata do schedule em separado.
- **Tags:** [`checkpoint-01`](https://github.com/CaioScan/PortariaFacil/tree/checkpoint-01) publicada em 10/12 no commit `82c9a13`. [`checkpoint-04`](https://github.com/CaioScan/PortariaFacil/tree/checkpoint-04) publicada em 11/12 às 23:33:49 (Brasília) no commit `f1c2e4d`, com destino verificado no GitHub depois da publicação. Nenhuma outra tag de checkpoint foi encontrada.
- **Homologação:** o vínculo da versão 4 foi comprovado: [`154ffea` na main](https://github.com/CaioScan/PortariaFacil/commit/154ffea480df51531fcaf046add205ee540492d0), com [CI aprovado](https://github.com/CaioScan/PortariaFacil/actions/runs/48804514650), corresponde ao snapshot conferido da fonte gerenciada `b39bb9e` e à versão 4 do ChatGPT Sites. O teste online confirmou Swagger, Central de Testes, cadastro de encomenda sintética, persistência após recarga e logout. O [diário da versão 4](../diario/cp04-05-publicacao-main-sites.md) entrou na main pela PR #14. O ensaio anterior da versão 3 (`2e287ee`) não tinha vínculo com o commit da PR #10.
- **Produto e protótipo:** README, Lean Canvas, hipótese, PRD v0 e US01–US12 já existiam. AI Canvas, mapa das telas e decisão de design system entraram na PR #10; o rascunho de PRD v1 foi integrado na [PR #13](https://github.com/CaioScan/PortariaFacil/pull/13). Caio confirmou que telas e código, incluindo as versões anteriores do protótipo, foram produzidos durante o bootcamp. Isso não comprova entrevistas, testes com usuários reais ou origem e autorização da base de moradores.
- **Segurança e automação:** a sanitização do histórico não comprova rotação. A [auditoria das branches](issue-09-auditoria-branches.md) registra o estado de 09/12 e a frente INT01–INT06. A atualização divergente de schedule não foi integrada pela PR #10; WhatsApp e IA não foram validados de ponta a ponta.
- **Rascunhos locais:** alterações no README, auditoria, roteiros, histórias v0 e índice de evals ficaram fora desta atualização. Sua existência não comprova entrega.

## 3. Ordem de execução e critérios de conclusão

As atribuições seguem os papéis existentes: Caio (Tech Lead), Renildo (PO), Aldenir (Quality & Ops). O responsável na tabela coordena a entrega; não se presume aceite de quem não participou. **Entregue para revisão** identifica um artefato da PR #10. A PR foi integrada, mas o merge não comprova aceite acadêmico de cada checkpoint.

### Frente A — governança e recuperação do checkpoint 01

Fontes: slides 9, 50, 66–71, 72 e 83–84.

| ID | Ação e destino | Responsável | Pronto quando | Estado verificado e próximo passo |
| --- | --- | --- | --- | --- |
| GOV01 | Atualizar etapa, stack e limites em `AGENTS.md`; harmonizar regras da integração WhatsApp | Caio, revisão do POD | Documento distingue stack real, planejada, serviço externo e trabalho permitido; não libera gravação cega pela IA | **Integrado** — `9d2d941`; Caio confirmou o trabalho e a PR #10 foi aprovada e incorporada. |
| GOV02 | Evidenciar proteção da main em `docs/diario/evidencias/` | Aldenir | Captura real, data, configuração e link; nenhuma credencial visível | **Pendente** — Aldenir registra captura atual da proteção e do check obrigatório. CI verde não substitui essa evidência. |
| GOV03 | Evidenciar revisão cruzada real e participação no diário | Todos | Link de review, autor/revisor, commit e mudanças; contribuições próprias não são apresentadas como revisão independente | **Parcial** — Renildo aprovou a PR #10 no SHA `14a40b8` antes do merge. POD referencia essa revisão no diário e acrescenta intervenções reais; não atribuir revisão ao Aldenir. |
| GOV04 | Identificar primeira entrega e publicar `checkpoint-01` após aprovação | Caio publica; professor confirma o tratamento acadêmico | SHA escolhido, justificativa, tag e data real registrados; sem retroagir prazo | **Publicado** — Caio aprovou `82c9a13`; tag publicada em 10/12, fora do prazo original. Alinhamento acadêmico não presumido. [Referência](checkpoint-01-referencia.md). |
| GOV05 | Registrar origem das telas e do código; tratar os dados separadamente | Caio e Renildo; responsável pela base confirma origem e autorização; professor orienta o tratamento acadêmico | Iterações do bootcamp rastreáveis; origem e autorização da base documentadas separadamente | **Parcial** — o [ADR 0001](../adr/0001-origem-e-reaproveitamento.md) na main registra que o grupo desenvolveu as telas e o código durante o bootcamp. Falta apurar a origem da base existente e confirmar a autorização para o uso pretendido. Demonstrar apenas com dados sintéticos. |
| GOV06 | Registrar incidente e rotação | Aldenir | Data e confirmação de revogação/troca por serviço, sem valores secretos; limpeza do Git e rotação tratadas separadamente | **Parcial** — histórico sanitizado. Caio informou troca da senha administrativa de homologação; Aldenir ainda confirma e registra a revogação/rotação por serviço, sem registrar valores. |

### Frente B — checkpoint 02: produto

Mínimo: discovery, AI Canvas, MoSCoW, histórias com aceite e PRD v1 (slide 72).

| ID | Ação e destino | Responsável | Pronto quando | Estado verificado e próximo passo |
| --- | --- | --- | --- | --- |
| CP02-01 | Discovery em `docs/produto/discovery/` | Renildo | Conversas reais com data, perfil anonimizado, episódios, aprendizados e implicações; roteiro vazio não conta como entrevista | **Pendente** — Renildo conduz e documenta discovery; roteiro local não é evidência de entrevista. |
| CP02-02 | Fechar recorte em `docs/produto/moscow.md` | Renildo e POD | Must/Should/Could/Won't explícitos; retirar funcionalidades não prova dispensar a exigência de IA | **Preparado para revisão** — [MoSCoW](../produto/moscow.md) criado em 17/12/2026; Renildo e o POD ainda precisam aprovar o recorte. |
| CP02-03 | AI Canvas em `docs/produto/ai-canvas.md` | Renildo e Caio | Quatro perguntas do slide 45 respondidas; comparar alternativa sem IA, registrar dados, métricas e riscos; usar o recurso indicado no slide | **Entregue para revisão** — [AI Canvas](../produto/ai-canvas.md), `549cb69`, aprovado por Caio. Renildo/POD ainda validam critérios e recorte do produto. Nenhum eval real executado. |
| CP02-04 | Detalhar histórias em `docs/specs/` | Renildo | US01–US12 rastreáveis; INVEST, Dado/Quando/Então, exceções, permissões e critérios verificáveis, com recorte do MVP | **Parcial** — histórias existentes e transcrição v0 local sem commit. Renildo detalha e valida critérios, exceções, permissões e rastreabilidade. |
| CP02-05 | Elaborar `docs/produto/prd-v1.md` | Renildo, revisão do POD | Seis pilares, decisões fechadas e métricas numéricas aprovadas; separar meta, linha de base e resultado efetivamente medido | **Parcial** — [rascunho](../produto/prd-v1.md) integrado pela PR #13; Renildo e POD ainda precisam fechar decisões e métricas. |

O arquivo [histórias v0](../specs/historias-v0.md) transcreve os contratos existentes para iniciar CP02-04. Ainda falta detalhar e aprovar; não foram inventadas personas, pesquisas ou testes.

### Frente C — checkpoint 03: protótipo e validação

Mínimo: HTML testado com pelo menos dois usuários, ADR de design system e diário #1 (slide 72). Processo de prototipação no slide 52, escolha visual no 53.

| ID | Ação e destino | Responsável | Pronto quando | Estado verificado e próximo passo |
| --- | --- | --- | --- | --- |
| CP03-01 | Inventariar origem e rastreabilidade das telas em `prototype/` | Caio e Renildo | Cada tela aponta história, origem e limitações; versões anteriores do bootcamp não são apresentadas como novas neste checkpoint | **Entregue para revisão** — [mapa de telas](../../prototype/RASTREABILIDADE.md), `c43998f`, aprovado por Caio. O inventário não comprova criação de HTML novo neste checkpoint. |
| CP03-02 | Preparar/ajustar HTML orientado às histórias aprovadas | Caio coordena; Renildo/POD aprovam | Fluxo navegável mínimo, sem depender primeiro de aparência ou integrações simuladas para provar comportamento real | **Pendente** — Renildo/POD aprovam histórias e recorte; Caio coordena a implementação dos ajustes de HTML. |
| CP03-03 | Testar com dois ou mais usuários em `docs/produto/testes-usuarios/` | Renildo conduz, Aldenir registra | Dois registros reais com tarefas, dificuldades, resultado e autorização para evidência anonimizada | **Pendente** — Renildo conduz; Aldenir registra pelo menos duas sessões reais. A automação no Edge não substitui usuários. |
| CP03-04 | Ajustar o fluxo e retestar os problemas relevantes | POD prioriza; Caio ajusta, Aldenir retesta | Antes/depois, motivo e ligação com observação real; não só troca de cores | **Pendente** — Renildo/POD priorizam achados; Caio coordena ajustes e Aldenir registra o reteste. |
| CP03-05 | Escolher design system e redigir ADR | POD, Caio registra | Comparação com sugestões do slide 53, decisão aceita e regra no AGENTS; Positivus é referência visual, não prova adoção de uma biblioteca | **Entregue para revisão** — Material Design 3 aceito por Caio no [ADR 0002](../adr/0002-design-system.md); `25baad8` e `f8c7e87`. Não implica redesign ou teste com usuários concluído. |
| CP03-06 | Completar `docs/diario/checkpoint-03.md` | Todos | O que o agente fez/errou e o que cada integrante decidiu/corrigiu, com evidências reais | **Parcial** — [diário](../diario/checkpoint-03.md), `f8c7e87`, consolidado e aprovado por Caio. Renildo e Aldenir registram as próprias intervenções verificáveis. |
| CP03-07 | Publicar `checkpoint-03` | Caio após revisão | Commit integrado, CI verde, checklist do encontro e data real da tag | **Pendente** — Caio publica somente após evidências dos usuários, revisão e commit aprovado; não retroagir a data. |

### Frente D — checkpoint 04: arquitetura e walking skeleton

**Referência correta deste PDF: slide 73**, complementado pelo 51. O slide 72 não contém o checkpoint 04.

| ID | Ação e destino | Responsável | Pronto quando | Estado verificado e próximo passo |
| --- | --- | --- | --- | --- |
| CP04-01 | Modelar C1 em `architecture/` usando LikeC4 | Caio | Personas, Portaria Fácil e sistemas externos representados; arquivo de modelo válido, não apenas imagem/Mermaid | **Entregue para revisão** — C1 LikeC4 validado e aprovado por Caio (`06ca108`). |
| CP04-02 | Modelar C2 em LikeC4 | Caio, Aldenir confere execução | Frontend, API/Worker, PostgreSQL e serviços efetivos; tecnologia, comunicação e fronteiras; n8n/WAHA/Redis/Gemini diferenciados entre atual e planejado | **Entregue para revisão** — C2 LikeC4 validado e aprovado por Caio (`800ed61`). Aldenir confere a execução e a topologia; Redis consta como dependência não declarada no Compose da main. |
| CP04-03 | Registrar ADRs técnicos em `docs/adr/` | Caio e POD | Canal WhatsApp, IA, banco e hospedagem têm contexto, alternativas, decisão, consequências e status; segurança e operação local/online explícitas | **Entregue para revisão** — quatro [ADRs técnicos](../adr/README.md) entregues em `06d6490` e aceites do Caio registrados em `784ccaf`. Operação e modelo de IA ainda dependem de avaliação. |
| CP04-04 | Definir recorte do walking skeleton | POD | Uma jornada vertical pequena escolhida, com o que ela comprova e o que permanece fora; não confundir skeleton com MVP inteiro | **Entregue para revisão** — [jornada mínima](../specs/walking-skeleton-v0.md), `784ccaf`, aprovada por Caio. Não implica aprovação do MVP inteiro. |
| CP04-05 | Entregar skeleton no ar, deploy e CI | Aldenir e Caio | Jornada escolhida executável no ambiente publicado, testes e execução verde ligados ao mesmo commit; demonstrar limites de integrações externas | **Validado e registrado** — versão 4 publicada de `154ffea`, vinculada à fonte gerenciada `b39bb9e` e ao CI desse commit. Jornada com dados sintéticos confirmada; diário integrado pela PR #14. Retestar se houver nova publicação. |
| CP04-06 | Conferir coerência modelo/código/deploy e publicar tag | POD revisa; Caio publica, Aldenir verifica | Nenhum serviço efetivo omitido no C2; revisão por outro membro, no máximo duas PRs, diário e tag `checkpoint-04` reais | **Fechado pelo POD** — Caio confirmou a validação das evidências pelo grupo e a aprovação de `f1c2e4d`. A tag foi publicada nesse SHA após a integração do diário e conferida no GitHub; o SHA publicado no Site continua `154ffea`. |

O ensaio da versão 4 verificou a jornada mínima e o vínculo GitHub → Sites, não o fluxo completo do MVP nem WhatsApp/IA de ponta a ponta. A PR #15 não é pré-requisito para esse recorte de registro manual.

### Frente E — checkpoint 05: MVP e avaliação

Mínimo do slide 73: URL pública, jornada completa, testes e eval no CI, rastreabilidade e diário #2. Complementos: slides 45–46, 60, 70 e 75.

| ID | Ação e destino | Responsável | Pronto quando | Estado verificado e próximo passo |
| --- | --- | --- | --- | --- |
| CP05-01 | Concluir fluxo principal público e documentar no README | POD define, Caio/Aldenir implementam | Jornada completa escolhida funciona, inclusive integrações necessárias; URL pública não significa acesso anônimo a dados privados | **Pendente** — Renildo/POD fecham a jornada; Caio/Aldenir implementam e verificam as integrações exigidas pelo recorte. |
| CP05-02 | Escrever casos em `evals/` | Renildo rotula, Caio/Aldenir automatizam | 10–20 relatos sintéticos/anonimizados, esperados e rubrica separados da saída do modelo; número vem da issue e operacionaliza o slide 46 | **Pendente** — Renildo rotula e revisa rubrica; Caio/Aldenir automatizam os 10–20 casos. Só há organização inicial local. |
| CP05-03 | Executar eval da IA e integrar ao CI | Aldenir | Saída de modelo realmente avaliada, contagem de acertos/total e limiar aprovado; fixture determinística não é resultado de IA real | **Pendente** — Aldenir executa o eval real e o integra ao CI, com Caio apoiando a implementação e Renildo revisando a rubrica. |
| CP05-04 | Ligar história → spec → PR → teste/eval | Todos | Cada critério aponta evidência e falha rastreável; registros de segurança são testados | **Parcial** — mapa de telas e critérios do skeleton são evidências iniciais. POD completa o encadeamento de história até PR, teste ou eval. |
| CP05-05 | Diário #2 e tag `checkpoint-05` | Todos/Caio | Resultado real, limitações, revisão e SHA final registrados | **Pendente** — POD registra resultados e revisão no diário #2; Caio publica `checkpoint-05` após confirmação. |

A hipótese existente propõe 80% para resumo fiel e categoria aceitável, medidos separadamente, e nenhum fato inventado ou vazamento. Aprovar o contrato antes de implementar o gate. O slide 46 exemplifica taxa de acerto, mas não fixa 80%; não atribuir essa meta ao professor.

### Frente F — checkpoint 06: pitch

Fontes: slides 73–79 e 81. Frente antecipada para não esquecer a entrega final; não é pendência de protótipo hoje.

| Pendência | Responsável | Estado e evidência esperada |
| --- | --- | --- |
| Fonte em Marp/Slidev e PDF derivado | POD; Renildo organiza a narrativa e Caio apoia a geração | Pendente: `docs/pitch/pitch.md` e `pitch.pdf` |
| Demo pública e vídeo de contingência | Caio prepara a jornada; Aldenir valida e registra; POD divide as falas | Pendente: roteiro e gravação de contingência |
| Apresentação e ensaios | Todos | Pendente: seis blocos do slide 77, 10 minutos, números reais, erro do agente corrigido e dois ensaios cronometrados |
| Fechamento e tag `checkpoint-06` | Aldenir verifica CI, POD revisa, Caio publica | Pendente: artefatos, código, diário e CI vinculados à entrega |

## 4. O que o agente pode fazer e o que depende do grupo

| Pode ser preparado pelo agente, após aprovação do respectivo plano | Precisa de participação ou evidência humana real |
| --- | --- |
| AI Canvas, MoSCoW e PRD como propostas explícitas | Aceite do recorte, metas e decisões do produto |
| Specs, protótipos, modelos LikeC4 e ADRs propostos | Aprovação das decisões e explicação dos artefatos por qualquer integrante |
| Roteiros de entrevista, teste e rubrica de avaliação | Entrevistas, navegação por usuários, observações e correções reais |
| Testes/eval, configuração de CI e relatório verificável | Revisão independente de PRs e aceite de resultados |
| Inventário das versões desenvolvidas no bootcamp e registro da procedência dos dados | Confirmar origem e autorização da base de moradores com o responsável; alinhar tratamento acadêmico com o professor |
| Diagnóstico sem revelar valores secretos | Rotação efetiva, confirmação dos responsáveis e configuração das credenciais |
| Preparação dos comandos de tag e evidências | Escolha/aprovação de SHA e registro da data efetiva; sem retroagir prazo |

## 5. Bolts propostos e revisão

Seguir o ciclo do slide 58. Não abrir automaticamente dezenas de issues, publicar comentários ou considerar este plano aprovado só por existir.

1. **Bolt 1 — organização e rastreabilidade:** este plano, índices, contratos US existentes, roteiros e diário. Preparação local; sem commit, PR, merge, tag ou alteração de runtime nesta etapa.
2. **Bolt 2 — produto:** discovery real + proposta e aceite de MoSCoW, AI Canvas e PRD v1; detalhamento de specs.
3. **Bolt 3 — protótipo:** rastreabilidade/origem, HTML, duas sessões reais, ajustes de fluxo, ADR visual e AGENTS.
4. **Bolt 4 — arquitetura/skeleton:** executar CP04-01 a CP04-06 com referência no slide 73, não somente criar diretórios.
5. **Bolt 5 — MVP/eval/pitch:** jornada pública integrada, avaliação e CI, material e ensaio.

Manter no máximo duas PRs abertas ao mesmo tempo (slide 67). Separar alterações documentais das alterações de fluxo quando isso permitir revisão clara. Uma PR não pode ser dada como validada por quem produziu as próprias correções.

## 6. Próximas ações por responsável

1. **Caio:** manter a evidência da `checkpoint-04` no diário. No checkpoint 05, implementar o recorte técnico aprovado pelo POD com Aldenir. Com Renildo, consultar o responsável pela base para confirmar origem e autorização dos registros de moradores e alinhar seu tratamento acadêmico com o professor; manter dados sintéticos na demonstração.
2. **Aldenir:** anexar evidência da proteção da `main`, confirmar rotação por serviço e conferir a coerência do C2 com o runtime publicado e o CI.
3. **Renildo:** organizar discovery e sessões com usuários, fechar recorte/MoSCoW e PRD v1 com o POD e detalhar as histórias. Em paralelo, preparar rubrica e casos de IA.
4. **POD:** concluir correções e retestes, registrar contribuições no diário e aprovar evidências antes de autorizar as tags. A branch divergente de schedule segue na frente INT01–INT06 do relatório de auditoria, não é pré-condição para registrar a chegada manual já testada.

## 7. Checklist deste pacote de organização

- [x] Ler a issue #9 e os slides relevantes do PDF fornecido.
- [x] Conferir visualmente as tabelas dos slides 72 e 73 e corrigir as referências no plano.
- [x] Separar entregas 01–06, responsáveis propostos, dependências e critérios de conclusão.
- [x] Iniciar estrutura de specs, ADR, arquitetura e eval sem declarar entregas completas.
- [x] Preparar roteiros para discovery e teste com usuários, sem inventar resultados.
- [x] Conferir conteúdo das branches remotas, integração prévia e versão nova de schedule; registrar reaproveitamento e testes em relatório próprio.
- [ ] POD revisar esta atualização e confirmar a distribuição das próximas pendências.
- [x] Revisão independente da PR #10 por Renildo, CI aprovado e merge na `main`.
- [x] Vincular `154ffea` à versão 4 de homologação e validar a jornada com dados sintéticos.
- [x] Incorporar o diário da versão 4 na main pela PR #14 após revisão independente.
- [x] Publicar e conferir `checkpoint-04` em `f1c2e4d` após validação do POD.
- [ ] Executar e comprovar os requisitos de cada checkpoint antes de marcar suas entregas concluídas.

## 8. Fechamento das tags de checkpoint

| Tag | Estado | Condição para publicar |
| --- | --- | --- |
| `checkpoint-01` | Publicada em `82c9a13` | Preservar a tag e sua data real. |
| `checkpoint-02` | Não publicada | Fechar discovery, recorte/MoSCoW, histórias e PRD v1 com o POD. |
| `checkpoint-03` | Não publicada | Registrar os testes com pelo menos dois usuários, os ajustes/retestes do fluxo e as intervenções reais do grupo. |
| `checkpoint-04` | Publicada em `f1c2e4d` | Evidências validadas pelo POD; diário integrado na PR #14. O artefato de homologação permanece vinculado a `154ffea`. |
| `checkpoint-05` | Não publicada | Validar a jornada pública completa, a avaliação da IA no CI, a rastreabilidade e o diário #2. |
| `checkpoint-06` | Não publicada | Fechar pitch, demonstração, evidências e CI final. |

Antes de publicar cada tag, conferir que o nome ainda não existe, que o SHA exato integra a main e que as evidências, a revisão e o CI correspondem à entrega. Registrar o SHA, a revisão, o resultado do CI e a data efetiva de publicação no diário; conferir no GitHub que a tag aponta para o mesmo commit. Não mover tags existentes nem retroagir datas.
