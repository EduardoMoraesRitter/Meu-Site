# Farol 4 · a velocidade automática só desce (17/12/2026)

Relato do Eduardo: no uso real, o controle automático desce para 2 ou 3 quadros/s e nunca sobe.

## Diagnóstico (lido no código e simulado)

Simulação do `speed-controller.mjs` atual, um relatório do receptor a cada 2 s, por 2 min:

| Celular simulado | Resultado |
|---|---|
| Lê 95% dos QR mostrados | fica em 12 |
| Lê 80% | fica em 12 |
| Lê 65% em qualquer velocidade (cor, foco, reflexo) | 12 → 10 → 8 → 6 → 4 → 2 em 28 s; teto salvo 3 |
| Lê 95%, mas no máximo 20 blocos/s | desce para 10; teto salvo 11 |
| Mesmo caso, segunda transferência | começa no teto salvo e desce para 9; teto 10 |

Causas:

1. **A medida confunde qualidade com velocidade.** O controle usa "blocos novos ÷ blocos mostrados". Se o celular perde 35% dos QR por cor ou foco, isso não melhora ao baixar a velocidade. O controle conclui "ficou para trás" e desce até o mínimo.
2. **O teto só desce.** Cada descida grava um teto menor por aparelho (`farol4-speed-profiles`, no transmissor). Nada sobe esse teto. A próxima transferência começa nele. Por isso piora de uma sessão para outra.
3. **Para subir precisa de 90% de leitura.** Com três canais de cor numa câmera de celular, isso é raro. Na prática o controle quase nunca sobe.
4. **Suspeita, não confirmada:** a conta usa a velocidade escolhida no controle, não a medida na tela. Se o transmissor não consegue desenhar tudo a tempo, a tela mostra menos quadros e o controle culpa o receptor.
5. A regra antiga de travamento (8 s sem bloco novo) corta 30% da velocidade e pode chegar a 1 quadro/s.

## Sobre processar mais em paralelo

- Hoje o receptor lê um quadro por vez, com 3 workers (um por canal de cor).
- Paralelo ajuda só se o gargalo for a CPU do celular. Sinal: varreduras por segundo menores que cerca de 2 × a velocidade do envio.
- Não ajuda se o gargalo for a leitura em si (cor, foco, quadro pego no meio da troca). Sinal: muitas varreduras por segundo e poucos blocos novos.
- Teto físico: a câmera costuma dar 30 quadros/s. A pesquisa de 13/11 indica não passar da metade disso, cerca de 15 quadros/s no envio.
- O receptor já manda `scans` e `fresh` ao transmissor. Com esses dois números dá para saber qual é o caso no celular do Eduardo.

## Checklist

- [ ] Eduardo: confirmar o que "tá em 10, ele nada 3" quer dizer (controle em 10 e tela mostrando 3, ou outra coisa)
- [ ] Teto aprendido: deixar de ser permanente (vale só para a sessão, ou expira e volta a testar para cima)
- [ ] Trocar o critério: medir blocos novos por segundo. Testar subir; se o ganho não vier, voltar. Descer só se descer aumentar os blocos novos por segundo
- [ ] Usar a velocidade medida na tela na conta, não a escolhida
- [ ] Mostrar no receptor varreduras/s e blocos novos/s, para separar CPU de qualidade de leitura
- [ ] Só depois disso: ler dois quadros ao mesmo tempo (fila de 2) se a medida mostrar CPU como gargalo
- [ ] Testes de unidade para os casos da tabela acima (o atual chega a 2; o novo não pode)
