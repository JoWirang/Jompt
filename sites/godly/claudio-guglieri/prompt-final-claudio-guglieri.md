# PROMPT FINAL — Klara Holm North

Buat replika 1:1 situs Klara Holm North (https://klaraholmnorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero ungu dengan huruf "nu" besar mengilap | Load | Hero ungu dengan huruf "nu" besar mengilap sebagai styled text, H1 "A brand Nu day" | H1 Raveo Variable 64px desktop / 48px tablet / 40px mobile; 0 @klaraholmnorth/animasi di CSS inline (gerakan Framer Motion JS) | Terverifikasi |
| 2 | Jam lokal San Francisco tampil dan maju antar capture | Load | Jam lokal San Francisco tampil di halaman dan maju 04:47 → 04:48 → 04:49 antar capture — jam live | jam live digerakkan JS; interval tidak ada di HTML mentah/CSS | Terverifikasi |
| 3 | Sticky notes pengunjung tampil dan berubah antar view | Load | Sticky notes pengunjung tampil di halaman dan BERUBAH antar view — bukan daftar tetap | sticky notes di-render JS; 0 animasi di CSS inline | Terverifikasi |
| 4 | Kartu "Share a message on the site" tampil | Load | Kartu "Share a message on the site" tampil dengan teks "Be nice, what you say may show up to others when the site is idle", field "Message" dan "Name" serta tombol "Submit" | input transition var(--framer-input-focused-transition); tidak ada durasi animasi kartu di CSS | Terverifikasi |
| 5 | Halaman /about tampil dengan H1 dan entri "Work Experience" | Load | Halaman /about tampil dengan H1 "Klara Holm North is a designer, lecturer, and director, based in San Francisco, California." dan entri "Work Experience" dari page text | H1 /about Raveo Variable 64px; tidak ada animasi di CSS inline | Terverifikasi |
| 6 | Sub-page tampil sebagai 404 Framer | Load | Sub-page /pricing, /blog, /contact, dan /careers tampil sebagai halaman 404 Framer dengan H1 "Page not found", copy "This page doesn’t exist or has moved." dan "Back to home" | tidak ada animasi halaman 404 di CSS inline | Terverifikasi |
| 7 | Field "Message"/"Name" dan tombol "Submit" | Klik | Field dan tombol "Submit" tidak diklik/diisi — perilakunya tidak terverifikasi | input transition var(--framer-input-focused-transition); perilaku submit tidak ada di CSS (JS) | BELUM terverifikasi |
| 8 | Sticky notes pengunjung | Klik | Sticky notes tidak diklik — interaksinya tidak terverifikasi; isinya berubah antar view | sticky notes di-render JS; 0 animasi di CSS inline | BELUM terverifikasi |
| 9 | Tautan-tautan di homepage dan /about | Klik | Tautan-tautan di homepage dan /about tidak diklik — tujuan dan perilakunya tidak terverifikasi | transisi color .15s (tautan); tidak ada animasi khusus tautan di CSS | BELUM terverifikasi |
| 10 | Entri "Work Experience" di /about | Scroll | Entri "Work Experience" berasal dari page text saja, tidak di-scroll secara visual — kelengkapannya tidak terverifikasi | tidak ada animasi di CSS inline | BELUM terverifikasi |
| 11 | Form kontak / newsletter | Klik | Tidak ada form kontak atau newsletter selain kartu "Share a message on the site" | 0 form kontak/newsletter di HTML mentah; hanya form 'Share a message' (Message/Name + Submit) | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat | 0 'loader' di HTML mentah dan CSS inline; 0 <video> | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://klaraholmnorth.example — dicek terminal 27 Nov 2026, homepage 228.743 byte, CSS 0 file eksternal — seluruh CSS di 6 blok <style> inline, total 140.612 karakter (situs Framer).
- Font: Raveo Variable Variable (H1/display), Inter / Inter Display, SF Pro Display Regular (input form).
- Warna token: hero ungu #541597 / #771bc9 / #820ad1 / #820bd1; teks #1c1c1c, #545454; abu-abu #868686, #939899; emas #d9ac18.
- Prompt box / elemen utama: tidak ada prompt box. H1 hero "A brand Nu day" Raveo Variable 64px desktop / 48px tablet (810–1199px) / 40px mobile (≤809px). Header sticky top:0 (container .framer-19cdglv). Tombol panah putih fixed bottom:16px (56×56, .framer-1vs5m9b-container).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Tautan | 0,15 detik | — | transition color .15s |
| Input form | var(--framer-input-focused-transition) | — | transition var(--framer-input-focused-transition) |
| Semua gerakan lain | digerakkan Framer Motion (JS) | — | 0 @klaraholmnorth, 0 animation shorthand di CSS inline |
- Layout & mobile: breakpoint 810px / 1200px; H1 64px desktop / 48px tablet / 40px mobile; radius 16px, 20px.
- Yang BELUM TERAMATI: 0 <video>, 0 'loader' di HTML mentah dan CSS inline; 0 <dialog>; interval jam lokal San Francisco tidak ada di HTML mentah/CSS (JS); durasi muncul sticky notes tidak ada di CSS (JS); overlay hitam .framer-18f0bhs ada di CSS tapi tidak dipakai elemen mana pun di homepage; bentuk pasti artwork "nu" (gambar vs render 3D vs teks) tidak dapat dipastikan dari HTML mentah.
