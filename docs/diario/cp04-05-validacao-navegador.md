# CP04-05 — Walking skeleton no navegador

Data: 10/12/2026. Caio aprovou a validação local anterior e pediu testar a [jornada](../specs/walking-skeleton-v0.md) no navegador com dados de teste, registrando o resultado em commit separado antes de publicar ou avançar.

## Ambiente e execução

- Código funcional testado: `d4d1bc5`, variante Node local, com interface e API reais em loopback. PostgreSQL 17 temporário, com autenticação SCRAM e TLS, sem carregar o `.env` do projeto.
- Microsoft Edge 158.0.4370.61 em modo headless, viewport 1366 × 900, controlado por Playwright Core 1.65.2 em instalação temporária. Sem mocks de API, sessão preexistente ou tráfego da página para outras origens. Referência: [suporte a navegadores do Playwright](https://playwright.dev/docs/browsers#google-chrome--microsoft-edge).
- Fixtures sintéticas: um operador e dois moradores com o mesmo apartamento e andar em blocos distintos. Navegador, servidor e banco foram encerrados; o diretório temporário do ensaio foi removido. Sem dependência adicionada ao repositório.

## Resultado observado

| Etapa | Resultado |
| --- | --- |
| Login | HTTP 200; formulário de login saiu da tela e o painel mostrou a opção de sair |
| Seleção e validação do formulário | Ao escolher A · 2º andar · 201, só o morador correto apareceu como opção de destinatário. Descrição vazia foi barrada pelo navegador sem POST |
| Registro | HTTP 201; a referência sintética `ENC-70FCCAC1` apareceu com a unidade e o estado **Aguardando retirada** |
| Recarregamento | A página foi recarregada e a tela Encomendas reaberta. O mesmo ID, protocolo e status foram confirmados; houve um único POST e uma única linha correspondente no PostgreSQL |
| Logout | HTTP 200; login voltou à tela e consultas protegidas retornaram 401 |

O ensaio terminou sem erros JavaScript não tratados. A validação de CSRF e as demais recusas da API constam do [ensaio local anterior](cp04-05-validacao-local.md); não foram apresentadas como cliques adicionais deste teste. O cenário não cobre usabilidade com pessoas, outros navegadores/dispositivos, retirada, WhatsApp ou IA.

**Escopo da entrega:** apenas registro documental, sem mudanças no painel, push, CI remoto ou deploy. A validação do Worker e do ambiente hospedado continua pendente. Aguardar a revisão de Caio antes de publicar ou avançar.
