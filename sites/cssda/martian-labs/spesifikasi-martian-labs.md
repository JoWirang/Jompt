# Spesifikasi — Vespera North (batch 228, #1140)

Situs: https://vesperanorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## §1 Ringkasan
- Situs TIDAK PERNAH termuat di kedua environment browser: browser hanya menampilkan halaman privacy-error ("Your connection is not private") — 3 tab + reload di environment 1, terulang di environment 2, hasilnya identik. Peringatan sertifikat/privacy TIDAK dilewati (tidak diklik "Advanced"), sesuai aturan tugas.
- TIDAK ADA konten situs yang teramati: layout, logo, navigasi, H1 situs, sub-copy, tombol, harga, testimoni, detail kontak — semuanya tidak tercatat.
- Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) TIDAK PERNAH dibuka — percobaan membukanya dihentikan sebelum navigasi karena homepage tidak pernah termuat (runtime menolak navigasi: entry link belum pernah terbuka).
- Keenam halaman build hanya mereplikasi halaman privacy-error browser yang terlihat (heading "Your connection is not private" + teks peringatan + tautan "Learn more about this warning" + tombol "Advanced"/"Reload", tab title "Privacy error").
- Kandidat wholesale-replacement: ganti seluruh build bila observasi live berhasil di kemudian hari.
- Video/iframe mentah: tidak tercatat (tidak ada HTML mentah yang bisa diambil).

## §2 Struktur halaman
- `index.html`, `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — semuanya halaman privacy-error browser yang sama (panel + catatan per halaman).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Hanya halaman privacy-error browser yang terlihat: segitiga peringatan merah, heading "Your connection is not private", teks peringatan "Attackers might be trying to steal your information from vesperanorth.example (for example, passwords, messages or credit cards).", tautan "Learn more about this warning", tombol "Advanced" dan "Reload", di halaman putih polos.
- TIDAK ADA layout, logo, navigasi, H1 situs, sub-copy, tombol, harga, testimoni, atau detail kontak yang terlihat.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dibuka — tidak ada top yang terlihat, tidak ada 404, tidak ada konten sub-halaman yang sebenarnya. Penyebab yang sama (TLS/privacy) kemungkinan berlaku, tetapi TIDAK teramati langsung untuk sub-halaman.

## §5 Media dan animasi — ringkasan
- Video: tidak tercatat (situs tidak pernah termuat). Iframe: tidak tercatat. Gambar mentah: tidak tercatat.
- Animasi terukur (terminal): TIDAK ADA — terminal diblokir (curl gagal, 0 byte).
- Gerakan teramati (browser): TIDAK ADA gerakan — hanya halaman error statis.

## §6 Warna dan tipografi (terukur dari terminal)
- TIDAK TERUKUR — terminal diblokir; tidak ada CSS yang bisa diambil.
- Warna halaman error yang terlihat: latar putih; teks hitam/abu-abu; segitiga peringatan merah; tautan biru.

## §7 Animasi — ringkasan
- Keyframes: tidak tercatat (situs tidak pernah termuat).
- Transisi: tidak tercatat.
- Loader: tidak tercatat.
- Header: tidak tercatat.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi loader (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Transisi (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 3 | @keyframes di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Elemen loader di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | `<video>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | `<iframe>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | `<img>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Header position (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | prefers-reduced-motion di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Gerakan lain teramati (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=0, B=10, X=0. Filled: 0/20.

## §9 Media
- Video: tidak tercatat (situs tidak pernah termuat). Iframe: tidak tercatat. Gambar mentah: tidak tercatat.

## §10 Testimoni
- TIDAK ADA testimoni yang teramati — situs tidak pernah termuat.

## §11 Harga
- TIDAK ADA harga yang teramati — situs tidak pernah termuat.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl homepage gagal (HTTP 000, 0 byte) di percobaan pertama dan retry — tidak ada HTML mentah, tidak ada CSS, tidak ada nilai terukur. BELUM TERAMATI, tanpa bypass.
- **Privacy error:** "Your connection is not private" di kedua environment; tidak ada kode error (mis. NET::ERR_...) yang ditampilkan di listing halaman.
- **Tab title:** "Privacy error" di homepage (final URL chrome-error://chromewebdata/); sub-halaman tidak pernah dibuka sehingga tab title-nya tidak terverifikasi.
- **Kandidat wholesale-replacement:** ganti seluruh build bila observasi live berhasil di kemudian hari.
- **§8A counts:** V=0, B=10, X=0. Filled: 0/20.
