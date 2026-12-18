# Velora 75 — Dog Training & Behavior Center Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm small-business service sites: a static white header, a large outdoor photo hero, long persuasive copy blocks, a service list, a lead-magnet form, a testimonial strip and an illustrated mountain footer.

## Goal
Build a 1:1 replica of the home page of Velora 75 ("Behavior & Enrichment Center"), a fictional private dog training company serving the greater Southgate and Northfield area. One `index.html`. Tab title "Get Private & Reactive Dog Training Classes in Home". English copy verbatim. /pricing, /blog and /careers on the source are a 404 page ("No Results Found"); /about is "Meet The Team"; /contact has no H1. Route all of them to the top of home.

## Rules
- Copy every quoted string verbatim; paragraphs not recorded word for word are short summaries.
- Never invent testimonial quotes: show the nine names only, with a note panel "quote text not verified".
- No prices anywhere; no "USD"; no postal address or e-mail.
- The header is NOT fixed; nothing sticks while scrolling.
- The embedded video is a labelled panel with a "Play video" button; no `<video>` or iframe. Photos are gradient placeholders.
- The free-guide form does not submit; show an inline confirmation note instead.
- Palette: white, deep navy, purple-blue button, pink CTA buttons, pale lavender bands. Generic font stacks only.

---

# Replica Specification

## §1 Identity / Header
- Logo "VELORA 75" / "Behavior & Enrichment Center" with two dog silhouettes.
- Nav "ABOUT", "NORTHFIELD", "SOUTHGATE", "CLIENT LOG IN"; purple-blue button "GET STARTED".

## §2 Hero
- Full-width photo placeholder (handler with a black-and-white dog, bridge and mountains).
- H1 "Life with your dog can be fun and easy."; H2 "It’s time to connect with your best friend."; pink button "LET’S GET STARTED"; link "Get Your Free Guide".

## §3 It’s possible
- H3 "It’s possible to…"; H4 "You don’t need a perfectly behaved dog to be happy."
- H3 "Go beyond the basics"; H3 "If the old ways aren’t working, it’s time for a new way to train your dog."; H3 "Maybe it’s time for a different approach."

## §4 Center
- H2 "Velora 75 Behavior & Enrichment Center"; H3 "Transform your relationship with your dog into the bond you’ve always dreamed of having – regardless of where you’re starting from."

## §5 Services
- H2 "You want to do cool stuff with your dog!"; H3 "We’re a team of highly trained dog experts, who LOVE solving problems."; H4 "We Can Help With:"
- "Reactive Dog Training", "Aggressive Dog Training", "Puppy Training", "Separation Anxiety Training", "Recall Training", "Loose Leash Walking Training", "Leash Reactivity Training", "Deaf Dog Training", "Fearful Dog Training".

## §6 Imagine a world
- Pale empty band, then H2 "Imagine a world where…"; H4 "Take your dog anywhere without worrying about the behavior issues."; "Hang out with other dogs without getting into a fight."; "Go hiking, travel, or walk to the coffee shop with your dog – without the anxiety."; "Relax at home with your dog – with no barking, chewing, or destruction."; "The problem is, that world is not your reality right now."

## §7 Learn
- H2 "Learn to understand your dog… and how they learn."; H3 "Science-backed Training for real-life success."; H4 "Forge a stronger relationship with your dog."

## §8 Free guide form
- H2 "Ready to connect with your best friend?"; fields "Your Name", "Your Email"; button "YES! SEND ME MY FREE GUIDE".

## §9 Area, video, testimonials
- H2 "Private dog Training and classes in the greater Southgate and Northfield area."; H3 "Our dog Training services are designed to fit your needs, your goals, your schedule and your budget."; labelled video panel with "Play video".
- H3 "Unleash your dog’s potential."; H4 "Certified and Committed To Ongoing Education".
- Testimonial names: Mara T., Juno P., Callum V., Rosalind F., Petra N., Ines W., Odette L., Tamsin Q., Wren D. — with the note "quote text not verified".

## §10 Footer
- Dark-blue mountain/sunset illustration with a howling dog silhouette.
- "SGT:" "(555) 010-2690"; "NFD:" "(555) 010-1773".
- "© 2026 ALL RIGHTS RESERVED VELORA 75 | DEVELOPED BY NORTHWIND MEDIA AND STUDIO QUILL"; "Privacy Policy", "Terms & Conditions", "Cookie Policy", "Sitemap"; Facebook, Instagram and short-video icons.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header not fixed | n/a | n/a | Verified |
| 2 | Static hero photo | not recorded | not recorded | Unverified |
| 3 | Embedded video (not played) | not recorded | not recorded | Unverified |
| 4 | Free-guide button hover | not recorded | not recorded | Unverified |
| 5 | No other motion observed | n/a | n/a | Verified |

## Responsive
- Stack the service list to one column and shrink the hero text below about 768px; the header nav wraps under the logo.

## What Does Not Exist
- No fixed header, no cookie banner, no modal, no prices, no testimonial quotes, no e-mail or postal address. Terminal CSS inspection was blocked, so no measured timings exist.

## Build
- One self-contained `index.html` with inline CSS and JS; gradient and SVG imagery; prefers-reduced-motion support; no external requests.

## Verify
- Header scrolls away; all headings appear in the order above; the nine services and nine names show; the form shows a confirmation note without sending.
