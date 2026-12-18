# Laporan Beda — Fieldnote Guild Group (gabungan No. 575)

Perbandingan antara situs asli (laporan inspeksi batch 75) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero smoke art | Awan biru/ungu + dot melayang pelan, posisi dot berbeda antar screenshot | Artwork diganti placeholder berlabel "[Gambar] Smoke art biru/ungu dengan dot melayang" yang statis | Tidak — durasi "tidak tercatat" (§8A Terverifikasi); gerak dot dari canvas tanpa durasi terukur |
| 2 | Homepage | Scroll-spy | Item sidebar highlight hijau-limau saat section masuk view (Intro → The Challenge → About Us) | Highlight mengikuti scroll (JS), transisi warna link 0,15 detik, ease-in-out | Tidak — sesuai §8A |
| 3 | Homepage | Hover "The Challenge" di sidebar | Item jadi hijau-limau (ganti warna) | Hover state: item menjadi hijau-limau saat di-hover; tanpa durasi | Tidak — ganti warna (§8A BELUM TERAMATI), tanpa durasi |
| 4 | Homepage | Scroll — section muncul | Section muncul saat masuk view | Section fade-in saat masuk view, 0,6 detik, cubic-bezier(.4,0,.2,1), translate 40px (semua memakai varian fade-in-up) | Tidak — sesuai §8A; varian arah per section tidak diverifikasi satu per satu (lihat §11) |
| 5 | Homepage | H1 | "Accelerating clean energy breakthroughs through policy reform." ("policy reform." in purple) | Dibangun apa adanya; "policy reform." berwarna ungu | Tidak |
| 6 | Homepage | Intro / The Challenge / About Us / Our Mission / What We Do | Paragraf verbatim termasuk "valleys of death", "$300 billion", "more than 50% of the emissions reductions" | Dibangun apa adanya; kelanjutan kalimat yang terpotong tidak dibangun | Tidak — teks terpotong tidak dilengkapi (§12) |
| 7 | Homepage | Sidebar | Logo "Innovation Fieldnote Guild Group", tautan Intro / The Challenge / About Us / Connect | Dibangun apa adanya sebagai sidebar kiri tetap | Tidak |
| 8 | Homepage | Connect footer + form | "Want to learn more about Innovation Fieldnote Guild Group? Fill out this form and we'll be in touch." / "CONNECT"; label form tidak legible | Dibangun apa adanya; kolom form homepage tampil tanpa label terlihat; tombol "CONNECT" statis | Tidak — label form homepage tidak teramati (§12) |
| 9 | Homepage | Footer | "A vehicle of cleanecon" (terpotong) / "© 2025 Innovation Fieldnote Guild Group" / "Privacy Policy" | Dibangun apa adanya; "A vehicle of cleanecon" tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 10 | Privacy Policy | Halaman kedua | H1 "Privacy Policy"; section "Who we are" ("Our website address is: https://fieldnoteguildgroup.example"), "Comments", "Media", "Cookies", "Embedded content from other websites", "Who we share your data with", "How long we retain your data", "What rights you have over your data", "Where your data is sent"; label form Name/Email/Organization | Dibangun sebagai view kedua (klik "Privacy Policy"); label form Name/Email/Organization dipakai di view ini | Tidak — dibangun sebagai view kedua |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero smoke art: Terverifikasi tapi durasi "tidak tercatat" — gerak dot berasal dari canvas FinisherHeader tanpa durasi terukur; animasi zoom 8 detik dari CSS menempel pada gambar section three-block, BUKAN hero, jadi tidak dipakai; build memakai placeholder statis berlabel.
- Scroll fade-in: varian arah (up/down/left/right) per section tidak diverifikasi satu per satu di observasi; build memakai varian fade-in-up yang sama untuk semua section.
- Label form Connect di homepage: tidak legible di screenshot; tidak dikutip dan tidak dibangun sebagai label di homepage (label Name/Email/Organization hanya dipakai di view Privacy Policy, tempat label itu legible).
- Footer "A vehicle of cleanecon": terpotong di screenshot; dikutip apa adanya, tidak dilengkapi.
- Kelanjutan kalimat "especially in capital-intensive sectors like electricity and […]": terpotong di view; tidak dilengkapi dan tidak dibangun.
- Nama di daftar "Fieldnote Guild Group" vs judul/logo situs sendiri "Innovation Fieldnote Guild Group": dicatat dua arah di §11; build memakai nama situs sendiri untuk logo/sidebar.
- Tidak ada video yang main; tidak ada form yang diisi.
