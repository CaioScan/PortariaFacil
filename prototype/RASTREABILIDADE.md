# CP03-01 — origem e rastreabilidade das telas

Data: 10/12/2026. Entrega: inventário técnico das telas existentes e sua relação com US01–US12. **Não representa telas novas geradas a partir de specs nem teste de usabilidade realizado.** A interpretação do fluxo ainda requer revisão do PO e validação com usuários.

Fontes: [processo e escopo, seção 10](../docs/produto/processo-e-escopo.md#10-histórias-e-critérios-de-aceite), [origem dos demos](README.md#origem), [ADR 0001](../docs/adr/0001-origem-e-reaproveitamento.md) e código versionado. O slide 52 orienta histórias → HTML → validação do fluxo; o slide 72 exige teste com dois ou mais usuários. Este mapa organiza o que existe antes da próxima tarefa de prototipação.

## 1. Como interpretar o mapa

- **Referência recebida:** HTML fornecido por Caio, com origem original e condições de uso ainda a comprovar. O Git comprova publicação, não autoria original.
- **Evolução versionada:** adaptação presente no histórico, sem atribuir autoria exclusiva ao autor do commit nem afirmar que nasceu de uma spec já aprovada.
- **Simulação:** alteração em memória/localStorage ou conversa roteirizada; não prova autenticação, banco, IA ou envio real.
- **Implementação operacional:** painel/API existentes, ainda sujeitos às limitações de integração e ao recorte aprovado.
- **Cobertura parcial:** há elementos úteis à história, mas não todos os critérios e evidências exigidos. Um botão ou tela desenhada não significa aceite da história.

## 2. Inventário das telas e origens

| ID | Arquivo/tela | Origem e evidência | O que pode ser observado no código | Limite |
| --- | --- | --- | --- | --- |
| T01 | [index.html](index.html) — central | Central agregadora incluída no conjunto versionado em `c16ace8`; reúne referências e evolução anteriores | Menu para cinco experiências, iframe e consulta à configuração da demonstração | É navegação de apresentação, não uma jornada de morador nem integração entre os bancos das telas |
| T02 | [acompanhamento-entregas.html](acompanhamento-entregas.html) | Evolução do protótipo; versão explicada no commit `3c4dc4e` e em [COMO-FUNCIONA.md](COMO-FUNCIONA.md) | Registro, busca/filtros, solicitação de aviso, reaviso, histórico de tentativas e confirmação de retirada com recebedor | Registros no localStorage; sem autenticação ou banco compartilhado. O servidor pode encaminhar evento ao webhook, cuja confirmação não é entrega WhatsApp |
| T03 | [demo-morador-sindico.html](demo-morador-sindico.html) | Recebido como `Demo_ CondoBot — Morador + Síndico.html`; publicado em `8b6bad4` | Conversa com escolhas roteirizadas e atualização visual de chamados/reservas | Não executa fetch de backend ou chamada de IA; textos e confirmações são simulações, não registro real de protocolo |
| T04 | [painel-sindico.html](painel-sindico.html) | Recebido como `CondoBot — Painel do síndico.html`; publicado em `8b6bad4` | Dados de exemplo de chamados, status, encomendas, avisos e métricas; controles no navegador | Sem autenticação e sem fetch ao backend; simula capacidade administrativa. Reservas, financeiro e mural não provam escopo do MVP |
| T05 | [onboarding.html](onboarding.html) | Recebido como `Onboarding — CondoBot.html`; publicado em `8b6bad4` | Etapas de cadastro do condomínio, conexão ilustrativa de WhatsApp/agenda e preenchimento assistido | Não é aprovação do vínculo de morador. `claude.use` depende do ambiente original; botão de conexão não comprova integração |
| T06 | [painel-comunicacao.html](painel-comunicacao.html) | Recebido como `Painel de Comunicação — CondoBot.html`; publicado em `8b6bad4` | Composição/aprovação de avisos e mural em memória, com alternância de perfil demonstrativa | Aprovar aviso não equivale a aprovar vínculo de apartamento; não envia WhatsApp nem aplica autorização real |
| W01 | [web/public/index.html](../web/public/index.html) e [web/public/app.js](../web/public/app.js) — painel operacional | Implementação adicionada em `c16ace8`, documentada no [diário do painel](../docs/diario/painel-postgresql.md) | Login, visão geral, unidades, moradores, síndicos, encomendas, retirada, chamados e importação; dados pela API | É uma interface HTML/JS com várias vistas, não seis novos HTMLs em prototype. Não possui o fluxo completo de morador/WhatsApp/IA. Snapshot hospedado deve ser conferido separadamente |

O inventário contém **seis arquivos HTML em prototype e uma interface operacional adicional**. T01 inclui os demais demos sem unificar sua persistência. Não contar o mesmo iframe como outra implementação de uma história.

## 3. Matriz US01–US12

As histórias e critérios originais permanecem em processo e escopo. Esta associação é feita agora para análise, não uma declaração de que aqueles critérios precederam a criação das telas herdadas.

| História | Tela/fluxo existente aproveitável | Evidência/cobertura atual | Falta para atender à história completa |
| --- | --- | --- | --- |
| US01 — vínculo e contato | T05 como referência de entrada; W01 para cadastros de unidades/moradores | Parcial: cadastro operacional, mas T05 configura condomínio e não aprova o morador | Desenhar solicitação/aprovação de vínculo e verificação do número; provar bloqueio de consulta do morador não autorizado |
| US02 — chegada e aviso | T02; W01/encomendas | Parcial: formulário e pendência; T02 solicita evento ao servidor; W01 persiste encomenda | Integrar solicitação real de aviso à persistência/autorização e exibir seu estado; não afirmar envio pelo registro no banco |
| US03 — falha do canal | T02/histórico de tentativas | Parcial: mantém registro local e diferencia falha/recebimento do evento; há testes do contrato do servidor | Comprovar no fluxo integrado que falha de WhatsApp preserva a pendência e não vira confirmação falsa de entrega/leitura |
| US04 — reaviso | T02/botão Reavisar | Parcial: histórico e nova tentativa sobre a referência local | Reaviso autenticado no fluxo operacional, sem duplicação e com resultado real do canal. Não está comprovado no painel publicado |
| US05 — retirada | T02/modal de retirada; W01/encomendas | Parcial: pede recebedor; API operacional tem finalização e testes de retirada; T02 continua local | Validar com usuário e evidência do fluxo escolhido que recebedor, operador, horário e bloqueio de retirada repetida são preservados |
| US06 — abertura de chamado | T03/conversa; W01/chamados | Parcial: T03 roteiriza abertura; W01 exige dados e persiste chamado pela API | Validar solicitação dos campos faltantes no canal escolhido e só fornecer protocolo real após gravação; simulação não prova integração |
| US07 — conferência da IA | T03 apenas como referência de interação; W01 como destino pretendido | Lacuna: conversa não executa modelo e painel não exibe proposta de resumo/categoria para correção e confirmação | Projetar e testar apresentação/correção/aceite da sugestão e fallback manual, segundo o AI Canvas; não atribuir essa capacidade aos demos atuais |
| US08 — responsável e atendimento | T04/status ilustrativo; W01/chamados | Parcial: painel operacional permite responsável e transição; demo visualiza status | Demonstrar fluxo autorizado com responsável e solicitação de aviso ao morador; alteração apenas no navegador não basta |
| US09 — solução | T04/status; W01/formulário de chamado | Parcial: backend exige solução/justificativa para encerramento, conforme contratos/teste existentes | Validar formulário com usuários, recusa sem solução e comunicação do resultado ao morador no canal aprovado |
| US10 — reabertura | W01/chamados | Parcial: formulário/API e histórico contemplam reabertura com motivo | Completar pedido pelo morador autorizado e aviso ao síndico; não foi identificado fluxo completo disso nos HTMLs herdados |
| US11 — isolamento | W01/login, sessão e API | Parcial: backend e testes têm bloqueios de sessão/origem/condomínio; os demos não têm autorização real | Testar as permissões do morador e a integração com número/vínculo; não usar alternância visual de perfil como mecanismo de acesso |
| US12 — deduplicação | W01 como base de persistência; T02 como referência de histórico | Parcial: há proteções contra duplicação em operações específicas, como retirada/importação | Cobrir idempotência do mesmo evento nos canais de integração e confirmar que tentativas não criam outro registro. Importação sem repetição não prova deduplicação de todo webhook |

Nenhuma linha marca aceite integral ou teste com usuário concluído. Uma falha ou lacuna de integração não invalida o material visual como referência, mas impede tratá-lo como evidência de MVP ponta a ponta.

## 4. Evidências de código e testes já existentes

- [prototype/delivery-server.test.mjs](delivery-server.test.mjs): serve as seis páginas, impede exposição de arquivos privados, valida eventos e distingue configuração ausente, origem e encaminhamento ao webhook de teste.
- [prototype/delivery-server.mjs](delivery-server.mjs): limite entre navegador e webhook; não é backend de autenticação e persistência das encomendas.
- [web/native.mjs](../web/native.mjs) e [web/server.mjs](../web/server.mjs): regras operacionais de banco, sessão, retirada e chamados. Não as inferir a partir de um rótulo da interface.
- [web/tests/integration.test.mjs](../web/tests/integration.test.mjs): contratos de cadastros, retirada, sessões, isolamento, importação e ciclo de chamados com schema sintético isolado. A existência desse arquivo não comprova execução do banco nesta tarefa.
- [scripts/build.mjs](../scripts/build.mjs): valida a sintaxe dos scripts dos seis HTMLs e empacota a central. Build não comprova usabilidade nem integrações externas.

## 5. Próximo passo de prototipação, sujeito a aprovação

CP03-02 deve selecionar histórias do recorte aprovado, criar/ajustar HTML simples e registrar a origem de cada alteração. Não refazer todos os demos, redesenhar cores ou adicionar reservas/financeiro só porque há telas de exemplo.

Lacunas prioritárias candidatas: entrada/vínculo do morador (US01), estados de aviso e falha/reaviso (US02–US04) e confirmação/correção de sugestão de IA (US07). A priorização pertence ao PO/POD; este mapa não altera MoSCoW nem cria histórias aprovadas novas.

Em cada adaptação futura, registrar: tela, história, critério, ponto de partida, alteração nova, commit/PR, teste técnico e sessão real com usuário. Validar o fluxo antes de aplicar o design system definido em ADR.

## 6. Validação deste inventário e limites

Conferência estática de títulos, ações, chamadas externas, armazenamento e evidências de origem dos seis HTMLs, além das vistas e contratos do painel. Links e cobertura das doze histórias conferidos. Executados o build existente dos protótipos e os sete testes do servidor de demonstração, com webhook local simulado; nenhum WhatsApp ou modelo de IA real foi acionado.

Não foram alterados HTMLs, serviços ou critérios funcionais, nem executados banco, sessões de usabilidade ou validação com dois usuários. O teste técnico dos endpoints da demonstração não é teste de navegação com pessoas.
