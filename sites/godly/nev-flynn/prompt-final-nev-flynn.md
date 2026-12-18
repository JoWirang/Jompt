# PROMPT FINAL — nev-flynn

Buat replika 1:1 situs nev-flynn (https://civicacademylab.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage: halaman error 500 "Internal Server Error" | Load | Homepage mengembalikan 500 di KEDUA environment: halaman putih polos dengan "500" di kiri pembatas vertikal tipis dan "Internal Server Error." di kanan, terkonfirmasi screenshot di load awal, setelah reload, dan saat kembali ke homepage | Tidak ditiming | Terverifikasi |
| 2 | Kelima sub-page: halaman error 404 "This page could not be found." | Load | Kelima sub-page (/pricing, /about, /blog, /contact, /careers) mengembalikan 404 dengan layout putih polos yang sama di kedua environment; di Environment 2 semuanya terkonfirmasi screenshot | Tidak ditiming | Terverifikasi |
| 3 | Reload homepage: tidak ada perubahan | Load | Setelah reload (sekali di tiap environment), URL, judul tab, dan teks yang terlihat identik: "500: Internal Server Error" dengan layout error putih polos yang sama | Tidak ditiming | Terverifikasi |
| 4 | Konten homepage Civic Academy Lab (navigasi, hero, section, footer) | Load | Tidak ada konten homepage yang pernah legible di screenshot di kedua environment — situs hanya mengembalikan halaman error server | Tidak ditiming | BELUM terverifikasi |
| 5 | Konten sub-page (pricing/about/blog/contact/careers) | Load | Tidak ada konten sub-page yang pernah legible di screenshot di kedua environment — semuanya hanya halaman error 404 | Tidak ditiming | BELUM terverifikasi |
| 6 | Announcement bar | Load | Tidak ada announcement bar yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 7 | Header / navigasi | Load | Tidak ada header yang dirender — tidak ada logo, navigasi, pencarian, akun, atau header lain | Tidak ada | TIDAK ada |
| 8 | Hero copy | Load | Tidak ada hero — satu-satunya heading level-1 di halaman error adalah "500" (homepage) dan "404" (sub-page) | Tidak ada | TIDAK ada |
| 9 | Harga | Load | Tidak ada harga yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 10 | Loader / spinner | Load | Tidak ada loader yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 11 | Cookie dialog / consent banner | Load | Tidak ada cookie banner, consent dialog, atau pop-up yang terlihat di halaman error mana pun | Tidak ada | TIDAK ada |
| 12 | Gambar HTML | Load | Browser melaporkan 0 gambar HTML decoded, 0 pending, dan 0 tidak tersedia di homepage dan di tiap sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 7 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://civicacademylab.example — dicek terminal 27 Nov 2026, homepage HTTP 500 (3.906 byte) — file yang terunduh adalah shell halaman error Next.js (page "/_error", statusCode 500), BUKAN homepage asli. CSS 1 file, total 974 karakter.
- Font: Silka Regular/Medium/Regular Italic + Moranga Bold (woff di /fonts/) — dari stylesheet aplikasi yang dimuat halaman error; H1 error 24px (inline style Next.js).
- Warna token: tidak tercatat (stylesheet hanya berisi reset + font-face).
- Prompt box / elemen utama: tidak ada — halaman error hanya menampilkan "500 / Internal Server Error." (H1 24px + H2 14px, inline style).
- Durasi & easing: keyframe `playing` (height 3px->12px->3px) ada di CSS tapi tanpa durasi (durasi ada di aturan animation pemakainya, yang tidak ada di file ini) dan tidak dipakai elemen mana pun di halaman error.
- Layout & mobile: tidak tercatat (halaman error).
- Yang BELUM TERAMATI: SELURUH homepage — situs mengembalikan HTTP 500, nilai CSS homepage asli tidak bisa diambil; §8A tidak diubah; replika tetap note page ("WAJIB diganti seluruhnya jika observasi Civic Academy Lab yang sebenarnya berhasil").
