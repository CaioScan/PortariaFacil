# ADR 0002 — Design system do Portaria Fácil

- Data: 10/12/2026.
- Referência: CP03-05 da [issue #9](https://github.com/CaioScan/PortariaFacil/issues/9), sugestões do slide 53 e checkpoint 03 no slide 72 do material fornecido.
- Responsável pelo registro: Caio, Tech Lead, com apoio do agente.
- **Status: aceito por Caio, Tech Lead, em 10/12/2026.** Evidência nesta conversa: "Aprovo o ADR e a escolha do Material Design 3." Não atribuir aceite aos demais integrantes ou ao professor nem confundir esta decisão com revisão independente no GitHub.
- Escopo desta entrega: decisão documental e regra no [AGENTS.md](../../AGENTS.md). Nenhuma alteração visual, instalação ou publicação.

## 1. Contexto e critérios

O painel existente usa HTML, CSS e JavaScript sem framework de interface, conforme [package.json](../../package.json), [HTML](../../web/public/index.html) e [CSS](../../web/public/style.css). Os demos herdados têm estilos distintos; o [mapa de telas](../../prototype/RASTREABILIDADE.md) distingue simulação e painel operacional.

Precisamos padronizar formulários de moradores/responsáveis, registro e retirada de encomendas, chamados, estados e feedback, sem transformar uma escolha visual em reescrita da aplicação. Os critérios são compatibilidade com a stack, consistência, acessibilidade verificável, esforço de manutenção e preservação dos fluxos existentes.

Positivus é referência visual anterior. Cor verde-lima, fonte e cartões semelhantes não comprovam adoção de um design system nem acessibilidade.

## 2. Alternativas avaliadas

| Opção sugerida no curso | Benefício | Custo/limite neste projeto | Encaminhamento proposto |
| --- | --- | --- | --- |
| shadcn/ui | Código de componentes modificável, composição e padrões reutilizáveis | A adoção da abordagem React/Tailwind apresentada no curso exigiria nova estrutura e adaptação do painel vanilla | Não adotar agora; reconsiderar se houver decisão independente de migrar a interface |
| Material Design 3 | Diretrizes de componentes, papéis visuais, estados e tokens que podem orientar nossa implementação | Usar diretrizes sem biblioteca pronta deixa implementação, manutenção e validação de comportamento sob responsabilidade do POD | **Recomendado como referência de design system**, com adaptação explicitamente documentada |
| Carbon | Sistema aberto da IBM com fundamentos, componentes e orientações de acessibilidade para produtos | Exigiria escolher uma implementação e adaptar o tema e os componentes atuais; não foi realizado piloto comparativo | Alternativa válida, não selecionada para evitar ampliar a mudança neste momento |

Não se afirma que Carbon só funciona com React nem que Material Design 3 exige MUI. MUI é uma biblioteca React distinta; instalá-la não comprova conformidade com M3. As avaliações de esforço acima são julgamentos do projeto, não benchmarks medidos.

## 3. Decisão proposta e justificativa

Adotar **Material Design 3 como referência de padrões**, implementados gradualmente em HTML semântico, CSS compartilhado e JavaScript existentes. Não instalar MUI, migrar para React/Tailwind nem substituir todos os protótipos nesta tarefa.

A escolha reduz a necessidade de mudança tecnológica apenas para padronizar a interface. A contrapartida é real: não teremos automaticamente os comportamentos, a acessibilidade ou a conformidade de componentes prontos. A expressão correta será **interface orientada por M3 com tema próprio**, não implementação integral/certificada de M3.

Preservar a marca inspirada em Positivus enquanto o POD avalia as adaptações. Aparência, espaçamentos e raios atuais não se tornam padrões M3 por este documento. Cada diferença mantida deverá ser registrada na futura PR de implementação.

## 4. Contrato de adoção após aceite

### Tokens e marca

- Centralizar os papéis de cor, tipografia, espaçamento, forma e foco no CSS compartilhado; não criar valores isolados por tela sem justificativa.
- Inventário atual, não paleta M3 validada: `--lime: #b9ff66`, `--ink: #191a23`, `--paper: #fff`, `--soft: #f3f3f3`, `--line: #dedee2`, `--muted: #65656d`, `--red: #a62929`.
- Mapear esses valores para papéis semânticos de ação, superfície, conteúdo, contorno e erro antes de expandir o tema. Verificar contraste de cada combinação e estado; verde-lima não deve ser tratado automaticamente como sucesso.
- Manter Space Grotesk e seu [arquivo de licença](../../web/public/FONT-LICENSE.txt). Definir hierarquia tipográfica e escala compartilhada na implementação; não impor fonte nova neste ADR.

### Componentes e comportamento

| Elemento | Regra a aplicar e verificar na futura implementação |
| --- | --- |
| Botões | Hierarquia primária/secundária/destrutiva consistente; estados normal, foco, pressionado, desabilitado e carregando; evitar envio duplicado |
| Campos e seleção de unidade | Labels associados, indicação de obrigatoriedade, ajuda e erro por campo; selecionar unidade cadastrada sem perder bloco/andar/apartamento |
| Tabelas e listas | Cabeçalhos claros, estados carregando/vazio/erro, filtros e ações identificáveis; conteúdo acessível em tela estreita |
| Status e feedback | Texto além da cor; distinguir encomenda registrada, aviso solicitado, entrega confirmada e retirada; nunca sugerir integração inexistente |
| Diálogos | Nome acessível, foco inicial e retorno ao acionador, operação por teclado e confirmação adequada para ação destrutiva; não esconder erro apenas em aviso temporário |
| Navegação | Indicar seção atual e permissões; esconder login após autenticação não substitui autorização no servidor |

Priorizar controles HTML nativos e classes compartilhadas. Não recriar widgets complexos sem necessidade. Novos componentes devem ter exemplo de uso e estados documentados junto à PR; não misturar silenciosamente convenções de três sistemas.

## 5. Aceite e validação futura

1. Aceite de Caio registrado em 10/12/2026; outras manifestações do POD e revisão independente devem ser acrescentadas quando ocorrerem, sem presumir concordância coletiva.
2. Uma tarefa posterior apresenta tokens e componentes-piloto de cadastro de morador e registro/retirada de encomenda, com diferenças de marca justificadas.
3. Validar teclado, foco visível, labels, erros, contraste, zoom e uso em largura móvel; anexar evidências e corrigir problemas. Esta lista é critério futuro, não auditoria executada.
4. Executar verificações e testes pertinentes, sem alterar contratos de API, permissões, dados ou integração de mensagens apenas por causa do tema.
5. Realizar o teste do protótipo com pelo menos dois usuários reais exigido no checkpoint 03, com observações e consentimento apropriado. A existência deste ADR não cumpre essa atividade.

CP03-05 tem decisão registrada e aceita por Caio, com regra no AGENTS. A adoção visual, a revisão independente e os testes com usuários não foram executados nesta entrega; a decisão não encerra o checkpoint 03 como um todo.

## 6. Fontes consultadas

Consultadas em 10/12/2026; fontes oficiais, não relatos da comunidade:

- [Material Design 3](https://m3.material.io/) e [tokens de design](https://m3.material.io/foundations/design-tokens/overview). O extrator de texto exige JavaScript nessas páginas; não foi realizada auditoria visual completa da especificação nesta entrega.
- [shadcn/ui — introdução](https://ui.shadcn.com/docs): distribuição de código e composição de componentes, não simples pacote fechado de componentes.
- [Carbon — apresentação do sistema](https://www.carbondesignsystem.com/getting-started/about-carbon): fundamentos, recursos, componentes e orientação de acessibilidade.
- [Material UI — documentação oficial](https://mui.com/material-ui/): biblioteca de componentes React; não confundir biblioteca com o sistema de design escolhido.
