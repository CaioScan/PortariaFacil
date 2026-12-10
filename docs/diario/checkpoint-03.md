# Diário do checkpoint 03 — recuperação e organização

## 09/12/2026 — feedback e leitura do material

Caio solicitou iniciar a separação da issue #9 em tarefas, usando os slides citados como fonte dos requisitos. Forneceu o PDF da Aula 01 e reforçou que referências como checkpoint 04 deveriam ser verificadas no material, não presumidas.

O agente leu a issue e as páginas relevantes do PDF de 86 páginas. Conferiu visualmente as tabelas: o slide 72 contém encontros 01–03 e o slide 73 contém 04–06. Também identificou AI Canvas no 45, prototipação no 52, design system no 53 e regras de revisão/limite de PRs no 67. O plano registra essas diferenças sem alterar a solicitação do professor.

Foram preparados localmente um plano por checkpoint com critérios de conclusão, transcrição das US01–US12 para docs/specs, índices de ADR/LikeC4/eval e roteiros de discovery e teste de usuários. Índices não são apresentados como decisões aceitas, modelo implementado ou avaliação executada.

### Limitações e validação desta preparação

- Base: main `56278d03ab5e80ac4da8447b05ea6f2c2bad21d6`. A branch schedule com histórico antigo não foi integrada.
- Foram confirmados zero tags e proteção da main com uma revisão e check ci; não foi produzida captura de configuração nesta etapa.
- Não foram entrevistados usuários, executadas sessões de usabilidade, avaliadas saídas de IA nem rotacionadas credenciais.
- Não foram criadas tags, commits, PRs ou comentários na issue nem alterado o site.
- O pacote é documentação para revisão. O próximo bolt depende do recorte e das evidências reais do POD.

### Voz do POD — registrar quando ocorrer

| Integrante | Decisão/intervenção real nesta etapa | Evidência |
| --- | --- | --- |
| Caio — Tech Lead | Pediu decomposição da issue e conferência dos slides antes de executar | Solicitação nesta conversa em 09/12/2026 |
| Renildo — PO | Ainda não informado nesta etapa | Pendente de registro do próprio integrante |
| Aldenir — Quality & Ops | Ainda não informado nesta etapa | Pendente de registro do próprio integrante |

Aceite do plano, decisões sobre metas/escopo, correções de fluxo e parecer do professor devem ser acrescentados com a data real e links. Não confundir os registros históricos de commits de cada pessoa com participação comprovada nesta sessão.

## 09/12/2026 — nova conferência das branches

Caio solicitou verificar se outras branches já continham entregas necessárias à issue. O agente preservou as alterações locais e comparou os refs remotos com a main. Quatro branches de produto, protótipo, painel e estudo WAHA são ancestrais da main com zero commits exclusivos. A schedule tem atualização de 07/12, com novos ramos e configurações Nemotron, mas ancestralidade antiga; ela não deve ser ignorada nem integrada junto ao histórico contaminado.

Um worktree detached separado permitiu executar os testes da schedule sem mudar o checkout de trabalho: 13 aprovados, 2 reprovados e 1 ignorado (integração PostgreSQL sem DATABASE_URL). Foram constatados desacordo de query/fonte de segurança e expectativa de Header Auth incompatível com a versão nova. Não houve envio de mensagens, chamadas de IA ou execução Docker.

Foi corrigida uma interpretação anterior: pinData está presente, mas vazio; não foram encontrados dados fixados nesse campo. O relatório de auditoria registra essa correção, os modelos como configuração a validar (não decisão aprovada), as lacunas acadêmicas e a nova frente INT01–INT06. Não houve merge, force push, commit ou alteração do site.

## 10/12/2026 — GOV01, proposta de AGENTS.md v1

Caio pediu executar suas pendências individualmente, mostrar cada resultado e aguardar aprovação antes de seguir. O agente iniciou GOV01: preparou proposta local de atualização do AGENTS.md, sem alterar funcionalidades.

A proposta substitui a descrição desatualizada de checkpoint 01 por regularização dos checkpoints 01–03 e preparação do 04. Descreve Node/HTTP nativo, interface HTML/JS, PostgreSQL e adaptação do GPT Sites, sem apresentar essa descrição como ADR aprovado. Distingue estudos Docker/IA e referências herdadas do fluxo online; reúne as regras comuns de WhatsApp, segredos, confirmação humana, evidências e revisão independente e preserva a documentação específica da subpasta.

Foi registrada a regra solicitada por Caio: uma pendência por vez, com parada para aprovação. Design system e modelo/provedor de IA não foram escolhidos por suposição. Esta tarefa não executou testes de aplicação, migration/setup, mensagens externas, entrevistas, rotação, commit, PR, merge, tag ou deploy. Foram conferidos os scripts existentes e os links locais do documento; o diff foi verificado quanto a espaços inválidos.

**Estado de GOV01: proposta preparada; aguardando aprovação de Caio.** A participação nesta etapa foi a solicitação acima; ainda não há aceite registrado nem revisão de outro membro do POD.

## 10/12/2026 — CP03-06: consolidação das evidências e decisões de Caio

Esta atualização complementa a cronologia acima: os estados "aguardando" descrevem o momento de cada preparação, não o estado atual. Caio solicitou executar uma pendência, validar e entregar em commit separado, mostrando antes de continuar. Após aprovar o ADR de design system, autorizou a próxima tarefa; foi selecionada a consolidação do diário, CP03-06.

### Entregas rastreáveis desta recuperação

| Tarefa | O agente executou e verificou | Commit/evidência | Decisão humana registrada |
| --- | --- | --- | --- |
| GOV01 | Atualizou harness, stack e limites; conferiu links e diff, sem alterar aplicação | `9d2d941`; [diário GOV01](gov01-harness.md) | Caio pediu o commit da primeira entrega, mantendo uma pendência por commit |
| GOV04 | Identificou a referência limpa, verificou artefatos e papéis; criou e conferiu a tag autorizada | `cf3ac01`, `16f303d`, `c88fad1`; [diário GOV04](gov04-identificacao-checkpoint01.md) | Caio confirmou `82c9a13`, depois autorizou separadamente criação e publicação da tag |
| GOV05 | Inventariou origem e condições de reaproveitamento, sem consultar moradores ou presumir consentimento | `81d3d71`; [ADR 0001](../adr/0001-origem-e-reaproveitamento.md) e [diário GOV05](gov05-origem-e-reaproveitamento.md) | Caio: "Aprovo o ADR." Acordo com professor e autorização de dados não foram presumidos |
| CP02-03 | Preparou AI Canvas e rascunho manual na ferramenta indicada, sem geração de IA, envio ou eval real | `549cb69`; [AI Canvas](../produto/ai-canvas.md) e [diário](cp02-03-ai-canvas.md) | Caio aprovou o AI Canvas antes da próxima entrega; não foi atribuído aceite ao PO |
| CP03-01 | Mapeou seis demos e painel operacional, origem, US01–US12 e lacunas; build e sete testes locais de demonstração passaram | `c43998f`; [mapa](../../prototype/RASTREABILIDADE.md) e [diário](cp03-01-mapa-telas.md) | Caio: "Aprovo o mapa de telas." Isso não equivale a teste com usuários |
| CP03-05 | Comparou três opções do curso, propôs M3 sem trocar stack e atualizou regra do agente; sintaxe e 11 links locais passaram | `25baad8`; [ADR 0002](../adr/0002-design-system.md) e [diário](cp03-05-design-system.md) | Caio: "Aprovo o ADR e a escolha do Material Design 3." Aceite registrado nesta atualização |

Os identificadores acima são commits locais verificáveis. Sua presença não comprova push, CI remoto, aprovação de PR ou autoria humana de todas as linhas. A exceção publicada e conferida foi a [tag checkpoint-01](https://github.com/CaioScan/PortariaFacil/tree/checkpoint-01), que aponta para `82c9a137a2122f1b7f0f9e79e34f16b48d1f623f`, com data real de criação em 10/12/2026. Os diários preservam detalhes e limites de cada validação.

### Erros, correções e limites do agente

- Corrigiu as referências deslocadas de slides: checkpoint 04 no 73, não no 72; registrou a diferença sem dispensar o requisito.
- Na auditoria das branches, corrigiu a leitura de `pinData`: campo presente, porém vazio. Não tratou a suspeita inicial como vazamento comprovado.
- Na preparação do ADR de origem, corrigiu um link local para o README efetivamente existente em `whatsapp-estudos-export/waha/README.md`; a validação de links evitou entregar a referência quebrada.
- Identificou que a primeira entrega estrutural candidata à tag não explicitava todos os papéis; o controle negativo reprovou e a escolha do SHA seguinte foi submetida a Caio, não decidida silenciosamente.
- Não confundiu Positivus com design system, MUI com M3 nem configuração de workflow com IA avaliada. Não transformou aviso por regras em evidência de IA.
- Os estados antigos dos diários não foram apagados para simular aprovação antecipada; esta entrada registra os aceites posteriores com a data real.

### Participação humana desta etapa

| Integrante | Evidência efetiva | O que não foi presumido |
| --- | --- | --- |
| Caio — Tech Lead | Solicitações e aprovações explícitas nesta conversa, relacionadas às entregas acima; determinou execução por commit e pausa entre tarefas | Aprovação acadêmica, review independente ou teste de usabilidade |
| Renildo — Product Owner | Nenhuma nova intervenção nesta recuperação foi informada nesta conversa | Aceite de escopo, entrevistas, teste de usuários ou revisão destes artefatos |
| Aldenir — Quality & Ops | Nenhuma nova intervenção nesta recuperação foi informada nesta conversa | CI executado agora, confirmação de rotação ou revisão destes commits |

A contribuição histórica dos integrantes no repositório não é negada; apenas não substitui a evidência de participação e validação desta etapa. O registro de Renildo e Aldenir deverá ser complementado por manifestações reais e links quando disponíveis.

### Estado do checkpoint 03 e bloqueios de evidência

- Mapa de telas e decisão M3 aprovados por Caio; ADR e regra do AGENTS atualizados para refletir o aceite, sem modificar a interface.
- CP03-06: consolidada a parte documentável de Caio/agente. O diário coletivo permanece parcial até registrar as intervenções efetivas dos demais integrantes.
- CP03-02: ajustes do HTML orientados às histórias dependem do recorte aprovado; não realizados nesta consolidação.
- CP03-03 e CP03-04: faltam registros de pelo menos dois usuários reais, observações, ajustes de fluxo e reteste. Não foram inventados participantes ou resultados.
- CP03-07: não criar/publicar `checkpoint-03` para simular conclusão. Ainda faltam evidências, revisão e aprovação do commit-alvo, além de autorização específica para a tag.
- Permanecem sem comprovação nesta tarefa: autorização do professor para reaproveitamento, consentimentos da base, rotação de segredos e integração online de WhatsApp/IA.

### Validação desta consolidação e entrega

Conferidos commits citados, destino local da tag, caminhos das evidências e links Markdown contra arquivos versionados ou incluídos neste commit. Verificados diff e escopo: somente este diário, atualização do aceite do ADR 0002 e regra correspondente no AGENTS. O arquivo de diário já existia como preparação local não versionada; seu conteúdo histórico foi preservado e complementado, sem incluir os demais rascunhos da issue #9.

Não foi necessário executar testes de aplicação: nenhuma linha funcional foi alterada. Não foram feitos acessos ao banco, testes humanos, envio de mensagens, chamadas de IA, push, PR, merge, tag ou deploy nesta tarefa. Entrega em commit local separado; mostrar o resultado a Caio e aguardar antes de continuar. Não declarar todo o checkpoint ou a issue concluídos.
