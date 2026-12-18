# Laporan Beda — Kopi Senja East (gabungan No. 962)

PARTIAL — grup cookie #36. Perbandingan antara situs asli (laporan inspeksi batch 153) dan build replika di `index.html`. Observasi di-STOP di modal cookie; build didraft dari yang tertangkap saja.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement bar Black Friday | "Join our community! Get an exclusive 10% discount on your first purchase \| Black Friday offer is available exclusively online" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Nav | "Kopi Senja East", "SHOP ONLINE", "BRANDS", "PROJECTS", "SERVICES", "NETWORK", "JOURNAL", "STORES", "PROFESSIONAL", "SHOP BLACK FRIDAY" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | Area gambar besar; headline besar sangat blur dan tidak terbaca di screenshot; tidak ada gerak teramati | Dibangun sebagai area gambar placeholder [GAMBAR] tanpa teks headline + §11 | Tidak — §8A r2 BELUM |
| 4 | Homepage | Modal cookie Cookiebot | Muncul antara screenshot pertama dan kedua dalam satu load; teks "This website uses cookies" + tombol "Customize >" dan "Allow all" | TIDAK dibangun — teks §12 saja + §11 | Tidak — §8A r1 BELUM |
| 5 | Homepage | Redirect /it → /en-sa | Alamat yang diminta /it me-redirect ke /en-sa (Inggris, Arab Saudi) | Dicatat di §11 spec/prompt; build memakai konten /en-sa yang teramati | Tidak |
| 6 | Homepage | Footer / privacy | Tidak teramati (tersembunyi di balik modal) | TIDAK dibangun + §11 | Tidak — tertunda |
| 7 | — | Halaman kedua | Tidak teramati (observasi di-STOP di modal) | Tidak ada view kedua yang dibangun + §11 | Tidak — tertunda |
| 8 | — | Scroll / hover | Tidak dilakukan (observasi di-STOP di modal) | Tidak ada perilaku scroll/hover yang dibangun dari observasi + §11 | Tidak — tertunda |

## Yang tidak bisa direplika (dan kenapa)

- Modal cookie (§8A r1, BELUM): dialog Cookiebot by Usercentrics menutupi tengah halaman — teks §12 saja, TIDAK dibangun (aturan keras cookie). `fade-in` + `transition: opacity .6s` di terminal adalah PhotoSwipe, bukan dialog Cookiebot — tidak dipetakan; durasi tetap "tidak tercatat".
- Hero (§8A r2, BELUM): headline sangat blur dan tidak terbaca — TIDAK dikutip, TIDAK dibangun sebagai teks; hero dibangun sebagai area gambar placeholder. Tidak ada `blur`/`filter:` di terminal untuk hero — blur screenshot tidak punya padanan terukur.
- Footer / tautan privacy: tersembunyi di balik modal — tidak teramati, tidak dibangun.
- Scroll, hover, halaman kedua, reload: tertunda karena observasi di-STOP di modal (§11).
- Nama font: nilai variabel `--font-primary` / `--font-secondary` tidak ditemukan di CSS terminal — tidak dilaporkan, tidak dikarang.
- Stand-in: TIDAK ADA — tidak ada nilai simulasi yang dipakai di build; §8A 0/2, semua durasi "tidak tercatat".
- Hero tidak render tajam di kedua capture dan 0 gambar ter-decode saat load (§11).
