# SPESIFIKASI REPLIKA — Vespera 44 (#699, Godly, batch 140)

## 1. IDENTITAS
- Situs: Vespera 44 — https://vespera44.example
- Nomor: #699 (fase 2 Godly)
- Folder: `godly/Vespera 44/`
- Judul tab homepage: "Vespera 44: Did I Try That Yet? | Dish-by-Dish Food Review App"
- Meta description (terminal): "Vespera 44 is the food review app that remembers every dish you've tried and whether you'd order it again. Rate the dish, not the décor. Join the waitlist."
- Tanggal observasi: 28 Nov 2026 (browser); inspeksi terminal 28 Nov 2026.

## 2. RINGKASAN
Vespera 44 adalah aplikasi review makanan per hidangan ("rate the dish, not just the restaurant"). Header sticky dengan tombol waitlist merah. Homepage: hero dengan mockup HP berisi harga hidangan, section How it works, Why Vespera 44 (3 mockup HP), Testimonials (3 kutipan persis), Meet the Team (6 orang), Get involved (3 kartu), dan CTA waitlist merah. Kelima sub-page (/pricing, /about, /blog, /contact, /careers) adalah halaman 404 bermerek identik. TIDAK ada harga aplikasi — hanya harga hidangan di dalam mockup.

## 3. STRUKTUR NAVIGASI
- Header (STICKY — teramati tetap di atas saat scroll, dan position: sticky ada di CSS): kiri logo speech-bubble gradien (sendok & garpu) + kata "Vespera 44"; tengah/kanan tautan "How it works", "Why Vespera 44", "Meet the Team", "Get involved"; kanan tombol pill merah "Join the waitlist".
- Announcement bar: TIDAK ada.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): --paper #FFF8EE; --paper-2 #F6EADB; --surface #FFFFFF; --ink #1F1612; --ink-2 #5C4E45; --ink-3 #75665C; --tomato #D42A1E; --tomato-dark #A81C14; --green #2F7D32; --sun #FFD31A; --star #B07A00; gradien logo --grad linear-gradient(120deg, #EE5A24 0%, #F7A600 38%, #FFD31A 55%, #9CCB3B 80%, #4DAF4A 100%). Warna lain: #2b211c, #2f2520, #3B44C4, #3a2c25, #4DAF4A, #5865F2, #8A5A00, #9CCB3B, #C2410C, #CDBFB3, #D9CFC4, #E3F2DF, #EE5A24, #EEF0FF, #F2A900, #FBE3E0, #FDE7DC, #FFF2C2, #fbf3e7.
- Font (terminal): display "Fraunces", Georgia, "Times New Roman", serif; body "DM Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif.
- Skala tipe (terminal): --t-display clamp(2.75rem, 5.2vw + 1rem, 5.25rem); --t-h2 clamp(2rem, 2.6vw + 1rem, 3.25rem); --t-h3 1.375rem; --t-lead clamp(1.0625rem, .4vw + 1rem, 1.25rem); --t-body 1rem; --t-small .875rem.
- Spacing (terminal): --s-1 4px, --s-2 8px, --s-3 12px, --s-4 16px, --s-5 24px. Radius: --r 16px, --r-pill 999px; nilai border-radius di CSS: 3px, 6px, 8px, 10px, 14px, 32px, 33px, 44px, 50%.
- Easing (terminal): --ease cubic-bezier(.2, .7, .2, 1).
- Breakpoint (terminal, max-width): 340 / 400 / 420 / 480 / 600 / 640 / 760 / 820 / 900 px.
- Hex di atas adalah nilai dari stylesheet situs.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "Did I try that yet?" (di HTML mentah: "Did I <span class=\"squiggle\">try that</span> yet?"). Baris intro tepat di bawah H1: "The first app that rates the dish, not just the restaurant." Paragraf: "Remember every dish you've ever tried — and find your next favorite before you sit down." Tombol: "Join the waitlist" (pill merah) dan "See how it works" (dengan panah bawah). Visual: mockup HP aplikasi Vespera 44, kepala "Vespera 44", daftar hidangan:
   - "Bacon, Gouda & Egg Sandwich" — "$6.15" — "4.7 (3)" — "The egg was…"
   - "Salted Caramel Cold Brew" — "$4.95" — "4.5 (12)" — "Super smooth and…"
   - "Sweet Potato Fries" — "$5.95" — "4.0 (8)" — "Crispy outside, fluff…"
   - Kaki daftar: "See all dishes (12)"
   Harga di atas adalah harga hidangan di dalam mockup aplikasi, BUKAN harga Vespera 44. Tidak ada kode mata uang di halaman; hanya simbol "$".
2. How it works — eyebrow "HOW IT WORKS"; H2 "See every dish before you sit down." Copy (ringkasan): Vespera 44 is the dish-level review app built for people who choose by the plate, not the place; search any restaurant, browse real dishes with photos and honest ratings, and know what to order before the menu reaches the table. Tiga sub-heading:
   - "Find your dish" — "Search any restaurant and see every dish, rated and reviewed by real people — with photos, prices, and honest notes."
   - "Trust every rating" — "Every rating comes from someone who actually tried the dish. No bots, no sponsored stars, no guesswork."
   - "Know before you order" — "Walk in knowing exactly what to get — or what to skip — before you even sit down."
3. Why Vespera 44 — eyebrow "WHY Vespera 44"; H2 "Tried it? Rate it. Remember it." Copy (ringkasan): Vespera 44 keeps every dish tried in one personal food diary, with the user's own ratings, photos and notes, so the next great meal is never a guess. Section ini menampilkan tiga mockup HP aplikasi (di HTML mentah ketiganya adalah elemen `<video>` — lihat §8A baris 3).
4. Testimonials — eyebrow "TESTIMONIALS"; H2 "What food lovers are saying". Intro: "Real stories from people who stopped guessing and started remembering every great bite." Tiga kutipan persis:
   - "The hardest part of the group dinner? It's solved." — "Maya R., Seattle" — "I used to scroll for twenty minutes and still order the wrong thing. Now I check Vespera 44, find the dish everyone actually loved, and order with confidence."
   - "I finally remembered the dish I loved — three months later." — "Jordan L., Austin" — "I tried an amazing pasta in Austin and forgot the name. Vespera 44 had it saved — with my own photo and rating."
   - "We stopped arguing about where to eat." — "Priya S., Chicago" — "We pick the dish first, then the place. It's changed how our whole friend group eats out."
   Kontrol carousel "<" dan ">" serta tiga titik terlihat, titik pertama aktif.
5. Meet the Team — eyebrow "MEET THE TEAM"; H2 "Meet the people behind Vespera 44". Copy: "We're food lovers, builders, and recovering indecisive orderers — building the app we always wished existed." Anggota tim:
   - "Karan Agrawal" — "Co-founder & CEO"
   - "Soham Sengupta" — "Co-founder & CTO"
   - "Arjan Singh" — "Co-founder & COO"
   - "Anish Kapoor" — "Head of Engineering"
   - "Maanav D." — "Head of Product"
   - "Megan D." — "Head of Marketing"
6. Get involved — eyebrow "GET INVOLVED"; H2 "Get involved". Copy (ringkasan): Vespera 44 is better when food lovers help shape it — join the beta, share a dish, or say what should come next. Tiga kartu:
   - "Join the beta" — "Be first in line to try Vespera 44, test new features, and tell us what to fix." — tombol "Join the waitlist"
   - "Contribute a dish" — "Spotted a dish we're missing? Add it, rate it, and help the next person find it." — tombol "Add a dish"
   - "Share your feedback" — "Tell us what you love, what's confusing, or what you want next — we read everything." — tombol "Send feedback"
7. Final waitlist CTA (pita merah) — H2 "Never wonder "did I try that yet?" again." Copy: "Join the waitlist and be first to know when Vespera 44 launches in your city." Form (tidak diisi): field email placeholder "Enter your email", tombol "Join the waitlist", catatan "No spam. Just great food."

## 6. HARGA & STATISTIK
- TIDAK ada harga paket/langganan/aplikasi di homepage, dan TIDAK ada halaman pricing (/pricing adalah 404).
- Satu-satunya harga yang terlihat adalah harga hidangan di dalam mockup HP hero: "$6.15", "$4.95", "$5.95". Mata uang di balik "$" tidak terverifikasi (tidak ada kode mata uang).
- Nama hidangan lain ("Pad Thai", "Avocado Toast") sebagian terbaca di mockup bawah, tetapi harganya tidak terbaca jelas di screenshot — tidak dibangun.

## 7. DETAIL HOMEPAGE
- 3 `<video>` di HTML mentah (class shot-video, autoplay muted loop playsinline, preload metadata, poster webp): peek-review (form review: five stars, "Would get again", tag "savory and smoky"), peek-near-you ("Near you" screen: top picks scrolling sideways, restaurants scrolling down), peek-suggest ("Suggestions" screen: cycling list/grid, filter Tried/New/flavor). Di observasi browser ketiganya tampak sebagai layar aplikasi diam — tidak ada kontrol player, tombol play/pause, progress bar, atau indikator autoplay/muted/loop yang terlihat; tidak ada gerakan yang terlihat. Di build ketiganya diganti panel berlabel.
- 4 `<img>` di HTML mentah: logo-96.png (2×), app-dish.webp (screenshot HP hero: Bacon, Gouda & Egg Sandwich di Starbucks, "Would get again", five-star taste note), logo.webp (CTA).
- Loader/spinner: TIDAK ada di load awal, reload, atau sub-page; 0 elemen loader/spinner di HTML mentah.
- Cookie dialog / pop-up: TIDAK ada. Tautan "Cookies Policy" ada di footer, tetapi tidak ada dialog persetujuan.
- Nama hidangan di mockup bawah selain hero tidak terbaca jelas — tidak dibangun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Sticky header | header position:sticky (terverifikasi di CSS) | tidak tercatat | terverifikasi |
| 2 | Scroll-reveal | .reveal opacity 0 → 1, translateY(16px) → none; transition opacity .6s var(--ease), transform .6s var(--ease) ada di CSS | cubic-bezier(.2,.7,.2,1) | terverifikasi |
| 3 | Video mockup HP (3) | 3 <video> di HTML mentah (autoplay, muted, loop, playsinline); tidak terlihat bergerak di observasi browser | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | transition .2s var(--ease) ada di CSS | cubic-bezier(.2,.7,.2,1) | terverifikasi |
| 5 | Testimonial carousel | tidak tercatat (tidak ada keyframe/animation di CSS; tidak terlihat bergerak di observasi) | tidak tercatat | BELUM terverifikasi |
| 6 | Loader | 0 elemen loader/spinner di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky.
- Scroll-reveal: .reveal opacity 0 + translateY(16px) → .is-in opacity 1, transform none; transisi 0.6s.
- Carousel testimoni: panah "<" / ">" dan tiga titik (titik pertama aktif); tidak ada pergantian slide atau advance otomatis yang teramati.
- Mockup HP di section "Why Vespera 44" bergeser posisi/skala antar langkah scroll di screenshot diam — bisa jadi gerakan terkait scroll atau sekadar layout miring statis yang terungkap saat scroll; tidak bisa dibuktikan dari still saja.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA halaman 404 bermerek identik (judul tab masing-masing: "Page not found | Vespera 44"):
  - Eyebrow di atas H1: "ERROR 404"
  - H1 (exact, kelimanya): "Did you try that yet? We haven't."
  - Copy: "This page isn't on the menu. It may have moved when we rebuilt the site."
  - Tombol: "Go to the home page" (pill merah)
  - H2: TIDAK ada. Harga: TIDAK ada.
  - Header dan footer SAMA seperti homepage terlihat di halaman-halaman pendek ini.
  - Announcement bar, loader, cookie dialog, pop-up: TIDAK ada di kelimanya.

## 10. FOOTER
- Footer gelap, terlihat di bawah homepage dan di halaman 404:
  - Logo "Vespera 44" dan: "Vespera 44 (Did I Try That Yet?) is a product of Menu Analytics, LLC."
  - "Explore": "How it works", "Why Vespera 44", "Meet the Team", "Get involved", "FAQ", "Join the waitlist"
  - "Company": "hello@vespera44.example", "Privacy Policy", "Terms and Conditions", "Cookies Policy"
  - "©2026Menu Analytics, LLC. All rights reserved." (tanpa spasi, sesuai tampilan)
  - "Made for people who love food."

## 11. ALUR PENGGUNA
- Homepage → How it works → Why Vespera 44 → Testimonials → Meet the Team → Get involved → CTA waitlist (form email).
- /pricing, /about, /blog, /contact, /careers → halaman 404 bermerek dengan tombol "Go to the home page".

## 12. YANG BELUM PASTI
- Apakah loader/spinner sempat muncul sebentar sebelum screenshot pertama tiap halaman.
- Autoplay, muted, loop, suara, atau status playback video mockup HP, dan apakah video itu bergerak — tidak ada kontrol player atau gerakan yang terlihat.
- Apakah carousel testimoni maju otomatis, atau perilakunya saat panah/titik dipakai — tidak ada yang diklik.
- Apakah efek scroll-reveal adalah animasi berdurasi, transform terkait scroll, atau layout statis yang terungkap saat scroll — tidak ada DevTools yang dibuka (CSS menunjukkan transisi .6s, lihat §8A baris 2).
- Perilaku hover, focus, klik, submit form, sign-up waitlist, atau navigasi — tidak ada yang diklik atau diisi.
- Harga Vespera 44 sendiri — tidak ada halaman pricing yang berfungsi; /pricing adalah 404.
- Mata uang di balik harga hidangan "$" di mockup; tidak ada kode mata uang yang dinyatakan.
- Nama/harga hidangan di mockup HP bawah selain hero, di mana teks tidak terbaca jelas.
- Tautan/ikon media sosial di footer; tidak ada nama sosial yang terbaca jelas.
- Perilaku viewport mobile/tablet; hanya viewport desktop yang diamati.
- Apakah tombol "Go to the home page" di halaman 404 berfungsi; tidak diklik.
- H1 counts: 1/1/1/1/1/1 (index + 5 halaman 404, masing-masing punya H1).
- §8A counts: 7 baris (5V/2B/0X); sel Durasi/Easing terisi: 8.
