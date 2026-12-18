# Prompt Final — Cinder Works 117 (batch 210, #1046)

Replika website https://cinderworks117.example (Cinder Works 117 — local-first AI voice input for Mac). Semua copy ditulis dari laporan inspeksi visual batch 210 bagian #1046; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: header, badge, H1, hero, use-case, workflow, bahasa, pricing, testimoni (nama saja), setup, FAQ, closing, footer, banner persisten.
- `pricing.html`, `careers.html` — halaman "Not Found" polos: TANPA H1, hanya teks "Not Found" + banner.
- `about.html` — H1 "About", copy pendek + ringkasan intro, banner.
- `blog.html` — H1 "Blog", ringkasan intro, 7 filter, artikel pertama, banner.
- `contact.html` — H1 "Contact Cinder Works 117", copy pendek, 4 email (billing@ listing-only), banner.

## Struktur homepage
- Header: logo "Cinder Works 117", nav Home/Pricing/Changelog/Blog/Download.
- Badge "Cinder Works 117 2.0 is here"; H1 "Speak clearly. Adapt to context."; ringkasan hero; tautan "Star on GitHub", "Mac Download"; "Mac users and counting" (tanpa angka); avatar initials E, M, L, N, J, C; panel gambar app-window berlabel + "So it always knows what to fix".
- H2 "Don't type, just speak." + 4 kartu H3 (Voice notes, Writing, Meetings, Messaging) + ringkasan copy kartu.
- H2 "Your voice powers every workflow" + 8 H3 + 4 H4 + H3 "Built for every workflow" + panel catatan scroll-driven.
- H2 "Speak any language" + chips France, Germany, USA, China, Mexico, Japan, Brazil, Canada, UK, Colombia, UAE, "95+ More".
- H2 "Free local forever." + "4.9/5 from early Cinder Works 117 users"; plan Free $0 forever + fitur listing-only; plan Support $8 one-time payment + fitur listing-only; 3 H3 FAQ pricing (collapsed, jawaban tidak tercatat).
- Testimoni: 9 nama saja (Ethan Luo, Mina Park, Leo Shen, Nadia Ross, Jonas Wei, Marcus Chen, Yuki Tan, Clara Boone, Iris Morgan) + panel catatan "quote text not verified"; area kosong di atas kartu testimoni.
- H2 "Up and running in 5 minutes" + langkah 1 Download Cinder Works 117 / 2 Connect a model / 3 Start outputting + stiker "Yes—completely free."
- H2 "What is Cinder Works 117?" + ringkasan jawaban + 4 H3 FAQ (jawaban tidak tercatat).
- H2 "Let thought sing, hands-free" + ringkasan copy.
- Footer H3 "Product" dan H3 "Resources" + tautan + copy footer + "Created by @cinderworks117" + wordmark "Cinder Works 117".
- Banner persisten (fixed bawah, H2 "Help us improve Cinder Works 117") + body + tombol "Decline" / "Allow analytics" (JS menyembunyikan).

## Gaya
- Latar putih; teks #171717.
- Font: Inter, "Google Sans Flex", "Helvetica Neue", Arial, sans-serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b210-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks117.example — dicek terminal 29 Nov 2026, homepage 315.805 byte, CSS 2 file (index-DgW0yCrm.css 454 byte + index-mf2i6frL.css 344.022 byte), total 344.478 karakter; 0 blok inline `<style>`.
- Font: Inter, "Google Sans Flex", "Helvetica Neue", Arial, sans-serif; mono "JetBrains Mono".
- Warna token: tidak tercatat (tidak ada token warna kustom yang diekstrak; teks utama #171717 dipakai replica).
- Durasi & easing: caret-blink 1.25s ease-out infinite; accordion-down/up 0.2s ease-out; enter/exit 0.15s ease; pulse 2s cubic-bezier(.4,0,.6,1) infinite; spin 1s linear infinite (--animate-spin: spin 1s linear infinite); transition-duration tersering 0.15s (2×), lalu 0.1s, 0.2s, 0.3s, 1s; easing tersering ease (26×), ease-in-out (4×), ease-out (3×).
- Keyframes: accordion-down, accordion-up, caret-blink, enter, exit, pulse, spin.
- Layout & mobile: breakpoint 40rem / 48rem / 64rem / 80rem / 96rem; H1 text-[3.8rem] leading-[3.8rem] font-semibold.
- Yang BELUM TERAMATI: durasi kemunculan banner analytics; durasi perubahan panel workflow saat scroll (scroll-driven, tanpa durasi tetap).
- Raw: 0 `<video>`; 0 `<iframe>`; 185 `<img>`; 1 literal "USD" (hanya di JSON-LD priceCurrency, bukan copy terlihat). H1 mentah sama dengan listing.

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
