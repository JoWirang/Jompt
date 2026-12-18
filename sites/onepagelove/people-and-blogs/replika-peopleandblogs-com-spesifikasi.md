# Spesifikasi Replika 1:1 — Folio Essays Studio — https://folioessaysstudio.example

Gabungan No. 905 (DPS batch 141, OnePageLove). Diobservasi live 29 Nov 2026 ~15:13 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 0/3.

## §1 Ringkasan

- Nama situs: Folio Essays Studio
- URL: https://folioessaysstudio.example
- Jenis: seri wawancara mingguan tentang orang di balik blog personal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Header navy gelap dengan pola dot oranye (TIDAK sticky — scrolls away), body krem berbintik, kartu interview berborder gelap dengan shadow oranye offset saat hover.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Header navy: "Folio Essays Studio" serif putih + tagline miring + nav small-caps "INTERVIEWS ABOUT PARTICIPATE FAQS SUPPORTERS RSS", garis oranye di bawah.
- Body krem berbintik, kolom tengah: heading "Folio Essays Studio", kotak intro miring ber-shadow oranye offset, paragraf pengantar, heading "LATEST INTERVIEWS", enam kartu interview dua kolom, "All the interviews", kalimat subscribe RSS.
- Footer: "Started by Manuel Moreale, maintained by Zachary Kai." dan "RSS | Sitemap | Privacy | Accessibility | Credits".

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): header navy gelap dengan pola dot oranye yang memudar dan garis oranye di bawah; body krem/beige berbintik; heading serif navy gelap; teks body serif; kotak intro dengan shadow oranye solid offset; kartu berborder gelap.
- Tipografi (dalam kata-kata saja, tanpa nama font): serif putih untuk judul header; serif miring untuk tagline dan kotak intro; serif small-caps untuk nav dan heading section; serif untuk body dan kartu.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Header navy gelap dengan pola dot oranye yang memudar dan garis oranye di bawahnya: "Folio Essays Studio" serif putih, tagline miring "Interesting people talk about themselves and their Folio Essays Studio.", nav serif small-caps "INTERVIEWS ABOUT PARTICIPATE FAQS SUPPORTERS RSS".
- Header TIDAK sticky — ikut ter-scroll ke atas bersama halaman (§8A baris 3, BELUM). Dibangun normal (bukan fixed).

## §5 Hero

- Heading "Folio Essays Studio".
- Kotak miring ber-border dengan shadow oranye solid offset: "Folio Essays Studio is a weekly series where interesting people talk about themselves and their Folio Essays Studio. It celebrates the humans behind personal sites."

## §6 Section demi section

- Paragraf pengantar: "A new interview goes up every Friday, each one with a different person and a different blog. There's no wrong place to start: pick any name below, or browse all the interviews. If you'd like to be interviewed yourself, or know someone who should be, head to Participate." ("browse all the interviews" dan "Participate" bergaris bawah oranye-cokelat.)
- "LATEST INTERVIEWS" small-caps dengan garis, lalu enam kartu berborder dalam dua kolom: "Mike / shellsharks.com / 27 Nov 2026", "Juhis / hamatti.org / 4 Sep 2026", "Rusty / alien.c64sets.com / 14 Aug 2026", "Christian / cleberg.net / 7 Aug 2026", "Eetu / moonwriting.blog / 31 Jul 2026", "Andy / workshopshed.com / 24 Jul 2026".
- Di bawah kartu: "All the interviews" dan "Want to get the latest interviews? Subscribe to the RSS feed."
- Footer: "Started by Manuel Moreale, maintained by Zachary Kai." dan "RSS | Sitemap | Privacy | Accessibility | Credits".

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (urutan atas-bawah, lihat §5–§6 untuk penempatan lengkap):

- Header: "Folio Essays Studio" / "Interesting people talk about themselves and their Folio Essays Studio." / "INTERVIEWS ABOUT PARTICIPATE FAQS SUPPORTERS RSS"
- "Folio Essays Studio" / "Folio Essays Studio is a weekly series where interesting people talk about themselves and their Folio Essays Studio. It celebrates the humans behind personal sites." / "A new interview goes up every Friday, each one with a different person and a different blog. There's no wrong place to start: pick any name below, or browse all the interviews. If you'd like to be interviewed yourself, or know someone who should be, head to Participate."
- "LATEST INTERVIEWS" / "Mike / shellsharks.com / 27 Nov 2026" / "Juhis / hamatti.org / 4 Sep 2026" / "Rusty / alien.c64sets.com / 14 Aug 2026" / "Christian / cleberg.net / 7 Aug 2026" / "Eetu / moonwriting.blog / 31 Jul 2026" / "Andy / workshopshed.com / 24 Jul 2026"
- "All the interviews" / "Want to get the latest interviews? Subscribe to the RSS feed."
- Footer: "Started by Manuel Moreale, maintained by Zachary Kai." / "RSS | Sitemap | Privacy | Accessibility | Credits"

Teks halaman kedua interview Mike ada di §9.

## §8 Animasi & Interaksi

- Hover kartu "Mike" (ronde 1): shadow oranye solid offset muncul di tepi kanan dan bawah kartu. Efek yang sama juga terlihat pada kartu "Christian" saat kursor berhenti di atasnya ketika scroll — §8A baris 1, BELUM.
- Hover kartu "Juhis" lalu "Interviews" di nav (ronde 2): "Interviews" mendapat garis bawah oranye; shadow kartu Juhis tidak tertangkap di screenshot final karena kursor sudah pindah ke nav, meskipun efek kartu yang sama sudah terverifikasi di kartu Mike dan Christian — §8A baris 2, BELUM.
- Tanpa perubahan teks atau warna dan tanpa panel yang muncul pada hover mana pun.
- Header ikut ter-scroll ke atas bersama halaman (tidak sticky) — §8A baris 3, BELUM.
- Anomali: tidak ada antar load — konten homepage, daftar interview, dan tanggal identik di load pertama, kedua, dan final reload. Satu screenshot hover batch menampilkan kursor di paragraf body bukan di kartu Mike; hover kartu Mike sendirian setelahnya mengonfirmasi efek shadow oranye.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Kartu interview | Shadow oranye solid offset muncul | BELUM | tidak tercatat | Kartu bergeser 2 px ke kiri-atas + shadow oranye offset 5 px, durasi 0,15 detik di kode — nilai 0,15 detik DITOLAK sebagai fill §8A oleh parent; status BELUM tetap |
| 2 | Hover | Link nav "Interviews" | Garis bawah oranye muncul | BELUM | tidak tercatat | Border-bottom berubah warna ke oranye, tanpa transition (swap instan) |
| 3 | Scroll | Header | Ikut ter-scroll ke atas (tidak sticky, tanpa gerak) | BELUM | tidak tercatat | Header position static (normal flow); tidak ada sticky/fixed di seluruh CSS |

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## §9 Halaman Kedua

- Halaman kedua: https://folioessaysstudio.example — INTERNAL (domain sama). Dibangun sebagai view di file yang sama.
- Header dan nav yang sama. Breadcrumb "Home / Interviews / Mike". Heading "Mike", byline "By Zachary Kai · Published 27 Nov 2026 · Updated 27 Nov 2026".
- Kotak intro: "Folio Essays Studio is a series founded by Manuel Moreale, run by Zachary Kai, featuring the people behind personal Folio Essays Studio and the stories of their corners of the web. This conversation is with Mike. Do go visit his blog and say hello!"
- Kotak "▶ Contents" yang collapsed — dibangun apa adanya (collapsed, tidak dibuka).
- Heading "INTERVIEW" dengan garis.
- Pertanyaan pertama, serif miring tebal biru: "Can You Introduce Yourself?" — "Hi, I'm Mike. I also go by "shellsharks" in a lot of places online. I'm an IndieWeb/all-around-web enthusiast, home gardener, infosec professional and father of two. (Learn more about me here). You can even check out my recent "knowvember" post!"
- Pertanyaan berikutnya: "What's The Story Behind Your Blog?" — "I talked about this on a recent podcast (Wonders of Web Weaving #5). The…" (jawaban terpotong — dibiarkan terpotong, lihat §11).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Header dibangun normal (bukan fixed/sticky) — ikut ter-scroll ke atas seperti di situs asli (§8A baris 3, BELUM).
- Shadow oranye offset kartu dibangun sebagai hover shadow CSS tanpa gerak (§8A baris 1, BELUM). Nilai terminal 0,15 detik DITOLAK sebagai fill — Durasi tetap "tidak tercatat"; build memakai swap instan tanpa transition agar tidak mengarang durasi.
- Garis bawah oranye nav dibangun muncul saat hover, tanpa transition (§8A baris 2, BELUM).
- Halaman kedua interview Mike dibangun sebagai top view di file yang sama.
- Kotak "▶ Contents" dibangun collapsed apa adanya (tidak dibuka).
- Jawaban pertanyaan ke-2 terpotong ("The…") — dibiarkan terpotong apa adanya, tidak dilengkapi.
- Footer link "Privacy" tidak dibuka di observasi (halaman kedua yang dibuka adalah interview Mike) — tidak dibangun.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Cek silang curl parent: homepage HTTP 200, 5.247 B, "Folio Essays Studio" 5× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada banner cookie, strip, modal, atau teks privasi yang terlihat di homepage maupun halaman interview Mike di load mana pun. Footer menautkan "Privacy" (halaman itu tidak dibuka; halaman kedua yang dibuka adalah interview Mike).
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 5.247 B, 0,88 dtk, `text/html`. File yang dibedah: `/assets/style.css` (200, 7.662 B — satu-satunya CSS situs; tidak ada JS sama sekali di homepage).

- Durasi: SATU transisi di seluruh situs — `.card { transition: transform 0.15s, box-shadow 0.15s }` (0,15 detik), dimatikan total oleh `@media (prefers-reduced-motion: reduce) { .card { transition: none } }`. Tidak ada `animation`/`@keyframes` (0 kemunculan).
- Hover kartu (r1): `a.card:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--orange) }` — kartu bergeser 2 px ke kiri-atas + shadow oranye offset 5 px, durasi 0,15 detik. Persis seperti yang teramati (shadow oranye solid di kanan-bawah).
- Hover nav (r2): `.site-header nav a { border-bottom: 2px solid transparent }` → hover/focus/`aria-current` mengubah `border-bottom-color: var(--orange)` — tanpa `transition` (swap instan). Konsisten dengan underline oranye yang teramati.
- Header (r3): `.site-header` tidak punya `position` (static, normal flow) — TIDAK sticky, konsisten dengan "header scrolls away". Tidak ada `sticky`/`fixed` di seluruh CSS (0 kemunculan).
- Font: `Charter, 'Bitstream Charter', 'Iowan Old Style', Georgia, serif` (body + heading); mono `ui-monospace, 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace` (code).
- Warna (token `:root`, mode terang): `--body-bg: #f5efe2` (krem), `--text: #1b2a41` (navy), `--muted: #5a6578`, `--accent: #1f4e8c` (biru), `--orange: #ab5516`, `--orange-band: #e2711d`, `--band-bg: #1b3a63` (navy header), `--band-text: #f8f1e3`, `--card-bg: #fffaf0`, `--card-border: #1b2a41`, `--rule: #c9b99a`. Mode gelap (`prefers-color-scheme: dark`): bg `#111a27`, teks `#ece4d4`, aksen `#8db8f2`, oranye `#f39a4f`, band `#0b2340`, kartu `#18243a`.
- Breakpoint: `@media (max-width: 600px)` (grid kartu jadi 2 kolom), `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`.
- Radius: tidak ada `border-radius` di CSS (0 — semua sudut tajam).
- Ukuran teks: body `1.2rem` (19,2 px), `line-height: 1.6`; `h1` 2 rem; `.site-title` 2,4 rem; `h3` 1,25 rem; `.card-site` 0,9 rem; `.card-date` 0,8 rem; `.crumbs`/`.meta`/footer 0,95 rem; `code` 0,9em.
- Layout: `.wrap { max-width: 40rem }`; `.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr)); gap: 1rem }`; body halftone `radial-gradient(...) 1px` ukuran 14 px; header halftone oranye 9 px + `border-bottom: 6px solid var(--orange)`; `.intro`/`.toc`/gambar memakai `box-shadow: 5px 5px 0 var(--orange)` (statis, tanpa transisi).
- Inline style: 0. `<style>` blok: 0. JS: tidak ada.
- CATATAN PEMETAAN §8A:
  - r1 (hover, kartu interview, shadow oranye offset, BELUM): TERPETAKAN — `transform: translate(-2px,-2px)` + `box-shadow: 5px 5px 0 var(--orange)`, durasi 0,15 detik. Mekanisme + durasi cocok persis dengan yang teramati. **Nilai 0,15 detik DITOLAK sebagai fill §8A oleh parent — Durasi r1 tetap "tidak tercatat".**
  - r2 (hover, underline nav "Interviews", BELUM): TERPETAKAN — `border-bottom-color` berubah ke oranye, tanpa `transition` (swap instan). Mekanisme cocok persis.
  - r3 (scroll, header scrolls away, BELUM): terminal-only — header `position: static` (tidak ada sticky/fixed di seluruh CSS); bukan gerak. Status BELUM tetap.
- Fill: tidak ada — semua Durasi §8A tetap "tidak tercatat".
