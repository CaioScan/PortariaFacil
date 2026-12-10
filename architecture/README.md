# Arquitetura — checkpoint 04

## C1: contexto do sistema (CP04-01)

Fonte editável: [contexto.c4](contexto.c4). **Aprovado por Caio em 10/12/2026**, nesta conversa: "Aprovo o C1." Não atribuir aprovação aos demais integrantes ou ao professor nem revisão independente no GitHub. Referência acadêmica: orientação C1/C2 no slide 51 e checkpoint 04 no slide 73 do PDF fornecido. Não encerra o checkpoint 04.

O modelo possui duas vistas independentes:

- `index`: painel existente, personas e serviço PostgreSQL Neon, conforme código/documentação do checkout. O morador é interessado sem seta de acesso direto: não existe login de morador comprovado nesse painel. Porteiro é persona de operação, não um perfil de autorização novo; usa conta devidamente autorizada.
- `contextoAlvo`: evolução proposta do mesmo produto, com WhatsApp e provedor de IA externo. Todos os relacionamentos desta vista são planejados. Não representa um segundo sistema implantado nem comprova integração online.

No C1, Portaria Fácil é uma caixa-preta. Neon representa o serviço gerenciado externo; o banco lógico é detalhado no C2. GPT Sites é plataforma de hospedagem, não outro sistema de negócio invocado pelo usuário. As vistas C2 abaixo identificam limites de execução; não constituem modelo de deployment completo.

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

## C2: containers e limites de execução (CP04-02)

Fonte editável: [containers.c4](containers.c4), que estende os sistemas do C1. **Aprovado por Caio em 10/12/2026**, nesta conversa: "Aprovo o C2." Não equivale a conferência de runtime por Aldenir ou revisão independente no GitHub. "Container" no C4 é uma unidade de execução ou armazenamento, não necessariamente um container Docker.

| Vista | Unidades e fronteiras | Comunicação |
| --- | --- | --- |
| `containersLocal` | Interface no navegador; um processo Node serve assets e API; banco lógico hospedado no Neon | HTTP mesma origem, JSON/upload, cookie de sessão e CSRF; SQL por `pg` com PostgreSQL/TLS |
| `containersHospedado` | Interface no navegador; um Worker serve assets e API no GPT Sites; banco lógico no Neon | HTTPS mesma origem; driver Neon serverless com fetch e WebSocket. Não há Node local chamado pelo Worker |
| `containersAutomacao` | Estudo separado: n8n, WAHA, PostgreSQL interno, Redis requerido e banco de negócio a configurar | HTTP na rede Docker; PostgreSQL/TCP interno; Redis e credencial do banco de negócio pendentes; serviço de IA externo configurado no export |

O banco lógico do painel é um único elemento reutilizado nas duas vistas, não dois bancos novos nem prova de que as configurações privadas apontem para a mesma instância. A fronteira do produto inclui sua responsabilidade sobre dados, mas a hospedagem física pertence ao Neon; não desenhamos PostgreSQL dentro do processo Node ou Worker. O navegador também não executa dentro desses servidores.

### Evidências adicionais de C2

- [Servidor local](../web/server.mjs), [cliente web](../web/public/app.js) e [conexão local](../web/db.mjs): um servidor, chamada `/api`, atualização a cada 30 segundos, permissões e TLS. Atualização periódica não é push de celular.
- [Entrada do Worker](../hosting/gpt-sites/worker/index.mjs) e [banco da adaptação](../hosting/gpt-sites/src/db.mjs): assets/API no Worker, `Pool`, `poolQueryViaFetch` e configuração de WebSocket. Fonte é snapshot, sem conferência de paridade com o site atual.
- [Compose de schedule na main](../schedule_n8n/docker-compose.yml): n8n, WAHA e PostgreSQL 16; portas em loopback; dados internos do n8n em `postgres:5432`. Sua existência não comprova containers em execução.
- [Workflow da main](../schedule_n8n/assistent_service_n8n.json): export inativo; nós PostgreSQL, WAHA, dois nós de memória Redis e três nós de modelo Google Gemini. Credenciais não foram abertas; alvo do banco de negócio não foi presumido.

### Lacunas e exclusões explícitas

1. **Redis não está declarado nesse Compose**, embora o workflow e o guia o exijam. Pode haver instalação externa, mas não há evidência disso nesta tarefa. O modelo registra dependência pendente; não provisiona serviço nem corrige o Compose.
2. PostgreSQL interno do n8n é distinto, por responsabilidade, do banco de negócio dos workflows. Não se assume que estes usem Neon ou o PostgreSQL interno só porque existe um nó SQL.
3. `WHATSAPP_HOOK_URL` aponta para a URL base do n8n no Compose; não comprova correspondência com a rota do webhook importado. HTTP interno não é promessa de webhook público autenticado.
4. Não existe seta painel/Worker → n8n ou → WAHA: integração online ainda não comprovada. O estudo local não roda dentro do Worker. Aprovação do C1 não autoriza expor Docker por túnel.
5. Gemini é configuração do export da main, **não decisão aceita de provedor/modelo**. A branch schedule divergente foi auditada anteriormente, mas não foi integrada nesta tarefa; não misturar sua configuração Nemotron com esta base.
6. O estudo anterior [WAHA/bridge](../whatsapp-estudos-export/waha/README.md) é alternativa histórica, não serviço simultâneo da stack schedule. Não foi incluído como processo ativo nem houve unificação de stacks.
7. Morador não ganha login por este diagrama; a vista de automação não comprova entrega/leitura, OCR, triagem correta, autorização ou retirada. A política de confirmação humana do AI Canvas continua requisito de evolução, não certificação do workflow atual.

### Validação e reprodução

Os comandos de validação/visualização acima agora carregam ambos os arquivos `.c4`: duas vistas C1 e três C2. A CLI fixada valida referências e sintaxe; o modelo calculado é conferido para isolamento entre variantes e ausência de ligações fictícias. Validade da DSL não substitui testes de runtime, inspeção visual ou revisão humana. Orientação oficial complementar: [extensão de modelos](https://likec4.dev/dsl/extend/) e [seleção das vistas](https://likec4.dev/dsl/views/predicates/).

## Decisões técnicas relacionadas (CP04-03)

As decisões de [canal WhatsApp](../docs/adr/0003-canal-whatsapp.md), [IA assistiva](../docs/adr/0004-ia-assistiva-chamados.md), [PostgreSQL e isolamento](../docs/adr/0005-postgresql-e-isolamento.md) e [hospedagem](../docs/adr/0006-hospedagem-e-publicacao.md) foram aceitas por Caio em 10/12/2026, após a entrega separada de CP04-03. Documentam alternativas, recomendações e condições para evolução; esse aceite não altera a topologia em execução nem substitui validação operacional.

## Jornada candidata ao walking skeleton (CP04-04)

[Recorte e contrato de verificação](../docs/specs/walking-skeleton-v0.md): login de operador → seleção de morador de teste já cadastrado → registro de chegada pendente → recarregamento com persistência → logout. Proposta aguardando revisão específica, sem promessa de WhatsApp/IA, retirada ou MVP completo. A jornada atravessa navegador, API e banco lógico nas variantes local/hospedada do C2; somente execução posterior poderá comprovar o caminho no ambiente publicado.

## Próximas entregas, não executadas aqui

- CP04-03: acompanhar condições de implementação dos ADRs aceitos, sem presumir confirmação operacional.
- CP04-04/05: aprovar a jornada proposta, validar no ambiente publicado e ligar evidências de CI/deploy ao mesmo commit.
- CP03-07: tag do checkpoint 03 continua condicionada às evidências de usuários, revisão e autorização; não foi criada para liberar este trabalho.
