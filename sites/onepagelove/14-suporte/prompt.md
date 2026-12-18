# Aperture Journal Plus — Boutique PR Agency Website (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds fashion-editorial agency sites with an enormous serif wordmark, royal-blue accents and monochrome photography.

## Goal
Build a 1:1 replica of the Aperture Journal Plus website (fictional, https://aperturejournalplus.example): a Brazilian boutique PR agency founded in 1991. One `index.html`, one page. All page copy stays in Portuguese exactly as recorded below; the instructions are in English.

## Rules
- Copy the Portuguese text verbatim. Do not add sections, services, clients or copy.
- Colour and type in words only: white background, royal-blue giant wordmark and headlines, black body text, black-and-white campaign photography, a blue client section and blue buttons. Enormous elegant high-contrast serif display type; small uppercase sans labels and navigation; plain sans body. Generic font stacks only.
- Photography and client logos are labelled CSS placeholders. No `<video>`, no external resources.
- Reveal on scroll must have a fallback so no blank gaps appear. Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Aperture Journal Plus, boutique PR agency in São Paulo, Brazil, since 1991. Language: Portuguese (with an "EN" switch). OnePageLove gallery. No hex codes published.

## §2 Header
Wordmark "Aperture Journal Plus"; nav "A Aperture Journal Plus", "Serviços", "Método", "Clientes", "Contato"; "EN" language switch with a visible state; button "Fale conosco".

## §3 Hero
Giant royal-blue "Aperture Journal Plus" with a black-and-white editorial magazine photograph of a person sitting on crates; caption "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]"; subline "Comunicação estratégica que une imprensa, conteúdo e influência para marcas que querem ser relevantes." Renders immediately.

## §4 Manifesto
"Aperture Journal Plus" (blue) / "Uma agência com método, propósito e história. E nós sabemos comunicar." Paragraphs: "Desde 1991, construímos e consolidamos reputações a partir de relações de confiança."; "Há mais de três décadas, ajudamos marcas a dizer algo que importa. Com inteligência, repertório e criatividade, traduzimos estratégia em histórias que as pessoas realmente querem ouvir — e lembrar."; "Cada projeto nasce do nosso jeito de olhar para as pessoas, para as marcas e para o mundo. E cada história é construída com propósito, profundidade e consistência."

## §5 About / founder
"Por trás da Aperture Journal Plus" — "A gente acredita que a boa comunicação não é sobre aparecer, é sobre fazer sentido. Construir reputação exige repertório, estratégia e relacionamento — e é isso que fazemos todos os dias." Caption "Fundadora e Diretora Criativa, Helena Duarte". "O que a Aperture Journal Plus faz" — "Criamos narrativas que conectam marcas, pessoas e cultura, com estratégia, repertório e relevância."

## §6 Services (numbered, each with "SAIBA MAIS")
"01 / Assessoria de Imprensa — Construímos a narrativa da sua marca para a mídia."; "02 / Marketing de Influência — Conectamos sua marca a pessoas que movem conversas."; "03 / Branded Content — Histórias que fazem sentido para a marca e para quem as consome."; "04 / Eventos — Criamos encontros que fazem a marca viver na prática."; "05 / Monitoramento e dados — Entendemos o cenário para agir com precisão."; "06 / Consultoria Estratégica — Ajudamos marcas a pensar antes de comunicar."

## §7 Method (blue block)
"O método Aperture Journal Plus" / "Um jeito próprio de fazer comunicação." Pillars "Rigor", "Estética", "Repertório", "Relacionamento". "O método Aperture Journal Plus é uma forma única de enxergar o mercado, que combina estratégia, estética e repertório. É um processo contínuo, vivo e sempre em construção." / "O método que atravessa toda a nossa prática, com inteligência estratégica e criatividade, gera resultados e fortalece a relação entre marca e audiência."

## §8 Clients
"Quem confia na Aperture Journal Plus" — "Algumas das marcas que já confiaram em nosso trabalho." A grid of 27 unnamed client-logo placeholders.

## §9 Contact
"Vamos conversar?" / "Queremos ouvir a sua história." — "Entre em contato com a nossa equipe e descubra como a Aperture Journal Plus pode ajudar a sua marca a se comunicar com relevância e propósito." / "Não estamos sempre online, mas respondemos rápido." Details: "hello@aperturejournalplus.example", "+55 (11) 99999-9999", "Rua Exemplo, 1000, São Paulo", "Seg — Sex, 9h às 18h", "Social: Instagram / LinkedIn". Form "Seu nome", "Seu e-mail", "ENVIAR" with a clear success state.

## §10 Footer
"© 2026 Aperture Journal Plus Comunicação. Todos os direitos reservados." / "Contato: hello@aperturejournalplus.example" / "Endereço: Rua Exemplo, 1000, São Paulo" / "A Aperture Journal Plus é uma agência boutique de comunicação." / "Sobre / Serviços / Método / Clientes / Contato / Fale conosco / Políticas / Termos" / "Aperture Journal Plus Comunica" / "A Aperture Journal Plus é um conceito original de agência boutique de comunicação, fundado em 1991."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Section reveal | Scroll | Fade up, with no-JS/timeout fallback | Verified |
| 2 | Other animations | — | None | Does not exist |

## Responsive
Wordmark scales without clipping; services stack; client grid 2–3 across on mobile.

## What Does Not Exist
No extra services, named client logos, prices or pop-ups.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Copy verbatim in Portuguese; reveals never leave blank gaps; EN toggle shows a state; form shows success.
