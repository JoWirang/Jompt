# Spesifikasi — Kopi Senja Prime (batch 233, #1162)

Situs: https://kopisenjaprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## §1 Ringkasan
- Situs TIDAK PERNAH dimuat di kedua environment browser — Chrome berhenti di halaman privacy-error ("Your connection is not private", menyebut "kopisenjaprime.example") di semua upaya: 3 tab + 1 reload di Environment 1, 1 tab baru di Environment 2, hasil identik.
- Yang terlihat hanya halaman privacy-error Chrome: segitiga peringatan merah, heading "Your connection is not private" (H1 milik browser — BUKAN H1 situs), peringatan singkat yang menyebut kopisenjaprime.example, tombol "Advanced" / "Reload", tautan "Learn more about this warning". Tidak ada yang diklik, tidak ada yang ditutup.
- TIDAK ADA konten situs yang teramati sama sekali: tidak ada branding Kopi Senja Prime, navigasi, hero, salinan, heading situs, produk, harga, testimoni, detail footer, video, atau iframe.
- URL akhir yang ditampilkan: chrome-error://chromewebdata/; judul tab "Privacy error". Tidak ada redirect ke situs.
- /pricing, /about, /blog, /contact, /careers: tidak dibuka dan tidak diamati — navigasi URL langsung ditolak runtime browser karena halaman masuk tidak pernah berhasil dibuka.
- Halaman error statis di screenshot; scroll tidak mengubah tampilan; Home melaporkan "the page did not navigate".
- Kandidat wholesale-replacement — ganti seluruh build bila observasi live berhasil di kemudian hari.

## §2 Struktur halaman
- `index.html` — halaman privacy-error Chrome (H1 browser "Your connection is not private" + peringatan + "Learn more about this warning" + "Advanced" / "Reload" + panel catatan).
- `pricing.html` — halaman error yang sama + panel catatan (sub-halaman tidak pernah dibuka).
- `about.html` — halaman error yang sama + panel catatan.
- `blog.html` — halaman error yang sama + panel catatan.
- `contact.html` — halaman error yang sama + panel catatan.
- `careers.html` — halaman error yang sama + panel catatan.
- `style.css` — gaya (putih, segitiga peringatan merah).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Hanya halaman privacy-error Chrome: segitiga peringatan merah + H1 browser "Your connection is not private" SEEN + peringatan singkat menyebut kopisenjaprime.example + "Advanced" / "Reload" + "Learn more about this warning".
- H1 situs TIDAK teramati (tidak ada). Tidak ada branding, navigasi, hero, salinan, produk, harga, testimoni, atau kontak.
- Listing halaman melaporkan 0 gambar HTML terdekod, 0 pending, 0 tidak tersedia. Tidak ada jumlah video/iframe situs yang dapat diperoleh karena situs tidak dimuat.
- Varian setelah reload: identik — halaman privacy-error, judul, dan teks yang sama.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: TIDAK PERNAH dibuka — tidak ada H1, salinan atas, atau fakta kunci yang dapat dicatat untuk kelima halaman. Bukan 404, bukan konten nyata.
- Tab title semua halaman (yang teramati): "Privacy error".

## §5 Media dan animasi — ringkasan
- Video: tidak dapat diperoleh (situs tidak dimuat); mentah tidak terdownload (terminal diblokir). Iframe: tidak dapat diperoleh; mentah tidak terdownload.
- Animasi: tidak ada yang teramati di situs; halaman error statis di screenshot.
- Loader: situs tidak pernah termuat — tidak ada elemen loader yang dapat diverifikasi.
- Home ditekan satu kali: "the page did not navigate", tampilan tidak berubah.

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Warna/tipografi build mengikuti halaman error Chrome yang teramati (putih, segitiga peringatan merah).
- `prefers-reduced-motion`: BELUM TERAMATI (terminal diblokir).

## §7 Animasi — ringkasan
- Situs tidak pernah termuat — tidak ada keyframes, durasi, easing, atau transisi yang dapat dicatat. Semua sel §8A BELUM TERAMATI.
- Halaman error yang teramati statis (tidak ada gerakan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi loader (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 2 | Transisi (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 3 | @kopisenjaprime di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 4 | Elemen loader di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | `<video>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | `<iframe>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | `<img>` di HTML mentah (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 8 | Header position (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | prefers-reduced-motion di CSS (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Gerakan lain teramati (situs tidak pernah termuat) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=0, B=10, X=0. Filled: 0/20.

## §9 Media
- Video: tidak dapat diperoleh; mentah tidak terdownload. Iframe: tidak dapat diperoleh; mentah tidak terdownload. Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada yang teramati — situs tidak pernah dimuat.

## §11 Harga
- Tidak ada yang teramati — situs tidak pernah dimuat.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage TIDAK TERDOWNLOAD — curl gagal dua kali (000, 0 byte, kesalahan koneksi/SSL, konsisten dengan privacy error di browser). TIDAK ADA bypass yang dicoba.
- **Raw vs browser — video/iframe:** tidak dapat dibandingkan — situs tidak dimuat di kedua environment.
- **Tab title:** semua halaman yang teramati "Privacy error".
- **Redirect:** tidak ada redirect ke situs yang teramati; browser tidak pernah meninggalkan halaman error.
- **§8A counts:** V=0, B=10, X=0. Filled: 0/20.
- **Kandidat wholesale-replacement:** ganti seluruh build bila observasi live berhasil di kemudian hari.
