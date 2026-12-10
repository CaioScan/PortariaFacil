# CP04-02 — Containers C2 em LikeC4

Data: 10/12/2026. Caio aprovou o C1 e autorizou explicitamente C2 com execução, validação e commit separado, seguido de apresentação antes de continuar. O aceite do C1 foi registrado no guia, sem atribuí-lo aos demais integrantes.

## Executado

Criado [containers.c4](../../architecture/containers.c4), estendendo o modelo C1 com três vistas: painel local, variante hospedada e automação em estudo. Registrados tecnologias, protocolos e responsabilidades de interface, servidor/API, Worker, banco lógico, n8n, WAHA, PostgreSQL interno, Redis e banco de negócio do workflow. Atualizado o [guia](../../architecture/README.md) com evidências e limites de implantação.

Conferidos arquivos versionados da main: servidor e interface web, conexões PostgreSQL, adaptador do Worker, Compose e tipos de nós do workflow inativo. Não foram lidos valores de credenciais nem dados reais. A inspeção encontrou uma lacuna: há dois nós de memória Redis no export, mas nenhum serviço Redis no Compose de schedule. O modelo registra dependência pendente, sem inventar execução ou instalar serviço.

Separados PostgreSQL de metadados do n8n, alvo ainda não comprovado dos nós de negócio e banco lógico do painel no Neon. Configuração Gemini da main não foi promovida a escolha de modelo aprovada; versão divergente de branch não foi integrada. O estudo histórico WAHA/bridge não foi apresentado como processo adicional em execução.

## Validação

`npx --yes likec4@1.61.1 validate architecture --max-warnings 0` aprovou os dois arquivos, sem erros ou avisos e sem adicionar dependências ao projeto. O JSON calculado foi exportado para arquivo temporário fora do repositório, sem publicação.

Conferência automatizada do export: cinco vistas; C1 existente com cinco elementos/três relacionamentos e alvo com sete/seis, preservados; C2 local e hospedado com seis elementos/quatro relacionamentos cada; automação com oito/sete. A contagem C2 inclui a fronteira expandida do produto. Verificados isolamento local/hospedado, ausência de automação nas vistas do painel, ausência de painel na vista de automação e ligação do canal ao WAHA, sem atalho abstrato para a fronteira do produto.

Na primeira inspeção do export, uma relação herdada do C1 apareceu na fronteira da vista C2 e uma seta de retorno acrescentava ligação à vista C1 aprovada. O agente corrigiu a seleção da vista e a representação do evento WhatsApp, então repetiu validação e conferência; não alterou o arquivo C1 para mascarar o problema. Links locais e escopo de três arquivos foram conferidos antes do commit.

Não foram feitos testes de aplicação ou infraestrutura, sondagem de produção, conexão a banco, execução Docker, envio de mensagens, chamada de IA, eval ou inspeção visual dos diagramas. Nenhuma configuração de runtime foi alterada para fazer o desenho parecer operacional.

## Entrega e limite

Commit local exclusivo: modelo C2, guia de arquitetura e este diário. Sem push, PR, merge, tag, deploy ou avanço para ADRs técnicos. C2 preparado para revisão de Caio; a conferência de execução por Aldenir e revisão independente ainda precisam de evidências reais. Não declarar checkpoint 04 concluído nem lacunas operacionais resolvidas.
