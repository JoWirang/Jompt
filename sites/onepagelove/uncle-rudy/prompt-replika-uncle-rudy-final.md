# PROMPT FINAL REPLIKA — NightRun Press

- **URL:** https://nightrunpress.example
- **Jenis situs:** Landing aplikasi iOS (landing page aplikasi)
- **Tanggal observasi:** 26 Nov 2026
- **Catatan:** hex adalah perkiraan visual

Bangun ulang website NightRun Press (https://nightrunpress.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks VERBATIM. Jangan perbaiki typo/ejaan asli. Jangan ubah angka, harga, atau tanggal. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi. Jangan ubah model interaksi.

---

## §1 — IDENTITAS

- **Nama situs:** NightRun Press
- **URL:** https://nightrunpress.example
- **Jenis situs:** Landing aplikasi iOS — satu halaman utama (home) plus halaman turunan: satu post blog, Privacy Policy, Terms of Use, dan halaman 404 custom.
- **Tanggal observasi:** 26 Nov 2026

## §2 — PETA SITUS

Situs BANYAK HALAMAN. Hierarki:

- **Home** — https://nightrunpress.example (halaman utama)
  - **Blog post** — https://nightrunpress.example — dicapai dari nav "The Story", tombol hero "The Story", dan link "Read the full story →" di section "We built NightRun Press for iOS 27". URL /blog redirect ke post ini (tidak ada indeks blog).
  - **Privacy Policy** — https://nightrunpress.example — dicapai dari footer.
  - **Terms of Use** — https://nightrunpress.example — dicapai dari footer.
  - **404 custom** — berlaku untuk /pricing, /about, /contact, /careers (dan alamat lain yang tidak ada): heading "What are you doing here?", countdown 5 detik lalu auto-redirect ke home, link "Take me there now".
- **Tautan keluar:**
  - App Store: https://nightrunpress.example (tombol "Download on the App Store")
  - Discord: https://nightrunpress.example (nav "Join Community", footer "Discord")
  - X: https://nightrunpress.example (footer "X")
  - Email: mailto:hello@nightrunpress.example (footer "Email")

## §3 — PALET WARNA

(hex adalah perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar utama seluruh halaman (halaman langsung render latar hitam) |
| Putih | #FFFFFF | Teks utama, judul |
| Abu-abu terang | #AAAAAA | Subtext / teks sekunder (perkiraan) |
| Aksen (tombol App Store) | #FFFFFF (tombol putih) | Tombol "Download on the App Store" |

Tidak ada warna aksen mencolok yang teramati; dominan hitam-putih.

## §4 — TIPOGRAFI

- **Font display:** sans-serif grotesque (perkiraan visual), berat bold untuk H1 "Do it." / "Or hear about it." — ukuran besar, rata kiri.
- **Font isi:** sans-serif, regular, ukuran relatif sedang untuk subtext dan isi section.
- **Font mono/label:** tidak teramati label mono yang menonjol.
- **Alignment:** rata kiri untuk hero dan section; teks latar besar "NightRun Press" sebagai elemen latar scroll-linked.
- **Line-height:** tidak tercatat (tidak teramati nilainya).

## §5 — LAYOUT UMUM

- Full-bleed latar hitam; konten dalam container terpusat.
- Padding sisi dan jarak antar-section: tidak tercatat (tidak teramati nilainya).
- Radius sudut: tombol berbentuk pill/rounded (perkiraan visual); kartu/panel video bersudut membulat (perkiraan visual).
- Garis pemisah antar-section: tidak teramati secara eksplisit.
- Tidak ada loader; halaman langsung render latar hitam.

## §6 — URUTAN SECTION PER HALAMAN

### Home (https://nightrunpress.example)

1. Header/nav
2. Hero — "Do it." / "Or hear about it."
3. "Talk to it. Point at it. Done." (dua demo: "Snap your to-do's." dan "Yap with NightRun Press")
4. Gambar feature-stack (alt text merangkum fitur-fitur)
5. "Download NightRun Press" — "Five tasks. One NightRun Press. Zero excuses."
6. "We built NightRun Press for iOS 27" — "Every iOS 27 capability. One app."
7. "Crafted with 🤍 by Conscious Engines Studio"
8. Footer

### Blog post (https://nightrunpress.example)

1. Judul: "Building NightRun Press on iOS 27: Core AI, MLX, Foundation Models and App Intents in one app"
2. Tanggal: "26 August 2026"
3. TOC (12 item + "What we learned")
4. Isi artikel (teks lengkap di bawah lipatan tidak teramati)
5. Footer "Contact Us": "Deepanshi Mamgain, PM", hello@nightrunpress.example, "Conscious Engines Studio", "x.com/cengines_studio"

### Privacy Policy (/privacy)

- Publisher: "Stackr Labs Incorporated", alamat "251 Little Falls Drive, Wilmington, Delaware 19808". Teks lengkap tidak teramati.

### Terms of Use (/terms)

- Teks lengkap tidak teramati; fakta teramati: "NightRun Press Pro is a one time purchase, not a subscription. Apple handles payments and refunds." dan "NightRun Press is free to download."

### 404 custom

- Judul browser: "NightRun Press — Lost? | NightRun Press"
- Heading: "What are you doing here?"
- Teks: "There's nothing at this address. Sending you back to the home page." dan "Redirecting to the home page in 5 seconds."
- Link: "Take me there now"
- Countdown 5 detik lalu auto-redirect ke home.

## §7 — PER SECTION

### 7.1 Header / nav (home)

- Teks nav: "NightRun Press", "The Story" (https://nightrunpress.example), "Join Community" (https://nightrunpress.example).
- Perilaku header saat scroll: tidak tercatat.

### 7.2 Hero

- H1 (dua baris): "Do it." / "Or hear about it."
- Subtext (verbatim): "The iOS 27 app that turns your voice and your to-dos into five non-negotiable tasks. NightRun Press remembers what you avoid, and he does not let it slide."
- Tombol hero: "Download on the App Store" (https://nightrunpress.example) dan "The Story" (https://nightrunpress.example).
- Visual hero: mock-up iPhone menampilkan "Keep procrastinating. Your debt loves it." dan stiker "What's your excuse now?"

### 7.3 "Talk to it. Point at it. Done."

- Judul section: "Talk to it. Point at it. Done."
- Subtext: "First iOS 27 app to ship with a Product Specific Model"
- Demo 1 — "Snap your to-do's." — teks: "iOS 27's Foundation Vision. Point at a whiteboard, a sticky note, or a notebook page…"
- Demo 2 — "Yap with NightRun Press" — teks: "Our ~200M model, running locally on the Neural Engine. Yap naturally, get structured tasks. No cloud. No record."
- Dua elemen video demo di section ini (lihat §8A):
  - Label video 1: "Snap your to-dos: point the camera at a handwritten list and NightRun Press turns it into tasks."
  - Label video 2: "Yap with NightRun Press: talk naturally and NightRun Press turns it into structured tasks."
  - Tidak ada tombol play, bar kontrol, atau durasi. Toggle "Turn sound on" (tidak dicentang) di bawah setiap video.

### 7.4 Gambar feature-stack

- Satu gambar feature-stack; alt text-nya merangkum fitur-fitur berikut:
  - Custom ~200M-parameter "yap" language model di Neural Engine
  - Spotlight semantic index
  - Profil dinamis "Tough Love", "Sarcastic" (default), "Full NightRun Press"
  - Live Activities di Dynamic Island
  - Reaksi on-device per task
  - Apple Intelligence
  - Sistem notifikasi on-device self-improving
  - Visual Intelligence dengan "Snap"
  - Antarmuka native iOS 27
  - Tidak butuh internet
  - Core AI
  - Integrasi Siri yang dalam
- Teks persis di dalam gambar tidak teramati (hanya rangkuman alt text).

### 7.5 "Download NightRun Press"

- Judul: "Download NightRun Press"
- Teks: "Five tasks. One NightRun Press. Zero excuses."
- Tombol: "Download on the App Store" dan "Join the waitlist" (waitlist hanya link; TIDAK ADA form).

### 7.6 "We built NightRun Press for iOS 27"

- Judul: "We built NightRun Press for iOS 27"
- Teks: "Every iOS 27 capability. One app."
- Link: "Read the full story →" (ke post blog yang sama dengan "The Story").

### 7.7 "Crafted with 🤍 by Conscious Engines Studio"

- Teks (verbatim): "Crafted with 🤍 by Conscious Engines Studio"

### 7.8 Footer (home)

- "NightRun Press"
- "You say you'll do it. He makes sure you do."
- "Download on the App Store"
- "Privacy Policy" (https://nightrunpress.example)
- "Terms of Use" (https://nightrunpress.example)
- "X" (https://nightrunpress.example)
- "Discord" (https://nightrunpress.example)
- "Email" (mailto:hello@nightrunpress.example)
- "© 2026 Stackr Labs Incorporated. All rights reserved."

### 7.9 Blog post — TOC

Judul: "Building NightRun Press on iOS 27: Core AI, MLX, Foundation Models and App Intents in one app"
Tanggal: "26 August 2026"

TOC (verbatim):
1. "01 · Overview"
2. "02 · The five, and focus"
3. "03 · The integration at a glance"
4. "04 · On-device intelligence"
5. "05 · Foundation Models"
6. "06 · Siri and App Intents"
7. "07 · System surfaces"
8. "08 · Privacy architecture"
9. "09 · Accessibility"
10. "10 · The wider view"
11. "11 · What is next"
12. "What we learned"
13. "12 · Conclusion"

Footer "Contact Us":
- "Deepanshi Mamgain, PM"
- hello@nightrunpress.example
- "Conscious Engines Studio"
- "x.com/cengines_studio"

Tidak ada indeks blog.

### 7.10 Harga

- App: "Free"
- "NightRun Press Pro Lifetime" "$9.99" (App Store US storefront)
- Terms: "NightRun Press Pro is a one time purchase, not a subscription. Apple handles payments and refunds." dan "NightRun Press is free to download."
- Privacy: "one optional in app purchase, NightRun Press Pro"
- "~200M" / "200MB" / "200M" merujuk parameter/ukuran model, bukan uang.

## §8 — KOMPONEN & INTERAKSI

- Dua panel demo video (Snap dan Yap): klip terlihat maju tanpa klik; tidak ada tombol play, bar kontrol, atau durasi; toggle "Turn sound on" (tidak dicentang) di bawah setiap video.
- Countdown 404: berdetak 5→4→0 lalu auto-redirect ke home.
- Gerakan scroll-linked: teks latar besar "NightRun Press" + gambar feature-stack bergerak saat scroll.
- Tidak ada carousel/marquee/counter lain.
- Tidak ada form di mana pun (waitlist hanya link).
- Tidak ada cookie banner.
- Tidak ada loader.

### §8A — Gerakan (per gerakan)

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Demo video "Snap your to-do's" berubah frame | Otomatis (terlihat maju tanpa klik) | Klip berubah dari daftar "File your taxes" ke daftar tulisan tangan "Meeting Notes" lalu end card "Conscious Engines Studio"; ~6 detik | tidak tercatat | V |
| 2 | Demo video "Yap with NightRun Press" berubah frame | Otomatis (terlihat maju tanpa klik) | Klip mengubah teks task dan tampilan waveform/pause | tidak tercatat | V |
| 3 | Countdown 404 berdetak | Memuat halaman 404 | Angka countdown berdetak 5→4→0 lalu auto-redirect ke home | 5 detik | V |
| 4 | Teks latar besar "NightRun Press" + gambar feature-stack bergerak saat scroll | Scroll | Teks latar dan gambar feature-stack bergerak mengikuti scroll (scroll-linked) | .7s, cubic-bezier(.22,1,.36,1) (data-reveal — opacity/filter/transform saat masuk viewport) | V |
| 5 | Autoplay/loop pada dua video demo | Otomatis | Atribut autoplay/loop tidak terverifikasi; klip konsisten dengan demo autoplay/looping muted tetapi tidak terbukti | autoplay + muted + loop + playsInline (terverifikasi di HTML — snap.mp4, yap.mp4); durasi klip tidak tercatat | BELUM TERVERIFIKASI |

Summary §8A: Documented: 4 movement(s). Not observed: 1 movement(s).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://nightrunpress.example — dicek terminal 27 Nov 2026, homepage 65.870 byte, CSS 1 file, total 48.922 karakter.
- Font: SF Pro Text / SF Pro (sans), SF Pro Rounded (rounded), ui-monospace (mono) — font sistem, tidak ada @font-face / woff2 di HTML mentah.
- Warna token: #1a1a1a, #222, #fff, #7a7a80, #a0a0a5, #666.
- Prompt box / elemen utama: tidak tercatat (tidak ada prompt box; dua video demo — lihat tabel).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Video demo Snap (snap.mp4) | durasi klip tidak tercatat | autoplay + muted + loop + playsInline | HTML |
  | Video demo Yap (yap.mp4) | durasi klip tidak tercatat | autoplay + muted + loop + playsInline | HTML |
  | Reveal saat masuk viewport ([data-reveal]) | .7s | cubic-bezier(.22,1,.36,1) (opacity/filter/transform) | CSS |
  | Reveal pop ([data-reveal=pop]) | .26s opacity / .5s transform | cubic-bezier(.34,1.56,.64,1) | CSS |
  | Reveal soft ([data-reveal=soft]) | .55s opacity | ease-out | CSS |
  | Transisi dialog/overlay | .28s–.32s | ease-out | CSS |
  | Default transition | 150ms | --default-transition-duration:.15s | CSS |
- Layout & mobile: H1 `<h1 class="font-sans text-[min(9.95vw,40px)] lg:text-[64px]">` = 40px HP / 64px desktop; container max-w-[1040px]; grid 1 / sm:2; breakpoint min-width 40/48/64/80/96rem; radius tersering 10–20px; prefers-reduced-motion: reduce ada (3 aturan).
- Yang BELUM TERAMATI: durasi klip video Snap/Yap (tidak ada di code), durasi countdown 404 5 detik (JS, tidak ada di CSS — nilai "5 detik" di §8A dipertahankan dari observasi browser), durasi gerakan scroll-linked teks latar besar "NightRun Press" (reveal .7s tercatat, tapi pergerakan terikat scroll itu sendiri tanpa durasi ms).

## §9 — ALUR

- Tidak ada alur form/keranjang/checkout (TIDAK ADA form di mana pun).
- Alur 404: alamat tidak dikenal → halaman "What are you doing here?" → countdown 5 detik → auto-redirect ke home; atau klik "Take me there now" untuk langsung ke home.
- Alur waitlist: hanya link (tujuan link tidak terverifikasi).
- Alur download: tombol "Download on the App Store" → App Store (https://nightrunpress.example).

## §10 — RESPONSIF

- Layout mobile: tidak terverifikasi.
- Layout tablet: tidak terverifikasi.
- Hanya tampilan desktop yang teramati.

## §11 — YANG TIDAK ADA

- TIDAK ADA form di mana pun (waitlist hanya link).
- TIDAK ADA cookie banner.
- TIDAK ADA loader (halaman langsung render latar hitam).
- TIDAK ADA tombol play, bar kontrol, atau durasi pada video demo.
- TIDAK ADA carousel/marquee/counter lain.
- TIDAK ADA indeks blog.
- TIDAK ADA akun/sign-in di situs ("NightRun Press has no accounts. No signup, no email, no password.").

## §12 — YANG BELUM PASTI

- Layout mobile (belum terverifikasi).
- Sign-in: situs menyatakan "NightRun Press has no accounts. No signup, no email, no password." — tidak ada halaman sign-in untuk diverifikasi.
- Link yang tidak diklik: App Store, waitlist, Discord, X, Email, Story, Privacy, Terms, toggle suara, carousel screenshot App Store.
- Teks lengkap di bawah lipatan post blog, /privacy, dan /terms.
- Durasi video persis.
- Atribut autoplay/loop video demo.
- Nama file video.
- Nilai hex persis (semua hex adalah perkiraan visual).
- Nilai layout persis (padding, lebar maksimum, jarak antar-section, line-height).
- Perilaku header saat scroll.
- Teks persis di dalam gambar feature-stack (hanya rangkuman alt text yang teramati).

---

## INSTRUKSI BUILD

Bangun dari spesifikasi di atas saja. File: index.html, blog-post.html, not-found.html, privacy.html, terms.html, style.css, script.js.

- Video demo Snap/Yap WAJIB panel berlabel animasi (BUKAN tag video): panel dengan label persis + animasi perubahan frame via JS (teks berganti "File your taxes" → "Meeting Notes" → "Conscious Engines Studio" untuk Snap; teks task + waveform untuk Yap) + toggle "Turn sound on" (unchecked) sebagai kontrol replika.
- not-found.html: countdown 5 detik yang berfungsi + auto-redirect ke index.html + link "Take me there now".
- blog-post.html: TOC 12 item + "What we learned"; ringkasan isi per bagian dari TOC — JANGAN invent isi penuh artikel di bawah lipatan; tulis bagian yang teramati + catatan.
- privacy.html dan terms.html: halaman ringkas — hanya fakta teramati (nama publisher, alamat, "Free", "NightRun Press Pro Lifetime $9.99", "one time purchase, not a subscription") — JANGAN invent teks lengkap.
- JS juga: gerakan scroll-linked teks latar "NightRun Press" + feature-stack.
- 0 tag video di build. 0 kata "USD" standalone di build. Jangan tambah section/halaman/tombol/form/popup/banner cookie yang tidak ada di observasi.
