# Laporan Beda — Baseline Studio Plus (gabungan No. 410)

Perbandingan antara situs asli (laporan observasi ulang batch 42 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar loading | Layar hitam "Loading Baseline Studio Plus" + angka progres "34" (muat pertama) dan "8" (reload) | Sama: overlay hitam "Loading Baseline Studio Plus" + "34" (snapshot muat pertama), dihapus saat halaman selesai dimuat (tanpa animasi progres berdurasi) | Tidak — lihat "Yang tidak bisa direplika" |
| 2 | Homepage | Header / nav | Logo "Baseline Studio Plus", "Solutions", "Industries", "Cases", "About Us", "Book a call"; hover "Book a call"/"Solutions" tidak dapat diverifikasi (screenshot hero tidak tersedia) | Sama, verbatim; tanpa efek hover yang dikarang | Tidak |
| 3 | Homepage | Hero | TIDAK tertangkap screenshot observasi ulang ("Image inspection unavailable"); H1 terminal: "Your Company's Storytelling Department" (desktop); subjudul terminal: "Win more deals, faster, with a dedicated team that brings strategy, storytelling and design to everything you present…" | Hero memakai H1 desktop + subjudul terminal, dengan catatan §11/§12 bahwa hero tidak tertangkap screenshot; H1 mobile ("Strategy and design for everything you pitch") tidak dibangun | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | What working with Deck Docs is like | "What working with Deck Docs is like", "We embed strategists onto your team", contoh deck di tengah + grafik di kanan: "The Liquidity Gap in Freight: Why 220,000 Carriers Remain Underserved", "Key Callout Options", "Bankable carriers", "Underserved carriers", "Key Market Indicators", "$ in B"; angka sumbu grafik tidak terbaca jelas | Sama, verbatim; deck contoh sebagai blok placeholder krem/putih dengan grafik donat + batang netral; tanpa angka sumbu yang dikarang | Tidak — lihat "Yang tidak bisa direplika" |
| 5 | Homepage | Section di bawah | TIDAK terlihat di screenshot (termasuk "OUR SERVICES" menurut terminal) | TIDAK dibangun (hanya §12) | Tidak — tidak teramati, tidak dikarang |
| 6 | Homepage | Footer | TIDAK terlihat di screenshot (teks terminal "Ready to tell a better story?" hanya §12) | TIDAK dibangun (hanya §12) | Tidak — tidak teramati, tidak dikarang |
| 7 | Homepage | Cookie banner | TIDAK ada banner cookie yang terlihat di screenshot mana pun | TIDAK dibangun | Tidak |
| 8 | Homepage | Scroll | Satu langkah scroll tidak mengubah tangkapan (scroll-jacking); efek gerak antar-section tidak tertangkap | Scroll build normal (scroll-jacking TIDAK direplika) | Tidak — lihat "Yang tidak bisa direplika" |
| 9 | Cases | Judul + subjudul | "Cases", "See some of our work", "When capital is at stake, materials become part of the decision itself. Beyond presentation design, we bring structure to complex information." | Sama, verbatim | Tidak |
| 10 | Cases | Highlighted projects | "Highlighted projects": Solvento — FinTech; Atlas Park — $200M — Fund; Clicks — $30M — Consumer Hardware; The Grid — Web3 | Sama, verbatim | Tidak |
| 11 | Cases | Daftar Cases | "Cases", "Search company...", "Filter", "Sort by:", "Featured"; kartu kasus pertama hanya bidang biru, teks tidak terlihat | Sama, verbatim; kartu pertama sebagai bidang biru kosong tanpa teks yang dikarang | Tidak |
| 12 | Cases | Footer | TIDAK terlihat di screenshot | TIDAK dibangun (hanya §12) | Tidak — tidak teramati, tidak dikarang |

## Yang tidak bisa direplika (dan kenapa)

- Hero homepage: screenshot bagian atas homepage TIDAK tersedia di browser observasi ulang, sehingga headline + teks hero tidak dikutip di laporan. Build memakai H1 desktop "Your Company's Storytelling Department" + subjudul dari HTML situs (inspeksi terminal) dengan catatan §11/§12 — ini teks situs yang terverifikasi dari HTML, bukan karangan, tetapi BUKAN kutipan screenshot.
- Layar loading: indikator loading (progress), bukan animasi. Build menampilkan overlay "Loading Baseline Studio Plus" + "34" (snapshot muat pertama; "8" adalah snapshot reload) lalu menghapusnya saat halaman selesai dimuat, tanpa animasi progres berdurasi; §8A #1 tetap "tidak tercatat". Nilai terminal 650ms (loader JS) + keluar 220ms hanya tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only, TIDAK dipetakan ke §8A.
- Scroll-jacking: satu langkah scroll tidak mengubah tangkapan di situs asli, tetapi efek gerak antar-section tidak tertangkap — tidak ada yang bisa direplika sebagai gerakan; build memakai scroll normal; §8A #2 tetap "tidak tercatat".
- Hover "Book a call"/"Solutions": tidak dapat diverifikasi karena screenshot hero tidak tersedia — build tanpa efek hover yang dikarang; §8A #3 tetap "tidak tercatat". Nilai terminal nav 400ms / call 144ms hanya tercatat di section INSPEKSI TERMINAL sebagai nilai terminal-only, TIDAK dipetakan ke §8A.
- Deck contoh: grafik donat + batang asli tidak bisa dipakai di file mandiri — build memakai bentuk netral krem/putih; angka-angka sumbu grafik tidak dikutip karena tidak terbaca jelas di screenshot.
- Section di bawah "What working with Deck Docs is like" (termasuk "OUR SERVICES" + 3 layanan menurut terminal) tidak dibangun: tidak terlihat di screenshot observasi ulang.
- Footer tidak dibangun: tidak terlihat di screenshot — teks footer terminal ("Ready to tell a better story?" / "Better story") hanya §12.
- Judul/section laporan observasi pertama yang salah TIDAK dibangun: "The Partner Behind the Decks That Raise", "What We Do", "What Clients Say", "Selected Work", "Insights", "Deep expertise", testimoni Solvento, dan frasa "Raised $200M" — semuanya 0× di homepage HTML menurut inspeksi terminal.
- Tidak ada banner cookie yang terlihat di situs ini — tidak dibangun.
