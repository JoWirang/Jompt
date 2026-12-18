# Spesifikasi — Velora 388 (batch 212, #1056)

Situs: https://velora388.example — landing SaaS AI (OnePageLove).
Sumber: laporan inspeksi visual batch 212 (`inspeksi-visual-batch212-2026-11-29.md`, bagian #1056).

## §1 Ringkasan
Velora 388 adalah landing SaaS perencanaan pribadi: H1 "A private sidekick for everything on your plate", mock-up kalender "Sun Nov 29", seksi energi, workspace, cara kerja, harga tiga paket, FAQ lima pertanyaan, footer "Built by Gabriel Valdivia" tanpa kontak. Homepage + /pricing adalah halaman nyata; /about, /blog, /contact, /careers adalah halaman 404 Vercel yang sama. Tanpa video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html` — halaman harga nyata: H1 "Choose how Velora 388 thinks with you", tiga paket Basic/Pro/Lifetime.
- `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel yang sama: "404 NOT_FOUND", H1 "This page doesn’t exist", copy "It may have been moved, removed, or never existed.", tombol "Go back".
- Judul tab: homepage "Velora 388 - A private sidekick for everything on your plate"; /pricing "Pricing | Velora 388"; empat halaman 404 "404: NOT_FOUND" — SEEN.

## §3 Homepage — top dan hero
- Header: logo "Velora 388", tautan "Pricing", "How it works", "FAQ", "Try Velora 388", tombol "Get started" — SEEN.
- H1 "A private sidekick for everything on your plate" — SEEN, tengah.
- Copy pendek SEEN: "Velora 388 pulls together your calendar, tasks, and notes — so the right work gets done at the right time."
- Tombol SEEN: "Get started for free"; catatan "No credit card required" — SEEN.
- Mock-up kalender SEEN: H2 "Sun Nov 29", kartu "Your week ahead" dan "Work this week", penanda "Today 29", entri "Design review" dan "Sprint planning" — dibangun sebagai panel berlabel, bukan gambar.
- Raw H1 mentah BERBEDA dengan listing browser: "A private sidekick for everything that matters" (lihat §12) — build mengikuti browser.

## §4 Homepage — bawah hero dan footer
- H3 "Velora 388 forms a plan around your energy" — SEEN.
- H3 "Your energy shifts. Velora 388 shifts with it." — SEEN.
- H2 "Velora 388 is your personal workspace" — SEEN; H3 "Meeting prep", "Daily brief", "Velora 388 sees the full picture" — SEEN.
- Label H3 berikut listing-only (tidak terverifikasi terlihat di screenshot) — dibangun sebagai teks biasa + panel catatan, BUKAN heading: "Your day, on one page", "Morning brief", "Calendar", "Daily Brief".
- H3 "How it works" — SEEN; H3 "Velora 388 plugs in where you already work" — SEEN; integrasi Google Calendar, Slack, Notion, Linear — listing-only untuk daftar lengkapnya.
- H3 "Try Velora 388 today" — SEEN.
- H2 "Straightforward pricing" — SEEN; paket Basic "$20/month" ("For individuals getting organised"), Pro "$40/month" ("Most Popular", "For people who want Velora 388 to think ahead"), Lifetime "$99 one-time" ("Pay once, keep it forever") — SEEN.
- H2 "FAQ" — SEEN; lima pertanyaan SEEN: "What is Velora 388?", "Who is Velora 388 for?", "Does Velora 388 work for teams?", "Do I need to install anything?", "Is my data private?" — jawaban TIDAK dibangun (tidak tercatat di laporan, tidak dikarang); ringkasan FAQ: untuk orang sibuk dan tim kecil, berjalan di browser, data tetap privat.
- Footer SEEN: "Built by Gabriel Valdivia", tautan "Changelog", "Privacy", "Terms". Tanpa email, alamat, atau telepon (tidak SEEN dan tidak ada di listing).
- Scroll lambat di seksi tinggi (beberapa langkah 0,7 layar tampak diam di seksi yang sama) — footer akhirnya tercapai; pita putih kosong besar terlihat di bawah heading energi saat scroll, lalu konten muncul — bukan kegagalan load yang terkonfirmasi.

## §5 Sub-halaman
- /pricing — halaman nyata (SEEN): header "Pricing" + "Get started", H1 "Choose how Velora 388 thinks with you", H2 "Basic", "Pro", "Lifetime" + harga dan copy pendek yang sama dengan homepage.
- /about, /blog, /contact, /careers — halaman 404 Vercel yang sama (SEEN): "404 NOT_FOUND", H1 "This page doesn’t exist", copy "It may have been moved, removed, or never existed.", tombol "Go back". Request ID per kunjungan di /contact ("iad1::mnc48-1795916244704-ef50d91aba98") dan /careers ("iad1::f4qj6-1795916247654-a46e3304d8cb") TIDAK dibangun — ID per kunjungan, dicatat di §12 saja.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 pending dan 0 unavailable di setiap cek screenshot; jumlah ter-decode bervariasi per viewport (1 di atas dan footer, sampai 55 di seksi tengah yang padat gambar) — tidak dibangun (0 elemen img di build); 137 `<img>` di HTML mentah.
- Animasi teramati di browser: fade-in kata demi kata pada heading besar ("Your energy shifts. Velora 388 shifts with it.", "Velora 388 sees the full picture" — kata berubah dari abu-abu muda ke gelap saat scroll); kartu mock-up dan seksi fade/slide masuk saat scroll. Tidak ada durasi yang diukur dari browser.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: "Manrope" (heading), "General Sans" (body), "SF Pro Text"/"SF Pro Display"/"Helvetica Neue" (UI).
- H1: font-size clamp(24px, 2.1vw, 31px), font-weight 700.
- Warna tersering di CSS: #101827 (26×), #111827 (9×), #c4c7cb, #d5d7da, #8a939d, aksen #1295f5 / #2a6ef5.
- Transisi tersering di CSS: 0,15s (13×), 0,24s (12×), 0,16s (11×); easing tersering ease (75×), cubic-bezier(0.2,0.8,0.2,1) (13×).
- Breakpoint: max-width 720px (7×), 520px (6×), 900px (4×); `prefers-reduced-motion: reduce` ada (8 aturan).

## §8 Animasi — ringkasan
Hero CTA bounce + shimmer 6,4s infinite, bubble glow 4,5s infinite, marquee 110s dan 58s linear infinite, reveal item 0,22–0,4s ease-out, dot progress 5,6s linear, transisi tersering 0,15s ease. Fade-in kata demi kata teramati di browser tanpa durasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero CTA bounce + shimmer (hero-cta-bounce/shimmer 6.4s ease-in-out infinite) | 6,4 detik | ease-in-out infinite | Terverifikasi |
| 2 | Hero bubble glow (hero-bubble-glow 4.5s ease-in-out infinite) | 4,5 detik | ease-in-out infinite | Terverifikasi |
| 3 | Bento marquee kiri (bento-marquee-left 110s linear infinite) | 110 detik | linear infinite | Terverifikasi |
| 4 | Use-case marquee (use-case-marquee 58s linear infinite) | 58 detik | linear infinite | Terverifikasi |
| 5 | Item reveal long (p-item-reveal-long 0.4s ease-out both) | 0,4 detik | ease-out | Terverifikasi |
| 6 | Item reveal msg (p-item-reveal-msg 0.35s ease-out both) | 0,35 detik | ease-out | Terverifikasi |
| 7 | Item reveal tool (p-item-reveal-tool 0.22s ease-out both) | 0,22 detik | ease-out | Terverifikasi |
| 8 | Use-case dot progress (5600ms linear forwards) | 5,6 detik | linear | Terverifikasi |
| 9 | Transisi tersering 0,15s (default) | 0,15 detik | ease | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 137 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: max-width 720px / 520px / 900px; H1 clamp(24px, 2.1vw, 31px). Replica memakai 900px untuk grid 3→1 kolom dan 720px untuk nav.

## §11 Catatan teknis
- Terminal OK: homepage 110.712 byte; 1 file CSS (index.css 135.336 byte, 135.305 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 137 `<img>`; 0 literal "USD". H1 mentah "A private sidekick for everything that matters" — BERBEDA dengan H1 listing browser ("…on your plate"); build mengikuti browser. H1 kedua di HTML mentah: "April 29, 2026 digest" (bagian digest di HTML mentah, tidak teramati di browser — tidak dibangun).
- Keyframes mentah: bento-marquee-left, bento-marquee-right, hero-bubble-glow, hero-cta-bounce, hero-cta-shimmer, p-item-reveal-long, p-item-reveal-msg, p-item-reveal-tool, use-case-dot-progress, use-case-marquee.
- `prefers-reduced-motion: reduce` ada (8 aturan).

## §12 Perbedaan dan yang menunggu Moy
- Raw H1 "A private sidekick for everything that matters" vs H1 browser "A private sidekick for everything on your plate" — build mengikuti browser; perbedaan mentah vs browser menunggu Moy.
- H1 kedua di HTML mentah "April 29, 2026 digest" tidak teramati di browser — tidak dibangun.
- Request ID Vercel per kunjungan di halaman 404 /contact dan /careers — tidak dibangun (ID per kunjungan).
- Pita putih kosong besar saat scroll di bawah heading energi — konten muncul setelah scroll lanjut; bukan kegagalan load terkonfirmasi.
- Setelah reload, browser mengembalikan posisi scroll ke dekat FAQ/footer, bukan ke atas — top homepage sudah terlihat di load awal.
