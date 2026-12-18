# Rule & Space East — Branding Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds confident, serif-led agency sites in a deep green and off-white palette.

## Goal
Build a 1:1 replica of Rule & Space East, a fictional Portuguese branding agency (page title "Página não encontrada – Rule & Space East" on the 404). One `index.html` with hash routes: home, `#/blog`, `#/contactos` (also reached from `#/contact`), and any other path (`#/pricing`, `#/about`, `#/careers`) showing the 404 page. The site copy is Portuguese and stays Portuguese, verbatim.

## Rules
- Colours (visual estimates): off-white `#F5F3EF` background, black `#111111` text, deep green `#0B3D2E` for headings, buttons and the footer block, white cards, a pale teal `#7FB5A8` vertical tab "W. Honors" on the right edge, gold `#C9A227` "OURO" and silver `#C0C0C0` "PRATA" badges. Very large serif for the hero, smaller sans for body text. Generic stacks.
- Imagery is CSS only: a huge dark-green 3D-looking "m" panel in the hero, flat green blog cards with white titles, a dark full-screen showcase block. No `<video>` tag (the source had background video markup, but nothing playing was visible), no external images.
- The showcase block is unreadable in the source: a dark full-screen block, no controls, no moving image. Render it plainly.
- FAQ: eight closed questions; only three were recorded ("O que é uma agência de Branding?", "O que é Branding?", "Quero trabalhar com a Rule & Space East. Como funciona?"). Answers were never opened, so none are invented.
- The service cards list only recorded items (Naming, Logótipo, E-Commerce, Vídeo Corporativo); the full lists were not recorded.
- Prices exist only on the 404 page as suggested shop products, in Portuguese euro format; the order of the suggestions varies between views.
- Cookie banner at the bottom at all times, buttons do nothing. No loader, carousel, marquee, counter animation or pop-up. Hover colour changes take 300 ms.
- Unverified: FAQ opening, cookie buttons, language switch, newsletter and form submission, mobile layout.
- Desktop only observed.

---

# Replica Specification

## §1 Header
Wordmark "Rule & Space East"; navigation "Cultura", "Serviços", "Loja", "Blog"; language button "PT"; pill button "Marcar Reunião". Vertical teal tab "W." / "Honors" at the right edge.

## §2 Hero
Large serif headline "Real [rotating word] for Real People", the word cycling through "Photos", "People", "Content", "Brands". Sub-headline (paraphrased): more than 20 years redefining branding. Gold badge "OURO" and silver badge "PRATA" for "PRÉMIOS ATLÂNTICOS DA CRIATIVIDADE". A large dark-green 3D "m".

## §3 Statements
"Aqui, o Branding é pensado como um todo." with link "Conheça-nos". Then "Não precisamos de sorte, temos um método ." with sub-heads "Como funciona?" and "Pensado em si!" referring to the "Real Brand™" method.

## §4 Services — "Evolua com"
Four cards side by side: "Branding", "Design", "Digital", "Multimédia", each with a list of services; link "Vamos Falar?" under "Multimédia".

## §5 Showcase
Heading "O Branding é o nosso forte." followed by a large dark full-screen block.

## §6 FAQ
"Boas perguntas merecem boas respostas ." and eight collapsed questions (see Rules).

## §7 Footer (deep green)
"Real Brands for Real People.", the word "RealBrands", menu "Cultura", "Serviços", "Loja", "Blog", "Contactos"; newsletter "Subscreva a nossa newsletter" with an "email" field and a ">" button; links "Envios, Trocas e Devoluções", "Política de Privacidade", "Termos e Condições", "Livro de Reclamações Online", "Resolução Alternativa de Conflitos"; "@Copyright 2026"; unnamed social image links.

## §8 Cookie banner
"Valorizamos a sua privacidade" with buttons "Personalizar", "Rejeitar", "Aceitar".

## §9 Blog
Title "Blog". Filters "Todos os artigos", "Branding", "Design", "Digital". Flat dark-green cards with white titles and no photos: "22 anos, 22 capítulos de uma história feita de histórias" and "Como medir o ROI no design?", each with "→ Continuar a ler".

## §10 Contactos
"Se chegou até aqui, é por uma boa razão ." Form "Nome", "Apelido", "Email", "Telemóvel", "Mensagem", button "Entrar em contacto" (does nothing). Address "Rua Exemplo, nº 31 0000-000 Valmarin", phones "+000 555 010 0102" and "+000 555 010 0340", email "hello@rulespaceeast.example".

## §11 404
"Esta página não existe", buttons "Voltar ao início" and "Ver produtos", suggested products: "Vídeo de Produto — 630,00 €", "Health Care Marketing — 24,90 €", "Fotografia de Produto — 676,50 €", "Livro IPAX – 40 Anos — 25,00 €", "Vídeo Corporativo — 5.200,00 €", "Branding – Back to Basics — 19,70 €"; on the careers variant also "Fotografia de Retrato Corporativo — 239,85 €".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Rotating word in the hero headline | load | verified, duration unrecorded |
| 2 | Hover colour change | hover | 300 ms, unverified in use |
| 3 | FAQ accordion, cookie buttons, language switch, newsletter, form | click | unobserved |
| 4 | Showcase block content | scroll | unreadable |
| 5 | Loader, carousel, marquee, counters, pop-up | n/a | do not exist |

## Responsive
Not verified; stack to one column under 900 px.

## What Does Not Exist
Loader, carousel, marquee, animated counters, pop-up, prices on the home page, pricing / about / careers pages (all 404).

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks.

## Verify
- The hero word cycles through the four words.
- `#/pricing` shows the 404 with products; `#/blog` and `#/contactos` render.
- Cookie banner stays at the bottom on every page.
