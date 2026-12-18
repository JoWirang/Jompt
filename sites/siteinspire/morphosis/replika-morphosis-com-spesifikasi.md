# Spesifikasi Replika 1:1 — Forma Studio Group (formastudiogroup.example)

- Nomor gabungan: 491 (DPS-500 #291)
- Sumber: SiteInspire
- Jenis: Portofolio Arsitektur
- URL: https://formastudiogroup.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:32 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll, hover 2× pada "News", halaman Architecture dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Forma Studio Group
- Deskripsi: situs studio arsitektur Forma Studio Group; homepage berupa foto layar penuh dengan menu kiri.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://formastudiogroup.example
- Halaman kedua yang dibuka: Architecture — https://formastudiogroup.example
- Navigasi menu kiri: "Forma Studio Group", "Architecture", "Planning", "Tangents", "Research", "News".

## 3. Header & Navigasi

- Menu kiri tetap (fixed) di sisi kiri halaman, huruf besar putih polos.
- "News" berwarna kuning, item menu lainnya putih.
- Ikon kecil bergaya kamera berwarna abu-abu di kanan atas.
- Pada load kedua, teks menu putih dengan latar abu-abu gelap di belakangnya.
- Tidak ada headline, body copy, foto, atau pemberitahuan cookie yang terlihat pada screenshot pertama.

## 4. Hero / Cover

- Load pertama: halaman hitam polos layar penuh dengan menu kiri saja.
- Load kedua: foto senja layar penuh sebuah gedung modern berwarna abu-abu pucat dengan fasad melengkung, siluet pohon gelap, dan langit abu-abu biru.
- Tidak ada headline atau body copy di homepage.
- Scroll ke bawah tidak menghasilkan konten homepage lebih lanjut di screenshot.

## 5. Bagian Homepage

- Homepage hanya terdiri dari foto layar penuh dan menu kiri.
- Tidak ada section lain yang teramati di bawah foto.

## 6. Hover News — Panel Preview

- Hover pada "News" memunculkan panel preview persegi panjang putih.
- Panel berisi teks miring kuning: "Performance Hall and Music Building takes shape at UT Dallas".
- Tidak ada foto yang terlihat di dalam panel.
- Panel muncul tanpa gerakan yang teramati di observasi browser.

## 7. Footer

- Tidak ada footer yang teramati di homepage.

## 8. Animasi & Interaksi

- Load: layar hitam memudar (fade-in) ke foto layar penuh.
- Hover "News": panel preview muncul; tidak ada gerakan yang teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Fade-in layar hitam ke foto layar penuh saat load | Load halaman | Terverifikasi | 50ms, ease |
| 2 | Panel preview putih muncul saat hover "News" | Hover "News", menu kiri | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 1. Belum teramati: 1 (No. 2).

## 9. Warna & Tipografi

- Latar: hitam (load pertama), lalu foto senja; teks menu: putih; "News": kuning; ikon kamera: abu-abu; latar di belakang teks menu (load kedua): abu-abu gelap.
- Menu huruf besar polos (sans-serif); teks panel preview miring (slanted) kuning.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — Architecture

- URL: https://formastudiogroup.example
- Halaman putih dengan menu kiri yang sama (huruf putih dengan latar abu-abu).
- Filter: "A-Z, Year, Type".
- Tidak ada foto proyek atau daftar proyek yang terlihat di screenshot halaman ini.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Foto hero direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Build memakai fade load 50ms ease — nilai terukur dari inspeksi terminal (`.mobile-video` fadeIn 50ms ease) untuk gerakan load yang terverifikasi browser di §8A No. 1.
- Panel preview hover News di build muncul seketika tanpa animasi, sesuai observasi browser (panel muncul tanpa gerakan teramati); nilai terminal `.news-box` fadeIn 1s ease + delay 1s TIDAK dipakai di build maupun di §8A karena gerakannya tidak terverifikasi browser — nilai itu hanya tercatat di section INSPEKSI TERMINAL prompt.md.
- Kedua kali muat: load pertama layar hitam, load kedua foto; tidak ada pesan error saat pemuatan.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada headline atau body copy homepage yang teramati.
- Tidak ada konten proyek apa pun yang terlihat di halaman Architecture (hanya filter "A-Z, Year, Type"); daftar/foto proyek tidak dilengkapi.
- Tidak ada banner cookie/consent yang terlihat di homepage maupun halaman Architecture.
- Nilai terminal `.news-box` — panel preview hover News: `animation: fadeIn 1s ease; animation-delay: 1s; animation-fill-mode: forwards` — terminal-only; gerakan fade panel tidak teramati di browser, jadi §8A No. 2 tetap BELUM TERAMATI dan "tidak tercatat".
- Nilai terminal lain yang tidak dipetakan ke §8A karena gerakannya tidak diamati browser: `.menu-directive-wrapper` `transition: opacity 1s ease`; `.show-morph-team` `transition: all 1s ease`; `.search input` `transition: background .5s ease-in-out`; `.menu-about-text form input` `transition: border .3s`.
- Aturan durasi dari pustaka Leaflet/baguetteBox yang ikut ter-bundle di CSS (mis. overlay/slider `.5s`/`.4s`, `bounce 2s infinite`, `ballPulseDouble 2s infinite`, zoom Leaflet `.25s cubic-bezier(0,0,.25,1)`) bukan animasi halaman Forma Studio Group dan tidak dipetakan ke §8A.
- Isi menu "Planning", "Tangents", dan "Research" tidak dibuka/diamati; tidak dilengkapi.
