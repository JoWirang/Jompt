# Prompt Final — Lumen Craft House (batch 254, situs #1267, CSSDA)

Replika 1:1 situs https://lumencrafthouse.example berdasarkan observasi visual langsung 30 Nov 2026 dan inspeksi terminal 30 Nov 2026. Build mengikuti VARIAN 1 (keadaan load pertama); Varian 2 dicatat di §12. Semua copy di bawah ini diambil dari laporan inspeksi; jangan mengarang teks, harga, atau nama yang tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencrafthouse.example — dicek terminal 30 Nov 2026, homepage 3.012 byte (shell React), CSS 1 file 37.581 karakter.
- Font: "aktiv-grotesk-extended" (display + body).
- Warna token: #faf5ef (latar), #cfc9bf, #d8d5cf, #33322d (teks), #6d6a63.
- Durasi & easing: modal fade .2s (vmodal-fade); kontrol player .45s delay .25s (vplayer-ctrl-in); bar kartu .45s delay .25s (wcard-bar-in); strip karya flex-grow .9s cubic-bezier(.76,0,.24,1); tile flex-basis .55s cubic-bezier(.4,0,.2,1), opacity .45s; transisi opacity .35s/.5s/.2s, color .5s, filter .5s/.25s; transform .3s/.34s cubic-bezier(.4,0,.2,1).
- Header: position:fixed top:0 (terverifikasi di CSS).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan).
- Yang BELUM TERAMATI: durasi kemunculan hero setelah layar beige kosong; interval auto-advance (tidak ada — strip scroll-driven); playback video tile.

## Struktur
- 6 halaman: index.html (beranda Varian 1), pricing.html, about.html, blog.html, careers.html (keempatnya 404 identik), contact.html (nyata).
- Header TETAP fixed: logo "Lumen Craft House", navigasi "Work", "Studio", "Contact", "Menu". Di 404 hanya logo.
- Beranda TIDAK punya H1 — jangan bangun H1 di index.html.

## Beranda Varian 1 (urutan)
- Hero: panel foto berlabel (kadal di atas batu dengan kupu-kupu) + wordmark "Lumen Craft House" + panel catatan layar beige kosong saat load pertama.
- H2 "We're directors, animators, illustrators and producers — a team of 60, working from Montreal, whose studio DNA is 100% animation."
- H2 "Featured work" + strip karya horizontal (6 tile H3): "von cramm | airplan" (tile hitam solid), "McDonalds | A taste of..." (terpotong seperti yang ditampilkan), "Kellogg's | Tropicana: Big on flavor", "Coca-Cola | The magic of mealtime", "H&M | BRING IT ON", "Keurig | A little coffee can open a whole world".
- Pita footer hitam: "Let's talk".
- Footer (listing-only): "7231 Waverly Street", "Montreal, QC H2R 2Y8, Canada", "514 499 1003", "hello@lumencrafthouse.example", "© 2025 Lumen Craft House. All Rights Reserved." + panel catatan listing-only.

## Sub-halaman
- /pricing, /about, /blog, /careers: H1 "This page doesn't exist anymore.", "The link you followed may be broken or the page may have been removed.", tombol "See the work" dan "Home".
- /contact: panel "For projects" (Nadja Cozart — executive producer; Daniella Quesada — line producer; Maude Plante-Husaruk — head of studio; Marianne Vallières — studio director; Alexia Côté — business developer; Sally Bensimon — talent scout; hello@lumencrafthouse.example; 514-499-1003) dan panel "For talents" (bar abu-abu "+" tanpa teks pekerjaan). Tanpa formulir, tanpa alamat pos.

## Aturan build
- Latar beige #faf5ef, teks #33322d, font Aktiv Grotesk Extended. Header fixed. Tanpa gambar, tanpa video, tanpa inline script.
- Tidak ada harga, tidak ada testimoni. Tile karya sebagai panel berlabel.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (position:fixed top:0, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Strip karya horizontal (flex-grow .9s, scroll-driven; terverifikasi di CSS) | 0,9 detik (transition: flex-grow .9s) | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 3 | Tile karya membesar (flex-basis .55s, opacity .45s; terverifikasi di CSS) | 0,55 detik (transition: flex-basis .55s) | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | Modal video fade (vmodal-fade .2s; terverifikasi di CSS) | 0,2 detik (animation: .2s vmodal-fade) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 5 | Kontrol video player muncul (vplayer-ctrl-in .45s, delay .25s; terverifikasi di CSS) | 0,45 detik (delay 0,25 detik) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 6 | Bar kartu kerja (wcard-bar-in .45s, delay .25s; terverifikasi di CSS) | 0,45 detik (delay 0,25 detik) | ease (default CSS, tidak tertulis eksplisit di shorthand) | Terverifikasi |
| 7 | Transisi opacity/transform umum (.35s; terverifikasi di CSS) | 0,35 detik (transition: opacity .35s, transform .35s) | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (0 video di listing dan di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 17/20.

## §12 Perbedaan dan catatan
- VARIAN 2 (setelah reload penuh — dicatat, TIDAK dibangun): header "the work", "the talent", "the studio", "the tech", "let's talk", "fr"; hero gambar 3D seperti koral ungu-kuning + wordmark "Lumen Craft House" + teks "We're directors, animators, producers, artists. We exist to make moments that count." + "–scroll down–"; H2 "Featured work ›››" + tautan "// explore the work"; tile karya vertikal tinggi; 12 judul karya listing-only ("porsche | em cooper", ""i love you so much it's scary" kiana ledé | bob's buskers | robert valley", "highmark | (un)hungry | jamil lahham", "von cramm | airplan", "mcdonald's x k-pop demon hunters", "zara earth day | stato | stato", "it's time to get up | anecdote", "adidas predator | craig minchington", "iga | mr. beaver's yule log | kun chang", "ignite | helen ratner", "capsana | anecdote", "the day the earth blew up"); footer V2: ikon Vimeo, Behance, Facebook, Instagram, "privacy protection policy", "join our newsletter //", "© Lumen Craft House, 2026" (tanpa alamat/tel/email).
- Raw vs browser: 0 `<h1>` di HTML mentah (browser juga tidak melihat H1 di kedua varian); 0 `<video>` di HTML mentah (playback tile tidak terkonfirmasi); 0 iframe di keduanya.
- H1 listing-only "Who is the Lizard King?" TIDAK dibangun (tidak ada teks seperti itu yang terlihat di screenshot hero).
