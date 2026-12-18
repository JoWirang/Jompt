# Spesifikasi — Cinder Works 117 (batch 210, #1046)

Situs: https://cinderworks117.example — local-first AI voice input for Mac (OnePageLove).
Sumber: laporan inspeksi visual batch 210 (`inspeksi-visual-batch210-2026-11-29.md`, bagian #1046).

## §1 Ringkasan
Homepage aplikasi Mac voice-input: badge "Cinder Works 117 2.0 is here", H1 "Speak clearly. Adapt to context.", seksi use-case (4 kartu), workflow (8 H3 + 4 H4), bahasa (chips negara + "95+ More"), pricing Free $0 / Support $8 one-time, 9 nama testimoni (tanpa teks kutipan), setup 3 langkah, FAQ, footer Product/Resources. Banner persisten "Help us improve Cinder Works 117" di bawah viewport (tidak ditutup) menutupi bawah footer. /pricing dan /careers = halaman "Not Found" polos (tanpa H1); /about, /blog, /contact halaman nyata. Tanpa video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `careers.html` — halaman "Not Found" polos: TANPA H1, hanya teks "Not Found" + banner.
- `about.html` — H1 "About", copy pendek + ringkasan intro, banner.
- `blog.html` — H1 "Blog", ringkasan intro, 7 filter, artikel pertama "A Practical Offline AI Setup for Voice Work on a Mac" ("Engineering • August 10, 2026"), banner.
- `contact.html` — H1 "Contact Cinder Works 117", copy pendek, 4 email (billing@ listing-only), banner.
- Judul tab: homepage "Cinder Works 117 — Local-first AI voice input for Mac"; /about "About - Cinder Works 117"; /blog "Blog - Cinder Works 117"; /contact "Contact Cinder Works 117 - Cinder Works 117"; /pricing dan /careers kosong.

## §3 Homepage — top dan hero
- Header: logo "Cinder Works 117", nav Home / Pricing / Changelog / Blog / Download.
- Badge "Cinder Works 117 2.0 is here".
- H1 "Speak clearly. Adapt to context." — SEEN (class mentah: `text-[3.8rem] leading-[3.8rem]`, font-semibold).
- Hero copy (ringkasan): aplikasi voice-input macOS menu-bar gratis, local-first — tap shortcut, bicara, dibersihkan filler dan tanda baca, lalu paste, atau lanjut ke terjemahan, rewrite, AI chat, dan per-app enhancement tanpa keluar dari field.
- Tombol/tautan: "Star on GitHub", "Mac Download", "Mac users and counting" (angka counter TIDAK terbaca di screenshot — tidak dibangun angkanya; nilai listing saat load "0+" kemungkinan awal counter animasi, tidak dipakai).
- Avatar initials E, M, L, N, J, C.
- Gambar app-window di bawah hero — dibangun sebagai panel berlabel, bukan gambar; short line "So it always knows what to fix".

## §4 Homepage — fitur, workflow, bahasa
- H2 "Don't type, just speak." — 4 kartu H3: "Voice notes" (capture thoughts hands-free), "Writing" (draft and edit by voice), "Meetings" (capture meeting discussion), "Messaging" (reply in the right tone) — copy kartu diringkas.
- H2 "Your voice powers every workflow" — H3: "Cinder Works 117 cleans what you say", "Cinder Works 117 rewrites the meaning", "Cinder Works 117 translates what you select", "Cinder Works 117 opens an AI chat", "Cinder Works 117 captures your notes", "Cinder Works 117 enhances per app", "Cinder Works 117 transcribes your meetings", "Cinder Works 117 analyzes your recordings"; H4: "Ship notes without breaking flow", "Draft faster than you type", "Never lose what was said", "Reply in the right register"; H3 "Built for every workflow". Seksi workflow berubah panel/app screenshot saat scroll (scroll-driven, SEEN).
- H2 "Speak any language" — chips negara: France, Germany, USA, China, Mexico, Japan, Brazil, Canada, UK, Colombia, UAE, "95+ More".

## §5 Homepage — pricing, testimoni, setup, FAQ, footer
- H2 "Free local forever." — plan "Free" $0 forever (fitur listing-only: Local-first voice input, Unlimited dictation, Translate & rewrite, No account required); plan "Support" $8 one-time payment (fitur listing-only: Everything in Free, One-time payment no subscription, Priority support, Future premium features). "4.9/5 from early Cinder Works 117 users".
- FAQ pricing (collapsed, jawaban tidak tercatat): H3 "Do remote models cost extra?", "Can I stay fully offline?", "What is the Support plan?".
- Testimoni: 9 nama SEEN (Ethan Luo, Mina Park, Leo Shen, Nadia Ross, Jonas Wei, Marcus Chen, Yuki Tan, Clara Boone, Iris Morgan) — nama saja + panel catatan "quote text not verified"; area putih kosong besar di atas kartu testimoni (hanya bentuk biru pucat di atasnya) direplikasi sebagai area kosong.
- H2 "Up and running in 5 minutes" — langkah "1 Download Cinder Works 117", "2 Connect a model", "3 Start outputting"; stiker "Yes—completely free."
- H2 "What is Cinder Works 117?" (expanded) + ringkasan jawaban; H3 "Is it completely free?", "Is my data secure?", "What devices are supported?", "Can I customize cleanup strength?" (jawaban tidak tercatat).
- H2 "Let thought sing, hands-free" + ringkasan copy.
- Footer H3 "Product" (Download, Home, Changelog, Blog, About, Contact) dan H3 "Resources" (Help, "Cinder Works 117 vs Wispr Flow", "Cinder Works 117 vs Typeless", Latest release, Terms of Service, Privacy Policy, "Sources & citations"); copy "Local-first AI voice input for Mac. Tap to talk, get polished text in every app—with optional BYOK models and per-app App Branch rules."; "Created by @cinderworks117"; wordmark "Cinder Works 117" besar di bawah (sebagian tertutup banner).
- Banner persisten (fixed bawah, H2 "Help us improve Cinder Works 117"): "Allow anonymous website analytics for page views, downloads, sponsor checkout, GitHub visits, and product navigation. Cinder Works 117 never sends audio, transcripts, prompts, payment details, or API keys to Google. Read our Privacy Policy." + tombol "Decline" dan "Allow analytics" (JS menyembunyikan).

## §6 Sub-halaman
- /pricing, /careers — "Not Found" polos (lihat §2). Pricing hanya seksi di homepage.
- /about — H1 "About"; "One tap-to-talk habit covers the jobs people actually do at the keyboard."; ringkasan intro.
- /blog — H1 "Blog"; ringkasan intro; filter All / Engineering / Workflow / Meetings / Privacy / Guide / Product; artikel pertama SEEN.
- /contact — H1 "Contact Cinder Works 117"; "Reach the Cinder Works 117 team for support, privacy requests, security reports, billing questions, or partnership inquiries."; email hello@cinderworks117.example, hello@cinderworks117.example, hello@cinderworks117.example (SEEN); hello@cinderworks117.example listing-only (tertutup banner di screenshot).

## §7 Warna dan tipografi (terukur dari terminal)
- Font: Inter, "Google Sans Flex", "Helvetica Neue", Arial, sans-serif; mono "JetBrains Mono".
- Transisi tersering di CSS: 0,15s (2×), 0,1s, 0,2s, 0,3s, 1s; easing tersering ease (26×), lalu ease-in-out (4×), ease-out (3×), cubic-bezier(.4,0,.2,1) (2×).
- H1: 3.8rem / 3.8rem, font-semibold.
- Breakpoint: 40rem / 48rem / 64rem / 80rem / 96rem.

## §8 Animasi — ringkasan
Caret blink, accordion 0,2s ease-out, enter/exit 0,15s ease, pulse 2s, spin 1s linear. Workflow berubah saat scroll (scroll-driven). Tidak ada autoplay video atau animasi berwaktu lain yang teramati di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Caret blink (animation 1.25s ease-out infinite) | 1,25 detik | ease-out infinite | Terverifikasi |
| 2 | Accordion down/up (0.2s ease-out) | 0,2 detik | ease-out | Terverifikasi |
| 3 | Enter/exit (0.15s ease) | 0,15 detik | ease | Terverifikasi |
| 4 | Pulse (2s cubic-bezier(.4,0,.6,1) infinite) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 5 | Spin (1s linear infinite) | 1 detik | linear infinite | Terverifikasi |
| 6 | Transisi tersering 0,15s | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | Transisi 0,3s | 0,3 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 8 | Transisi 1s | 1 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 9 | Workflow panel berubah saat scroll (scroll-driven) | terkait posisi scroll (tanpa durasi tetap) | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 185 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: 40rem / 48rem / 64rem / 80rem / 96rem. Replica memakai 768px untuk H1.

## §11 Catatan teknis
- Terminal OK: homepage 315.805 byte; 2 file CSS (index-DgW0yCrm.css 454 byte + index-mf2i6frL.css 344.022 byte, total 344.478 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 185 `<img>`; 1 literal "USD" — hanya di JSON-LD `priceCurrency:"USD"` (bukan copy terlihat); H1 mentah sama dengan listing.
- Keyframes mentah: accordion-down, accordion-up, caret-blink, enter, exit, pulse, spin.

## §12 Perbedaan dan yang menunggu Moy
- Counter "Mac users and counting": angka tidak terbaca di screenshot; nilai listing "0+" kemungkinan awal counter animasi — angka tidak dibangun.
- Fitur plan Free/Support listing-only — dibangun + dicatat.
- hello@cinderworks117.example listing-only (tertutup banner) — dibangun + dicatat.
- Literal "USD" mentah hanya di JSON-LD priceCurrency — bukan copy terlihat; build tidak memakai token USD.
- Area putih kosong besar di atas kartu testimoni + horizontal scrollbar (konten lebih lebar dari viewport) — dicatat; area kosong direplikasi sebagai div kosong.
- 1 gambar pending di satu tampilan scroll dan 4 pending di tampilan lain (laporan checker) — tidak ada ikon gambar rusak yang terlihat.
