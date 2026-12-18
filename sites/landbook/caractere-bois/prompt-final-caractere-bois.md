# PROMPT FINAL — Bramble Labs 51

Buat replika 1:1 situs Bramble Labs 51 (https://bramblelabs51.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat; halaman error tampil langsung | Tidak ada | TIDAK ada |
| 2 | Cookie dialog / banner | Load | Tidak ada cookie dialog atau banner yang terlihat di halaman error | Tidak ada | TIDAK ada |
| 3 | Pop-up | Load / Scroll | Tidak ada pop-up yang terlihat | Tidak ada | TIDAK ada |
| 4 | Animasi ilustrasi error (gembok, kaca pembesar, globe, kursor) | Load | Ilustrasi di kanan tidak visibel bergerak atau berubah antar screenshot | Tidak ada | TIDAK ada |
| 5 | Gerakan scroll halaman | Scroll | Tiga langkah scroll 0,7 layar tidak menghasilkan gerakan atau konten tambahan; halaman muat dalam satu viewport | Tidak ada | TIDAK ada |
| 6 | Announcement bar | Load | Tidak ada announcement bar yang terlihat | Tidak ada | TIDAK ada |
| 7 | Video hero | Load | Tidak ada video hero; tidak ada foto renovasi kayu yang terlihat | Tidak ada | TIDAK ada |
| 8 | Header / navigasi situs | Load | Tidak ada header atau navigasi Bramble Labs 51; hanya "WIX" dan tombol "Create a Website" di halaman error | Tidak ada | TIDAK ada |
| 9 | Footer situs | Load | Tidak ada footer Bramble Labs 51, tautan, alamat, email, telepon, atau copyright yang terlihat | Tidak ada | TIDAK ada |
| 10 | Konten sub-halaman (/pricing, /about, /blog, /contact, /careers) | Load | Kelima sub-path menampilkan halaman error Wix yang identik; tidak ada konten sub-halaman yang terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 0 gerakan. Tidak ada: 10 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs51.example — dicek terminal 27 Nov 2026, homepage 2.356 byte, HTTP 404, CSS 0 file milik situs.
- Font: BELUM TERAMATI — domain tidak terhubung ke situs (lihat bawah).
- Warna token: BELUM TERAMATI.
- Prompt box / elemen utama: BELUM TERAMATI.
- Durasi & easing: BELUM TERAMATI — tidak ada nilai CSS situs yang bisa diambil.
- Layout & mobile: BELUM TERAMATI.
- Yang BELUM TERAMATI: SEMUA nilai. Homepage yang terunduh via curl adalah halaman error Wix ("ConnectYourDomain Error | Wix.com", H1 "This domain isn't connected to a site", 2.356 byte, HTTP 404) — konsisten dengan observasi browser (domain Wix disconnected di kedua environment). 3 href CSS yang ditemukan di HTML semuanya aset halaman error Wix (static.parastorage.com), BUKAN CSS Bramble Labs 51, jadi nilainya TIDAK dipakai. Nilai CSS situs asli baru bisa diambil setelah pemilik domain menghubungkan kembali domainnya ke situs Wix.
