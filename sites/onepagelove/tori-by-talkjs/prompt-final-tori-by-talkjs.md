# Prompt Final — Lumen Craft 35 (#1016, batch 204)

Replika website Lumen Craft 35 (https://lumencraft35.example) — agen dukungan AI untuk customer success, dibangun di atas Lumen Craft 35. Header biru gelap, hero biru terang dengan H1 "The smartest AI support agent for customer success", ilustrasi tiga kotak chat bergaris, setup 3 langkah, 5 paket harga, formulir kontak, footer tanpa kontak. /about dan /careers adalah 404 yang sama; /blog kosong.

## Struktur
- index.html: header ("Lumen Craft 35" / "DOCS" / "GET STARTED") + hero (H1 + "Meet Lumen Craft 35, your AI support agent. Set up in minutes." + "TRY FOR FREE" + panel ilustrasi "CUSTOMER" / "Lumen Craft 35 SUPPORT AGENT" / "CUSTOMER") + "WHAT IS Lumen Craft 35?" / "BUILT ON Lumen Craft 35" (diringkas) + setup "From URL to live support" ("01 CONNECT" / "PASTE YOUR URL" / "https:// yourproduct.com" / "02 LEARN" / "Lumen Craft 35 LEARNS YOUR PRODUCT" / "SITEMAP UP TO DATE" / "03 EMBED" / "ADD Lumen Craft 35 TO YOUR SITE" + "CONNECT URL") + "Support that never clocks out" (4 H3 label saja) + "Answers what it knows. Escalates what it doesn’t." (6 H3 label saja) + keamanan ("Enterprise-grade security & privacy" + 3 H3) + harga ("Start small. Grow with Lumen Craft 35." + 5 paket) + kontak ("Let’s talk about AI customer support that works" + formulir "FIRST NAME" / "LAST NAME" / "EMAIL" / "COMPANY (OPTIONAL)" / "MESSAGE" / "SEND MESSAGE") + footer ("MADE BY Lumen Craft 35" + badge "ISO 27001 CERTIFIED" / "GDPR compliant") + tombol "Open chat".
- pricing.html: H1 "Pricing" + H2 "Pricing plans that scale with your team" + 5 paket yang sama.
- about.html / careers.html: 404 yang sama — H1 "Ouch! :|" + H1 "Sorry, this page does not exist."
- blog.html: H1 "Blog" + H2 "News and updates from the Lumen Craft 35 team" + H3 "No posts found" + teks "No posts found".
- contact.html: H1 "Contact" + H2 "Contact us to get the answers you need" + H3 "Send us a message" + formulir.

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 204. Jangan mengarang teks kartu atau testimoni: tidak ada testimoni di situs ini; teks body kartu fitur/keamanan tidak dikutip di laporan — bangun hanya label H3 + panel catatan.
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, label, harga).
- Harga dengan "$" ditulis apa adanya. Literal "USD" ditulis deskriptif "US dollar" di build; literal dicatat di §12 spesifikasi + laporan beda.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa email/alamat/telepon. Tanpa cookie banner.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero line reveal | 360ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 2 | Hero message rise | 460ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 3 | Caret blink (hero) | 1 detik | steps(1, end) | Terverifikasi |
| 4 | Setup demo loop | 9 detik | linear / ease-in-out / ease-out (per elemen) | Terverifikasi |
| 5 | Setup skeleton shimmer | 2,4 detik | linear | Terverifikasi |
| 6 | Setup status reveal + pulse | 300ms reveal; 1,2 detik pulse | ease-out / ease-in-out | Terverifikasi |
| 7 | Transisi default (tombol/link) | 0,15 detik | ease-out | Terverifikasi |
| 8 | Setup caret | 0,8 detik | steps(1, end) | Terverifikasi |
| 9 | Scroll ke footer | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Reload memulihkan posisi scroll | tidak tercatat (posisi dipulihkan browser, bukan animasi situs) | tidak tercatat | BELUM TERAMATI |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 102.294 byte, HTTP 200. CSS eksternal 0 file; inline `<style>` 4 blok, 55.002 karakter.
- Font: 'Lumen Craft 35 Homepage Inter' (+ fallback), ui-monospace untuk kode. Warna: #2563eb (102×), #1e3a8a (32×), #dc2626, #f3f4f6, #eff6ff.
- H1: 45px (mobile) / 56,25px @lumencraft35-width 768px, weight 600, line-height 1, putih, text-wrap balance.
- Keyframes (25): tori-caret-blink, tori-line-reveal, tori-msg-rise, tori-setup-arrow-follow-final, tori-setup-arrow-follow-middle, tori-setup-button-press, tori-setup-caret, tori-setup-chat-pop, tori-setup-chat-type, tori-setup-description-final, tori-setup-description-first, tori-setup-description-middle, tori-setup-launcher-chat, tori-setup-launcher-close, tori-setup-page-check, tori-setup-page-found, tori-setup-pulse-travel, tori-setup-scan, tori-setup-skeleton-shimmer, tori-setup-stage-active-final, tori-setup-stage-active-first, tori-setup-stage-active-middle, tori-setup-status-pulse, tori-setup-status-reveal, tori-setup-url-type.
- Animasi terukur: line reveal 360ms cubic-bezier(0.16,1,0.3,1) both; msg rise 460ms cubic-bezier(0.16,1,0.3,1) both; caret blink 1s steps(1,end) 800ms infinite (inline style); setup status reveal 300ms ease-out 4.8s forwards + status pulse 1.2s ease-in-out 5.1s infinite alternate; setup loop 9s (chat-pop cubic-bezier(.2,.8,.2,1), chat-type linear, url-type linear, scan/pulse-travel ease-in-out, arrow-follow 9s ease-in-out 2.2s, button-press 9s ease-out, page-check/page-found 9s ease-out, skeleton-shimmer 2.4s linear infinite, setup-caret 0.8s steps(1,end) infinite).
- Transisi tersering: 0,15 detik / 150ms ease-out (background-color, color, border-color, box-shadow, transform). Easing tersering: ease-out (13×), ease-in-out (6×), linear (5×).
- Breakpoint: min-width 640px / 768px / 1024px / 1280px; prefers-reduced-motion: 2 aturan.
- Raw HTML: 1 `<h1>` (teks sama dengan browser, terpecah di span), 0 `<video>`, 2 `<img>`, 0 `<iframe>`, literal "USD" 1× (intro harga).
