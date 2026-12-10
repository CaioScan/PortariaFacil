# Walking skeleton v0 — chegada de encomenda persistida

- Data: 10/12/2026. Tarefa: CP04-04 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- **Status: recorte aprovado por Caio em 10/12/2026 nesta conversa.** Validações locais concluídas e jornada mínima observada na versão hospedada existente, com dados sintéticos. Sem aceite presumido dos demais integrantes.
- Caio prepara contrato técnico; Renildo confirma valor/recorte; Aldenir apoia CI, ambiente e evidências. Não foram presumidas manifestações dos dois últimos.
- Base: [processo e escopo, US02/US11/US12](../produto/processo-e-escopo.md), [C2](../../architecture/containers.c4) e [ADR de hospedagem](../adr/0006-hospedagem-e-publicacao.md). O documento descreve um recorte novo sobre implementação existente, não afirma que o código herdado nasceu desta spec.

## 1. Jornada vertical proposta

**Como operador autorizado, quero registrar a chegada de uma encomenda para um morador de teste e reencontrá-la após recarregar a página, para comprovar que o registro percorreu interface, API e banco.**

Login → selecionar morador ativo já cadastrado, identificado pela unidade completa → registrar chegada com descrição → observar estado pendente → recarregar → localizar a mesma referência → logout e recusa de acesso protegido.

Escolha recomendada por ser pequena e ligada ao problema original, cruzar as três camadas e reaproveitar um caminho existente sem depender de canal de mensagens, infraestrutura Docker ou IA. Comparação: login sozinho não prova gravação de negócio; incluir cadastro, envio, retirada e chamados de uma vez transformaria o skeleton em um MVP maior. O aceite técnico de Caio não substitui revisão independente.

## 2. Dentro e fora do recorte

| Dentro | Fora, sem declaração de conclusão |
| --- | --- |
| Login de operador já provisionado, sessão e logout | Cadastro/aprovação de login de morador, novos perfis e onboarding |
| Consulta de moradores/unidades de um ambiente isolado | Importação/cadastro de moradores durante a demonstração |
| Uma chegada com descrição e morador ativo, confirmada no banco | WhatsApp, reaviso, push, popup de celular e estados de entrega/leitura |
| Consulta após recarregar, com mesma referência e estado pendente | Retirada, assinatura, chamados e triagem/OCR por IA |
| Recusa de sessão ausente, CSRF inválido e entrada inválida | Garantia de idempotência de criação, isolamento multi-condomínio amplo, carga e disponibilidade |

US02 é coberta **parcialmente**: registro pendente, sem solicitação de aviso vinculada. US11 tem apenas verificações de autenticação/permissão deste caminho, não aceite integral de todas as personas/condomínios. US12 não é satisfeita só porque recarregar não cria registro: idempotência de POST repetido é outra propriedade. US05 (retirada) continua fora, mesmo havendo implementação no painel.

## 3. Pré-condições para teste posterior

- Recorte aprovado e ambiente isolado autorizado, sem cadastros reais. Na validação local, o teste cria suas próprias fixtures no schema temporário; isso não configura um ambiente hospedado.
- Operador de teste ativo e condomínio vinculado pela configuração existente. Morador sintético ativo com bloco, andar e apartamento completos e identificáveis; não usar telefone de terceiro.
- Instância de banco de teste e segredos no runtime apropriado. Não executar setup/seed no Worker nem testar uma base real para economizar preparação.
- Build/CI, fonte GitHub, snapshot e fonte gerenciada do hosting conferidos antes de qualquer publicação. Não presumir que o site atual contém todos os commits locais.
- Nenhuma configuração de n8n, WAHA, Redis ou IA é pré-condição da jornada. Falta desses serviços não pode ser usada para simular persistência.

## 4. Critérios verificáveis e contratos existentes

| ID | Dado / Quando / Então | Evidência a coletar posteriormente |
| --- | --- | --- |
| WS01 | Dado operador ativo, quando faz login válido e consulta sessão, então acessa o painel com identidade e permissões esperadas | `POST /api/login` 200 e `GET /api/me` 200; sem publicar senha, cookie ou CSRF |
| WS02 | Dado login e morador ativo do ambiente vinculado, quando escolhe a unidade completa e confirma descrição válida uma vez, então grava uma encomenda pendente | `GET /api/residents`; `POST /api/deliveries` 201, identificador/referência retornados e status `pending` |
| WS03 | Dada a chegada gravada, quando recarrega a página e consulta a lista, então reencontra a mesma referência e unidade com estado pendente, sem nova criação | `GET /api/deliveries` 200; comparação de ID/referência antes/depois e nenhuma repetição de POST causada pelo reload |
| WS04 | Dado formulário sem descrição ou morador inexistente/inativo, quando tenta registrar, então a operação é recusada sem nova encomenda | Contrato existente: 400 para descrição vazia; 404 para morador não encontrado/ativo. Comparar lista e contagem em ambiente isolado |
| WS05 | Dada mutação autenticada com CSRF ausente/inválido, quando solicita registro, então recusa sem gravar | 403; teste de API isolado, não manipulação de credenciais em público |
| WS06 | Dada sessão ativa, quando faz logout e repete consulta protegida, então encerra acesso | `POST /api/logout` 200, depois `GET /api/me` e `GET /api/deliveries` 401 |

O banco usa `AGUARDANDO_RETIRADA` e a API projeta `pending`. Não confundir pendência com aviso enviado ou retirada. O identificador do morador deve preservar bloco/andar/apartamento; não substituir por número do apartamento isolado.

Em timeout após POST, consultar/reconciliar a referência antes de tentar novamente: não existe garantia de idempotência de criação demonstrada aqui. Falha de banco não deve produzir confirmação fictícia; mensagem e código de falha precisam ser registrados na validação operacional, sem prometer rollback comprovado nesta spec.

## 5. Rastreabilidade e cobertura conhecida

| Camada | Fonte ou teste existente | O que ainda verificar |
| --- | --- | --- |
| Interface | [app.js](../../web/public/app.js) | Navegação real, seleção correta e reload; teste de API não prova usabilidade |
| Sessão e rotas | [server.mjs](../../web/server.mjs) | WS01, WS05 e WS06 na variante escolhida |
| Persistência | [native.mjs](../../web/native.mjs) e [db.mjs](../../web/db.mjs) | WS02–WS04 com transação e consulta posterior em banco isolado |
| Teste existente | [integration.test.mjs](../../web/tests/integration.test.mjs) | Possui sessão, entrada e retirada; conferir cobertura exata do contrato. Só executa integração quando há configuração de banco; não declarar resultado sem rodar |
| Hospedagem | [entrada Worker](../../hosting/gpt-sites/worker/index.mjs) e [driver](../../hosting/gpt-sites/src/db.mjs) | Mesma jornada no artefato publicado; snapshot não comprova versão em produção |
| CI | [workflow existente](../../.github/workflows/ci.yml) | Execução verde vinculada ao commit revisado e sem contar testes ignorados como integração |

Os links apontam implementação/testes anteriores, não PRs produzidas por esta spec nem prova de cobertura completa. Implementação adicional e testes de regressão ficam para CP04-05 após aceite, conforme lacunas realmente encontradas.

## 6. Execução e evidências exigidas para CP04-05

1. Confirmar recorte, dados sintéticos e ambiente com POD. Selecionar o commit e revisar a diferença entre fontes, sem misturar alterações locais não relacionadas.
2. Executar verificações e testes pertinentes ao caminho. Para integração, usar explicitamente banco isolado autorizado; `npm run web:test` pode carregar `.env`, portanto não executá-lo cegamente sobre configuração real. Registrar pass/fail/skip separadamente.
3. Obter revisão independente e CI no commit-alvo. Concluir publicação apenas mediante autorização específica, com vínculo auditável entre SHA GitHub, fonte/artefato gerenciado e versão do hosting; não exigir igualdade falsa de SHAs de repositórios diferentes.
4. Executar WS01–WS06 no ambiente de demonstração e confirmar persistência em nova consulta/sessão de navegação. Anexar data real, ambiente, referências sintéticas, resultados e falhas; não guardar tokens, cookies ou dados pessoais.
5. Registrar limitações, versão anterior conhecida e procedimento de retorno; não tratar plano de rollback como ensaio realizado. Preservar dados sintéticos conforme política do ambiente, sem exclusão improvisada de base/volume.

**Pronto quando:** jornada escolhida executável no ambiente publicado, persistência e recusas verificadas, evidências vinculadas ao artefato revisado, CI real e limites documentados. A [validação da API e banco](../diario/cp04-05-validacao-local.md), o [teste local no navegador](../diario/cp04-05-validacao-navegador.md) e o [ensaio online da versão existente](../diario/cp04-05-validacao-online.md) são evidências complementares. Ainda faltam CI e revisão independente no commit-alvo e a vinculação desse commit à versão hospedada.
