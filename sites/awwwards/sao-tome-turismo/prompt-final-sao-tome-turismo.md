Bangun ulang website Coastline agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Coastline

- URL: https://coastline.example (redirect ke https://coastline.example)
- Jenis situs: Situs pariwisata resmi, bahasa Portugis (PT)
- Tanggal observasi: 27 Nov 2026 (06:21–06:29 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll perlahan dari atas ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Coastline
- URL: https://coastline.example
- Jenis situs: Situs pariwisata resmi São Tomé e Príncipe, bahasa Portugis
- Tanggal observasi: 27 Nov 2026 (06:21–06:29 +03), viewport desktop 1919×998

## §2. PETA SITUS

SEMUA LIMA path (/pricing, /about, /blog, /contact, /careers) redirect ke homepage. TIDAK ADA halaman /contact yang berdiri sendiri — tautan footer "Contactos" TIDAK diklik dan tujuan sebenarnya TIDAK terverifikasi. Replika adalah index.html SAJA, tanpa sub-page.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | /pt | Termuat (redirect dari root) |
| Pricing | /pricing | Redirect ke homepage |
| About | /about | Redirect ke homepage |
| Blog | /blog | Redirect ke homepage |
| Contact | /contact | Redirect ke homepage |
| Careers | /careers | Redirect ke homepage |

- Homepage TIDAK berisi form apa pun.
- TIDAK ADA alamat, telepon, email, atau baris copyright yang terlihat di titik mana pun.
- TIDAK ADA harga. TIDAK ADA statistik.
- TIDAK ADA dialog cookie di titik mana pun.
- TIDAK ADA harga — JANGAN tampilkan harga.

## §3. PALET WARNA

- Hijau zaitun gelap (#3D4A2E perkiraan) untuk loader; hijau gelap (#1E3A2B perkiraan) untuk teks/logo; putih; abu-hijau pucat (#E8EAE3 perkiraan) untuk footer; hitam untuk pin peta dan label kursor

## §4. TIPOGRAFI

- Heading serif putih; nav sans-serif gelap; watermark serif putih raksasa di footer

## §5. LAYOUT UMUM

- Loader hijau zaitun full-screen; header transparan di atas hero → putih solid setelah satu layar scroll; hero video full-screen; section pinned scroll-driven (aktivitas, akomodasi); peta zoom interaktif; footer abu-hijau pucat dengan watermark raksasa terpotong.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Loader → header transparan → hero (video full-screen + 4 headline berputar + "EU EXPLORO" + box "TAXA DE Coastline") → Welcome ("Bem-vindo", H1 "São Tomé e Príncipe", "UMA PROMESSA", "Deixe-se transportar. Deixe-se transformar.") → "PORQUÊ SÃO TOMÉ?" (2 kartu besar "Natureza" + "Cultura e património" + tampilan pinned full-screen kata serif raksasa) → "AS NOSSAS ATIVIDADES" (carousel pinned 5 aktivitas) → "IDEIAS DE VIAGEM" (12 kartu foto) → "AS NOSSAS ACOMODAÇÕES" (pinned: Bungalows / Villas privadas / Hotel) → "DESCUBRA SÃO TOMÉ" (peta zoom + pin) → 2 kartu panduan → penutup "Venha viver uma experiência total, pura e selvagem." → footer abu-hijau pucat + watermark raksasa.

## §7. KONTEN TEKS (ringkasan per section — salin verbatim string pendek di bawah)

- Loader: overlay full-screen hijau zaitun gelap dengan logo daun melingkar putih dan teks "SÃO TOMÉ E PRÍNCIPE" terpusat. TIDAK ADA spinner, progress bar, persentase atau teks lain. Terlihat saat load pertama dan setelah reload; hilang setelah penantian 5 detik. Durasi TIDAK ditiming persis. Replika menampilkan loader hijau zaitun yang sama + catatan.
- Header: transparan di atas hero (logo daun putih + teks putih) menjadi putih solid dengan logo/teks hijau gelap setelah ~satu layar scroll, dan tetap (fixed/sticky) pada titik itu; di section pinned yang lebih dalam header tidak lagi terlihat. Muncul-kembali-saat-scroll-up TIDAK diuji/diverifikasi. Nav: "PORQUÊ SÃO TOMÉ E PRÍNCIPE? ∨", "EXPERIÊNCIAS ∨", "GUIA PRÁTICO ∨" (semua dropdown tertutup, TIDAK dibuka), bahasa "PT ∨", hamburger dalam kotak berbatas (TIDAK diklik). Isi dropdown TIDAK terlihat.
- Hero: video full-screen (panel berlabel + animasi CSS — TIDAK ADA tag video): adegan yang terlihat: pesisir tropis dan air terjun tinggi; adegan berubah saat scroll. Headline berputar 4 varian: "A promessa de uma experiência sensorial", "A promessa de um feitiço oceânico", "A promessa de uma imersão cultural", "A promessa de uma exploração original". Tombol "EU EXPLORO" (tidak diklik). Box kanan bawah: "TAXA DE Coastline — O que deve saber sobre a taxa de Coastline".
- Welcome: "Bem-vindo", H1 "São Tomé e Príncipe", "UMA PROMESSA", paragraf diringkas (pulau dengan suara, bau dan rasa; janji yang berbeda dari tempat lain), dan "Deixe-se transportar. Deixe-se transformar."
- "PORQUÊ SÃO TOMÉ?": heading "Uma experiência total, pura e selvagem" dengan 2 kartu besar "Natureza" dan "Cultura e património" (panel berlabel). Juga tampilan pinned full-screen dengan kata serif raksasa — kata yang terlihat adalah varian yang sama dengan headline.
- "AS NOSSAS ATIVIDADES": carousel scroll-driven pinned — 5 aktivitas, masing-masing dengan tautan "Descubra…": "Descobrindo as roças", "Caminhada", "Observação da fauna", "Snorkeling", "Excursões de barco". Tautan "Todas as atividades →". Panah vertikal dan garis progres di sisi.
- "IDEIAS DE VIAGEM": 12 kartu foto (panel berlabel) dengan judul "IDEIAS DE VIAGEM" — judul tiap kartu TIDAK terbaca jelas di screenshot (hanya pola grid foto) — replika menampilkan 12 kartu berlabel + tautan "Todas as ideias →".
- "AS NOSSAS ACOMODAÇÕES": pinned scroll-driven — tiga jenis: Bungalows, Villas privadas, Hotel, masing-masing dengan tautan "Descobrir" dan deskripsi singkat (panel berlabel).
- "DESCUBRA SÃO TOMÉ": section peta — peta dunia outline tipis dengan titik hitam berdenyut di Teluk Guinea; saat scroll, peta zoom bertahap ke dua outline pulau dengan batas distrik dan sekitar 20 pin hitam dengan tombol "Voir", berlabel "Príncipe" dan "São Tomé".
- 2 kartu panduan: "Como é que chego lá?" dan "Quando visitar São Tomé e Príncipe?" (tautan tidak diklik).
- Penutup: "Venha viver uma experiência total, pura e selvagem."
- Footer (abu-hijau pucat): ikon sosial bundar Facebook/Instagram/Youtube (tidak diklik); kolom "Utile" (Espaço imprensa, Espaço institucional, Contactos) dan kolom "Informações legais" (Política de privacidade, Política de Cookies); watermark raksasa putih "SÃO TOMÉ E PRÍNCIPE" terpotong di tepi bawah. TIDAK ADA alamat, telepon, email, atau baris copyright yang terlihat.

## §8. FORMULIR

- TIDAK ADA form di homepage atau di situs yang teramati (JANGAN tambahkan form).

## §9. POPUP / OVERLAY

- TIDAK ADA dialog cookie, TIDAK ADA pop-up, TIDAK ADA widget chat yang teramati.

## §10. PERILAKU / INTERAKSI

- Loader hijau zaitun hilang setelah load (durasi TIDAK ditiming persis).
- Perubahan adegan video hero; rotasi headline 4 varian.
- Header transparan → putih solid setelah ~satu layar scroll.
- Section pinned maju saat scroll (aktivitas, akomodasi); peta zoom bertahap + titik hitam berdenyut.
- Label kursor bundar hitam ("Explorer"/"Descobrir"-style) mengikuti kursor di atas kartu pinned.
- TIDAK ADA durasi animasi yang diukur.

## §11. RESPONSIVE / CATATAN TEKNIS

- Desktop 1919×998. Root redirect ke /pt; semua lima path redirect ke homepage.
- Semua konten berbahasa Portugis (PT) — replika tetap Portugis.

## §12. ANOTASI / PERBEDAAN YANG DICATAT

- Root redirect ke https://coastline.example SEMUA LIMA path redirect ke homepage — replika = index.html SAJA, tanpa sub-page.
- Judul 12 kartu "IDEIAS DE VIAGEM" TIDAK terbaca jelas di screenshot — replika menampilkan 12 kartu berlabel tanpa judul yang dikarang.
- Tujuan "Contactos" sebenarnya TIDAK terverifikasi (tautan footer TIDAK diklik) — JANGAN bangun halaman kontak.
- Header muncul-kembali-saat-scroll-up TIDAK diuji/diverifikasi.
- TIDAK ADA alamat, telepon, email, atau baris copyright yang terlihat — JANGAN tambahkan.
- TIDAK ADA harga atau statistik — JANGAN tampilkan harga.
- TIDAK ADA dialog cookie — replika tidak menambahkan banner cookie.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---

| 1 | Loader hijau zaitun hilang setelah load | Load halaman | Overlay hijau zaitun dengan logo daun melingkar dan "SÃO TOMÉ E PRÍNCIPE" hilang setelah penantian 5 detik | overlay #38492A, fade-out opacity .5s ease-out (inline <style> di HTML) | Terverifikasi |
| 2 | Perubahan adegan video hero | Scroll / waktu | Adegan hero berganti (pesisir tropis, air terjun tinggi) | 1 <video playsinline autoplay muted loop> di HTML mentah; crossfade antar media opacity .8s cubic-bezier(.26,1.04,.54,1) | Terverifikasi |
| 3 | Rotasi headline 4 varian | Scroll / waktu | Headline berputar: sensorial / feitiço oceânico / imersão cultural / exploração original | tidak tercatat | Terverifikasi |
| 4 | Header transparan → putih solid saat scroll | Scroll | Header transparan di atas hero menjadi putih solid setelah ~satu layar scroll | tidak tercatat | Terverifikasi |
| 5 | Section pinned maju saat scroll (aktivitas) | Scroll | Carousel 5 aktivitas maju seiring scroll dalam tampilan pinned | tidak tercatat | Terverifikasi |
| 6 | Section pinned maju saat scroll (akomodasi) | Scroll | Tiga jenis akomodasi (Bungalows / Villas privadas / Hotel) maju seiring scroll | tidak tercatat | Terverifikasi |
| 7 | Zoom peta bertahap + titik berdenyut | Scroll | Peta zoom dari dunia ke dua outline pulau; titik hitam berdenyut di Teluk Guinea | tidak tercatat | Terverifikasi |
| 8 | Label kursor bundar hitam mengikuti kursor | Hover | Label kursor bundar hitam mengikuti kursor di atas kartu pinned | ComponentCustomCursor, transition-duration .2s (state -text.-active); posisi mengikuti kursor via JS | Terverifikasi |
| 9 | Pin peta "Voir" membuka detail | Klik | Tombol "Voir" pada ~20 pin tidak diklik — isi detail tidak terlihat | tidak tercatat | BELUM terverifikasi |
| 10 | Dropdown nav (PORQUÊ / EXPERIÊNCIAS / GUIA PRÁTICO) | Klik | Semua dropdown tertutup, tidak dibuka — isi tidak terlihat | submenu link opacity .3s cubic-bezier(.4,.64,.68,1) delay .12s; color .3s easing sama | BELUM terverifikasi |
| 11 | Loader / spinner dengan persentase | Load halaman | Tidak ada spinner, progress bar, persentase atau teks lain di loader | Tidak ada teks persentase; progres loader digerakkan var --app-loader-progress (clip-path logo fill, inline style HTML) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://coastline.example (redirect ke /pt) — dicek terminal 27 Nov 2026, homepage 520.018 byte, CSS 12 file, total 301.133 karakter (screen.css 285.622 byte dominan; print.css 0 byte — gagal diunduh, dicatat).
- Font: --font-body Outfit, Arial, Helvetica, sans-serif; --font-display gyst-variable, serif. File woff2: hanya iconfont.woff2 di screen.css; tidak ada file woff2 font teks di HTML.
- Warna token: loader #38492A (hijau zaitun, inline style HTML); aksen biru #00b2ff (14x); olive #80802B; #395665, #6D8382; token warna lain memakai var(--color-*) yang nilainya tidak terurai di file yang terambil.
- Prompt box / elemen utama: #AppLoader fixed inset 0 z-index 10000, bg #38492A, logo mask SVG; .Header position fixed, --bg-opacity 0/1 (transparan ke putih via :has()); tombol scroll hero (header-hp--scroll-button-animation).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber |
| Loader AppLoader (fade-out) | opacity .5s | ease-out | inline <style> di HTML (#AppLoader) |
| Crossfade media hero (NodeImmersiveMediaOnly) | opacity .8s | cubic-bezier(.26,1.04,.54,1) | screen.css (.Immersive-header-medias) |
| Tombol scroll hero | 2.4s infinite | cubic-bezier(.48,.04,.52,.96) | screen.css (header-hp--scroll-button-animation) |
| Kursor kustom (ComponentCustomCursor) | transition-duration .2s | (state -text.-active) | screen.css |
| Submenu link | opacity .3s delay .12s; color .3s | cubic-bezier(.4,.64,.68,1) | screen.css (.menu-submenu .menu-link) |
| Transisi umum | background-color .2s; transform .4s | cubic-bezier(.4,.64,.68,1) / cubic-bezier(.16,1.08,.38,.98) | screen.css |
| Progress label (clip-path) | 2s | cubic-bezier(.16,1.08,.38,.98) | screen.css |
| Gambar [data-image-loader] | opacity 2s | cubic-bezier(.4,.64,.68,1) | screen.css |
| Easing tersering | — | cubic-bezier(.4,.64,.68,1) 99x; cubic-bezier(.16,1.08,.38,.98) 33x; ease 105x | screen.css |
- Layout & mobile: H1 .title--1 gyst-variable serif, font-size var(--fz-size, 5rem), --fz-size:3rem (48px); container --container--l 144rem / --m 114rem / --s 94.2rem / --xs 74.3rem / --xxs 54.5rem; breakpoint max-width 600/700/1100px, min-width 480/700/768px; prefers-reduced-motion TIDAK ADA (0 aturan); radius tersering 100%/50%, 2.5px, 4px.
- Yang BELUM TERAMATI: durasi rotasi headline 4 varian (opacity var(--title-opacity), digerakkan JS); durasi perubahan header transparan ke putih solid (--bg-opacity 0/1 via :has(), tanpa transition di CSS); durasi section pinned maju saat scroll (scroll-driven, tanpa durasi waktu); durasi zoom peta bertahap (scroll-driven); durasi titik hitam berdenyut di peta (animasi pulse 2s di CSS — mapboxgl-user-location-dot-pulse — milik kontrol geolocate Mapbox, bukan pin hitam situs, jadi TIDAK dipetakan); durasi panel detail pin "Voir" (marker opacity .2s milik mapboxgl-marker umum, bukan panel detail); 1 <video> di HTML mentah (lihat baris 2).
- Temuan: 1 <video playsinline autoplay muted loop> + poster di HTML mentah — video hero autoplay TERVERIFIKASI, konsisten dengan observasi browser (video full-screen berganti scene); crossfade antar media .8s menjelaskan pergantian scene.
