# PROMPT FINAL — Alder Systems 92

Buat replika 1:1 situs Alder Systems 92 (https://aldersystems92.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader / spinner | Load | Tidak ada halaman yang termuat sehingga tidak ada loader, spinner, atau layar loading yang terlihat | Tidak ada | TIDAK ada |
| 2 | Cookie dialog / consent banner | Load | Tidak ada halaman yang termuat sehingga tidak ada cookie dialog yang muncul | Tidak ada | TIDAK ada |
| 3 | Pop-up / modal | Load | Tidak ada halaman yang termuat sehingga tidak ada pop-up yang muncul | Tidak ada | TIDAK ada |
| 4 | Hero reveal / heading muncul | Load | Tidak ada hero yang termuat — H1 dan copy hero tidak pernah terlihat | Tidak ada | TIDAK ada |
| 5 | Scroll memunculkan section | Scroll | Tidak ada halaman yang bisa di-scroll — hanya halaman error browser satu layar | Tidak ada | TIDAK ada |
| 6 | Gambar / media termuat | Load | Browser melaporkan 0 gambar decoded, 0 pending, 0 unavailable — tidak ada gambar situs yang pernah tampil | Tidak ada | TIDAK ada |
| 7 | Perubahan setelah reload (Environment 1) | Load | Reload dilaporkan tidak dimulai (browser_error); tampilan setelahnya tetap halaman error yang sama | Tidak ditiming | BELUM terverifikasi |
| 8 | Perubahan setelah reload (Environment 2) | Load | Reload diterapkan dan halaman bernavigasi, tetapi tampilan tetap halaman error yang sama; tidak ada konten situs yang muncul | Tidak ditiming | BELUM terverifikasi |
| 9 | Perilaku /blog (connection reset di Environment 2) | Load | /blog gagal dengan connection reset, bukan DNS — penyebab perbedaannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Navigasi header / menu | Klik | Tidak ada header atau menu yang pernah terlihat — navigasi tidak terverifikasi | Tidak ada | TIDAK ada |
| 11 | Form / tombol situs | Klik | Tidak ada form atau tombol situs yang pernah terlihat | Tidak ada | TIDAK ada |
| 12 | Video hero / latar bergerak | Load | Tidak ada video atau latar bergerak yang terlihat — tidak ada halaman yang termuat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 3 gerakan. Tidak ada: 9 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems92.example — dicek terminal 27 Nov 2026, homepage 0 byte (curl HTTP 000, 2 percobaan termasuk 1 retry yang diizinkan), CSS 0 file.
- Font: tidak tercatat
- Warna token: tidak tercatat
- Prompt box / elemen utama: tidak tercatat
- Durasi & easing: tidak tercatat
- Layout & mobile: tidak tercatat
- Yang BELUM TERAMATI: SELURUHNYA — domain tidak resolve (DNS failure, konsisten dengan observasi browser di kedua environment: DNS_PROBE_FINISHED_NXDOMAIN / name_not_resolved). Tidak ada homepage dan tidak ada file CSS yang bisa diambil; tanpa bypass. §8A dibiarkan apa adanya; replika tetap note page ("WAJIB diganti seluruhnya jika observasi Alder Systems 92 yang sebenarnya berhasil").
