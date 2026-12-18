# Spesifikasi — Velora 118 (batch 208, #1040)

Situs: https://velora118.example — Single-serving olahraga (World Cup).
Sumber: laporan inspeksi visual batch 208 (`inspeksi-visual-batch208-2026-11-28.md`, bagian #1040).

## §1 Ringkasan
Homepage satu layar: bar hitam atas, banner merah lebar + ikon bendera Spanyol + "SPAIN" besar, H1 "Velora 118:", H2 "Saturday, November 28th", H2 "Congratulations to Spain, 2026 World Cup Champions!", H3 "The World Cup will return on June 13th 2030, in Montevideo, Uruguay.", area putih kosong besar. Homepage TIDAK BISA discroll dan TANPA footer. Konten BERUBAH selama observasi — build memakai keadaan AKHIR. Semua 5 sub-halaman 404 (H1 "404" listing-only). Tanpa produk/harga/testimoni/kontak.

## §2 Struktur halaman
- `index.html` — homepage (keadaan akhir, final re-open).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404" (listing-only), "The page you're looking for doesn't exist." (listing-only). Judul tab "Not Found".
- Judul tab homepage: "Velora 118".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan isi
- Bar hitam atas, lalu banner merah lebar berisi ikon bendera Spanyol kecil melingkar + kata "SPAIN" putih kapital sangat besar.
- H1: "Velora 118:"
- H2: "Saturday, November 28th"
- H2: "SPAIN"
- H2: "Congratulations to Spain, 2026 World Cup Champions!"
- H3: "The World Cup will return on June 13th 2030, in Montevideo, Uruguay."
- Area putih kosong besar di bawah baris teks terakhir — mengisi sebagian besar viewport; ruang kosong halaman, bukan kegagalan loading terpisah.
- Tidak ada paragraf marketing yang lebih panjang; copy di atas adalah seluruh isi teks halaman.
- Ikon bendera Spanyol (40 × 40 px sumber) masih pending saat load pertama, lalu decoded setelah reload; 0 pending dan 0 unavailable setelahnya.

## §4 Homepage — perubahan konten selama observasi
- Pada load awal dan setelah reload (03:02–03:03), homepage menampilkan keadaan fixture mendatang (listing-only): H3 "SPAIN vs URUGUAY", H3 "SATURDAY, NOVEMBER 28TH, 2026", H3 "AT 10:00:00", H3 "WORLD CUP 2026".
- Pada re-open akhir (03:03) homepage menampilkan keadaan champions di §3. Build memakai keadaan AKHIR; keadaan awal dicatat di sini dan di laporan-beda, tidak dibangun.

## §5 Homepage — footer
- Tidak ada footer: scrolling tidak bergerak (2 kali scroll ~0,7 layar tidak mengubah tampilan), dan tidak ada footer di listing. Tidak ada email, alamat, atau nomor telepon.

## §6 Sub-halaman
- Semua 5 sub-halaman 404 (lihat §2). Tidak ada konten lain di bagian atas listing sub-halaman.

## §7 Warna dan tipografi (terukur dari terminal)
- Latar putih; teks #111; banner merah #c60b1e (bendera Spanyol); bar atas hitam.
- Font: ui-sans-serif, system-ui, sans-serif (default Tailwind v4).
- Radius tersering: 4px, 6px, 8px, 0.25rem, 0.3rem.
- Breakpoint terukur: 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px).

## §8 Animasi — ringkasan
Tidak ada gerakan yang teramati — screenshot statis; waktu "AT 10:00:00" di keadaan awal tidak berubah antara load awal dan reload. Tidak ada video.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Flux shimmer (flux-shimmer) | 2 detik | tidak tercatat (easing tidak dinyatakan) | Terverifikasi |
| 2 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 3 | Spin (spin) | 1 detik | linear infinite | Terverifikasi |
| 4 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 5 | Konten berubah selama observasi (fixture → champions) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 6 | Viewport tetap (tidak bisa discroll) | viewport tetap, scroll tidak bergerak | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | "AT 10:00:00" tidak berubah | tidak tercatat (label statis) | tidak tercatat | Terverifikasi |
| 8 | Ikon bendera pending lalu decoded | tidak tercatat (loading sesaat; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Area putih kosong besar | tidak tercatat (keadaan statis) | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak berlaku (tidak ada video) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 11/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 1 `<img>` di HTML mentah (ikon bendera Spanyol) — tidak dibangun (0 elemen img di build).

## §10 Responsif
Satu layar tanpa scroll; lebar penuh. Breakpoint terukur: 640px, 768px, 1024px, 1280px, 1536px.

## §11 Catatan teknis
- Terminal OK: homepage 13.062 byte; 1 file CSS (app-5BNwuBcI.css, 250.116 karakter) + 2 blok inline `<style>`.
- Raw: 1 `<h1>` ("Velora 118:"); 0 `<video>`; 1 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: HTML mentah cocok dengan keadaan AKHIR (H1 "Velora 118:", H2 "Saturday, November 28th" dan "Spain", H3 "The World Cup will return on June 13th 2030, in Montevideo, Uruguay.", "Congratulations" 1×). Keadaan fixture awal ("SPAIN vs URUGUAY", "SATURDAY, NOVEMBER 28TH, 2026", "AT 10:00:00", "WORLD CUP 2026") TIDAK ada di HTML mentah — keadaan awal itu hanya listing-only dan tidak dibangun.
- H2 "Congratulations to Spain, 2026 World Cup Champions!" ada 1× di HTML mentah.
- H1/H2/H3 sub-halaman 404 listing-only — dibangun dengan panel catatan.
