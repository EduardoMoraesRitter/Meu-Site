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
- [x] Teto aprendido deixou de ser permanente. O app apaga a chave antiga `farol4-speed-profiles` ao abrir. Cada transferência acha o próprio nível.
- [x] Novo critério em `speed-controller.mjs`: mede blocos novos por segundo (média de 2 relatórios, depois de 5,5 s da última troca). Testa um passo e só fica com ele se render pelo menos 5% a mais. Se não render, volta e espera 30 s (60, 120, até 240 s se falhar de novo). Prefere subir. Só testa descer quando o receptor lê menos de 70% dos QR mostrados.
- [x] A conta usa os quadros/s medidos na tela. Se a tela mostra menos de 85% do pedido, não sobe e avisa.
- [x] Receptor mostra "Câmera: N imagens/s" antes da leitura de QR/s e blocos novos/s.
- [x] Testes de unidade: 13 casos em `tests/farol4-speed-controller.test.mjs`. Contra o controle antigo, 4 deles falham (cai para 2). Suíte farol4: 133 passam, 1 pulado.
- [x] Teste na página (Chrome, servidor local, receptor simulado por mensagens): ver resultados abaixo.
- [ ] Teste com dois celulares (Eduardo)
- [ ] Só depois disso: ler dois quadros ao mesmo tempo (fila de 2), se "Câmera: N imagens/s" ficar abaixo de cerca de 2 × a velocidade do envio

## Resultados (17/12/2026)

Simulação, 5 min, um relatório a cada 3 s:

| Celular simulado | Antes | Agora |
|---|---|---|
| Lê 65% dos QR em qualquer velocidade | cai para 2 em 28 s | fica em 12; média 21,0 blocos/s, contra 21,5 do ideal (as sondagens para baixo custam ~2%) |
| Bom, começando em 3 | teto salvo segurava | sobe para 12 em 78 s |
| Aguenta 6 e perde dados acima disso, começando em 12 | — | 12 → 10 → 8 → 6, testa 4 e 7, fica em 6 |

Página real no Chrome (transmissor de verdade; receptor simulado mandando relatórios a cada 1 s):

- Leitura de 65%: testou 10 duas vezes, voltou para 12 nas duas. Nunca ficou abaixo de 10. Avisos mostrados: "O receptor perde muitos QR: testando 10 quadros/s." e "10 quadros/s não trouxe mais blocos: voltando para 12 quadros/s."
- Celular bom, controle posto em 3: subiu 3 → 12 em 100 s (uma tentativa de 10 para 11 não rendeu na primeira vez e foi refeita 30 s depois).
- A chave antiga do teto sumiu ao recarregar a página. Nenhum erro no console.

Limites: nada disso foi medido com câmera de verdade. O receptor foi simulado. O ruído real das medidas no celular pode fazer o controle trocar de passo mais vezes.

## Comportamento a saber

- Mexer no controle deslizante reinicia o controle automático, e ele volta a testar na hora. Os botões "Mais devagar" e "Mais rápido" seguram a escolha por 30 s antes de o automático voltar a testar.
- A regra de travamento (8 s sem bloco novo corta 30%) continua. Depois dela o controle espera 30 s e volta a subir; antes, o teto gravado impedia.

## Lateral do envio no desktop (17/12/2026)

Pedido do Eduardo: a lateral tinha texto demais e rolagem demais.

- [x] Nova ordem (só em telas a partir de 951 px): status, progresso e velocidade, botões Transmitir e Mostrar QR lado a lado, arquivo, opções, vídeo → prints/áudio, Supabase e sala, conexão, rodapé
- [x] Escondidos na lateral do desktop por repetirem outro controle: "Escolher novo arquivo" (o seletor de arquivo faz o mesmo), "Enviar só o áudio de um vídeo" (o painel "Vídeo → prints ou somente áudio" faz o mesmo), a linha de partes internas, "*Inclui repetições" e a frase do receptor que repete o aviso
- [x] Texto do modo automático encurtado; espaços e alturas menores na lateral
- [x] Celular e telas menores não mudam (todo o CSS novo fica em `@media(min-width:951px)` e só vale dentro de `.senderSidebar`)

Medido no Chrome, janela de 1442 × 902, mesmo arquivo de 500 kB, versão anterior servida lado a lado:

| Medida | Antes | Depois |
|---|---|---|
| Altura da lateral sem arquivo (espaço visível 796 px) | 993 px (rola) | 669 px (não rola) |
| Altura da lateral com arquivo | 1.341 px (rola 545 px) | 973 px (rola 177 px) |
| Onde fica o botão Transmitir | 897 px, abaixo da dobra | 499 px, visível |

Print: `docs/farol4-lateral-depois-2026-12-17.png`. Os testes de navegador em `tests/*-browser.js` precisam do Playwright, que não está instalado nesta máquina; não rodaram.
