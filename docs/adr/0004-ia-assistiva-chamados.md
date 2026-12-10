# ADR 0004 — IA assistiva nos chamados e escolha condicionada à avaliação

- Data: 10/12/2026. Tarefa: CP04-03 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsável pelo registro: Caio, com apoio do agente; Renildo revisa taxonomia/rubrica e Aldenir apoia execução e segurança.
- **Status: aceito por Caio, Tech Lead, em 10/12/2026.** Evidência nesta conversa: "Aprovo os ADRs técnicos." Não atribuir aceite aos demais integrantes ou ao professor. Nenhum modelo contratado, trocado ou avaliado nesta tarefa; a escolha continua condicionada à avaliação.

## Contexto e evidências

O [AI Canvas](../produto/ai-canvas.md), aprovado por Caio, propõe resumo e categorização assistidos para relatos de problemas. Aviso de encomenda por regra não é IA. O [workflow da main](../../schedule_n8n/assistent_service_n8n.json) configura nós Gemini, enquanto a branch divergente foi anteriormente identificada com outra configuração; nenhuma delas prova qualidade, ativação ou decisão aceita de modelo.

## Alternativas

| Opção | Benefício | Limite/custo |
| --- | --- | --- |
| Formulário guiado sem IA | Previsível, permite correção e funciona como referência de comparação | Morador/operador precisa preencher e escolher categoria |
| LLM sugerindo resumo, categoria e dados faltantes | Pode reduzir esforço em relato livre | Pode omitir, inventar, classificar mal ou falhar; precisa de avaliação e conferência |
| IA autônoma que grava e resolve chamados | Menos intervenções aparentes | Risco de autorização incorreta e registros indevidos; rejeitada nesta proposta |

## Decisão proposta

Usar IA apenas como **assistente de interpretação**, com saída estruturada validada pelo backend e confirmação/correção humana antes de persistir o chamado. Se o morador não puder confirmar no canal escolhido, retornar ao fluxo manual autorizado; a IA não substitui essa etapa.

Manter formulário sem IA como fallback e baseline. Não incluir OCR, agente autônomo, decisão de urgência, resolução, retirada ou disparo livre de mensagens neste recorte. Uma configuração atual não concede essas capacidades ao modelo.

**Provedor e versão do modelo permanecem pendentes de comparação.** Gemini pode ser candidato por reaproveitamento da main; a configuração da branch divergente só poderá ser candidata após recuperação segura e confirmação de endpoint/acesso. Não escolher por nome de nó, popularidade ou disponibilidade suposta. A decisão do modelo exige registro de qualidade, latência, custo medido, privacidade e operação; não houve benchmark ou consulta de catálogo nesta entrega.

## Consequências e controles

- Enviar inicialmente apenas relatos sintéticos ou anonimizados, sem base de moradores, telefone, documentos, credenciais ou etiquetas pessoais. Revisar o conteúdo antes de enviá-lo a provedor externo.
- Tratar texto recebido como dado não confiável; instruções maliciosas dentro do relato não alteram regras. Limitar campos, tamanho, categorias e tempo de espera; marcar dados ausentes em vez de inventá-los.
- Identidade, autorização e isolamento são conferidos no backend, independentemente da saída do modelo. Não dar ao modelo credenciais SQL ou poder de executar operações arbitrárias.
- Preservar o relato original de forma controlada e registrar correções humanas, versão de prompt e modelo para rastreabilidade, sem despejar conteúdo pessoal em logs públicos.
- O fluxo manual reduz dependência, mas o ganho da IA ainda precisa ser demonstrado. Não há endpoint ou controle implementado por este documento.

## Critérios para aceite e implementação

Adotar o contrato proposto no Canvas: 10–20 casos congelados e revisados antes da execução, respostas esperadas independentes da saída, rubricas de resumo e categoria separadas, meta de pelo menos 80% em cada dimensão e nenhuma ocorrência de segurança admitida. Timeout/saída inválida contam como falha. Esses valores são metas do projeto, não resultados ou limiar imposto pelo slide.

Antes de escolher o modelo, registrar versão exata, provedor/endpoint sem segredo, configuração, dataset, acertos/total por dimensão, falhas, latência e custo efetivamente medidos, além da comparação com formulário manual. Não presumir que o aceite do Canvas autorizou contratação, envio real ou aprovação de um provedor. Aguardar revisão de Renildo/POD para taxonomia e critérios e tarefa específica para dataset/eval.

## Fontes e limites

Base de requisitos: [AI Canvas](../produto/ai-canvas.md), [hipótese](../produto/hipotese.md) e [C2](../../architecture/README.md). Material fornecido: slide 45 (Canvas), 46 (eval) e 73 (checkpoints 04–06). Não foram consultadas chaves nem feitas chamadas de IA; não foi acrescentada integração com OpenAI ou outro fornecedor.
