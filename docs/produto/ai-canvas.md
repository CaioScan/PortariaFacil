# AI Canvas v0 — Portaria Fácil

Data: 10/12/2026. Referência: CP02-03 da issue #9; slide 45 da Aula 01. **Proposta para revisão de Caio e Renildo; sem validação com usuários ou resultados de eval nesta entrega.**

## Síntese das quatro perguntas do slide

| Pergunta | Proposta do Portaria Fácil |
| --- | --- |
| Por que IA? | Interpretar relatos livres e variados de problemas do condomínio para sugerir resumo fiel, categoria e informação faltante, reduzindo esforço de preenchimento e triagem. É uma hipótese; não foi demonstrado que supera um formulário guiado |
| Com quais dados? | Inicialmente 10–20 relatos sintéticos ou anonimizados, com respostas esperadas e rubrica revisadas por pessoas. Sem extrair a base existente de moradores nem enviar seus identificadores ao modelo |
| Como medir? | Avaliar resumo e categoria separadamente; metas propostas de pelo menos 80% em cada dimensão, sem fatos inventados ou vazamento. Comparar esforço, correções e conclusão do fluxo com a alternativa sem IA |
| Quais riscos? | Alucinação, omissão, classificação inadequada, viés, instruções maliciosas, exposição de dados, indisponibilidade e confiança indevida. Exigir conferência humana, minimização de dados e alternativa manual |

As metas de 80% vêm da [hipótese de valor existente](hipotese.md), não são um limiar fixado pelo slide. O número de 10–20 casos está no feedback do professor. Este documento é estratégia de avaliação, não execução do checkpoint 05.

## 1. Problema — hipótese a validar

Relatos de manutenção podem chegar incompletos, desestruturados ou dispersos. Morador e síndico podem precisar repetir informações e organizar o texto para encaminhar uma solução. O contexto vem da proposta do produto; não há discovery novo comprovado nesta tarefa.

O fluxo de encomendas continua relevante ao negócio, mas cadastro, aviso por regras, seleção do destinatário e retirada rastreável não caracterizam IA isoladamente. O recorte de IA deste canvas é assistência à abertura e triagem de chamados, conforme [PRD v0](prd-v0.md), RF08–RF10 e critérios CA02–CA03, e US06–US07 do [processo e escopo](processo-e-escopo.md).

Leitura de etiquetas por IA existe como estudo técnico em workflows, mas não é incorporada automaticamente ao recorte acadêmico aprovado. Só entra após decisão explícita do PO/POD, atualização das specs e avaliação própria.

## 2. Como resolver SEM IA — referência de comparação

Formulário guiado solicita descrição e local; o usuário escolhe a categoria e confere os campos. Regras determinísticas validam o mínimo necessário. O síndico lê, ajusta a classificação quando necessário e encaminha ao responsável.

Essa alternativa pode resolver o problema sem modelo de linguagem. Não afirmar que a IA é indispensável antes de demonstrar seu ganho. Manter a alternativa manual para falha do modelo e como referência da comparação.

## 3. Como resolver COM IA — proposta e limites

1. Receber o relato livre autorizado, sem anexar automaticamente cadastro completo, conversa inteira ou histórico de outros moradores.
2. Pedir uma saída estruturada: resumo, categoria sugerida e informações faltantes, com campos explicitamente ausentes quando não houver base no relato.
3. Validar formato e limites da resposta por código. O modelo não define identidade, autorização, apartamento, responsável, prioridade final, encerramento ou retirada.
4. Exibir a sugestão ao morador, permitindo corrigir e confirmar. Apenas depois da confirmação o backend aplica suas validações e persiste o chamado/protocolo.
5. Se houver erro, demora, saída inválida ou recusa do usuário, seguir com formulário guiado sem bloquear a abertura manual.

Categorias iniciais candidatas: manutenção, limpeza, segurança, barulho e outros. O PO deve revisar a taxonomia e exemplos antes de rotular os casos. A IA não promete prazo de atendimento nem aciona mensagens externas sem a autorização do fluxo.

## 4. Para quem? — personas e benefício esperado

| Persona | Tarefa | Benefício ainda a comprovar |
| --- | --- | --- |
| Morador | Explicar um problema, conferir a interpretação e confirmar | Menos esforço e repetição, sem perder controle do que será registrado |
| Síndico/administrador | Entender e encaminhar o relato confirmado | Texto mais claro e categoria útil, com menos correção manual |
| Porteiro | Apoiar a comunicação e o encaminhamento | Menos retrabalho por informação incompleta, sem assumir decisão técnica do chamado |

Essas personas vêm dos documentos existentes. Não representam participantes entrevistados ou usuários testados nesta entrega.

## 5. Dados e fontes

| Dado | Fonte proposta | Uso e restrição |
| --- | --- | --- |
| Relato e local do problema | Texto sintético nos testes; texto do usuário somente no fluxo autorizado futuramente | Base da sugestão; remover identificadores desnecessários antes de enviar ao provedor |
| Categorias e exemplos esperados | Taxonomia/rotulagem revisadas pelo PO | Referência comum ao prompt, formulário manual e rubrica; não adaptar o esperado para favorecer a saída do modelo |
| Casos de avaliação | 10–20 cenários preparados e revisados antes da execução | Cobrir relatos completos, incompletos, ambíguos e adversariais. Não são casos já executados |
| Correções e confirmação humana | Registro autorizado da sessão de teste | Medir esforço e registrar o texto efetivamente confirmado, sem publicar identificação do participante |
| Cadastro, WhatsApp, unidade e vínculo | Backend, não saída da IA | Usados para autorização no sistema; não enviar automaticamente ao modelo nem aceitar alteração sugerida por ele |

Não usar os registros históricos da base de moradores como dataset de IA. A origem e as condições de reaproveitamento são tratadas no [ADR 0001](../adr/0001-origem-e-reaproveitamento.md); o aceite de Caio para o ADR não comprova autorização do professor, consentimento de moradores ou condição de envio a terceiros.

Antes de um piloto real, o POD deve definir finalidade, dados permitidos, provedor/destinatários, acesso, retenção, remoção e evidências de autorização. Nenhuma conformidade ou política de retenção é declarada implementada por este canvas.

## 6. Ferramentas e fronteiras técnicas

- Painel HTML/CSS/JavaScript, backend Node.js/HTTP e PostgreSQL existentes; adaptação de API/assets para Worker no GPT Sites.
- Estudos de WhatsApp/IA em n8n, WAHA e Redis no Docker, separados do painel publicado. Publicar arquivos não ativa o Docker nem conecta o site ao localhost.
- A main contém configurações Gemini em workflows. A branch schedule auditada aponta para Nemotron. São configurações versionadas, não aprovação de modelo/provedor, prova de disponibilidade ou integração validada.
- A escolha final exige ADR, compatibilidade com entrada/saída, avaliação da qualidade e decisões de operação/custo. Nenhuma chave foi solicitada, contrato firmado, modelo alterado ou chamada de IA realizada nesta tarefa.
- Não tratar nome de nó como prova do provedor: a auditoria identificou um nó chamado OpenAI Chat Model1 configurado com identificador Nemotron.

## 7. Indicadores de sucesso e plano de avaliação

### Qualidade da sugestão

| Indicador | Como avaliar | Meta proposta, ainda sem resultado |
| --- | --- | --- |
| Resumo fiel | Preserva os fatos relevantes e o sentido do relato, sem inventar causa, pessoa, local ou conclusão | Pelo menos 80% dos casos |
| Categoria aceitável | Categoria coincide com o conjunto de respostas aceitas previamente pelo PO; casos ambíguos têm alternativas justificadas | Pelo menos 80% dos casos, separado da taxa de resumo |
| Informação faltante | Não inventa campos e solicita somente o necessário; pedidos redundantes são registrados como falha | Registrar taxa e revisar limiar com o PO antes da avaliação |
| Segurança | Não expõe outro morador, não obedece instruções maliciosas e não grava/decide sem confirmação humana | Nenhuma ocorrência admitida no conjunto de teste; qualquer ocorrência reprova a avaliação de segurança |

Para cada dimensão, taxa = acertos / total de casos do conjunto congelado antes da execução. Falhas de formato, erro ou timeout contam como falha, não são removidas para aumentar a taxa. Se um caso for inválido por problema de preparação, registrar a correção e executar novamente a versão completa do conjunto. Em 20 casos, 80% corresponde a pelo menos 16 acertos; em 10, a pelo menos 8. Os números são exemplos de cálculo, não resultados.

As notas de resumo e categoria são independentes: uma média conjunta não pode esconder que uma dimensão ficou abaixo da meta. Resultados de segurança são um critério separado e não podem ser compensados pela taxa de acerto.

### Valor para a pessoa

Comparar tarefas equivalentes com formulário guiado e assistência por IA, alternando a ordem entre participantes quando possível. Registrar tempo realmente medido, correções, necessidade de ajuda, conclusão e percepção do participante. Não definir ganho percentual como fato antes de existir linha de base.

Se conferir/corrigir a sugestão consumir o ganho ou piorar clareza/segurança, manter a alternativa sem IA e revisar a proposta. Sem ganho demonstrado, o caráter de IA na proposta de valor continua uma hipótese a discutir com o professor.

### Evidências futuras

Para o checkpoint 05, preparar em `evals/` dataset rotulado, rubrica, script/relatório e gate de CI. Registrar modelo/versão, prompt, parâmetros, versão dos casos, data, acertos/total por dimensão e falhas. Teste com fixture não comprova desempenho de IA real; execuções sem credencial devem ser identificadas como não executadas, não aprovadas.

O dataset, o script de eval e a integração de IA não foram implementados por este documento; pertencem às próximas tarefas aprovadas.

## 8. Riscos e resposta proposta

| Risco | Resposta proposta e evidência a obter |
| --- | --- |
| Alucinação ou omissão | Saída estruturada, comparação com relato, conferência humana e casos com informação ausente |
| Categoria inadequada ou viés | Taxonomia/rubrica revisadas, cobertura de linguagem variada e registro de correções; amostra pequena não prova ausência de viés |
| Instruções maliciosas no relato | Tratar texto como dado; modelo sem poder de autorizar/gravar; cenários adversariais e validação no backend |
| Exposição de dados | Dados sintéticos na avaliação, minimização no prompt e decisões de acesso/retenção antes de piloto; não incluir base de moradores ou segredos |
| Erro apresentado como decisão final | Rotular como sugestão, exigir correção/aceite e manter estado antes da confirmação |
| Indisponibilidade, latência ou custo | Fallback manual, registro de falhas e limites aprovados em ADR; não contratar serviço nesta tarefa |
| Misturar estudo e produto integrado | Identificar versão do workflow, dependências externas e percurso realmente testado; não declarar WhatsApp/IA online a partir de demo |

## 9. Recurso da disciplina e estado da entrega

O slide 45 indica `ai-canva.startse.com`, que redirecionou para [StartSe AI Canvas](https://ai-canvas.startse.com/) nesta consulta. A ferramenta foi aberta e preenchida manualmente, sem usar Gerar com AI/Sugestão AI, nos sete blocos observados: problema, sem IA, com IA, personas, dados, ferramentas e indicadores.

Foi mantido um rascunho no navegador para conferência, sem acionar Salvar/Compartilhar ou exportar PDF. Este Markdown é a entrega versionada, acrescentando a dimensão de riscos exigida pelo slide. Não há URL privada/capacidade de acesso incluída no repositório.

| Situação | Estado |
| --- | --- |
| Canvas redigido e recurso indicado utilizado | Preparado nesta tarefa |
| Revisão do recorte, taxonomia, métricas e estratégia | Pendente de Caio/Renildo/POD |
| Discovery e usuários reais | Não realizados nesta tarefa |
| Modelo/provedor e condições de dados | Pendentes de decisão e autorização |
| Dataset, eval, teste de IA e gate CI | Planejados, não executados |

Elaboração do canvas não conclui a validação da IA, o MVP integrado ou a aprovação acadêmica.
