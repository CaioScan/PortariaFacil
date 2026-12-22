# MoSCoW do MVP — Portaria Fácil

Data: 17/12/2026.
Status: **proposta preparada para revisão do Renildo e do POD**.
Este documento fecha o recorte inicial proposto, mas não substitui discovery, aceite humano, teste com usuários ou parecer do professor.

## Princípio de recorte

O MVP mínimo deve atravessar cadastro autorizado, registro persistente, comunicação com estado distinguível e acompanhamento por painel. Demos, automações locais e telas herdadas não são considerados concluídos só porque podem ser navegados.

A menor demonstração de valor é o percurso de **encomenda**: unidade autorizada → registro pela portaria → estado pendente → retirada rastreável. Chamados também fazem parte do escopo proposto, mas só entram no MVP quando confirmação humana, persistência, isolamento e acompanhamento estiverem definidos.

## Must — necessário ao MVP

| Capacidade | Critério mínimo | Histórias | Estado |
| --- | --- | --- | --- |
| Condomínio, unidades e equipe | Ambiente configurado com dados sintéticos; sessão autentica operador autorizado | US01, US11 | Implementação parcial; vínculo de morador real não validado |
| Aprovação de vínculo e contato | Número só habilita aviso/consulta após vínculo aprovado e verificado | US01 | Proposto; mecanismo e piloto pendentes |
| Registro de encomenda | Referência única, unidade/destinatário, operador, entrada e estado pendente | US02 | Persistência existente no painel; integração com aviso incompleta |
| Solicitação de aviso | Aviso solicitado depois da persistência; sucesso HTTP não presume entrega ou leitura | US02, US03 | Proposto; canal externo não integrado ao painel |
| Falha e reaviso | Falha preserva encomenda; reaviso mantém referência e registra nova tentativa | US03, US04 | Contrato proposto; tratamento real pendente |
| Retirada rastreável | Recebedor, operador e data/hora obrigatórios; retirada repetida recusada | US05 | Implementação/contrato parcial; reteste com usuários pendente |
| Abertura e consulta de chamados | Descrição/local mínimos, protocolo após gravação e acesso apenas ao vínculo autorizado | US06, US11 | Proposto/implementação parcial |
| Confirmação da interpretação por IA | Sugestão exibida como sugestão; usuário corrige/confirma; falha permite formulário guiado | US07 | Proposta; modelo e painel não integrados |
| Responsável e ciclo de chamado | Síndico atribui responsável, registra atendimento/solução e permite reabertura justificada | US08, US09, US10 | Implementação parcial; fluxo integral não validado |
| Persistência e histórico | Mudanças e tentativas conservadas com referências, operador/origem e data/hora | US02–US12 | Implementação parcial |
| Permissão e isolamento | Usuário não consulta dados de outro condomínio, unidade ou morador sem autorização | US11 | Proteções existentes; cobertura operacional ampliada pendente |
| Deduplicação | Mesma confirmação cria um único registro; nova solicitação gera nova referência | US12 | Contrato específico necessário; cobertura integral pendente |
| Demonstração pública controlada | Jornada principal em ambiente publicado com dados sintéticos e URLs no README | CP04-05 | Teste online já observado em versão existente; vínculo a CI/commit revisado pendente |
| Qualidade verificável | Build, testes técnicos, logs/limitações e rastreabilidade das histórias | Todos | CI, testes e rastreabilidade existentes parcialmente |

## Should — importante, mas não bloqueia o menor percurso

| Capacidade | Justificativa | Histórias | Condição |
| --- | --- | --- | --- |
| Foto opcional no chamado | Pode complementar descrição sem substituir os dados mínimos | US06, US07 | Definir retenção, acesso, tamanho e tratamento antes do piloto |
| Indicadores básicos | Mostrar pendências e tempos ao síndico sem criar métricas falsas | US08, US09 | Usar dados reais ou sintéticos claramente identificados |
| Avisos de andamento | Informar solicitação, responsável ou resolução ao morador autorizado | US08–US10 | Canal precisa distinguir solicitação, envio e leitura |
| Importação controlada de cadastros | Reduzir cadastro manual inicial sem presumir vínculo aprovado | US01 | Só com ambiente sintético ou autorização explícita |

## Could — evolução condicionada a evidência

- Leitura assistida de etiquetas: a prioridade atual é a interpretação de chamados; OCR não entrou no menor percurso.
- Rotinas de reserva, agenda e mural.
- Aprovação e distribuição de comunicados coletivos.
- Assinatura desenhada ou biometria.
- Indicadores avançados de produtividade e SLA.
- Integração com prestadores externos.
- Aplicativo próprio, caso o painel web não atender à operação validada.

## Won't — fora do MVP inicial

- Financeiro, boletos e pagamentos.
- Prestadores externos com acesso direto ao sistema.
- Aplicativo móvel obrigatório.
- Comunicação coletiva sem regras de autoria, aprovação e autorização.
- Automação de emergência ou decisão automática de prioridade.
- Encerramento automático de chamado apenas pela IA.
- Alteração de responsável, retirada ou reabertura sem ação humana autorizada.
- Uso de dados reais de moradores em demos, evals ou testes sem autorização.
- Garantia de entrega ou leitura no WhatsApp quando o provedor não forneceu evidência correspondente.

## Decisões que ainda dependem do POD

1. Confirmar se o menor MVP inclui encomendas e chamados ou começa apenas pela jornada de encomenda.
2. Fechar o mecanismo de vínculo, verificação do número e retenção de dados.
3. Aprovar o canal WhatsApp para piloto após avaliar custos, segurança e operação.
4. Aprovar um modelo de IA somente após dataset, rubrica e avaliação real.
5. Definir qual provedor executará a avaliação sem enviar dados reais.
6. Aprovar nome final, horários de atendimento e regras comerciais.
7. Separar evidência de build/CI de evidência de integração, usabilidade e entrega real.

Até essas decisões, os itens Must permanecem propostas rastreáveis, não funcionalidades acadêmicas ou operacionais concluídas.

## Mapa para implementação

| Recorte | Histórias | Objetivo verificável |
| --- | --- | --- |
| Encomendas mínimas | US01–US05, US11, US12 | Registrar chegada, preservar falha, reavisar sem duplicar e confirmar retirada |
| Chamados mínimos | US06–US11 | Abrir com confirmação, atribuir, resolver, reabrir e impedir acesso indevido |
| IA assistiva | US06, US07 | Comparar sugestão assistida e formulário guiado; confirmar dados antes de gravar |
| Publicação acadêmica | US02, US11, US12 | Demonstrar uma jornada vertical em ambiente publicado com dados sintéticos |

Este recorte reutiliza o [processo e escopo](processo-e-escopo.md), a [matriz de histórias](processo-e-escopo.md#10-histórias-e-critérios-de-aceite) e o [PRD v1](prd-v1.md). Qualquer divergência exige atualização conjunta dos três documentos e aprovação do POD.
