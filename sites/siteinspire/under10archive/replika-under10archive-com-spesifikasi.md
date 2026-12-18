# Spesifikasi Replika 1:1 — Northstack 46 — https://northstack46.example

Gabungan No. 862 (DPS batch 133, SiteInspire; DPS #662). Diobservasi live 29 Nov 2026 ~13:49 Makkah, browser cloud Env 1, desktop 1919×998, homepage 2 load + scroll penuh + hover 2×, halaman kedua /events/videoclip-espanol, final reload. Tanpa login, tanpa isi form. PENUH. Teks HANYA dari screenshot (bukan page data).

## 1. Ringkasan

- Nama situs: Northstack 46
- URL: https://northstack46.example
- Jenis: platform independen riset video musik, arsip, dan pemrograman kuratorial (arsip daring internasional sejarah video musik lintas teritori).
- Bahasa: Inggris (homepage); halaman kedua Spanyol.
- Status observasi: PENUH.
- §8A: 1/4 Terverifikasi (r1 countdown, tick 1 detik).

## 2. Struktur

- Satu layar split dua kolom, tanpa scroll vertikal di luar satu layar itu.
- Panel kiri hitam, teks putih: logo "U10'A", teks pengantar, countdown, "Email", "Subscribe", "Instagram".
- Panel kanan: awalnya abu pucat dengan teks abu sangat pudar dan tepi kanan terpotong, lalu oranye-merah dengan teks cokelat-merah gelap: "FOCUS : SPAIN", deskripsi program, nama-nama, "MOMENTS FESTIVAL 31.10.2026", "15:30 — 19:45h", kredit typeface, "Info" di kanan bawah.
- Halaman kedua /events/videoclip-espanol: halaman artikel panjang putih dengan kolom teks kiri, foto besar di kanan, section sutradara di bawah (dibangun sebagai view kedua).
- Urutan homepage: panel kiri (logo — pengantar — countdown — Email/Subscribe/Instagram) — panel kanan (FOCUS: SPAIN — nama — festival — kredit typeface — Info).

## 3. Warna & Tipografi

- Panel kiri hitam, teks putih.
- Panel kanan abu pucat lalu oranye-merah vivid, dengan teks cokelat-merah gelap pada state oranye.
- Logo tebal, sans-serif condensed; judul dan teks isi serif; label kecil sans-serif.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Header

- Tidak ada header bar terpisah; logo "U10'A" di kiri atas panel kiri hitam.
- Di halaman kedua, logo tampil sebagai "U/10'A" di atas.

## 5. Hero

- Tidak ada hero foto/video terpisah; seluruh satu layar split adalah tampilan utama.
- Kiri: teks pengantar platform + countdown ke pembukaan publik 27.01.2027.
- Kanan: pengumuman program "FOCUS : SPAIN" / "VIDEOCLIP ESPAÑOL: ANDALUCÍA".

## 6. Section demi section

- Panel kiri (hitam): logo "U10'A"; paragraf pengantar dua blok; countdown "59d 05h 32' 44"" (pertama terlihat); "Northstack 46 opens to the public on 27.01.2027. Subscribe for news and updates before the launch."; "Email", "Subscribe", "Instagram".
- Panel kanan (abu pucat → oranye-merah): "FOCUS : SPAIN"; "Northstack 46 presents 'VIDEOCLIP ESPAÑOL: ANDALUCÍA'"; deskripsi program FOCUS; "Luis Ángeles", "Nono Ayuso", "NYSU", "Centre Pompidou Málaga"; "MOMENTS FESTIVAL 31.10.2026"; "15:30 — 19:45h"; "Typefaces: ABC Bingo — Dinamo ↗"; "HAL Colant — HAL Typefaces ↗"; "Info" di kanan bawah.
- Halaman kedua (lihat §9): artikel event "Videoclip español: Andalucía · Pompidou Málaga" dengan form (label saja) dan section sutradara.

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Panel kiri: "U10'A" / "Northstack 46 is an independent platform for music video research, archival work, and curatorial programming. It explores the history of music videos across territories, documenting the directors, works, and local scenes that have shaped the format beyond the established canon." / "Through an international online archive, the project traces music video history from its earliest days to the present, connecting works with their creators, collaborators, and cultural contexts." / "59d 05h 32' 44"" / "Northstack 46 opens to the public on 27.01.2027. Subscribe for news and updates before the launch." / "Email" / "Subscribe" / "Instagram".
- Panel kanan: "FOCUS : SPAIN" / "Northstack 46 presents 'VIDEOCLIP ESPAÑOL: ANDALUCÍA'" / "FOCUS is an annual territorial research programme exploring the history of music videos across different countries, their directors, works, local scenes, and sociocultural contexts." / "Combining archival research with interviews, articles, screenings, and public events in collaboration with cultural institutions, each edition documents both established figures and lesser-known creators, contributing to an expanding international archive of music video history." / "Luis Ángeles" / "Nono Ayuso" / "NYSU" / "Centre Pompidou Málaga" / "MOMENTS FESTIVAL 31.10.2026" / "15:30 — 19:45h" / "Typefaces: ABC Bingo — Dinamo ↗" / "HAL Colant — HAL Typefaces ↗" / "Info".
- Halaman kedua: lihat §9.

## 8. Animasi & Interaksi

- Countdown berdetak (Terverifikasi): detik berubah antar screenshot (44″ → 27″ → 09″, menit 32 → 31).
- Panel kanan abu pucat → oranye-merah: hanya state sebelum/sesudah yang tertangkap, pemicu tak terpisah (scroll/hover/waktu) — state swap, bukan animasi terverifikasi (BELUM).
- Hover "Subscribe", "Info", "Email" 2×: tanpa perubahan terlihat (BELUM).
- Blank saat reload: screenshot segera setelah reload sebagian besar putih kosong dengan strip hitam kiri; konten penuh muncul pada observasi ulang tanpa reload lagi (BELUM — loader).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis saat load | Countdown kiri bawah | Detik berkurang tiap detik (44″ → 27″ → 09″, menit 32 → 31) | Terverifikasi | 1 detik per tick | Fill: tick 1 detik. Catatan WAJIB: literal setInterval tidak ditemukan di chunk — tick 1 detik didukung observasi visual (44″→27″→09″) + satuan detik /1e3 di kode (detik dihitung Math.floor(y%6e4/1e3), target 2027-01-27T16:00:00.000Z) |
| 2 | Tidak terpisah (scroll / hover / waktu) | Panel kanan | Latar abu pucat → oranye-merah, teks pudar → cokelat-merah gelap | BELUM | tidak tercatat | State swap, bukan gerak terverifikasi; pemicu di CSS adalah hover, tetapi parent mencatat pemicu tak terpisah — tetap BELUM, jangan isi. Nilai terminal (transisi 0,6 detik) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi |
| 3 | Hover, 2× | "Subscribe", "Info", "Email" | Tanpa perubahan terlihat (tanpa underline, warna, atau perubahan panel) | BELUM | tidak tercatat | Tidak ada efek hover terverifikasi di screenshot |
| 4 | Reload | Seluruh halaman | Layar putih kosong sesaat dengan strip hitam kiri, lalu konten muncul | BELUM | tidak tercatat | Loader; tidak dibangun; tidak ada durasi loader terukur di terminal |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman Kedua

- /events/videoclip-espanol — https://northstack46.example — dibuka lewat "Info".
- Judul: "Videoclip español: Andalucía · Pompidou Málaga".
- Teks atas (verbatim): "U/10'A" / "Escenas, archivos y directores con Luis Ángeles, NYSU y Nono Ayuso" / "Venue: Centre Pompidou Málaga" / "Date: Saturday 31 October" / "Time: 15:45–19:45" / "Doors open: 15:30" / "*La entrada es gratuita hasta completar aforo. Al apuntarte a esta lista, tendrás acceso prioritario al evento entre las 15:25 y las 15:40 h. Transcurrido ese plazo, tu entrada se liberará." / "Nombre completo" / "Ej: Juan Pérez" / "Correo electrónico" / "Ej: hello@northstack46.example" / "Apúntame también a la newsletter" / "Lista cerrada".
- Foto: kubus kaca warna-warni Centre Pompidou Málaga (placeholder berlabel).
- Teks artikel (verbatim): "Moments 2026 y Centre Pompidou Málaga acogerán el primer encuentro público de Northstack 46, 'VIDEOCLIP ESPAÑOL: ANDALUCÍA', una jornada que inaugura FOCUS: SPAIN, su programa de investigación dedicado a la historia del videoclip en España." / "Presentado por David Heofs, el evento marca el inicio de una investigación sobre las escenas y los contextos socioculturales del videoclip en España que continuará durante 2027." / "La jornada propone un recorrido por más de cuatro décadas de videoclip español, desde los años ochenta hasta la actualidad, tomando Andalucía como punto de partida. A través de proyecciones y conversaciones, Luis Ángeles abordará los primeros años del formato a través de la obra de José Luis Lozano y su experiencia como video commissioner, mientras que NYSU y Nono Ayuso presentarán una selección de sus propios videoclips y conversarán sobre sus trayectorias, procesos creativos y experiencias dentro de la industria musical nacional e internacional."
- Bawah (verbatim, terpotong di bawah): "NYSU" / "Jesús Hernández, conocido como NYSU (Málaga, 1982) es un director" / "2009" / "Guadalupe Plata" / "Pollo podrío" / "Link".
- Form TIDAK diisi — hanya label yang dibaca. Final reload halaman ini menunjukkan konten atas yang sama.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Info" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek (1919×998). Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Countdown (§8A baris 1, Terverifikasi): dibangun sebagai countdown JS ASLI ke 27.01.2027, tick 1 detik. Catatan WAJIB: literal setInterval tidak ditemukan di chunk — tick 1 detik didukung observasi visual (44″→27″→09″) + satuan detik /1e3 di kode. Bukan stand-in.
- Panel kanan (§8A baris 2, BELUM): STAND-IN — dibangun dalam state oranye-merah, di mana teks "FOCUS : SPAIN" terbaca; state awal abu pucat dengan teks sangat pudar tidak dibangun sebagai state awal karena pemicu perubahan tak pasti (scroll/hover/waktu tak terpisah). Nilai stand-in ini dinyatakan di sini, di prompt, dan di laporan-beda. §8A baris 2 tetap "tidak tercatat". Nilai terminal transisi panel 0,6 detik hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Hover (§8A baris 3, BELUM): tanpa perubahan terlihat — build tanpa efek hover pada "Subscribe", "Info", "Email".
- Blank reload (§8A baris 4, BELUM): loader — TIDAK dibangun (preseden loader).
- KONTRADIKSI WAKTU — DUA-DUANYA dicatat: homepage menampilkan "15:30 — 19:45h", sedangkan halaman event menampilkan "15:45–19:45" dengan "Doors open: 15:30". Keduanya ditampilkan apa adanya di tempatnya masing-masing; tidak dipilih salah satu, tidak diselaraskan.
- Logo H1 berupa logo SVG (bukan teks) — dibangun sebagai teks "U10'A".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada modal, dialog, atau strip cookie yang terlihat di screenshot mana pun untuk situs ini.
