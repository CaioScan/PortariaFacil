# Arquitetura — checkpoint 04

## C1: contexto do sistema (CP04-01)

Fonte editável: [contexto.c4](contexto.c4). Preparado em 10/12/2026, **aguardando revisão de Caio/POD**. Referência acadêmica: orientação C1/C2 no slide 51 e checkpoint 04 no slide 73 do PDF fornecido. Não encerra o checkpoint 04.

O modelo possui duas vistas independentes:

- `index`: painel existente, personas e serviço PostgreSQL Neon, conforme código/documentação do checkout. O morador é interessado sem seta de acesso direto: não existe login de morador comprovado nesse painel. Porteiro é persona de operação, não um perfil de autorização novo; usa conta devidamente autorizada.
- `contextoAlvo`: evolução proposta do mesmo produto, com WhatsApp e provedor de IA externo. Todos os relacionamentos desta vista são planejados. Não representa um segundo sistema implantado nem comprova integração online.

No C1, Portaria Fácil é uma caixa-preta. Node local, Worker, interface, banco lógico e automações não são desenhados como containers nesta tarefa. Neon representa o serviço gerenciado externo; o banco lógico será detalhado dentro da fronteira apropriada no C2. GPT Sites é plataforma de hospedagem, não outro sistema de negócio invocado pelo usuário: seu limite de execução será mostrado no C2/deployment. n8n, WAHA e Redis são detalhes do estudo de automação e também ficam para o C2.

### Evidências e limites

| Relacionamento ou ausência | Base conferida |
| --- | --- |
| Operadores e síndico usam painel web; administrador gerencia síndicos | [Guia do painel](../web/README.md), [servidor](../web/server.mjs) e [interface](../web/public/app.js) |
| Persistência PostgreSQL com TLS na implementação local | [Módulo do banco](../web/db.mjs); nenhuma conexão real aberta para desenhar o modelo |
| Variante hospedada é adaptação do painel, não Node e Worker simultaneamente comprovados | [Guia do snapshot hospedado](../hosting/gpt-sites/README.md); o snapshot pode divergir do serviço publicado |
| WhatsApp não é disparado pelo painel; Docker local não fica acessível automaticamente ao site | [Guia hospedado](../hosting/gpt-sites/README.md) e [estudo schedule](../schedule_n8n/README.md) |
| IA de triagem é proposta, com confirmação e fallback | [AI Canvas](../docs/produto/ai-canvas.md); sem escolha de modelo ou eval real nesta tarefa |
| Demos não comprovam login/integração do morador | [Mapa de telas](../prototype/RASTREABILIDADE.md) |

O modelo documenta estrutura conferida, não uma sondagem atual de produção. Não foram acessados banco, dados de moradores, runtime Docker ou provedores de mensagens/IA. Aviso solicitado, mensagem entregue e retirada continuam eventos distintos.

### Validar e visualizar localmente

Requer Node compatível com LikeC4 1.61.1 (a CLI declara Node >=22.23.3); usado Node 24 nesta validação. Na raiz do repositório:

```powershell
npx --yes likec4@1.61.1 validate architecture --max-warnings 0
npx --yes likec4@1.61.1 start architecture
```

O primeiro comando valida sintaxe/semântica. O segundo é opcional e abre servidor local; consulte o endereço exibido e encerre com Ctrl+C. O npx baixa a ferramenta para cache, sem adicionar dependência ao painel ou alterar package.json/lockfile. Não usar `publish` nem expor o servidor para validar localmente.

Fontes oficiais consultadas em 10/12/2026: [especificação](https://likec4.dev/dsl/specification/), [modelo](https://likec4.dev/dsl/model/), [vistas](https://likec4.dev/dsl/views/) e [CLI](https://likec4.dev/tooling/cli/). Versão fixada para reprodução, sem assumir que continuará sendo a mais recente.

## Próximas entregas, não executadas aqui

- CP04-02: C2 em LikeC4, com interface, API/Worker, banco lógico, automação Docker e protocolos, separando atual de planejado e local de hospedado.
- CP04-03: ADRs técnicos com alternativas, consequências e aceite.
- Walking skeleton: escolher jornada, validar no ambiente publicado e ligar evidências de CI/deploy ao mesmo commit.
- CP03-07: tag do checkpoint 03 continua condicionada às evidências de usuários, revisão e autorização; não foi criada para liberar este trabalho.
