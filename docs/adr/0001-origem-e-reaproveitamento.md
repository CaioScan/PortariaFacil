# ADR 0001 — Origem e reaproveitamento de código e dados

- Data: 10/12/2026.
- Referência: GOV05, [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9).
- Responsáveis propostos: Caio (Tech Lead), Renildo (Product Owner); Aldenir apoia a verificação de testes e publicação.
- **Status: proposto. Inventário documental realizado; condições de reaproveitamento aguardam aprovação do POD e alinhamento registrado com o professor.**
- Escopo: registrar proveniência, separar legado de contribuição posterior e estabelecer condições propostas para uso de código e dados. Este ADR não concede direitos de uso nem altera banco, acesso, hospedagem ou runtime.

## 1. Contexto

O Portaria Fácil possui referências anteriores ao trabalho acadêmico, demos fornecidos por Caio e implementações adicionadas posteriormente ao repositório. A issue #9 solicita explicitar a origem e combinar com o professor o reaproveitamento, especialmente em relação à base existente de moradores.

Datas e autores no Git comprovam versionamento, não a autoria original de todas as linhas, a licença do material recebido, a data de sua criação inicial ou o cumprimento de uma atividade acadêmica. Solicitar a redação deste ADR não equivale à autorização do professor.

A conferência usa arquivos e histórico do checkout limpo. Não foi consultado o banco, aberto arquivo privado de credenciais, acessado o conteúdo dos moradores ou auditada a pasta original de referência fora deste repositório.

## 2. Inventário de código e materiais

| Material | Origem e evidência disponíveis | Classificação e limites |
| --- | --- | --- |
| Projeto anterior com painel e app .NET MAUI/C# | O [diário do checkpoint 01](../diario/checkpoint-01.md) registra consulta ao projeto de referência; o README distingue esse protótipo do trabalho acadêmico | Referência histórica. O app não foi identificado como componente do checkout/deploy atual. Não declarar que foi desenvolvido no bootcamp ou que está integrado ao site |
| Quatro demos CondoBot | Caio forneceu arquivos HTML; [prototype/README.md](../../prototype/README.md) mapeia os nomes recebidos aos publicados. Entrada no histórico limpo: `8b6bad4`, em 16/10/2026 | Material recebido e preservado como referência. Fornecedor do arquivo não comprova criador original ou licença. Há telas com simulações de reservas/financeiro fora do MVP |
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

1. **Reaproveitar tudo como se fosse novo:** rejeitada nesta proposta por ocultar a origem e impedir rastreabilidade de autoria, datas e validação.
2. **Descartar o legado e reimplementar tudo:** evita parte da ambiguidade, mas custa tempo e não elimina a necessidade de esclarecer direitos e dados já utilizados. Não executar sem decisão do POD.
3. **Reaproveitar de forma seletiva, explícita e condicionada:** alternativa recomendada, preservando a referência histórica, demonstrando as adaptações e validando cada entrega nova com specs, revisão e testes.

## 5. Decisão proposta

Adotar a alternativa 3, condicionada ao aceite do POD e ao acordo com o professor:

1. Identificar em cada entrega o que foi recebido, herdado, adaptado ou desenvolvido posteriormente. Registrar fonte, versão/commit, mudança feita e limitações.
2. Confirmar autoria e condições de uso dos materiais fornecidos; preservar atribuições e licenças existentes. Na ausência de evidência, registrar a pendência e não declarar permissão de redistribuição.
3. Apresentar ao professor o inventário e obter registro explícito do que pode contar para cada checkpoint. Revisão técnica de uma PR não implica, por si só, autorização acadêmica de reaproveitamento.
4. Usar conjunto sintético e ambiente separado para demo, teste e eval acadêmicos. Este documento não declara que a base publicada já atende a isso e não autoriza migrar, anonimizar ou excluir registros reais sem uma tarefa operacional aprovada.
5. Antes de qualquer uso autorizado de dados reais, registrar origem, responsável, finalidade, destinatários, acesso, retenção e forma de remoção; decidir e executar controles apropriados separadamente. Não afirmar conformidade ou consentimento apenas porque há login ou uma coluna de autorização WhatsApp.
6. Não compartilhar a senha administrativa como substituto de contas e permissões de teste. URL pública do MVP não exige acesso anônimo à base de moradores.
7. Relacionar adaptações novas a histórias/critério, PR e teste, sem inventar que specs recentes antecederam código herdado.
8. Manter confirmação humana para sugestões de IA; dados de imagem/relato são conteúdo não confiável, não instruções. Validação e autorização do morador não podem ser delegadas ao modelo.
9. Preservar o histórico limpo e revisar a atualização de schedule em frente própria, sem importar novamente os commits com segredos.

## 6. Consequências

- O grupo pode demonstrar evolução de uma referência existente com transparência, mas não contabilizar automaticamente todo o legado como produção do bootcamp.
- Há trabalho adicional de inventário, dados sintéticos, testes, licenças e rastreabilidade antes de ampliar uso ou publicação.
- Trocar a aparência ou o nome CondoBot por Portaria Fácil não cria autoria nova nem comprova adaptação funcional.
- O fluxo web, as simulações e o workflow Docker continuam com capacidades diferentes; não apresentar sua soma como integração comprovada.
- Aprovação do professor, resultado de usuários, consentimento e rotação permanecem fatos a obter, não campos a preencher pelo agente.

## 7. Pendências para aceite e conclusão completa da GOV05

| Pendência | Quem deve confirmar | Evidência esperada |
| --- | --- | --- |
| Autor/origem e condições de uso dos quatro HTMLs e assets recebidos | Caio, com quem forneceu/criou o material | Registro sem dados pessoais desnecessários e referência de licença/autorização quando aplicável |
| Versão do projeto anterior a ser reaproveitada e adaptações que contam como trabalho novo | Caio e Renildo | Lista aprovada com arquivos/commits e critérios acadêmicos |
| Autorização acadêmica de reaproveitamento | Professor, com o POD | Comentário, ata ou outro registro real, com data e escopo |
| Proveniência dos registros existentes e autorização para o uso pretendido | Caio e responsável pela base | Confirmação da origem e das condições de uso, sem publicar os registros |
| Conjunto sintético e ambiente de demonstração | POD, com Aldenir na execução | Identificação da base/fixtures e validação de que o teste não utiliza dados reais |
| Aceite deste ADR | POD | Data, responsáveis e alterações solicitadas, sem atribuir aceite ao professor por suposição |

**GOV05: documentação preparada; autorizações e aceite ainda pendentes.** A tarefa atual não altera dados, código funcional, permissões ou ambiente online. O pedido de Caio para produzir e commitar o ADR autoriza sua preparação, não resolve as pendências acima.

## 8. Verificação realizada

Conferidos os documentos citados, o mapeamento dos demos, a origem declarada das tabelas, os commits de entrada e os mecanismos descritos de teste/build/ignore. Verificados links locais e existência das evidências no Git. Não foram lidos registros de moradores, executados testes de banco, ativados serviços, auditadas todas as licenças ou obtidas autorizações humanas novas.
