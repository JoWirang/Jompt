# Prompt Final — Velora 83 (velora83.example)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
Diukur 28 November 2026 via curl (homepage 282.990 byte, HTTP 200; 1 file CSS 14.043 karakter). Tidak diblokir.

- Font: Diatype (sans), Romie (serif); font mono ui-monospace/SFMono-Regular/Menlo/Monaco/Consolas/Liberation Mono/Courier New/monospace.
- Warna hex di CSS: #9ca3af (2×), #e5e7eb (1×); warna lain memakai variabel CSS.
- Durasi: duration class 100ms (1×), 200ms (1×), 300ms (1×), 500ms (1×); transition-duration .15s (2×), .3s (1×), .2s (1×), 1s (1×), .5s (1×).
- Animasi: hanya "animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite"; keyframes: pulse saja.
- Transisi: "transition:background 1s".
- Easing: cubic-bezier(.4,0,.2,1) (2×), cubic-bezier(.4,0,.6,1) (1×).
- Breakpoint (min-width): 768px (6×), 1024px (2×), 640px (1×), 1280px (1×), 1536px (1×).
- Radius: 9999px (1×), .5rem (1×), 120px (1×), .25rem (1×).
- Ukuran font: 1.5rem (2×), 1.25rem (2×), .875rem (1×), 16px (1×), 3.8vw (1×), 3vw (1×), 1rem (1×), 1.125rem (1×).
- prefers-reduced-motion: 0 aturan.
- 0 &lt;video&gt; di HTML mentah.
- "loader": 1 kemunculan di HTML mentah — hanya di data Next.js ("scriptLoader"), BUKAN elemen loader; 0 elemen loader.
- "cookie": 0 kemunculan di HTML mentah; tidak ada banner/dialog cookie.
- H1 di HTML mentah: 2× — "Velora 83" (class="hidden"). BERBEDA dari observasi browser (tidak ada H1 terlihat). Build mengikuti observasi browser: homepage TIDAK punya H1; perbedaan dicatat di spesifikasi §12 dan laporan-beda.
- Meta description: "Female-led 3D Motion Design Studio - CGI, Art Direction, Creative Direction, Production, Creative Agency, Creative Studio, Production Studio".

---

Replika 1:1 situs Velora 83 (velora83.example) — studio 3D motion design yang dipimpin perempuan.
## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Gambar hero/proyek blur lalu tajam saat scroll | gambar pending teramati di browser (hero + gambar proyek blur lalu tajam saat scroll); durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 2 | Tombol "•••" fixed/sticky kanan atas | tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 3 | Transisi hover (kartu proyek) | transition-duration .15s (2×), .3s, .2s, 1s, .5s di CSS; duration class 100/200/300/500ms di CSS | cubic-bezier(.4,0,.2,1) (2×) | Terverifikasi |
| 4 | Animasi pulse | animation pulse 2s cubic-bezier(.4,0,.6,1) infinite di CSS | cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 5 | Transisi background | transition background 1s di CSS | tidak tercatat | Belum terverifikasi |
| 6 | Pemuatan gambar proyek (pending) | 1 pending HTML image saat load pertama teramati di browser; durasi tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 7 | Loader | 0 elemen loader di HTML mentah (1× "loader" hanya di data Next.js "scriptLoader"); tidak ada loader teramati di browser | tidak tercatat | Tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati | tidak tercatat | Tidak terverifikasi |
| 9 | Tombol "SHOW MORE" | tidak tercatat | tidak tercatat | Tidak terverifikasi |
| 10 | Ikon play pada gambar proyek | tidak ada elemen video di HTML mentah (0 &lt;video&gt;); tidak ada video teramati | tidak tercatat | Tidak terverifikasi |

Hitungan §8A: 10 baris — 2 Terverifikasi (V), 1 Belum terverifikasi (B), 7 Tidak terverifikasi (X). Sel terisi: 10 dari 20.



## Gaya umum
- Latar putih, teks hitam, abu-abu terang #e5e7eb (garis), teks sekunder #9ca3af.
- Font Diatype (sans); font serif Romie untuk teks hero besar.
- Hero fullscreen 100vh; konten terpusat max-width ~1100px; kartu proyek full-width dengan strip judul putih.
- Breakpoint min-width: 640/768/1024/1280/1536px; radius 9999px/.5rem/120px/.25rem.
- Transisi: background 1s; transition-duration .15s (2×), .3s, .2s, 1s, .5s; duration class 100/200/300/500ms.
- Animasi: pulse 2s cubic-bezier(.4,0,.6,1) infinite (satu-satunya keyframe); easing cubic-bezier(.4,0,.2,1) (2×).

## Halaman index (homepage) — TANPA H1, TANPA footer
- JANGAN bangun &lt;h1&gt; di homepage. Teks besar "Velora 83" di hero adalah gambar (alt "Velora 83") di situs asli — tampilkan sebagai teks biasa bergaya serif besar.
- JANGAN bangun footer. Tidak ada footer di situs asli.
- Tombol bundar putih "•••" fixed di kanan atas (satu-satunya elemen header persisten). Menunya tidak dibuka saat observasi.
- Hero: fullscreen, gambar multicolour sangat blur dengan teks serif hitam besar "Velora 83" di tengah. Tidak ada tagline hero, tidak ada tombol hero.
- Intro: "Velora 83 is a female-led studio building an alternative future for 3D design, using new technologies to produce unique animations that challenge convention and imagine speculative realities. Collaboration, experimentation and inclusivity are at the heart of its international work spanning commercial, cultural, fashion, tech and lifestyle." + "Email us at hello@velora83.example" + tautan "EMAIL", "INSTAGRAM", "VIMEO", "LINKEDIN".
- "SPECIALITIES" (H3): "3D Design, Animation, Creative Direction, Production, New Media, Research, Graphic Design, Branding, Digital Design, AR, VR, Mixed Reality, Motion Design, and Digital Fashion".
- "SELECTED CLIENTS" (H3): "Swatch, Patek Philippe, Vogue, Nike, Levi's, Rimowa, Glossier, Away, Google, Huawei, Meta, On Running, H&M, Netflix, Spotify, Aesop, The North Face, Loewe".
- 19 kartu proyek (H2 = judul), urutan: "SWATCH SCUBAQUA 2026", "ON RUNNING THE RUNNING EVENT", "PATEK PHILIPPE PHILOSOPHIES", "21ST EUROPE MADE IN EUROPE", "GOOGLE DEEPMIND VISUALISING AI - AI FOR SUSTAINABILITY", "GLOSSIER HOLIDAY CAMPAIGN", "RIMOWA AN ALPHABET", "SWATCH SCUBAQUA 2025", "NIKE HER RISE", "GOOGLE DEEPMIND VISUALISING AI - WEATHER FORECASTING", "LEVI'S LINEN + DENIM", "AWAY REDESIGNED", "HARVARD GSD & MODEM WINDOWLESS CAR", "PROWL X M4 PEEL HEMP CHAIR", "AWAY INTERNET CANDY", "Velora 83 X LAETITIA DUMEZ FATA MORGANA", "121FESTIVAL TEASER", "CALVIN KLEIN AW2021 MOOD FILM", "PITCH MUSIC & ARTS TEASER".
- Detail proyek (H3) HANYA untuk 5 proyek yang tercatat: SWATCH SCUBAQUA 2026 (Client: Swatch; Sector: Fashion, Tech; Services: 3D Design, Animation, Sound, Production, Creative Direction, Styling, Photography; Year: 2026), ON RUNNING THE RUNNING EVENT (Client: On Running; Sector: Fashion, Tech; Services: 3D Design, Animation, Production, Creative Direction, Sound Design, Set Design, Photography; Year: 2025), PATEK PHILIPPE PHILOSOPHIES (Client: Patek Philippe; Sector: Fashion; Services: 3D Design, Animation, Sound, Production, Creative Direction, Photography; Year: 2024), NIKE HER RISE (Client: Nike; Sector: Fashion, Tech; Services: 3D Design, Animation, Production, Creative Direction; Year: 2025), PITCH MUSIC & ARTS TEASER (Client: Pitch Music & Arts Festival; Sector: Culture; Services: 3D Design, Animation, Production, Creative Direction, Photography; Year: 2020). 14 proyek lainnya HANYA judul + catatan "Project detail not recorded in the observation" — JANGAN karang detailnya.
- Tombol "SHOW MORE" setelah proyek ke-10 ("GOOGLE DEEPMIND VISUALISING AI - WEATHER FORECASTING").
- Gambar proyek: panel gambar (bukan &lt;img&gt;); gambar di situs asli tampak blur lalu menajam saat di-scroll — catat sebagai terlihat, bukan kegagalan. Ikon "+" dan play ("▶") kecil pada gambar proyek — tidak perlu direplikasi sebagai video.
- Tidak ada harga, tidak ada cookie dialog, tidak ada loader, tidak ada video.

## Halaman pricing, about, blog, contact, careers (404 — kelimanya identik)
- Halaman putih polos yang sama untuk kelima URL. Title "404: This page could not be found". H1 "404". H2 "This page could not be found." Teks tengah "404 | This page could not be found." Tidak ada header, logo, nav, footer, tombol, tautan, harga, cookie dialog, loader, atau video.

## Aturan build
- 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (script eksternal src= saja).
- Marker base-CSS "b146-base" tepat 1× di style.css.
- Jangan tulis karakter sebagai escape \uXXXX; tulis karakter aslinya langsung.
- Jangan generate preview image.
