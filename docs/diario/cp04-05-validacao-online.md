# CP04-05 — Validação online em homologação

Data: 10/12/2026. Caio identificou o [site existente](https://portaria-facil-gestao.scannn.chatgpt.site/) como homologação e confirmou que a base vinculada é exclusiva de teste, sem moradores reais. Ele fez login na aba compartilhada e autorizou o ensaio com dados sintéticos. O agente reutilizou essa sessão, sem acessar a senha.

## Versão testada

Sites retornou publicação bem-sucedida para a versão 3, commit `2e287ee1f3befb0de8d9312a49a64410bde493de` no repositório de fonte gerenciado. Essa é a versão hospedada existente, não o commit GitHub desta evidência. Não foi feito novo deploy, push ou alteração de audiência.

## Resultados observados

| Etapa | Resultado |
| --- | --- |
| Acesso ao painel | Sessão autenticada entregue por Caio; menu protegido disponível |
| Dados de teste | Criados via painel: unidade `QA-CP0405 · 9º andar · 9901` e morador identificado como sintético, sem autorização de avisos |
| Formulário | A seleção da unidade escolheu o destinatário sintético. A descrição vazia foi bloqueada; o formulário permaneceu aberto |
| Registro | Após um envio válido, o painel exibiu `ENC-253DD68A`, com a unidade esperada e estado **Aguardando retirada** |
| Recarregamento | A página foi recarregada e Encomendas foi aberta novamente. A mesma referência, unidade e situação reapareceram, com uma única linha para a descrição do ensaio |
| Logout | O login voltou após sair e recarregar; o menu protegido deixou de aparecer, e a API de encomendas respondeu com recusa de acesso |

O único registro de encomenda e os cadastros auxiliares foram deixados na base de teste para conferência. Não houve retirada, disparo de WhatsApp, chamada de IA ou consulta direta ao Neon. A persistência observada é a obtida pela interface após recarregar, não uma contagem SQL independente. Não foram repetidos no site os testes de CSRF ou de morador inexistente já cobertos [localmente](cp04-05-validacao-local.md).

**Resultado:** a jornada mínima passou na versão online existente. Ainda falta vincular o artefato hospedado ao commit-alvo revisado no GitHub, com evidência de CI, e registrar a revisão independente antes de fechar o checkpoint.
