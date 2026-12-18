# Prompt Final — Kopi Senja Prime (batch 233, #1162)

Situs: https://kopisenjaprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR).

## Ringkasan
- Situs TIDAK PERNAH dimuat di kedua environment browser — Chrome hanya menampilkan halaman privacy-error ("Your connection is not private"), 3 tab + 1 reload di Environment 1 + 1 tab baru di Environment 2, hasil identik.
- Keenam halaman build hanya mereplikasi halaman privacy-error Chrome yang terlihat: segitiga peringatan merah + heading "Your connection is not private" (H1 browser, BUKAN H1 situs) + peringatan + "Learn more about this warning" + "Advanced" / "Reload", tab title "Privacy error".
- Kelima sub-halaman TIDAK PERNAH dibuka — bukan 404, bukan konten nyata; masing-masing dibangun dengan halaman error yang sama + panel catatan.
- Kandidat wholesale-replacement: ganti seluruh build bila observasi live berhasil di kemudian hari.

## Struktur halaman
- `index.html` — halaman privacy-error Chrome + panel catatan.
- `pricing.html` — halaman error yang sama + panel catatan.
- `about.html` — halaman error yang sama + panel catatan.
- `blog.html` — halaman error yang sama + panel catatan.
- `contact.html` — halaman error yang sama + panel catatan.
- `careers.html` — halaman error yang sama + panel catatan.
- `style.css` — gaya (putih, segitiga peringatan merah).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Hanya halaman privacy-error Chrome; H1 browser "Your connection is not private" SEEN; peringatan menyebut kopisenjaprime.example; "Advanced" / "Reload"; "Learn more about this warning". TIDAK ADA konten situs.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: tidak pernah dibuka — dibangun dengan halaman error yang sama + panel catatan. Tab title "Privacy error".

## Media dan animasi — ringkasan
- Video/iframe: tidak dapat diperoleh (situs tidak dimuat). Animasi: halaman error statis; tidak ada gerakan.

## Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kopisenjaprime.example — dicek terminal 29 Nov 2026, homepage TIDAK TERDOWNLOAD (curl gagal dua kali — 000, 0 byte, kesalahan koneksi/SSL).
- Font: BELUM TERAMATI — terminal diblokir.
- Warna token: BELUM TERAMATI — terminal diblokir.
- Durasi & easing: BELUM TERAMATI — terminal diblokir.
- Yang BELUM TERAMATI: semua nilai CSS — curl gagal (konsisten dengan privacy error di browser); TIDAK ADA bypass yang dicoba.
