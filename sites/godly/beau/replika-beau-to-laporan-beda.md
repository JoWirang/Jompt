# Laporan Beda — VergeCloud Two (gabungan No. 383)

Perbandingan antara situs asli (laporan inspeksi batch 37 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "VergeCloud Two", "Home", "Pricing", tombol pil hitam "Request Demo" | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | "Make Every Client Document a Data Asset" + paragraf + panel demo besar di latar pink lembut | Sama, verbatim | Tidak |
| 3 | Homepage | Panel demo | Bersiklus otomatis: "Upload a Document" / "Waiting for file..." → pemilih file ("Select invoice to Upload", "Downloads", "F-2025-0172.pdf" terpilih) → "Analyzing Invoice..." dengan spinner biru → kembali; demo rekaman, bukan upload live; durasi loop dan per-state tidak tercatat | Sama, verbatim, bersiklus otomatis via JS; tiap keadaan tampil 4 detik, spinner 1 detik per putaran — KEDUA nilai itu SIMULASI netral yang diungkap di §11 spec; §8A tetap "tidak tercatat" | Tidak — durasi asli hidup di data IX2 situs dan tidak terukur |
| 4 | Homepage | Spinner demo | Spinner biru kecil di samping "Analyzing..." / "Analyzing Invoice..." — indikator loading di dalam demo | Spinner biru (lingkaran berputar) tampil di keadaan "Analyzing Invoice..." | Tidak — spinner adalah bagian dari keadaan demo yang terverifikasi; durasinya simulasi (1 detik/putaran), bukan nilai terukur |
| 5 | Homepage | Hover nav | Hover Home/Pricing/Request Demo 2×: tidak ada perubahan terlihat | Tidak ada efek hover di build | Tidak |
| 6 | Homepage | Kartu fitur | "Reduce cycles by 75%", "Smart verification for online forms", "No More Forms!", dst. verbatim | Sama, verbatim | Tidak |
| 7 | Homepage | Cara kerja | "Here's how VergeCloud Two works", "It's as easy as pie", Step 1–3 verbatim | Sama, verbatim | Tidak |
| 8 | Homepage | Grid manfaat | 10 kartu, termasuk "Reduce cycles by 75%" (kemunculan kedua) | Sama, verbatim, termasuk duplikasi "Reduce cycles by 75%" apa adanya | Tidak |
| 9 | Homepage | Pricing | "VergeCloud Two quickly pays for itself.", "Basic" "from $289/month", "Enterprise" "custom pricing", masing-masing "Get in touch" | Sama, verbatim, sebagai bagian "#pricing" | Tidak |
| 10 | Homepage | Klik Pricing | Melompat instan ke anchor #pricing (bukan halaman terpisah) | Klik "Pricing" melompat instan ke bagian pricing (anchor, tanpa smooth scroll) | Tidak |
| 11 | Homepage | Penutup + footer | Bagian hitam "Automate your" / "client-facing workflows" + "Request demo"; footer "Home", "Pricing", "+1 302 212 0010", "hello@vergecloudtwo.example", "2261 Market Street #4410 San Francisco, CA 94114" | Sama, verbatim | Tidak |
| 12 | Homepage | Scroll | Bagian muncul saat di-scroll; tidak ada gerakan terukur; keadaan awal reveal `translate3d(0, 24px, 0)` terkonfirmasi di 6 atribut `style=` inline, durasi reveal tidak ada di CSS | Bagian statis saat scroll, tanpa reveal | Tidak — durasi reveal tidak terukur, jadi tidak ada gerakan yang direplika |
| 13 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |
| 14 | Semua | Gambar/logo | Logo dan gambar hero dilaporkan gagal dimuat di beberapa screenshot belakangan | Logo berupa teks "VergeCloud Two"; tanpa gambar | Tidak — gambar asli tidak bisa dipakai di file mandiri |

## Yang tidak bisa direplika (dan kenapa)

- Durasi siklus demo (loop penuh dan per-state) tidak terukur — hidup di data IX2 `webflow.js`, bukan di CSS; build memakai simulasi netral 4 detik per keadaan yang diungkap di §11 spec dan di atas.
- Spinner lightbox 0.8s di CSS hanya milik `.w-lightbox-spinner`, bukan spinner demo — tidak dipakai; spinner build berputar 1 detik per putaran sebagai nilai simulasi.
- Transisi hover nav 200 ms (`.navbar-link`, opacity) hanya tercatat di section INSPEKSI TERMINAL — observasi mencatat tidak ada perubahan terlihat pada hover, jadi tidak dimasukkan ke §8A dan tidak ada efek hover di build.
- Keadaan awal scroll-reveal `translate3d(0, 24px, 0)` terkonfirmasi di 6 atribut `style=` inline, tetapi durasi reveal-nya tidak ada di CSS — build statis saat scroll.
- Tab demo "Upload" / "Analyze" / "Verification" adalah bagian dari demo otomatis, tidak diklik selama observasi — di build tab-tab itu tampil sebagai label keadaan demo, bukan kontrol yang berfungsi.
- "Request Demo", "Request demo", dan "Get in touch" tidak berfungsi di build (data-dead); tidak ada formulir yang dibangun.
