# Roteiro de teste com usuários — protótipo HTML (CP03-03)

Status: **roteiro preparado; nenhuma sessão realizada**. Mínimo exigido: 2 usuários reais. Renildo conduz, Aldenir registra.

## Preparação
- Usar a central (`.\apresentar.ps1`, http://127.0.0.1:4173) com **dados fictícios**.
- Termo: "Estamos testando o protótipo, não você. Pode pensar em voz alta. Pode parar quando quiser. Registramos de forma anonimizada. Você autoriza?" (anotar sim/não).
- Não explicar a tela antes; só ler a tarefa.

## Tarefas
| # | Perfil | Tela | Tarefa | Sucesso |
|---|---|---|---|---|
| T1 | Porteiro | Entregas | Registrar a chegada de uma encomenda para o Bloco A · 31 | Salva sem ajuda |
| T2 | Porteiro | Entregas | Reavisar a encomenda mais antiga | Aciona "Reavisar" e entende o resultado |
| T3 | Porteiro | Entregas | Confirmar a retirada informando quem recebeu | Estado muda para Entregue |
| T4 | Morador | Morador + chamados | Reportar que a luz da garagem está apagada | Recebe protocolo e entende o próximo passo |
| T5 | Síndico | Painel do síndico | Achar chamados novos e marcar um como em andamento | Altera o status |
| T6 | Síndico | Painel do síndico | Aprovar um aviso da portaria | Aprova e entende que sai para moradores |

## Registro por tarefa
Tarefa | Concluiu? (sim/ajuda/não) | Tempo | Erros/hesitações | Frase do usuário | Severidade (1-3)

## Perguntas finais
1. O que foi mais fácil? 2. O que confundiu? 3. O que esperava ver e não viu? 4. Usaria no dia a dia? Por quê?
5. Você entendeu que "aviso aceito pelo n8n" não significa que o morador leu? (verifica a mensagem de estado)

## Modelo de registro (`teste-NN.md`)
Data real, perfil anonimizado, autorização, tabela por tarefa, problemas priorizados, mudanças propostas (CP03-04: antes/depois ligado à observação).
