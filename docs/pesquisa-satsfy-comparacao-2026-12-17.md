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
- "Recent Journey" no ar começa em Contabilizei. **A Deloitte não aparece no site.** O título da aba no ar é "Eduardo Ritter — Developer & Creative"; no código está "Staff AI Engineer".
- Sem `meta description`, sem `og:image` e sem RSS. Link compartilhado sai sem imagem e sem resumo.
- Redes: só LinkedIn, GitHub e e-mail.
- Os POCs não têm página de história. Os do Farol só existem como app.

## O que vale trazer (proposta, por ordem de valor/esforço)

- [ ] 1. **Corrigir o básico do topo**: cargo atual (Applied AI Engineer / Forward Deployed na Deloitte), uma frase de quem sou, foto. Pôr a Deloitte no "Recent Journey". Igualar o título da aba.
- [ ] 2. **SEO e cartão social**: `description`, `og:image`, `twitter:card` e `canonical` em todas as páginas. Gerar uma imagem 1200×630 por página.
- [ ] 3. **Página Projetos em cartões**: título, data, selo PT/EN, tempo de leitura, tags, capa. Um cartão por POC (Farol 4, GECX, Pix golpe, Ragas lab, PDF para grafo, helpdesk por voz, Papel).
- [ ] 4. **Uma história por projeto**, no molde do Mapa do Roubo: problema, como fiz, números, o que quebrou e como resolvi. Começar pelo Farol 4 (QR RGB), que já tem testes e problemas reais anotados.
- [ ] 5. **Página Press / Impacto**: NASA Space Apps (Global Winner), IBM Behind the Code (Top 50), Câmara de São Paulo, C0D3RS, palestras e podcasts, cada um com data e link.
- [ ] 6. **Mapa de contribuições do GitHub** na home, gerado no build (sem token no navegador).
- [ ] 7. **Diário automático** a partir dos commits e PRs públicos do GitHub, com contagem do mês.
- [ ] 8. **RSS** para os posts de projeto.
- [ ] 9. **Mais redes** na linha de contato, só as que o Eduardo usa de fato (YouTube? X?). Decisão dele.
- [ ] 10. Busca no site. Baixa prioridade.

## O que não trazer

- 60 temas de cores: o nosso já tem claro e escuro.
- Chave PGP, lista de todas as matérias da faculdade, blog de religião e filosofia: não servem ao objetivo do site (vaga de AI Engineer).
- Copiar textos ou imagens dele. Só a estrutura e as ideias.

## Não conferi

- A licença do tema MultiTerm. Se formos aproveitar código dele, conferir antes.
- Como o mapa de contribuições dele é gerado (no build ou no navegador).
