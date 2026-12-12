# CP04-05 — Publicação da main na homologação

Data: 11/12/2026. Publicação autorizada por Caio no [mesmo ChatGPT Sites](https://portaria-facil-gestao.scannn.chatgpt.site/). A audiência existente e os segredos de runtime não foram alterados.

## Rastreabilidade

| Evidência | Identificador |
| --- | --- |
| Commit GitHub publicado | `154ffea480df51531fcaf046add205ee540492d0`, `main`; [CI aprovado](https://github.com/CaioScan/PortariaFacil/actions/runs/48804514650) |
| Fonte gerenciada do Sites | `b39bb9e5395f5865b75300b64dba83e4e75bea7f`; os 36 arquivos do snapshot `hosting/gpt-sites/` foram conferidos contra o commit GitHub |
| Versão e deploy | **4**, publicação confirmada com status `succeeded`, deploy `appgdep_6b1c4318de248191849a6389d1becec1` |
| SHA-256 do pacote enviado | `f5d56f79dc5c065a024373e462bb17af4eb6901bf2bb1a94d540ade6733cd681` |

A versão anterior era a 3. O manifesto histórico em `/downloads/version.json` identifica o pacote n8n, não este deploy; o vínculo da nova versão foi registrado em `github-release.json` na fonte gerenciada.

## Validação

- Instalação pelo lockfile, checagem de sintaxe, build e oito testes do Worker passaram antes da publicação, sem banco real.
- Online: painel, Swagger, OpenAPI, bundle Swagger, Central de Testes, seu JavaScript e o modelo de ambiente responderam 200. Os assets não HTML conferidos coincidiram byte a byte; as páginas HTML coincidiram após desconsiderar o script injetado pelo Cloudflare e normalizar fim de linha.
- `/api/me` e `/api/deliveries` responderam 401 sem sessão. No navegador, o Swagger renderizou as operações GET e POST de encomendas; a Central orientou o login quando usada sem sessão.

## Jornada autenticada na versão 4

- Caio fez login na aba de homologação. A Central de Testes confirmou **sessão válida e consulta PostgreSQL concluída**.
- Foi reutilizado o cadastro sintético `Morador Sintético CP04-05`, ativo e sem autorização de avisos, na unidade `QA-CP0405 · 9º andar · 9901`. O formulário indicou que não envia WhatsApp ao registrar a chegada.
- A encomenda sintética `ENC-656CB05C` apareceu com estado **Aguardando retirada**. Após recarregar e reabrir Encomendas, a mesma referência, unidade e estado reapareceram em uma única linha para a descrição deste ensaio. A persistência foi observada pelo painel, sem consulta SQL direta.
- Após **Sair** e recarregar, a tela de login voltou e o menu protegido não apareceu. Uma consulta à API de encomendas na mesma aba devolveu a mensagem de recusa de acesso.

**Resultado:** Swagger, Central de Testes, registro sintético, persistência após recarga e logout confirmados na versão 4. O registro sintético foi mantido para conferência. O [ensaio anterior](cp04-05-validacao-online.md) continua documentando exclusivamente a versão 3.

Nenhuma migração, seed, ativação de automação ou envio de WhatsApp foi feito como parte da publicação.

## Fechamento do checkpoint 04

- Caio confirmou que o POD validou as evidências e aprovou o commit `f1c2e4d9771e2e253fdd85cffe340819f8fd16d5` como alvo da tag.
- Renildo aprovou e mesclou a [PR #14](https://github.com/CaioScan/PortariaFacil/pull/14), que incorporou este diário à `main`. O [CI do commit integrado](https://github.com/CaioScan/PortariaFacil/actions/runs/48886571714) passou.
- A tag anotada [`checkpoint-04`](https://github.com/CaioScan/PortariaFacil/tree/checkpoint-04) foi publicada em **11/12/2026, às 23:33:49 (Brasília)**. Após o push da tag, a referência remota foi conferida e apontava para o SHA aprovado.

O commit da tag inclui as evidências do checkpoint. O commit publicado na versão 4 do Site continua sendo `154ffea`; a tag não disparou uma nova publicação do Site.
