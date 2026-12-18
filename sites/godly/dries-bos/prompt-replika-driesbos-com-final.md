# Prompt Replika 1:1 — Studio Vesper Nine Bos — https://studiovespernine.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Studio Vesper Nine Bos — https://studiovespernine.example

Gabungan No. 350 (DPS batch 30, Godly). Diobservasi live 27 Nov 2026 (16:22–16:40 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Studio Vesper Nine
- URL: https://studiovespernine.example
- Jenis: situs portofolio (developer/desainer kreatif) — panel tengah berbingkai dengan tabel proyek + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar sage / hijau-abu pucat; panel tengah berbingkai dengan teks hitam sans-serif; kursor kustom berupa kotak hitam kecil dengan outline putih.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header situs terpisah; panel tengah adalah seluruh halaman.
- Bar header panel, kiri: "Studio Vesper Nine Bos — Creative Developer"; kanan: toggle tema setengah hitam melingkar, ikon fullscreen, dan ikon aksesibilitas.
- Tautan atas: "Work" dan "About (mixed animation test)".

## 4. Hero

- Tidak ada hero terpisah; area trapesium atas panel kosong di screenshot (lihat §12).

## 5. Isi homepage

- Di dalam panel: "An experienced developer / designer crafting award winning interactions. And dependable sidekick for ambitious teams and exciting brands." diikuti panah kanan "→".
- Baris filter: "year", "selected work", "type of work", dan ikon kaca pembesar/search.
- Tabel proyek, tiap baris menampilkan tahun, nama, jenis, ikon tautan eksternal, dan panah "→". Baris proyek, verbatim, berurutan: "2025 Mmerch startup"; "2025 Minka Haus personal"; "2024 Carrocera website"; "2022 Anatha startup"; "2022 [nama terpotong di tampilan tool] mobile"; "2020 Hello Comrade agency"; "2019 Fotomat startup"; "2019 Van Hooff website"; "2018 Close My Eyes ecommerce"; "2016 Made of Web website"; "2016 Cris Mannen ecommerce"; "2016 Jasper Rens van Es website"; "2016 Jakob & Johanna ecommerce"; "2015 Leon Katsman website"; "2015 ilovethatphoto website"; "2013 De Fotohal website". (Nama proyek baris mobile 2022 tidak terbaca di tampilan tool dan tidak dikarang di sini.)
- Panel footer (bawah, gaya trapesium yang sama): kiri "Work" dan "About"; tengah "Newsletter", "Email address", "Enter your email" (field email — tidak diisi, sesuai tugas); kanan "Scroll to top" dengan "↑". Juga "hello@studiovespernine.example", "Instagram", "LinkedIn".
- Kursor di situs ini adalah kotak hitam kecil dengan outline putih, bukan panah biasa.
- Tombol/tautan/interaktif: toggle tema, ikon fullscreen, ikon aksesibilitas, tautan intro "→", tiga filter, ikon search, tiap baris proyek (tautan), "Work", "About (mixed animation test)", "Scroll to top", dan field email newsletter. Kontrol tema, fullscreen, aksesibilitas, dan search tidak diklik.

## 6. Footer

- Panel footer (lihat §5): "Work", "About", "Newsletter", "Email address", "Enter your email", "Scroll to top" dengan "↑", "hello@studiovespernine.example", "Instagram", "LinkedIn".

## 7. Halaman kedua — About (https://studiovespernine.example)

- Layout: latar sage / hijau-abu pucat dan panel trapesium berbingkai yang sama. Bar header: "Studio Vesper Nine Bos — Creative Developer", ikon amplop, dan "X" dengan label "Close and go home". Teks dua kolom di dalam panel: label section di kiri, paragraf di kanan.
- Verbatim: "About"; "An experienced designer and developer crafting award winning interfaces with ambitious agencies such as Sanctuary Computer, XXIX and HAUS in New York and Ode to A and Hello Comrade in Amsterdam. Studio Vesper Nine was founding member for startups like fotomat, mmERCH and Anatha building web, e-commerce, wearable applications and more."; "Studio Vesper Nine' personal projects include the Minka Haus renovation project in Kyoto, KyōnoKyōto culture calendar, Close My Eyes art gallery and De Fotohal photogaphy festival." — perhatikan ejaan "photogaphy" seperti ditampilkan di halaman. "What I do"; "Redesign a mobile banking app. Prototype the first Wearable Wallet™ for mmERCH, that powered their $6.4M raise. Develop a visual site builder for photographers. Creating an online landscape for LSA alumni. Build a minimalist portfolio. Design a festival site and more.." (dua titik setelah "more" seperti ditampilkan). "Experience": "2025—Present Studio Vesper Nine Bos Studio — Freelance Creative Developer"; "2022—2025 Mmerch — Founding Developer"; "2020—2022 Anatha — Lead UX Engineer"; "2017—2019 Fotomat — Founding Developer"; "2011—2015 Close My Eyes — E-Commerce, Founder". "Education": "Master Philosophy of Arts and Science", "University of Amsterdam". "Skillset": "Web, mobile and e-commerce development, JavaScript, React, Vue, Headless CMS, Shopify, Sanity, Computational Design, WebGL, GSAP, ThreeJS, Generative Design, Web accessibility and more." "Awards & Recognitions": "Behance", "Typewolf", "Httpster", "Fonts in Use", "SEARCHSYSTEM™", "The Gallery", "Minimal Gallery", "Canvas Tokyo", "Mindsparkle Mag", "User Interface Jar", "studiovespernine.example". "Talks & Events": "The Design Kids", "World Press Photo", "Japan Photo Awards". "Connect": "Instagram", "Behance", "GitHub", "LinkedIn". Footer: "Work", "About", "hello@studiovespernine.example", "Instagram", "LinkedIn", "Email address", "Enter your email", "Newsletter".

## 8. Animasi

- Load (kedua load): fade-in nyata tertangkap pada load kedua — segera setelah reload, teks panel intro muncul dalam abu-abu pucat beropacity rendah lalu menjadi hitam penuh; pada load pertama panel sudah di opacity penuh di screenshot pertama.
- Hover, baris proyek (di-hover 2x, Minka Haus dan Carrocera): efek nyata — latar baris yang di-hover berubah putih, dan gambar preview mengambang berujung membulat muncul di dekat kursor (untuk Minka Haus: foto udara gelap rumah di hutan; untuk ilovethatphoto, terlihat saat scroll: screenshot situs itu berbingkai abu-abu). Preview mengikuti/muncul bersama hover; apakah fade atau slide masuk tidak terukur. Kursor kotak kustom ada di sepanjang waktu; itu gaya kursor, bukan animasi.
- Scroll, About: paragraf kedua ("Studio Vesper Nine' personal projects include…") ditampilkan dalam huruf abu-abu pucat/memudar di atas halaman, yaitu scroll-reveal fade di mana teks di bawah lipatan berada di opacity rendah sampai di-scroll ke tampilan. Tidak ada slide yang teramati dan tidak ada durasi yang terukur.
- Scroll, homepage: scroll vertikal normal pada tabel proyek; tidak ada slide, parallax, atau loop yang teramati. Tidak ada skeleton loading yang teramati. Teks tautan "About (mixed animation test)" adalah seperti ditampilkan di homepage; tidak ada tes animasi terpisah yang dijalankan selain pengecekan hover/scroll/reload di atas.
- Durasi dari inspeksi terminal: load fade-in blokEnter/blokFade 1s; thumbnail preview hover masuk/keluar .33s (lihat section INSPEKSI TERMINAL pada prompt.md).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Intro panel text fades in from pale grey low opacity to full black on load (blokEnter translateY(5vh) to 0 + blokFade opacity .001 to 1) | Load, homepage panel intro | Terverifikasi | 1s |
| 2 | Hovered project row background turns white and a floating rounded-corner preview image appears near the cursor | Hover, project table rows | Terverifikasi | .33s (in and out; exit delay 1s) |
| 3 | Second About paragraph ("Studio Vesper Nine' personal projects include…") is shown in pale grey/faded type until scrolled into view, then fades to full opacity | Scroll, About page | Terverifikasi | tidak tercatat |
| 4 | Project table scrolls vertically on the homepage | Scroll, homepage | BELUM TERAMATI (normal vertical scrolling; no slide, parallax or loop observed) | tidak tercatat |

Terdokumentasi: 3 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: klik baris proyek — tautan proyek (tidak diklik saat observasi); klik "About (mixed animation test)" — halaman About; klik "Scroll to top" — kembali ke atas halaman. Halaman About: klik "X" / "Close and go home" — kembali ke homepage. Field "Enter your email" tidak diisi.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nama proyek baris mobile 2022 tidak terbaca di tampilan tool — sel nama di build dibiarkan kosong, tidak dikarang.
- Foto preview hover (foto udara rumah di hutan untuk Minka Haus; screenshot situs untuk ilovethatphoto) adalah foto asli situs; build memakai placeholder abu-abu berujung membulat dengan nama proyek sebagai label, tanpa gambar eksternal.
- Reveal fade di About di build memakai transisi netral (bukan nilai terukur); durasi aslinya tidak tercatat — jangan samakan dengan fade-in load 1s.
- Kontrol tema, fullscreen, aksesibilitas, dan search tidak diklik saat observasi — di build tidak berfungsi (data-dead).
- Tautan intro "→" tujuannya tidak tercatat di laporan — di build tidak berfungsi (data-dead).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks H1 lengkap dari inspeksi terminal ("Studio Vesper Nine Bos is a freelance creative developer and web designer crafting award-winning digital experiences") adalah page-data: area trapesium atas panel KOSONG di screenshot, jadi teks ini TIDAK direplika di build.
- Rotator kata intro (`InlineWordSwapText` rotatorTrack): inline `style="transform:translateY(-0%);--rotator-duration:0ms"` — nilai awal 0ms, durasi aktual diatur JS, tidak tercatat dari CSS; tidak teramati di browser — tidak direplika di build.
- Stagger masuk (blok-Animate nth-child): langkah 165ms (animation-delay calc + .165s×n) — nilai CSS terukur, hanya dicatat di section INSPEKSI TERMINAL pada prompt.md.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://studiovespernine.example — dicek terminal 27 Nov 2026, homepage 171.384 byte, CSS 5 file Next.js (`_next/static/chunks/*.css`), total 62.297 karakter (10.060 + 42.579 + 764 + 1.097 + 7.797). Blok `<style>` inline: 0.
- Font: myFont = **Söhne** — `soehne_web_buch-s.p.1y6vctxy4f5d5.woff2` (weight 400) + `soehne_web_kraftig-s.p.0bcmp6_pu1o6w.woff2` (weight 500); font-family "Sohne Buch,Helvetica,Arial,sans-serif". H1 `class="visuallyHidden"` (disembunyikan visual, ada di DOM): "Studio Vesper Nine Bos is a freelance creative developer and web designer crafting award-winning digital experiences" — teks lengkap (browser hanya melihat terpotong di tampilan tool).
- Warna token (tersering): #0000 ×12 (hitam transparan), #339a62 ×2 (hijau — kemungkinan aksen), #1a1a1a ×2, #d6d4cd, #e8e7e3, #dfddd8 (sage/abu latar), #050200, #141414, #0a0a0a.
- Ukuran teks: caption .66rem/.8rem; body 13px/14px/20px; 100% ×2.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Variabel tema: --theme-transition: .33s ease; --transition-layout: .66s ease-in-out; --transition-layout-duration: .66s | CSS Next.js |
| Load fade-in (blokEnter + blokFade): **1s** cubic-bezier(.16,1,.3,1) both + 1s ease-out both (blokEnter: translateY(5vh)→0; blokFade: opacity .001→1) | CSS Next.js |
| Stagger masuk (blok-Animate nth-child): animation-delay calc(var(--blok-enter-delay) + .165s×n), langkah **165ms** (1.155s, 1.32s, 1.485s, 1.65s, 1.815s, 1.98s, 2.145s, 2.31s, 2.475s, 2.64s, 2.805s, 2.97s, 3.135s…) | CSS Next.js |
| Underline tautan (hyperLink): .66s forwards | CSS Next.js |
| Putaran toggle tema (themeCycleSpin360): .7s cubic-bezier(.22,1,.36,1) | CSS Next.js |
| Thumbnail preview hover (masuk): --thumb-image-reveal: **.33s** cubic-bezier(.22,1,.36,1); --thumb-enter: **.33s** ease | CSS Next.js |
| Thumbnail preview hover (keluar): --thumb-exit-duration **.33s**, --thumb-exit-ease ease, --thumb-exit-delay **1s** | CSS Next.js |
| Transisi lain: .33s ease; .25s; height .33s; max-width .165s / .5s ease-out; opacity .25s ease-out / .5s ease-in | CSS Next.js |
| Easing tersering: linear ×15, ease ×7, ease-out ×7, cubic-bezier(.22,1,.36,1), cubic-bezier(.16,1,.3,1) | CSS Next.js |
| `--default-transition-duration` | tidak tercatat |

- Elemen utama / inline style: rotator kata intro (`InlineWordSwapText` rotatorTrack): inline `style="transform:translateY(-0%);--rotator-duration:0ms"` — nilai awal 0ms, durasi aktual diatur JS, tidak tercatat dari CSS.
- Layout & mobile: container max-width min(88vw,1150px); --spacing-side 1.5rem/1rem; breakpoint min-width 400px/770px/1370px, max-width 400px/450px/770px. Radius: 1000px ×2, 1.1rem ×1. Grid: tidak ada grid-template-columns.
- Yang BELUM TERAMATI: `--default-transition-duration` tidak ada. Nilai `--blok-enter-delay` (basis stagger) tidak ditemukan definisinya di CSS — hanya kelipatan 165ms yang terukur. Durasi rotator kata tidak tercatat dari CSS.
