# SPESIFIKASI REPLIKA — Ledgerly Collective

- URL: https://ledgerlycollective.example (redirect ke https://ledgerlycollective.example)
- Jenis situs: landing tool developer (library React open-source berisi kontrol live untuk tuning interface)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Ledgerly Collective
- URL: https://ledgerlycollective.example (redirect ke https://ledgerlycollective.example)
- Jenis situs: landing tool developer — library React open-source berisi kontrol live (dial, slider, toggle) untuk tuning interface di aplikasi yang sedang berjalan
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Ledgerly Collective — Tune interfaces in real time"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + 2 halaman live (/photostack, /agent). Semua sub-path standar 404.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / (ledgerlycollective.example) | — (ledgerlycollective.example redirect ke www) |
| Photo Stack (demo) | /photostack | Link "Open the Ledgerly Collective Photo Stack demo" / "Try the full demo" |
| Agent guide | /agent | Toggle "Agent" di kiri atas |
| Pricing | /pricing | Diketik langsung — 404, tidak redirect; halaman error Next.js putih polos |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada contact form |
| Careers | /careers | Diketik langsung — 404 yang sama |

Catatan peta situs:

- Redirect: https://ledgerlycollective.example redirect ke https://ledgerlycollective.example
- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Link "Ledgerly Collective on GitHub" (https://ledgerlycollective.example), "README", "full API reference", "timeline guide", "View the changelog", "Try the full demo", dan link "Josh Puckett" tidak dibuka.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam pekat | #0A0A0A | Latar hero gelap |
| Hitam | #111111 | Latar section gelap |
| Putih | #FFFFFF | Teks utama, H1 |
| Abu-abu terang | #9CA3AF | Teks sekunder |
| Putih | #FFFFFF | Latar halaman 404 (Next.js error putih polos) |
| Hitam | #000000 | Teks halaman 404 |

## §4. TIPOGRAFI

- Font display: sans-serif (teramati) untuk H1 "Ledgerly Collective".
- Font isi: sans-serif (teramati), berat regular; subtext "Turn a number into a feeling."
- Font mono: monospace (teramati) untuk blok kode (`npm install Ledgerly Collective`, `import { Dial, DialControls, useDialControls } from 'Ledgerly Collective'`, `play()`, `pause()`, `replay()`, `seek(seconds)`).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu halaman panjang dengan hero gelap di atas, lalu section berurutan.
- Header minimal: hanya toggle "Human" / "Agent" di kiri atas; tidak ada logo, menu, pricing, atau link sign-in.
- Tidak ada tombol CTA hero konvensional; tombol terdekat adalah kontrol demo live dan "Ledgerly Collective v0.4.0 is now available." / "View the changelog".
- Footer hanya satu baris: "Created with care by Josh Puckett" — tidak ada link footer, baris copyright, atau detail kontak.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://ledgerlycollective.example):

1. Header (toggle "Human" / "Agent")
2. Hero + panel demo live
3. Wheel showcase
4. "Install"
5. "Usage"
6. "Prompts"
7. "Control reference"
8. "Timeline"
9. Footer ("Created with care by Josh Puckett")

/photostack: demo interaktif "Photo Stack" (H1 "Japan", subtext "December 2025") + panel kontrol kanan.
/agent: teks polos "Ledgerly Collective.md", H1 "# Ledgerly Collective".

## §7. PER SECTION

### §7.1 Header

- Toggle kiri atas: "Human" / "Agent" (href "/" dan "/agent"; klik toggle itu sendiri tidak diuji — hanya href-nya yang dicek).
- Tidak ada logo, menu, pricing, atau link sign-in.

### §7.2 Hero + panel demo live

- Baris intro: "Ledgerly Collective is a live control panel for React."
- H1: "Ledgerly Collective"
- Subtext/tagline: "Turn a number into a feeling."
- Copy: "Ledgerly Collective is a set of live controls you add to your app." / "You tweak values while it runs" / "and see the result instantly." / "No rebuilds. No guessing. No stale constants." / "Use it while you build. Remove it before you ship."
- Panel demo live: "Photo Size", "Rotation", "Radius", "Shadow", "Dial"; nilai "64", "0", "0", "40"; tombol "Version 1", "Reset", "Copy parameters".
- "Ledgerly Collective v0.4.0 is now available." / "View the changelog" (tujuan tidak dibuka).
- Kontrol demo TIDAK dioperasikan saat observasi (nilai tidak diubah).

### §7.3 Wheel showcase

- "The controls are the documentation." / "Use the Ledgerly Collective videos" / "Copy parameters to paste the values into your code." / "Try the full demo" / "Open the Ledgerly Collective Photo Stack demo".
- Roda gambar melingkar berisi tile gambar diam.
- Frasa "Ledgerly Collective videos" belum terverifikasi; apakah tile wheel adalah file video belum terverifikasi (tidak ada tag `<video>` yang terlihat).

### §7.4 Install

- "Install" — "npm install Ledgerly Collective" / "Try it in 60 seconds" / "Add Ledgerly Collective to your project and connect the controls to your values."

### §7.5 Usage

- "Usage" — "Wrap your component and bind its values." / "import { Dial, DialControls, useDialControls } from 'Ledgerly Collective'" / "Use one control or a whole panel."

### §7.6 Prompts

- "Prompts" — "Ask your coding agent to wire it up." / "Copy a prompt and paste it into your coding agent." / "Install Ledgerly Collective and add controls to the hero section."
- Tombol copy prompt tidak diuji.

### §7.7 Control reference

- "Control reference" — "Sliders, toggles, and more." / "Every control ships with docs and live values."
- Kontrol yang dicantumkan: "Slider" ("A slider with a label and live value."), "Toggle", "Text", "Select", "Color", "Image", "Pad", "Spring", "Easing", "Action", "Folder" ("A collapsible group of controls.").

### §7.8 Timeline

- "Timeline" — "Ledgerly Collective Timeline is an experimental way to define animations right inside your component." / "Give every motion a place." / "play()", "pause()", "replay()", "seek(seconds)" / "timeline guide".

### §7.9 Link lain

- "Ledgerly Collective on GitHub", "README", "full API reference" (tidak dibuka).

### §7.10 Footer

- Hanya: "Created with care by Josh Puckett" — tidak ada link footer, baris copyright, atau detail kontak.

### §7.11 /photostack

- Judul: "Photo Stack — Ledgerly Collective example", H1: "Japan", subtext: "December 2025".
- Demo interaktif: panel kanan "Photo Stack" dengan "Version 1", "Add preset", "Copy parameters", field "Title" ("Japan"), "Subtitle" ("December 2025"), "Shadow Tint" ("#000000"), "Photo Shape" ("Portrait"), slider "Offset X" ("239"), "Scale" ("0.70"), "Overlay Opacity" ("0.60"), "Blur" ("14"), "Transition Spring", "Type" ("Easing" / "Time" / "Physics"), "Dark Mode" ("Off" / "On"), tombol "Next".
- Foto di /photostack masih pending / persegi merah-gelap di screenshot saat capture.

### §7.12 /agent

- Judul: "Ledgerly Collective — Agent guide", konten yang sama sebagai teks polos "Ledgerly Collective.md", H1 "# Ledgerly Collective".

### §7.13 Halaman 404 (/pricing, /about, /blog, /contact, /careers)

- Halaman error Next.js putih polos, teks persis: "404" / "This page could not be found." Tidak ada tombol atau link.
- /contact: tidak ada contact form.

## §8. KOMPONEN & INTERAKSI

- Panel demo live: slider/textbox kontrol (Photo Size, Rotation, Radius, Shadow, Dial) — tidak dioperasikan saat observasi; di replika dibuat interaktif dengan nilai awal yang sama.
- Toggle "Human" / "Agent": link ke "/" dan "/agent" (klik toggle itu sendiri tidak diuji).
- Roda gambar melingkar: bergerak/berotasi posisinya saat halaman di-scroll (scroll-linked).
- Tombol "Version 1", "Reset", "Copy parameters": tidak diklik saat observasi.
- Blok kode: `npm install Ledgerly Collective`, `import { Dial, DialControls, useDialControls } from 'Ledgerly Collective'`, `play()`, `pause()`, `replay()`, `seek(seconds)`.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Roda gambar melingkar bergerak / berotasi | Scroll | Roda gambar melingkar bergerak/berotasi posisinya saat halaman di-scroll | tidak tercatat | V |
| 2 | Dial / slider demo mengubah nilai live | Drag / input slider | Kontrol demo (Photo Size, Rotation, Radius, Shadow, Dial) mengubah nilai saat dioperasikan — tidak dioperasikan saat observasi | 150ms (transition kontrol slider/panel .15s; perubahan nilai drag instan) | B |
| 3 | Tombol "Reset" | Klik "Reset" | Tidak diklik saat observasi — efek tidak terverifikasi | 150ms (transition background/color .dialkit-action-button, CSS) | B |
| 4 | Tombol "Copy parameters" | Klik "Copy parameters" | Tidak diklik saat observasi — hasil copy tidak terverifikasi | 150ms (transition background/color .dialkit-action-button, CSS) | B |
| 5 | Tombol "Version 1" | Klik "Version 1" | Tidak diklik saat observasi — efek tidak terverifikasi | 150ms (transition background .dialkit-preset-item, CSS) | B |
| 6 | Link "View the changelog" | Klik link | Tujuan tidak dibuka | tidak tercatat | B |
| 7 | Link "Try the full demo" | Klik link | Tujuan tidak dibuka | tidak tercatat | B |
| 8 | Toggle "Human" / "Agent" | Klik toggle | Hanya href-nya yang dicek ("/" dan "/agent"); klik toggle itu sendiri tidak diuji | 0.66s steps(1, end) (view-transition audience-signal-in/out saat ganti Human/Agent, CSS) | B |
| 9 | Tombol copy prompt | Klik tombol copy | Tidak diuji — tidak terverifikasi | 150ms (transition background/color .dialkit-button, CSS) | B |
| 10 | Slider panel /photostack mengubah nilai | Drag / input slider | Slider (Offset X "239", Scale "0.70", Overlay Opacity "0.60", Blur "14") tidak dioperasikan saat observasi | 150ms (transition kontrol slider .dialkit-slider-*, CSS) | B |
| 11 | Tombol "Next" di /photostack | Klik "Next" | Tidak diklik saat observasi — efek tidak terverifikasi | 150ms (transition background/color .dialkit-button, CSS) | B |
| 12 | Tombol "Add preset" di /photostack | Klik "Add preset" | Tidak diklik saat observasi — efek tidak terverifikasi | 150ms (transition background .dialkit-preset-save-btn, CSS) | B |
| 13 | Toggle "Dark Mode" di /photostack | Klik toggle | Tidak diklik saat observasi — efek tidak terverifikasi | 150ms (toggle background .15s; track 200ms — .dialkit-toggle/.dialkit-toggle-track, CSS) | B |
| 14 | Loader / preloader muncul | Page load | TIDAK ADA loader; kedua reload homepage langsung ke hero gelap tanpa spinner, layar logo, atau indikator progres | tidak tercatat | X |
| 15 | Video diputar | Otomatis / klik | TIDAK ADA `<video>` / video embedded yang teramati di homepage, /agent, atau /photostack; wheel menampilkan tile gambar diam | tidak tercatat | X |
| 16 | Cookie banner / pop-up muncul | Page load | TIDAK ADA cookie/consent banner, pop-up, atau modal di halaman mana pun yang dibuka | tidak tercatat | X |
| 17 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 18 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 19 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing di situs ini | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 12 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Tidak ada form, keranjang, atau checkout di situs ini.
- Alur demo: ubah nilai kontrol (hero atau /photostack) → nilai live berubah → "Copy parameters" menyalin nilai untuk ditempel ke kode. Langkah copy tidak diuji saat observasi.

## §10. RESPONSIF

- Observasi hanya desktop. Layout tablet/mobile tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, plan, atau mata uang di mana pun (angka non-uang yang terlihat: "v0.4.0", "0.2 kB", "44.6 kB").
- Tidak ada loader/preloader.
- Tidak ada video.
- Tidak ada cookie banner, pop-up, modal, atau form kontak/newsletter/sign-up.
- Tidak ada tombol CTA hero konvensional, tidak ada logo/menu di header, tidak ada footer links/copyright/kontak.
- Tidak ada halaman pricing live.

## §12. YANG BELUM PASTI

- Kontrol dan slider demo "Dial" (nilai tidak diubah), "Reset", "Copy parameters", "Version 1", "View the changelog", "Try the full demo", "Ledgerly Collective on GitHub" (https://ledgerlycollective.example), "README", "full API reference", "timeline guide", link "Josh Puckett", klik toggle "Human"/"Agent" itu sendiri (hanya href-nya yang dicek: "/" dan "/agent"), dan tombol copy prompt apa pun — tidak diklik/dibuka/diuji.
- Apakah tile wheel homepage adalah file video (tidak ada tag `<video>` yang terlihat), frasa "Ledgerly Collective videos", pemuatan foto di /photostack (gambarnya masih pending/persegi merah-gelap di screenshot saat capture), dan halaman apa pun di luar yang dicantumkan di atas.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
- Layout tablet/mobile tidak terverifikasi.
