# PROMPT FINAL — Halcyon Co Group

Buat replika 1:1 situs Halcyon Co Group (https://halcyoncogroup.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero media: frame hitam lalu video aerial | Load | Area hero mula-mula hitam solid saat media memuat, lalu muncul gambar/video aerial perahu gelap di air teal gelap yang berbelok meninggalkan wake putih melengkung; posisi wake berbeda di tiap tampilan | Tidak ditiming | Terverifikasi |
| 2 | H1 tampil huruf demi huruf | Load / Scroll | H1 "Electrifying the marine industry" tidak terlihat di frame hitam pertama; muncul saat media hero memuat dan saat scroll, huruf-hurufnya tampil bertahap ("Electrify…", lalu lengkap) | Tidak ditiming | Terverifikasi |
| 3 | Judul section tampil huruf demi huruf | Scroll | Judul section muncul huruf demi huruf di screenshot berurutan (mis. "Spor" sebelum "Sport", "Endless poss…" sebelum "Endless possibility on the water") | Tidak ditiming | Terverifikasi |
| 4 | Stories: section pinned, gambar latar berganti saat scroll | Scroll | Section Stories tetap pinned selama banyak langkah scroll 0.7 layar sementara gambar latarnya berganti antar langkah — wanita menyelam dari perahu, lalu pekerja di bawah lambung perahu, lalu scene pabrik/pengelasan, lalu frame gelap dengan heading saja — dan headingnya tampil progresif | Tidak ditiming | Terverifikasi |
| 5 | Header hilang saat scroll dan tidak kembali | Scroll | Header terlihat di atas halaman, tetapi setelah scroll 0.7 layar pertama tidak lagi terlihat dan tidak muncul kembali di tampilan scroll berikutnya | Tidak ditiming | Terverifikasi |
| 6 | Cookie banner muncul setelah scroll | Scroll | Cookie banner "We value your privacy" pertama terlihat setelah scroll, dibiarkan apa adanya; tidak terlihat di tampilan atas pertama, muncul saat scroll, dan masih ada di bawah halaman | Tidak ditiming | Terverifikasi |
| 7 | Gambar placeholder abu-abu tetap tidak termuat | Load / Scroll | Beberapa gambar besar tetap berupa placeholder gradien abu-abu polos di tampilan berurutan (terutama gambar Coast dan Work serta gambar pengelasan careers), sementara kartu benefits dan hero termuat | Tidak ditiming | Terverifikasi |
| 8 | /pricing dan /contact redirect ke homepage | Load | Tab /pricing dan /contact mula-mula menampilkan halaman putih kosong, lalu homepage; tidak ada halaman pricing khusus, tidak ada pesan 404, tidak ada harga | Tidak ditiming | Terverifikasi |
| 9 | Carousel Benefits: kontrol "→ Next" | Klik | Benefits disajikan sebagai carousel dengan kontrol "→ Next"; hanya tiga dari empat kartu terlihat sekaligus di screenshot; kontrol tidak diklik | Tidak ditiming | BELUM terverifikasi |
| 10 | Tombol SUBSCRIBE newsletter disabled | Load | Newsletter: textbox "Sign up for the newsletter" dan tombol "SUBSCRIBE" yang tampil sebagai disabled | Tidak ditiming | Terverifikasi |
| 11 | Harga perahu / spesifikasi | Load | Tidak ada harga perahu, jarak tempuh, angka tenaga atau kecepatan, dan tidak ada statistik perusahaan yang ditampilkan di homepage; /pricing mengembalikan homepage | Tidak ada | TIDAK ada |
| 12 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat; area hero mula-mula hitam solid saat medianya memuat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncogroup.example — dicek terminal 27 Nov 2026, homepage 25.118 byte (HTTP 429, 2 percobaan termasuk 1 retry yang diizinkan). BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil. Tanpa bypass.
- Font: BELUM TERAMATI
- Warna token: BELUM TERAMATI
- Prompt box / elemen utama: BELUM TERAMATI
- Durasi & easing: BELUM TERAMATI — tidak ada nilai yang bisa diukur.
- Layout & mobile: BELUM TERAMATI
- Yang BELUM TERAMATI: seluruh nilai CSS — homepage mengembalikan halaman "Vercel Security Checkpoint" (HTTP 429) di kedua percobaan curl. Satu-satunya nilai yang terlihat di halaman checkpoint itu (spinner 1 detik) adalah milik halaman checkpoint Vercel, BUKAN situs Halcyon Co Group — sengaja tidak dipakai.
