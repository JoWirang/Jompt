# PROMPT FINAL — Nolan Reyes Digital

Buat replika 1:1 situs Nolan Reyes Digital (https://nolanreyesdigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Tile dan gambar muncul saat scroll | Scroll | Saat scroll, tile dan gambarnya muncul; di beberapa screenshot 2 lalu 1 gambar masih pending | tile masuk 1,2 detik cubic-bezier(0.74,0,0.07,1) both; transisi tile 0,46 detik cubic-bezier(0.77,0,0.18,1) | Terverifikasi |
| 2 | Gambar pending di awal scroll, lalu 0 pending | Load | Setelah scroll pertama 2 gambar pending, setelah dua scroll berikutnya 1 pending; screenshot homepage berikutnya 0 pending dan 0 unavailable | tidak ada animasi pemuatan gambar di CSS (loading digerakkan browser, tanpa durasi di CSS) | Terverifikasi |
| 3 | Ilustrasi 404 tidak ada di screenshot pertama, lalu muncul | Load | Ilustrasi 404 tidak ada di screenshot pertama (0 gambar decoded saat itu) dan muncul saat tab diamati lagi — keterlambatan muat, bukan gambar hilang | tidak ada animasi pemuatan gambar di CSS (loading digerakkan browser, tanpa durasi di CSS) | Terverifikasi |
| 4 | Tombol "Explore" / "Index" di header | Klik | Tombol Explore dan Index tidak diklik — tujuannya tidak terverifikasi | transisi navigasi 0,46 detik cubic-bezier(0.77,0,0.18,1) (delay bertingkat 0,1/0,2 detik) | BELUM terverifikasi |
| 5 | Tile proyek / "Showproject" | Klik | Tile proyek dan "Showproject" tidak diklik — tujuannya tidak terverifikasi | hover tile transform 0,46 detik cubic-bezier(0.17,0.84,0.44,1) | BELUM terverifikasi |
| 6 | Tautan "Find out more" di blok News | Klik | Tautan "Find out more" tidak diklik — tujuannya tidak terverifikasi | transisi tautan 0,46 detik cubic-bezier(0.77,0,0.18,1) (nilai umum situs) | BELUM terverifikasi |
| 7 | Tautan "What about you?" / "Let's work together" | Klik | Tautan "What about you?" dan "Let's work together" tidak diklik — tujuannya tidak terverifikasi | transisi tautan 0,46 detik cubic-bezier(0.77,0,0.18,1) (nilai umum situs) | BELUM terverifikasi |
| 8 | Tautan "Open Story Modal" | Klik | "Open Story Modal" tidak diklik — modal cerita tidak terverifikasi | transisi elemen overlay 0,46 detik cubic-bezier(0.77,0,0.18,1) (durasi spesifik modal tidak terisolasi di CSS) | BELUM terverifikasi |
| 9 | Navigasi "Email" / "Phone" / "Instagram" / "Twitter" / "Work" / "About" / "Contact" | Klik | Item navigasi tidak diklik — tujuan, tampilan overlay, dan alamat email/nomor telepon tidak terverifikasi | transisi navigasi 0,46 detik cubic-bezier(0.77,0,0.18,1) | BELUM terverifikasi |
| 10 | Tautan "start again" di halaman 404 | Klik | Tautan "start again" tidak diklik — tujuannya tidak terverifikasi | transisi tautan 0,46 detik cubic-bezier(0.77,0,0.18,1) (nilai umum situs) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada spinner, teks loader, atau animasi berwaktu yang terlihat di kunjungan ini | 0 elemen loader di HTML mentah ('loader' hanya string scriptLoader di data Next.js) | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, pop-up, consent banner, atau dialog lain yang terlihat di kunjungan ini | 0 'cookie' di HTML mentah maupun CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://nolanreyesdigital.example — dicek terminal 27 Nov 2026, homepage 320.782 byte, CSS 1 file, total 513 karakter (9f7e70bf59b7c1ef.css — hanya @nolanreyesdigital-face) + 1 blok <style> inline styled-components, 40.716 karakter.
- Font: Rza (Light 400, serif display) + UniversalSans-425 (400) + UniversalSans-625 (600); file woff2 /fonts/Rza-Light.woff2, UniversalSans-425.woff2, UniversalSans-625.woff2.
- Warna token: #F2F2F2 (latar panel dropdown); tidak ada token hex lain yang menonjol di CSS.
- Prompt box / elemen utama: tidak ada prompt box. Tidak ada H1 di HTML mentah. Header: logo + "Nolan Reyes Digital" kiri atas, pill "Explore"/"Index" kanan atas; pill bawah "Work"/"About"/"Contact" (position:fixed, 3x di inline style).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Transisi umum situs | 0,46 detik | cubic-bezier(0.77,0,0.18,1) (20x all, 12x transform) | inline <style> |
| Transisi hover/transform | 0,46 detik | cubic-bezier(0.17,0.84,0.44,1) (8x transform, 4x all, 2x opacity) | inline <style> |
| Tile masuk (fvPzxU / kRAljS / giSPrN) | 1,2 detik, delay 0 detik | cubic-bezier(0.74,0,0.07,1), both | inline <style> |
| Transisi lain | all 0,5 detik ease (2x); background-color 1 detik cubic-bezier(0.17,0.84,0.44,1) (2x); all 0,42 detik cubic-bezier(0.17,0.84,0.44,1) (2x) | — | inline <style> |
| Elemen dropdown (.iDDgnM) | 0,46 detik, delay bertingkat 0,1/0,2 detik | cubic-bezier(0.77,0,0.18,1) | inline <style> |
- Layout & mobile: font-size 14px (16x), 24px (3x), 10px; 19 aturan :hover; grid masonry (7 kemunculan "masonry" di HTML).
- Yang BELUM TERAMATI: 0 <video> di HTML mentah; 0 'cookie' di HTML mentah maupun CSS; 'loader' hanya muncul sebagai string "scriptLoader" di data Next.js (bukan elemen loader); durasi spesifik modal cerita tidak terisolasi di CSS (hanya transisi umum 0,46 detik).
