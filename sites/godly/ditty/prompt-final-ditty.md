# PROMPT FINAL — Vespera 44 (#699, Godly, batch 140)

Replika 1:1 situs Vespera 44 (https://vespera44.example) — homepage + 5 sub-halaman 404 bermerek. Tulis SEMUA copy dari spesifikasi `spesifikasi-ditty.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header STICKY: logo speech-bubble gradien (sendok & garpu) + "Vespera 44"; nav "How it works", "Why Vespera 44", "Meet the Team", "Get involved"; tombol pill merah "Join the waitlist".
- Hero: H1 "Did I try that yet?"; intro "The first app that rates the dish, not just the restaurant."; paragraf "Remember every dish you've ever tried — and find your next favorite before you sit down."; tombol "Join the waitlist" (pill merah) dan "See how it works" (panah bawah); mockup HP panel berlabel "Vespera 44" dengan daftar: "Bacon, Gouda & Egg Sandwich" — "$6.15" — "4.7 (3)" — "The egg was…"; "Salted Caramel Cold Brew" — "$4.95" — "4.5 (12)" — "Super smooth and…"; "Sweet Potato Fries" — "$5.95" — "4.0 (8)" — "Crispy outside, fluff…"; kaki "See all dishes (12)". Anotasi: harga di atas adalah harga hidangan di dalam mockup aplikasi, BUKAN harga Vespera 44; mata uang tidak terverifikasi.
- How it works — eyebrow "HOW IT WORKS"; H2 "See every dish before you sit down."; copy: Vespera 44 is the dish-level review app built for people who choose by the plate, not the place; search any restaurant, browse real dishes with photos and honest ratings, and know what to order before the menu reaches the table. Tiga sub-heading persis seperti spesifikasi §5 ("Find your dish", "Trust every rating", "Know before you order" beserta copy persisnya).
- Why Vespera 44 — eyebrow "WHY Vespera 44"; H2 "Tried it? Rate it. Remember it."; copy: Vespera 44 keeps every dish tried in one personal food diary, with the user's own ratings, photos and notes, so the next great meal is never a guess. Tiga panel berlabel video (bukan video): "peek-review" (form review: five stars, "Would get again", tag "savory and smoky"), "peek-near-you" ("Near you": top picks scrolling sideways, restaurants scrolling down), "peek-suggest" ("Suggestions": cycling list/grid, filter Tried/New/flavor).
- Testimonials — eyebrow "TESTIMONIALS"; H2 "What food lovers are saying"; intro "Real stories from people who stopped guessing and started remembering every great bite." Tiga kutipan persis (Maya R., Seattle; Jordan L., Austin; Priya S., Chicago) beserta headline dan copy persis seperti spesifikasi §5. Kontrol carousel "<" / ">" dan tiga titik, titik pertama aktif.
- Meet the Team — eyebrow "MEET THE TEAM"; H2 "Meet the people behind Vespera 44"; copy "We're food lovers, builders, and recovering indecisive orderers — building the app we always wished existed." Tim: "Karan Agrawal" — "Co-founder & CEO"; "Soham Sengupta" — "Co-founder & CTO"; "Arjan Singh" — "Co-founder & COO"; "Anish Kapoor" — "Head of Engineering"; "Maanav D." — "Head of Product"; "Megan D." — "Head of Marketing".
- Get involved — eyebrow "GET INVOLVED"; H2 "Get involved"; copy: Vespera 44 is better when food lovers help shape it — join the beta, share a dish, or say what should come next. Tiga kartu: "Join the beta" — "Be first in line to try Vespera 44, test new features, and tell us what to fix." — tombol "Join the waitlist"; "Contribute a dish" — "Spotted a dish we're missing? Add it, rate it, and help the next person find it." — tombol "Add a dish"; "Share your feedback" — "Tell us what you love, what's confusing, or what you want next — we read everything." — tombol "Send feedback".
- CTA waitlist (pita merah) — H2 "Never wonder "did I try that yet?" again."; copy "Join the waitlist and be first to know when Vespera 44 launches in your city."; form: field email placeholder "Enter your email", tombol "Join the waitlist", catatan "No spam. Just great food."
- Footer gelap: logo "Vespera 44" + "Vespera 44 (Did I Try That Yet?) is a product of Menu Analytics, LLC."; "Explore": "How it works", "Why Vespera 44", "Meet the Team", "Get involved", "FAQ", "Join the waitlist"; "Company": "hello@vespera44.example", "Privacy Policy", "Terms and Conditions", "Cookies Policy"; "©2026Menu Analytics, LLC. All rights reserved."; "Made for people who love food."

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: halaman 404 bermerek identik (judul tab "Page not found | Vespera 44"): eyebrow "ERROR 404"; H1 "Did you try that yet? We haven't."; copy "This page isn't on the menu. It may have moved when we rebuilt the site."; tombol "Go to the home page" (pill merah); header dan footer sama seperti homepage; TIDAK ada H2; TIDAK ada harga.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Mockup HP dan video diganti panel berlabel.
- Harga hidangan "$6.15"/"$4.95"/"$5.95" ditulis apa adanya (hanya di dalam mockup); TIDAK ada harga aplikasi. Token "USD" tidak ada di situs ini.
- Kutipan testimoni dipakai persis seperti di laporan — JANGAN mengarang kutipan.
- Header STICKY.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Sticky header | header position:sticky (terverifikasi di CSS) | tidak tercatat | terverifikasi |
| 2 | Scroll-reveal | .reveal opacity 0 → 1, translateY(16px) → none; transition opacity .6s var(--ease), transform .6s var(--ease) ada di CSS | cubic-bezier(.2,.7,.2,1) | terverifikasi |
| 3 | Video mockup HP (3) | 3 <video> di HTML mentah (autoplay, muted, loop, playsinline); tidak terlihat bergerak di observasi browser | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | transition .2s var(--ease) ada di CSS | cubic-bezier(.2,.7,.2,1) | terverifikasi |
| 5 | Testimonial carousel | tidak tercatat (tidak ada keyframe/animation di CSS; tidak terlihat bergerak di observasi) | tidak tercatat | BELUM terverifikasi |
| 6 | Loader | 0 elemen loader/spinner di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 28.107 byte (curl, 28 Nov 2026); 1 file CSS (assets/css/styles.css, 27.257 byte, 27.255 karakter).
- Token warna: --paper #FFF8EE; --paper-2 #F6EADB; --surface #FFFFFF; --ink #1F1612; --ink-2 #5C4E45; --ink-3 #75665C; --tomato #D42A1E; --tomato-dark #A81C14; --green #2F7D32; --sun #FFD31A; --star #B07A00; --grad linear-gradient(120deg, #EE5A24 0%, #F7A600 38%, #FFD31A 55%, #9CCB3B 80%, #4DAF4A 100%).
- Font: display "Fraunces", Georgia, "Times New Roman", serif; body "DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
- Skala tipe: --t-display clamp(2.75rem, 5.2vw + 1rem, 5.25rem); --t-h2 clamp(2rem, 2.6vw + 1rem, 3.25rem); --t-h3 1.375rem; --t-lead clamp(1.0625rem, .4vw + 1rem, 1.25rem); --t-body 1rem; --t-small .875rem.
- Easing: --ease cubic-bezier(.2, .7, .2, 1). Radius: --r 16px; --r-pill 999px; nilai border-radius: 3px, 6px, 8px, 10px, 14px, 32px, 33px, 44px, 50%.
- H1 di HTML mentah: "Did I <span class=\"squiggle\">try that</span> yet?" — SAMA dengan observasi browser ("Did I try that yet?").
- Header: position: sticky ada di CSS (sticky terverifikasi).
- Reveal: .reveal opacity 0; transform translateY(16px); transition opacity .6s var(--ease), transform .6s var(--ease); .reveal.is-in opacity 1, transform none.
- Transisi: .2s var(--ease) (tombol/hover/nav). TIDAK ada @vespera44 di CSS; satu-satunya aturan animation adalah "none !important" (di aturan reduced-motion).
- 3 `<video>` di HTML mentah (class shot-video, autoplay muted loop playsinline, preload metadata; poster peek-review/peek-near-you/peek-suggest-poster.webp).
- 4 `<img>` di HTML mentah: logo-96.png (2×), app-dish.webp (screenshot HP hero), logo.webp (CTA).
- Breakpoint: max-width 340 / 400 / 420 / 480 / 600 / 640 / 760 / 820 / 900 px.
- Meta description: "Vespera 44 is the food review app that remembers every dish you've tried and whether you'd order it again. Rate the dish, not the décor. Join the waitlist."
- Folder /tmp/ditty-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
