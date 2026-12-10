# GOV04 — referência proposta para checkpoint-01

Data da análise: 10/12/2026. Estado: **referência confirmada por Caio e tag anotada criada, publicada e validada no GitHub**. GOV04 concluída tecnicamente; isso não representa aprovação acadêmica ou cumprimento retroativo do prazo. As seções de recomendação preservam a justificativa apresentada antes da confirmação.

## Recomendação para confirmação

Usar o commit **`82c9a137a2122f1b7f0f9e79e34f16b48d1f623f`**, de 09/11/2026, 14h46min56s UTC-3, `Revise team member roles and responsibilities`, como referência candidata à recuperação de `checkpoint-01`.

Esse commit faz parte da ancestralidade da main limpa e contém os cinco arquivos mínimos, os seis pilares do PRD e os três papéis explicitados na tabela do README. A recomendação não autoriza, sozinha, criar uma tag e não afirma aprovação do professor ou cumprimento do prazo original.

## Por que não escolher automaticamente o primeiro commit ou a main atual

| Marco no histórico limpo | Conteúdo observado | Limitação para a escolha |
| --- | --- | --- |
| `1b4bf91f2638d9d7f841f66474021fa9a36c8902`, 27/09 | Apresentação do projeto na main | Faltavam AGENTS, Lean Canvas, hipótese e PRD nessa árvore |
| `7468bc80e4c5abf1fa24c26f5d002525c0540441`, 16/10 | Produto integrado pela PR #2 | AGENTS ainda ausente; papéis não explicitados na tabela |
| `cfc48dd0a4f63ab285632d7dff21b3e05ab539b1`, 19/10 | Organização integrada pela PR #1; cinco arquivos mínimos presentes | Primeira referência estrutural reunida, mas Aldenir e Renildo ainda aparecem como "A definir pelo grupo" na tabela |
| `82c9a137a2122f1b7f0f9e79e34f16b48d1f623f`, 09/11 | Mantém os artefatos e explicita Caio/Tech Lead, Aldenir/Quality & Ops e Renildo/Product Owner | Candidato recomendado por maior aderência aos requisitos visíveis; ainda há trechos antigos do README contraditórios |
| `56278d03ab5e80ac4da8447b05ea6f2c2bad21d6`, 23/11 | Main remota com painel e schedule integrados | Mistura entregas posteriores; não identifica especificamente a primeira etapa |

Se o professor preferir preservar como primeira entrega a integração original dos documentos, a alternativa é `cfc48dd0...`, registrando explicitamente a falta dos papéis na tabela daquela versão. Não apresentar uma correção posterior como se já estivesse na entrega anterior.

## Requisitos conferidos no candidato recomendado

- `README.md`: os três integrantes e respectivos papéis constam na tabela.
- `AGENTS.md`: proposta v0 presente; sua existência não comprova aceite formal daquela versão.
- `docs/produto/lean-canvas.md` e `hipotese.md`: arquivos presentes e não vazios.
- `docs/produto/prd-v0.md`: seis seções numeradas para visão, público, funcionais, não funcionais, aceite e métricas.
- O commit é ancestral de `origin/main`, no histórico reescrito. Não usar os SHAs antigos retornados pelos metadados das PRs para escolher a referência sem verificar o histórico atual.

Fontes de requisito: issue #9 e o plano do grupo, baseados nos slides 71, 72 e 83–84 do PDF da Aula 01. O professor solicita a recuperação da tag, não a invenção de uma data passada.

## Validação reproduzível, sem escrita no Git

Na raiz do repositório:

```powershell
node scripts/validar-checkpoint-01.mjs
```

O script verifica o SHA, ancestralidade da main, arquivos não vazios, tabela de papéis e seis seções do PRD. O controle negativo usando o commit de 19/10 deve falhar pela ausência dos papéis na tabela. Não é teste do produto, CI histórico nem validação acadêmica.

## Antes de criar a tag

1. Caio confirma o SHA escolhido e registra o alinhamento com o professor quando disponível.
2. Consultar novamente as tags locais e remotas; não sobrescrever tag existente.
3. Criar tag anotada com data efetiva e mensagem de recuperação tardia, sem alterar relógio ou datas de commit/tag.
4. Publicar somente a tag escolhida, sem force push e sem reescrever branches.
5. Conferir o SHA remoto e registrar data, anotação e resultado no diário.

Na identificação inicial não foram criadas nem publicadas tags. A criação local e a publicação posteriores estão registradas abaixo, com as respectivas autorizações.

## Confirmação e criação local — 10/12/2026

Caio confirmou explicitamente o commit `82c9a13` e autorizou criar, validar e registrar a tag antes de continuar.

| Evidência | Resultado |
| --- | --- |
| Tag | `checkpoint-01`, anotada |
| SHA do objeto tag | `93fb537970216e475639aab3e16880c239b8493b` |
| Commit apontado | `82c9a137a2122f1b7f0f9e79e34f16b48d1f623f` |
| Data efetiva de criação | `2026-12-10T11:51:37-03:00` |
| Identidade Git | `CaioScan` |
| Verificação | Tipo `tag`, destino exato e validador dos artefatos aprovados |
| Publicação | Não executada; aguarda solicitação de push |

A anotação identifica a recuperação tardia e esclarece que não comprova cumprimento do prazo original nem aprovação acadêmica. A ausência da tag local e remota foi conferida antes da criação; nenhuma tag existente foi sobrescrita. Não houve retroação de data, alteração do commit de referência ou reescrita de histórico.

## Publicação e conferência remota — 10/12/2026

Caio autorizou explicitamente o push da tag. Foi publicado exclusivamente `refs/tags/checkpoint-01`, sem push de branches, force push ou merge.

- Tag no GitHub: https://github.com/CaioScan/PortariaFacil/tree/checkpoint-01
- Conferência concluída em `2026-12-10T11:54:11-03:00`; horário da consulta, não um timestamp de publicação fornecido pelo GitHub.
- Objeto remoto da tag: `93fb537970216e475639aab3e16880c239b8493b`.
- Destino remoto desreferenciado: `82c9a137a2122f1b7f0f9e79e34f16b48d1f623f`.
- Ambos coincidem com a tag anotada local e com a referência confirmada por Caio, segundo `git ls-remote --tags`.

A tabela anterior registra o estado no momento da criação local; a pendência de publicação nela indicada foi resolvida nesta etapa. Os registros desta publicação são entregues em commit local separado; a autorização desta ação não incluiu publicar commits ou avançar a próxima pendência.
