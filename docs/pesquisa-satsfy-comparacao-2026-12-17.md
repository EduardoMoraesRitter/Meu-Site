# Comparação: satsfy.cc × eduardomoraesritter.github.io (17/12/2026)

Pedido do Eduardo: "pegar algumas ideias que tem aqui no dele e a gente montar um pouco mais, melhorar e evoluir o nosso".

## Fontes consultadas (17/12/2026)

- https://satsfy.cc/ (home, com print)
- https://satsfy.cc/about
- https://satsfy.cc/diary
- https://satsfy.cc/press
- https://satsfy.cc/projects/mapa_do_roubo_pt
- https://eduardomoraesritter.github.io/ (site no ar)
- Código: `src/pages/index.astro`, `src/pages/cv/index.astro`, `src/components/`

## Quem é

Renato Britto (satsfy): desenvolvedor de Bitcoin open source (rust-bitcoin, pago pela Spiral), ex-Coinbase. O site é Astro 5 com o tema aberto MultiTerm (https://github.com/stelcodes/multiterm-astro). O nosso também é Astro.

## O que o site dele tem

| Parte | Como é | Por que funciona |
|---|---|---|
| Home "cartão" | Foto redonda, 2 frases (cargo atual, empresa anterior, anos), links para Diary, About e Ideas | Em 5 segundos a pessoa sabe quem é e onde trabalha |
| Mapa de contribuições do GitHub | Grade de quadradinhos do último ano, "2891 contributions" | Prova de atividade, sem texto |
| Linha de redes | GitHub, Telegram, X, LinkedIn, Nostr, YouTube, Email, todos com ícone | Contato em um clique |
| Latest posts | Cartões com título, data, idioma (EN/PT), tempo de leitura, tags e imagem de capa | Projetos viram histórias, não só links |
| Projects | Cada projeto tem página própria: o problema, como fez, números reais e o que deu errado (ex.: "o site caiu 2 horas depois do lançamento") | Mostra raciocínio e resultado, não só tecnologia |
| Diary | Log diário automático: PRs abertos, revisões e merges, com contagem no topo ("12 merged · 48 reviews") | Mostra trabalho contínuo, gerado do GitHub |
| Press | Uma página com cada matéria, entrevista, post que repercutiu, com data e alcance (views, likes) | Prova social organizada |
| About | Experiência com uma linha por empresa (stack + resultado), formação, conquistas da faculdade | Versão longa do CV |
| Ideas blog | Ensaios de humanidades e filosofia | Lado pessoal, separado do técnico |
| SEO | `description`, `og:image` por página (cartão social gerado), `twitter:card`, `canonical`, RSS, `keywords` | Link bonito quando compartilhado no LinkedIn e WhatsApp |
| Busca e temas | Busca no site e cerca de 60 temas de cores | Detalhe de "dev" |
| Bilíngue | Post em PT e EN, com selo de idioma e link "Read in English" | Público do Brasil e de fora |

## O que o nosso tem hoje (site no ar, 17/12/2026)

- Home de uma página só: Hero, Conversational Architecture, 2 projetos (PDF para grafo, helpdesk por voz), About, Recent Journey, Impact & Media, Expertise, Contact.
- Páginas soltas: `/gecx/`, `/pix-golpe/`, `/ragas-lab/`, `/cv`, `/cv/pt`, `/cv/europass`, além das POCs em `public/` (farol a farol5, papel, gemini-cx-demo, claude-code, codex).
- "Recent Journey" no ar começa em Contabilizei. O título da aba no ar é "Eduardo Ritter — Developer & Creative"; no código está "Staff AI Engineer".
- Sem `meta description`, sem `og:image` e sem RSS. Link compartilhado sai sem imagem e sem resumo.
- Redes: só LinkedIn, GitHub e e-mail.
- Os POCs não têm página de história. Os do Farol só existem como app.

## O que vale trazer (proposta, por ordem de valor/esforço)

- [ ] 1. **Corrigir o básico do topo**: uma frase de quem sou, foto, título da aba igual ao do código. **Nada do emprego atual** (decisão do Eduardo, 17/12/2026).
- [ ] 2. **SEO e cartão social**: `description`, `og:image`, `twitter:card` e `canonical` em todas as páginas. Gerar uma imagem 1200×630 por página.
- [ ] 3. **Página Projetos em cartões**: título, data, selo PT/EN, tempo de leitura, tags, capa. Um cartão por POC (Farol 4, GECX, Pix golpe, Ragas lab, PDF para grafo, helpdesk por voz, Papel).
- [ ] 4. **Uma história por projeto**, no molde do Mapa do Roubo: problema, como fiz, números, o que quebrou e como resolvi. Começar pelo Farol 4 (QR RGB), que já tem testes e problemas reais anotados.
- [ ] 5. **Página Press / Impacto**: NASA Space Apps (Global Winner), IBM Behind the Code (Top 50), Câmara de São Paulo, C0D3RS, palestras e podcasts, cada um com data e link.
- [ ] 6. **Mapa de contribuições do GitHub** na home, gerado no build (sem token no navegador).
- [ ] 7. **Diário automático** a partir dos commits e PRs públicos do GitHub, com contagem do mês.
- [ ] 8. **RSS** para os posts de projeto.
- [ ] 9. **Mais redes** na linha de contato, só as que o Eduardo usa de fato (YouTube? X?). Decisão dele.
- [ ] 10. Busca no site. Baixa prioridade.

## Decisão de 17/12/2026: nada do emprego atual no site

O Eduardo pediu para não colocar nada do emprego atual. Vale para home, diário e projetos.

Segunda decisão (17/12/2026): o emprego atual fica **só no Europass e no CV em português**. A versão em inglês (para os EUA) fica sem ele.

| Onde | Antes | Feito |
|---|---|---|
| `/cv` (inglês, EUA) e o PDF EN | Cargo, clientes, e-mail do trabalho | - [x] Tirado. E-mail trocado por contato@eduardoritter.com. PDF refeito |
| `/cv/pt` | Cargo e clientes | Fica (decisão do Eduardo) |
| `/cv/europass` | Emprego atual | Fica (decisão do Eduardo) |
| `docs/` do repositório público | Pesquisa do portal interno, plano do CV com dados do portal, print dos 3 CVs | - [x] 3 arquivos movidos para `MeuSite/docs-privado/` (fora do Git, no `.gitignore`). Nomes trocados por "emprego atual" em 4 outros arquivos |
| Mensagens de commit e histórico do Git | 16 commits citam o emprego atual | Não mexido. Apagar exigiria reescrever o histórico do `main` |

## Diário de commits: dados reais (consulta de 17/12/2026)

Fonte: API do GitHub (`contributionsCollection` e busca de commits com `is:public`).

| Número | Valor |
|---|---|
| Contribuições no último ano (calendário público) | 11.065 |
| Delas em repositórios privados | 10.827 |
| Commits públicos no último ano | 219 |
| Commits públicos desde 01/11 | 106, em 3 repositórios: site (62), tpyo-mcp (23), ragas-lab (15) |
| Depois do filtro (sem emprego atual, clientes, `docs(cv)` e merges) | 56 |

- O calendário público do GitHub mostra só a contagem dos privados, sem nome de repositório. Ele não expõe o trabalho do emprego atual.
- O `Obsidian-Vault` é privado. Ele aparece na busca autenticada, mas não aparece para visitantes.
- Exemplo pronto: `docs/mockups/exemplo-diario-commits.html` (prints `exemplo-diario-commits.png` e `-2.png`). Gerador: `docs/mockups/gerar-exemplo-diario.py`.
- Regras do filtro: só repositório público; tirar mensagens com as palavras da lista local `docs/mockups/bloqueio.local.txt` (fora do Git); tirar `docs(cv)` e merges; nome do projeto pelo escopo do commit (`feat(farol4)` vira "Farol 4").
- Problema: mensagens misturam português e inglês. Para o diário ficar bonito, escrever commits num idioma só daqui para a frente.

## O que ele tem e nós não tínhamos pensado

| Ideia dele | Como ficaria no nosso |
|---|---|
| Selo "AI Assisted Writing · Claude" no texto escrito com IA | Selo honesto nos posts feitos com Claude. Combina com o tema do site (IA) |
| Post de método: "PR Review Checklist", lista de livros técnicos | Posts com as regras que você já usa: como trabalho com subagentes, loop engineering, revisão com crítico independente, checklist de avaliação de RAG |
| Blog de Ideias separado do técnico | Publicar uma parte das suas Ideias do Obsidian (só as que você escolher) |
| Projeto curto com "como confirmar o dado" (Find Mass: hora, fonte e data de conferência) | Mostrar nos projetos "o que confere e o que não confere", como você já faz nas notas |
| Press com alcance medido dos próprios posts (472 mil views) | Página Impacto com números dos seus posts no LinkedIn e das palestras |
| Post fixado no topo (PINNED) e "More Posts" no fim de cada post | Fixar o melhor projeto; ligar um post ao próximo |
| RSS por seção | RSS dos projetos |
| TCC como página de projeto (95 min de leitura) | Seu MBA ou o projeto da NASA Space Apps como página longa |
| Botão flutuante "Back" | Voltar em páginas longas |

## O que não trazer

- 60 temas de cores: o nosso já tem claro e escuro.
- Chave PGP, lista de todas as matérias da faculdade, blog de religião e filosofia: não servem ao objetivo do site (vaga de AI Engineer).
- Copiar textos ou imagens dele. Só a estrutura e as ideias.

## Não conferi

- A licença do tema MultiTerm. Se formos aproveitar código dele, conferir antes.
- Como o mapa de contribuições dele é gerado (no build ou no navegador).
