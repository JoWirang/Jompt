# Final Replica Prompt 1:1 — PulsePlay 35

- **URL:** https://pulseplay35.example
- **SITE TYPE:** Mac app product site — PulsePlay 35, a menu bar app for Ring cameras
- **Observation date:** 28 Nov 2026, ~03:45–03:56 Makkah, cloud browser Env 1, desktop 1919×998, homepage load 2×
- **Source:** DPS batch 67 inspection report (laporan-inspeksi-batch-67-dps.md) + replika-onlook-cam-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website PulsePlay 35 at https://pulseplay35.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform. "Jun 14, 2026 at 14:0" stays exactly as observed (cut off at the viewport edge).
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. There are no typos to fix here; keep every line exactly as recorded.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("Sat 28 Nov 03:54", "Ring Cameras" "3", "Jun 14, 2026 at 14:0", "0:00" / "0:30", "2PM", "3PM", "11 June 2026", "© 2026").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, or any decoration not in the specification. There is no cookie modal on this site — do NOT add one. Do NOT add a download button to the hero — none was visible.
5. DO NOT CHANGE THE INTERACTION MODEL. The menu-bar clock ticks live every 1 second with a blinking colon. The sections fade in on scroll. The Privacy page fades in on load (0.9s ease-out, delay 0.25s). The FAQ questions stay collapsed with no answers shown and no hover effect built. The "Download" and "Follow" footer links and the mockup grid/gear controls stay inert.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus the Privacy page (https://pulseplay35.example) as a separate view in the same file. Do not replicate the destinations of "Download" or "Follow" — they were never opened; keep those controls inert.
7. DO NOT MOVE ELEMENTS. The three features stay in their recorded order; the FAQ questions stay in their recorded order; the Privacy sections stay in their recorded order.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS. The menu-bar clock must keep ticking live; the Privacy page must keep fading in on load — do not show it already fully visible with no load transition. Do NOT replicate the 5-second observer wait as a timed delay — the wait is an observation interval, not an animation duration.
10. DO NOT REPLACE IMAGES CARELESSLY. The build uses NO copied images — the silk artwork, the camera photos, and the doorbell render are labelled placeholders; record that as a difference in the verification report.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published". Hex codes and font names are ONLY allowed in the "INSPEKSI TERMINAL — NILAI CSS TERUKUR" section, taken from the site's CSS.
13. Animation durations ONLY as listed in §8A; otherwise write "tidak tercatat" — do not invent milliseconds. The 5-second wait is NOT a duration — never write it as one.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The FAQ answers stay unquoted; the Privacy "Contact" section stays unquoted; the FAQ hover effect stays unrecorded; the "Download"/"Follow" destinations stay unrecorded; the mockup controls' function stays unrecorded.
15. NO AUDIO IN THE BUILD. The build must contain NO audio element and NO autoplay sound.
16. The Privacy fade-in uses the measured duration in §8A (0.9s ease-out, delay 0.25s) — do not substitute another timing.

# SPECIFICATION

# Spesifikasi Replika 1:1 — PulsePlay 35

- **URL:** https://pulseplay35.example
- **JENIS SITUS:** Situs produk aplikasi Mac — PulsePlay 35, aplikasi menu bar untuk kamera Ring
- **Tanggal observasi:** 28 Nov 2026, ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998, homepage load 2×, scroll penuh, hover 2×, 1 halaman kedua
- **Sumber:** laporan inspeksi DPS batch 67 (laporan-inspeksi-batch-67-dps.md) — bagian No. 534
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **Catatan load:** tidak ada modal cookie di situs ini. Tidak ada harga di mana pun. Tidak ada navigation bar dan tidak ada tombol download yang terlihat di kedua screenshot hero.

## 1. IDENTITAS

- Nama situs: PulsePlay 35
- URL: https://pulseplay35.example
- Jenis situs: Situs produk aplikasi Mac (menu bar app untuk kamera Ring)
- Tanggal observasi: 28 Nov 2026
- Judul tab: tidak tercatat di laporan
- Tidak ada login yang dicoba; tidak ada form yang diisi.
- Tidak ada modal cookie yang muncul.

## 2. STRUKTUR

- Homepage (https://pulseplay35.example) — semua section di bawah ini
- Halaman kedua: Privacy — https://pulseplay35.example — didokumentasikan di §9
- Tidak ada halaman lain yang dibuka saat observasi

## 3. WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar sangat gelap, nyaris hitam, di seluruh halaman
- Teks body abu-abu sedang dan putih; heading huruf besar berwarna abu-abu pucat tembus pandang / putih
- Artwork hero berupa pita mengalir seperti sutra warna biru, ungu, oranye, dan pink
- Ikon kecil kuning menandai tiga fitur
- Panel mockup aplikasi berupa persegi panjang gelap membulat dengan grid kamera fotografis di dalamnya
- State hover FAQ berupa pil abu-abu gelap membulat
- Halaman Privacy: halaman gelap, teks abu-abu terang, kolom tengah sempit
- Tidak ada warna lain yang tercatat di laporan

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar huruf abu-abu pucat tembus pandang dengan kontras rendah di hero
- Body huruf polos ukuran sedang
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak

## 5. LAYOUT

- Hero gelap satu layar penuh dengan menu bar simulasi dan artwork sutra
- Lalu mockup aplikasi "At home on your Mac", baris tiga fitur, kartu activity log di samping render produk doorbell Ring, daftar FAQ, dan footer minimal
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur)

## 6. KOMPONEN

- Menu bar Mac simulasi di atas: "🍎" "PulsePlay 35" "File" "Edit" "View" "Help" di kiri; ikon dan jam live di kanan
- Panel mockup aplikasi: "Ring Cameras" "3" | "Front door" | "Back Door" (tile ketiga di bawah terpotong di tepi viewport)
- Kontrol grid/single-view dan gear di dalam mockup
- Baris tiga fitur dengan ikon kecil kuning
- Kartu activity log di samping render produk doorbell Ring berwarna silver
- Daftar FAQ (7 pertanyaan, jawaban tertutup)
- Footer: "© 2026 · Download · Privacy · Follow" + paragraf disclaimer
- Tidak ada navigation bar dan tidak ada tombol download yang terlihat di hero
- Tidak ada harga di mana pun

## 7. KONTEN / TEKS

### 7.1 Hero

- Menu bar simulasi: "🍎" "PulsePlay 35" "File" "Edit" "View" "Help" di kiri; ikon dan "Sat 28 Nov 03:54" di kanan (jam live; terbaca 03:52 di load pertama)
- "Ring in your menu bar" (besar, abu-abu pucat tembus pandang di atas artwork, kontras rendah)

### 7.2 "At home on your Mac."

- "At home on your Mac." | "Live views, motion alerts, and instant replay" / "right in your menu bar."
- Panel mockup aplikasi: "Ring Cameras" "3" | "Front door" | "Back Door" (tile ketiga di bawah terpotong di tepi viewport)

### 7.3 Tiga fitur

- "Every camera, one click" / "Your cameras and doorbells, always one click away from your menu bar, in a single view."
- "Never miss a thing" / "Live View, motion and doorbell events show up in your menu bar the moment they happen."
- "Two-way talk" / "Greet visitors, delivery drivers and the postman from your Mac — in a single tap."

### 7.4 Activity log

- "Activity log" | "Front Door" | "Jun 14, 2026 at 14:0" [terpotong] | "0:00" / "0:30" | "2PM" | "Motion detected" | "3PM"

### 7.5 "Nothing leaves your Mac"

- "Nothing leaves your Mac" | "Your credentials and live video are processed on your Mac and never sent to any third-party server. Not even ours."

### 7.6 FAQ

- "Frequently asked questions." | "What is PulsePlay 35?" | "Is PulsePlay 35 an official Ring app?" | "What do I need to use PulsePlay 35?" | "Is my Ring account safe with PulsePlay 35?" | "Can I watch recorded clips?" | "Will it work with my Ring cameras?" | "What happens if Ring changes something?" — jawaban tertutup dan tidak pernah terlihat di screenshot, jadi tidak dikutip

### 7.7 Footer

- "© 2026 · Download · Privacy · Follow" | "PulsePlay 35 is an independent app for your Ring cameras, built by Wireframe Design Studio and not affiliated with Ring. It is not endorsed, sponsored, or associated with Ring LLC or Amazon in any way."

## 8. ANIMASI

- Menu bar hero: menu bar simulasi menunjukkan tanggal dan waktu live, yang berubah antar load — pemicu: waktu berjalan; elemen: jam menu bar; efek: waktu diperbarui; durasi: kontinu
- Scroll fade-in: section (fitur, activity log, FAQ) memudar masuk saat memasuki viewport — pemicu: scrolling; elemen: section halaman; efek: fade-in
- Hover FAQ: pertanyaan yang di-hover disorot dengan latar abu-abu gelap membulat (terlihat pada "What happens if Ring changes something?") — pemicu: hover; elemen: baris pertanyaan FAQ; efek: sorotan latar
- Fade-in lambat halaman Privacy: saat load, halaman Privacy nyaris seluruhnya hitam dan hanya garis kotak membulat samar yang terlihat; setelah menunggu 5 detik teks sudah memudar masuk dan sepenuhnya terbaca — pemicu: page load; elemen: seluruh teks halaman; efek: fade lambat dari hitam
- Tidak ada animasi looping yang terlihat

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Jam menu bar live: tanggal dan waktu berubah antar load ("Sat 28 Nov 03:54"; 03:52 di load pertama) | Terverifikasi | 1 detik/tick (setInterval 1000; titik dua berkedip tiap detak) | Jam live nyata di build (JS berdetak tiap 1 detik) |
| 2 | Scroll fade-in seksi (fitur, activity log, FAQ) saat memasuki viewport | Terverifikasi | tidak tercatat | Tidak ada aturan reveal generik di CSS/JS; satu-satunya reveal scroll bernama adalah logo judul fitur (transform 700ms + opacity 500ms) — itu milik logo judul fitur, bukan fade seksi umum, jadi tidak dipetakan ke baris ini |
| 3 | Hover FAQ: pertanyaan yang di-hover disorot latar abu-abu gelap membulat | BELUM TERAMATI | tidak tercatat | Sorotan abu terlihat pada satu pertanyaan di screenshot, tetapi baris ini dicatat BELUM TERAMATI sesuai catatan drafting header laporan; durasi terminal 0,15 detik tidak dipakai di §8A dan efek hover tidak dibangun |
| 4 | Fade-in lambat halaman Privacy: nyaris hitam saat load, teks penuh setelah menunggu 5 detik | Terverifikasi | 0,9 detik ease-out, delay 0,25 detik (total 1,15 detik) | 5 detik adalah jeda tunggu pengamat, BUKAN durasi animasi |

Terdokumentasi: 3 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. HALAMAN KEDUA

- Privacy — https://pulseplay35.example — halaman gelap, teks abu-abu terang, kolom tengah sempit
- "← Back home" | "Privacy Policy" | "Effective date: 11 June 2026" | "PulsePlay 35 is a Mac menu bar app that lets you view your Ring cameras. It is built so that your data stays yours."
- "The short version" | "We don't collect, store, or sell any of your data. We have no servers." | "Your Ring credentials go directly from your Mac to Ring — never to us." | "Your camera video never leaves your Mac (other than coming from Ring)." | "There are no analytics, no tracking, no ads, and no third-party SDKs."
- "Signing in to Ring" | "When you sign in, your Ring email, password, and two-factor code are sent directly from your Mac to Ring's official service. Ring never shares your password with PulsePlay 35." | "After sign-in, Ring issues a session token that lets the app access your cameras without your password. This token is stored on your Mac in a file readable only by your macOS user account. Signing out of PulsePlay 35 deletes the token from your Mac and ends the session."
- "Camera video and snapshots" | "Live video and snapshot images are delivered from Ring's service to your Mac and shown in the app. While you watch a live stream, a few seconds of video are buffered temporarily on your Mac; this buffer is deleted when the stream stops and cleared again whenever the app starts. Snapshots are kept in memory only. PulsePlay 35 never uploads, shares, or transmits your video anywhere."
- "Motion and doorbell events" | "To show notifications and the recent-activity list, the app keeps a small event history (which camera, what time) in a protected file on your Mac. It never leaves your Mac, and it is deleted when you sign out."
- "Diagnostics" | "The app writes a technical log file on your Mac to help troubleshoot problems (for example, connection errors). It does not contain your password or video. It stays on your Mac unless you choose to send it to us when asking for help."
- "What we receive" | "Nothing, automatically. The only time we receive anything from you is if you email us (hello@pulseplay35.example) — in which case we see whatever you choose to send, and use it only to help you."
- "Ring" | "PulsePlay 35 talks to Ring's official cloud service to access your cameras, so Ring's own collection and storage of your camera data continues to be governed by Ring's privacy notice. PulsePlay 35 is an independent app and is not affiliated with, endorsed by, or sponsored by Ring LLC or Amazon.com, Inc."
- "Children" | "PulsePlay 35 is not directed at children and does not knowingly process children's data."
- "Changes" | "If a future version of PulsePlay 35 ever changes what data is handled (for example, adding an automatic update checker), we will update this page and note the change in the app's release notes before that version ships."
- Tidak ada login, tidak ada form, tidak ada harga di halaman ini

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi; tablet dan mobile: not verified.

## 11. CATATAN + KONTRADIKSI + STAND-IN

- Jam menu bar dibangun sebagai jam live nyata (JS berdetak tiap 1 detik, titik dua berkedip tiap detak) — format tanggal/waktu mengikuti jam perangkat yang membuka build, bukan tanggal observasi yang dibekukan.
- Scroll fade-in seksi (§8A baris 2) dibangun dengan fade placeholder karena durasi terukurnya tidak tercatat — nilai placeholder ini adalah stand-in build, bukan nilai situs asli; durasi §8A baris 2 tetap "tidak tercatat".
- Fade-in halaman Privacy dibangun dengan durasi §8A baris 4 (0,9 detik ease-out, delay 0,25 detik); jeda tunggu 5 detik pengamat TIDAK direplika sebagai jeda.
- Tile ketiga panel mockup ("Back Door" ke bawah) terpotong di tepi viewport — di build ditampilkan sebagai tile ketiga berlabel [Foto kamera] tanpa teks tambahan.
- "Jun 14, 2026 at 14:0" ditulis apa adanya seperti yang terlihat (terpotong di tepi viewport) — tidak dilengkapi.
- Artwork sutra hero, foto "Front door", foto "Back Door", dan render doorbell Ring di build berupa placeholder berlabel [Foto …] — foto asli tidak disalin.
- Tidak ada kontradiksi internal yang tercatat di laporan untuk situs ini.
- Tidak ada harga di mana pun di situs ini.

## 12. YANG TIDAK DIREPLIKA / TIDAK TERAMATI

- Jawaban 7 pertanyaan FAQ — tertutup dan tidak pernah terlihat di screenshot, jadi tidak dikutip dan tidak dibangun.
- Bagian "Contact" halaman Privacy — tidak tercapai di screenshot, tidak dikutip dan tidak dibangun.
- Efek hover FAQ (§8A baris 3) — dicatat BELUM TERAMATI, tidak dibangun sebagai animasi.
- Tombol download — tidak terlihat di hero; tautan footer "Download" dan "Follow" tidak diklik saat observasi, tujuannya tidak tercatat; di build inert.
- Kontrol grid/single-view dan gear di dalam mockup — fungsinya tidak diuji saat observasi; di build inert.
- Tidak ada modal cookie di situs ini — tidak ada yang direplika.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://pulseplay35.example — dicek terminal 28 Nov 2026 ~04:10 Makkah. Homepage HTTP 200, 49.013 byte. Sebagian teks JS-rendered ("Ring in your menu bar" 0× di HTML mentah) — normal. CSS 1 file: styles.css?v=252, 87.393 byte. JS diperiksa: app.js?v=12, 47.654 byte (jam menu bar + demo hero).

- Durasi terukur — jam menu bar: app.js — setInterval(() => { if (!document.hidden) updateClock(); }, 1000) (tiap 1 detik); format Day Date Mon HH:MM (mis. "Sat 28 Nov 03:54"); titik dua berkedip tiap detak (bergantian : / \u2008 hair space).
- Durasi terukur — hero staged fade-in: textFadeIn 1s ease-out forwards, delay 0.2s (H1), 0.6s (CTA), 2.1s (tombol download), 2.2s (paragraf hero); menubarFadeIn 0.8s ease-out delay 0.3s; shimmerUp 0.9s ease-in-out forwards; cta-shine 3s ease-in-out infinite; cursorClick 0.2s; popupIn 0.4s cubic-bezier(0.34, 1.2, 0.64, 1).
- Durasi terukur — Privacy page: .privacy-article — animation: fadeInOnly 0.9s ease-out 0.25s forwards (opacity saja, tanpa transform). Total 0.25 + 0.9 = 1.15 detik sampai penuh. (Observasi "tak terlihat saat load, penuh setelah 5 detik" — 5 detik itu interval tunggu pengamat, BUKAN durasi animasi; nilai CSS terukur adalah 0.9s.)
- Durasi terukur — scroll fade-in seksi: tidak ada aturan reveal generik di CSS/JS (tidak ada class .reveal/.in-view untuk seksi; IntersectionObserver yang ada hanya untuk demo video, shimmer footer, dan .features-title). Satu-satunya reveal scroll yang bernama: .features-title.is-revealed .features-title-apple — logo Apple muncul dari bawah: transform 700ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity 500ms ease-out (threshold 0.5).
- Durasi terukur — hover FAQ: .faq-item — transition: background-color 0.15s ease; hover background-color: rgba(255, 255, 255, 0.05); pertanyaan hover color: #FFFFFF.
- Transisi umum: 0.3s (16×), 0.15s (13×), 0.2s (8×), 0.35s/0.4s/0.45s; cubic-bezier(0.22, 0.61, 0.36, 1) (8×), cubic-bezier(0.4, 0, 0.2, 1) (5×).
- Keyframes (20): textFadeIn, fadeInOnly, cta-shine, menubarFadeIn, shimmerUp, cursorClick, popupIn, expandedFadeIn/Out, popupOut, notificationSlideIn/Out, soonShimmer, footer-icon-shimmer, dockFadeIn, onlookClickPress, onlookHoverBounce, privacy-pulse, privacy-ring, dots-origin-ripple.
- Easing: ease (61×), linear (38× — kebanyakan di dalam komentar/kode demo), ease-out, ease-in-out, cubic-bezier di atas.
- Font: "SF Pro", -apple-system, BlinkMacSystemFont, sans-serif (42× — satu-satunya family).
- Warna: background #101112 / #171A1B; teks #EAEBEC, #FFFFFF, abu #888C90 / #7A7F86 / #777D8C; krem #F2E8D0 / #F4E8CD (tombol download, teks #1D2629); kuning #FFE875 / #FFDF60 / #FFD700 (ikon).
- Breakpoint: @media (max-width: 640px) (4×), (max-width: 900px) (3×), (max-width: 768px), (max-width: 480px), (min-width: 641px) and (max-width: 768px), (min-width: 769px) and (max-width: 900px), (prefers-reduced-motion: reduce) (4× — durasi jadi 0.01ms).
- Radius: 50% (10×), 8px (6×), 16px, 6px, 20px, 4px, 24px, 14px.
- Ukuran teks: H1 hero 80px (48px ≤640px), font-weight: 590, line-height: 110%, letter-spacing: -0.8px; .features-title 48px; Privacy H1 36px; body 12–20px (paragraf hero 20px, FAQ 17–18px).
- H1 / container / grid: .hero h1 (gradien putih #FFF → #E1DEDB, background-clip text); .hero-content max-width: 1216px; Privacy .privacy-article max-width: 680px; grid repeat(3, 1fr) (fitur), minmax(0, 1fr) minmax(0, 480px) (activity).
- CATATAN PEMETAAN §8A:
  - Jam menu bar live → setInterval(..., 1000) di app.js (update tiap 1 detik + titik dua berkedip tiap detak).
  - Privacy page fade-in lambat → fadeInOnly 0.9s ease-out delay 0.25s (total 1.15 detik). Bukan 5 detik — 5 detik adalah jeda tunggu observasi.
  - Fade-in hero saat load → textFadeIn 1s ease-out (delay 0.2s H1, 0.6s CTA, 2.1–2.2s elemen bawah).
  - FAQ hover highlight → background-color 0.15s ease ke rgba(255, 255, 255, 0.05).
  - Scroll fade-in seksi (umum) → tidak ada pemetaan §8A yang pasti: tidak ada satu nilai transisi reveal seksi di kode; yang terukur hanya reveal logo judul fitur (transform 700ms + opacity 500ms) dan fade-in hero di atas.
