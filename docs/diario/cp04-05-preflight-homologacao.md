# CP04-05 — Pré-publicação do walking skeleton em homologação

Data: 10/12/2026. Caio aprovou o [teste no navegador](cp04-05-validacao-navegador.md) e autorizou publicação e execução online **somente em ambiente de teste isolado**, com dados sintéticos. A validação online não foi realizada: não foi confirmada uma base PostgreSQL hospedada exclusiva de teste.

## Verificações realizadas

- O inventário de Sites acessível nesta conta retornou somente o projeto de produção relacionado ao Portaria Fácil, sem um Site de homologação identificado. Nenhum Site foi criado ou alterado.
- O [snapshot do Worker](../../hosting/gpt-sites/README.md) foi preparado localmente a partir de `9a35479d2ffbfea948175783eba64d2cb2d88bd6`. Instalação pelas versões do lockfile, checagem de sintaxe e build passaram. SHA-256 do arquivo local `dist/server/index.js`: `ae469b3fa8a1236e4f7df32af03736e80aa34a383f35ff8285ac4e16a30a3d80`.
- O [driver do Worker](../../hosting/gpt-sites/src/db.mjs) requer `DATABASE_URL`. O PostgreSQL temporário do ensaio anterior escutava apenas em loopback e já foi encerrado. Não foi localizada configuração dedicada de teste nas variáveis de ambiente verificadas. Não foram lidas ou copiadas credenciais de produção, executadas migrações remotas ou usados dados reais.
- O build usa a identidade do manifesto do snapshot; **não publicar esse artefato como está**. A versão de homologação deve ser reconstruída com o ID de um novo Site privado. O hash acima identifica apenas a verificação local, não um artefato publicado.

## Condições para retomar

1. Identificar um PostgreSQL de homologação vazio com acesso exclusivo, preferencialmente em [projeto Neon separado](https://neon.com/docs/manage/projects). Não clonar dados de produção. Guardar a credencial em canal de configuração seguro e conferir que o usuário de teste não acessa produção; não enviar a string no chat ou versioná-la.
2. Inicializar estrutura e operador exclusivamente no banco identificado, fora do Worker. Preparar moradores sintéticos com o mesmo apartamento em blocos distintos. Não ativar WhatsApp/IA. Separar credencial de preparação da credencial de execução quando possível.
3. Criar Site de teste privado, confirmar seu ID e público antes de configurar o segredo de runtime `DATABASE_URL`. Usar configuração e manifesto próprios; conferir no pacote que o ID não é o de produção. Preservar login de operador além da restrição do hosting.
4. Validar CI/revisão do commit candidato e registrar a relação entre SHA GitHub, versão da fonte gerenciada e artefato. Publicar somente nesse Site de teste e verificar a URL e versão retornadas.
5. Repetir a [jornada aprovada](../specs/walking-skeleton-v0.md): login, seleção de unidade completa, registro, reload com mesma referência em estado pendente, contagem única no PostgreSQL e logout com acesso negado. Registrar data, versão e resultado dos critérios separadamente; não confundir CI ou build com execução online.

**Resultado:** build local do Worker aprovado. Publicação, teste online, CI remoto e evidência de execução no Worker continuam pendentes. Nenhum push, alteração de produção ou contratação foi realizado.
