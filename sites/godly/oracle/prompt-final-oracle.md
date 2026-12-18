# PROMPT FINAL — Driftless Works

Buat replika 1:1 situs Driftless Works (https://driftlessworks.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Konten blank putih saat first paint, lalu render | Load | Area di bawah header tampil putih kosong saat first paint di homepage dan halaman pricing, about, contact, lalu konten ter-render di observasi berikutnya | Tidak ditiming | Terverifikasi |
| 2 | Dialog country-selector muncul (tertunda) | Load | Dialog "Would you like to visit an Driftless Works country site closer to you?" muncul dan dibiarkan terbuka; tidak terlihat di screenshot langsung setelah reload tetapi terlihat di screenshot atas halaman berikutnya | Tidak ditiming | Terverifikasi |
| 3 | Chat widget terlihat collapsed dan expanded | Load | Widget chat terlihat sebagai ikon merah collapsed di tepi kanan pada sebagian screenshot dan expanded pada screenshot lain; pemicunya tidak teramati karena tidak ada yang diklik | Tidak ditiming | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll di footer | Load | Reload awalnya mempertahankan posisi scroll di area footer/NetSuite, bukan ke atas halaman | Tidak ditiming | Terverifikasi |
| 5 | Tombol "Menu" di header | Klik | Tombol "Menu" tidak diklik — isi menu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Kolom Search di header | Klik | Kolom Search tidak diklik — hasil pencarian tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol dialog country-selector | Klik | Tombol "Visit Driftless Works Saudi Arabia" / "No thanks, I'll stay here" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol "Chat now" / "Call US Sales" di chat widget | Klik | Tombol chat widget tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan "Learn more" di section | Klik | Tautan "Learn more" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks loading yang terlihat | Tidak ada | TIDAK ada |
| 11 | Cookie-consent dialog | Load | Tidak ada cookie-consent dialog yang terlihat; "Cookie Preferences" hanya muncul sebagai tautan footer (tidak diklik) | Tidak ada | TIDAK ada |
| 12 | Gerakan carousel / animasi antar screenshot scroll | Scroll | Tidak ada gerakan carousel, transisi animasi, atau gerakan lain yang terlihat antar screenshot scroll bertahap | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://driftlessworks.example — dicek terminal 27 Nov 2026.
- BELUM TERAMATI — terminal diblokir (HTTP 403, halaman "Technical Difficulties", 3.988 byte), 2 percobaan termasuk 1 retry yang diizinkan. Nilai CSS tidak bisa diambil. Tanpa bypass. Observasi browser tetap berlaku apa adanya; semua sel §8A dibiarkan seperti semula.
