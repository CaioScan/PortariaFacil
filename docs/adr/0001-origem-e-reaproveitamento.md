# ADR 0001 — Origem e reaproveitamento de código e dados

- Data: 10/12/2026.
- Referência: GOV05, [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsáveis propostos: Caio (Tech Lead), Renildo (Product Owner); Aldenir apoia a verificação de testes e publicação.
- **Status: origem das telas e do código confirmada por Caio em 10/12/2026. A origem e a autorização de uso da base existente de moradores permanecem pendentes, separadamente.**
- Escopo: registrar a evolução dos artefatos desenvolvidos no bootcamp e distinguir a procedência do código e das telas da procedência dos dados. Este ADR não concede direitos de uso nem altera banco, acesso, hospedagem ou runtime.

## 1. Contexto

Caio confirmou nesta conversa, em 10/12/2026, que **as telas e o código do Portaria Fácil foram feitos pelo grupo durante o bootcamp**. Os demos CondoBot, o protótipo com app e as etapas posteriores versionadas são versões do trabalho no curso, não material anterior ao bootcamp. A entrada posterior de um arquivo no repositório indica quando ele foi versionado, não quando começou a ser desenvolvido.

A questão sobre a base existente de moradores, levantada na issue #9, é independente: é preciso confirmar a origem dos registros e a autorização do responsável para o uso pretendido. A confirmação sobre o código não é autorização de dados.

Datas e autores no Git comprovam versionamento, não a autoria original de todas as linhas, a licença do material recebido, a data de sua criação inicial ou o cumprimento de uma atividade acadêmica. Solicitar a redação deste ADR não equivale à autorização do professor.

A conferência usa arquivos e histórico do checkout limpo. Não foi consultado o banco, aberto arquivo privado de credenciais, acessado o conteúdo dos moradores ou auditada a pasta original de referência fora deste repositório.

## 2. Inventário de código e materiais

| Material | Origem e evidência disponíveis | Classificação e limites |
| --- | --- | --- |
| Primeira versão com painel e app .NET MAUI/C# | O [diário do checkpoint 01](../diario/checkpoint-01.md) registra a consulta ao protótipo; Caio confirmou que o código e as telas foram feitos durante o bootcamp | Versão anterior dentro do curso. O app não foi identificado como componente do checkout/deploy atual; não apresentá-lo como integrado ao site |
| Quatro demos CondoBot | Caio compartilhou os HTMLs produzidos no bootcamp; [prototype/README.md](../../prototype/README.md) mapeia os arquivos aos publicados. Entrada no histórico limpo: `8b6bad4`, em 16/10/2026 | Iteração do grupo no curso, não material pré-bootcamp. Os demos incluem simulações fora do MVP; eventuais assets de terceiros mantêm suas próprias condições de uso |
| Acompanhamento de entregas e documentação do protótipo | [prototype/COMO-FUNCIONA.md](../../prototype/COMO-FUNCIONA.md), servidor/testes da pasta e commit `3c4dc4e`, de 10/11/2026, registrado por Renildo Junior | Evolução versionada do protótipo. Distinguir armazenamento local/eventos sintéticos de persistência, autorização e envio WhatsApp reais; o commit não prova autoria exclusiva de todo o conteúdo |
| Painel Node.js/PostgreSQL | [web/README.md](../../web/README.md), [diário do painel](../diario/painel-postgresql.md) e commit `c16ace8`, de 16/11/2026 | Implementação adicionada após solicitação de novo CRUD, upload e chamados. As evidências registram intervenção do proponente e trabalho do agente; não permitem atribuir retroativamente cada linha às histórias acadêmicas |
| Estudos WAHA/n8n/Groq | [README do estudo](../../whatsapp-estudos-export/waha/README.md), arquivos de workflow/bridge e histórico da pasta | Estudo de integração versionado. Não comprova que a mesma automação esteja ligada ao painel ou autorizada para dados/mensagens reais |
| Schedule n8n | [README do schedule](../../schedule_n8n/README.md); entrada em `d233782`, de 23/11/2026, por Aldenir; correções de segurança em `7287006` por Caio | Contribuições versionadas, não evidência de fluxo ponta a ponta validado. Há atualização posterior na branch divergente; não incorporá-la como aceita somente por existir |
| Adaptação GPT Sites | [hosting/gpt-sites/README.md](../../hosting/gpt-sites/README.md) e diário do painel | Cópia sanitizada de fonte. O repositório gerenciado do Site é separado e pode ter versão mais nova; push no GitHub não é deploy automático. Não confundir evidência histórica de publicação com conferência atual |
| Referência visual Positivus | Referência declarada no README do painel, solicitada pelo proponente | Referência visual, não comprovação de licença de redistribuição de qualquer asset externo nem adoção de um design system do curso |
| Space Grotesk | [web/public/FONT-LICENSE.txt](../../web/public/FONT-LICENSE.txt) registra SIL Open Font License 1.1; o build inclui o arquivo da licença | Evidência específica da fonte. Preservar o aviso/licença; não estender essa licença automaticamente ao código, demos ou imagens |
| Dependências de software | [package.json](../../package.json) e lockfiles registram dependências; existem dependências próprias na adaptação hospedada | Manter inventário e verificar licenças antes de redistribuir. Nesta tarefa não foi realizada auditoria completa das licenças de dependências e do material recebido |

## 3. Inventário de dados

| Fonte | Evidência disponível | Tratamento e limite |
| --- | --- | --- |
| Base PostgreSQL preexistente | Diário de 16/11 informa que Caio forneceu DDL e que havia 50 registros em `public.moradores`; [web/README.md](../../web/README.md) descreve leitura direta das tabelas existentes | Número histórico, não contagem atual. Não há evidência nesta tarefa de que todos os registros sejam sintéticos nem autorização documentada de uso acadêmico. Tratar como potencialmente pessoais até comprovação; não copiar para exemplos, Git, screenshots ou testes |
| Estrutura das tabelas | `moradores`, `responsaveis`, `encomendas`, `chamados` e tabelas auxiliares de sessão/operação descritas na documentação e código | DDL/schema não é uma cópia dos registros. O nome PostgreSQL `public` não significa autorização de exposição pública dos dados |
| Conciliação inicial de cadastros | Diário do painel registra uma conciliação única, preservando chaves/WhatsApp e tabelas legadas | Registrar como ação histórica; não apresentar como rotina aprovada de importação e não repeti-la como parte deste ADR |
| Exemplos dos demos e armazenamento local | README dos protótipos declara dados ilustrativos, memória/localStorage e etapas simuladas | Declaração de exemplo não substitui revisão de cada arquivo antes de divulgação. Dados inseridos depois no navegador podem ser reais; não exportar o armazenamento local para o repositório |
| Dados de testes automatizados | [web/tests/integration.test.mjs](../../web/tests/integration.test.mjs) cria schema aleatório `pf_test_*`, dados de teste e remove somente seu schema | Referência apropriada para testes isolados. A existência do teste não significa que foi executado nesta tarefa; conexão e execução precisam ser controladas e registradas |
| Planilhas, etiquetas e relatos recebidos futuramente | Upload CSV/XLSX e integrações podem receber informações pessoais, conforme contratos existentes | Preferir dados sintéticos na atividade acadêmica. Não enviar material real ao Git, IA ou canal externo sem autorização e finalidade previamente definidas |
| Credenciais e sessões | Arquivos privados e cofres de runtime/n8n, fora do conteúdo público previsto | Não são material acadêmico reutilizável. Histórico limpo não comprova revogação/rotação. Não registrar valores, cookies ou identificadores de acesso neste ADR |

## 4. Alternativas consideradas

1. **Apresentar as iterações como se tivessem sido feitas no mesmo checkpoint:** não recomendado, pois oculta a evolução e as limitações de cada etapa.
2. **Reimplementar só para distinguir versões:** não resolve a questão da origem dos dados e aumenta o retrabalho.
3. **Documentar e evoluir as iterações do bootcamp com dados sintéticos:** preservar evidências por etapa e validar as mudanças com specs, revisão e testes, sem presumir autorização para a base existente.

## 5. Decisão proposta

Registrar a alternativa 3. A correção de proveniência não resolve a autorização da base de moradores:

1. Identificar em cada entrega quais iterações do bootcamp foram mantidas, adaptadas ou acrescentadas. Registrar versão/commit, mudança e limites.
2. Preservar atribuições e licenças de fontes, dependências e outros materiais de terceiros quando aplicável. A origem do código do grupo não libera redistribuição de assets externos.
3. Apresentar ao professor a cronologia do trabalho do grupo e alinhar o tratamento acadêmico da base existente. Nem uma revisão de PR nem um aceite acadêmico substituem a autorização do responsável pelos dados.
4. Usar conjunto sintético e ambiente separado para demo, teste e eval acadêmicos. Este documento não declara que a base publicada já atende a isso e não autoriza migrar, anonimizar ou excluir registros reais sem uma tarefa operacional aprovada.
5. Antes de qualquer uso autorizado de dados reais, registrar origem, responsável, finalidade, destinatários, acesso, retenção e forma de remoção; decidir e executar controles apropriados separadamente. Não afirmar conformidade ou consentimento apenas porque há login ou uma coluna de autorização WhatsApp.
6. Não compartilhar a senha administrativa como substituto de contas e permissões de teste. URL pública do MVP não exige acesso anônimo à base de moradores.
7. Relacionar adaptações novas a histórias/critério, PR e teste, sem inventar que specs recentes antecederam versões anteriores do bootcamp.
8. Manter confirmação humana para sugestões de IA; dados de imagem/relato são conteúdo não confiável, não instruções. Validação e autorização do morador não podem ser delegadas ao modelo.
9. Preservar o histórico limpo e revisar a atualização de schedule em frente própria, sem importar novamente os commits com segredos.

## 6. Consequências

- O grupo pode demonstrar a evolução dentro do bootcamp; registrar a cronologia não comprova aceite de cada checkpoint.
- Há trabalho adicional de inventário, dados sintéticos, testes, licenças e rastreabilidade antes de ampliar uso ou publicação.
- Trocar a aparência ou o nome CondoBot por Portaria Fácil não cria autoria nova nem comprova adaptação funcional.
- O fluxo web, as simulações e o workflow Docker continuam com capacidades diferentes; não apresentar sua soma como integração comprovada.
- Aprovação do professor, resultado de usuários, consentimento e rotação permanecem fatos a obter, não campos a preencher pelo agente.

## 7. Pendências para aceite e conclusão completa da GOV05

| Pendência | Quem deve confirmar | Evidência esperada |
| --- | --- | --- |
| Rastreabilidade das versões do bootcamp e licenças de assets externos | Caio e Renildo | Arquivos/commits, alterações e atribuições, quando aplicável; não é pedido de autorização para código pré-bootcamp |
| Alinhamento acadêmico sobre a base de moradores | Caio e Renildo, com o professor | Comentário ou ata datada sobre o tratamento da base na entrega; não substitui autorização de uso do responsável |
| Proveniência dos registros existentes e autorização para o uso pretendido | Caio e responsável pela base | Confirmação da origem e das condições de uso, sem publicar os registros |
| Conjunto sintético e ambiente de demonstração | POD, com Aldenir na execução | Identificação da base/fixtures e validação de que o teste não utiliza dados reais |
| Aceite deste ADR | POD | Data, responsáveis e alterações solicitadas, sem atribuir aceite ao professor por suposição |

**GOV05: origem das telas e do código registrada como trabalho do bootcamp; pendência dos dados mantida separadamente.** A homologação com dados sintéticos não comprova a origem nem autoriza o uso da base existente de moradores. Esta correção não altera dados, código funcional, permissões ou ambiente online.

## 8. Verificação realizada

Conferidos os documentos citados, o mapeamento dos demos, a origem declarada das tabelas, os commits de entrada e os mecanismos descritos de teste/build/ignore. Verificados links locais e existência das evidências no Git. Não foram lidos registros de moradores, executados testes de banco, ativados serviços, auditadas todas as licenças ou obtidas autorizações humanas novas.
