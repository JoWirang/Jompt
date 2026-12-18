# Laporan Beda — Studio Vesper 10 (gabungan No. 419)

Perbandingan antara situs asli (laporan inspeksi batch 44 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Studio Vesper 10" di kiri; "mijn projecten" / "over mij" di tengah; "Let's Connect" di kanan | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | "FREELANCE" / "MARKETING" / "PARTNER" [terpotong]; H1 "Ik ben de strategische kracht achter jouw merk."; paragraf pengantar verbatim; foto potret | Sama, verbatim ("PARTNER" tidak dilengkapi); foto diganti kotak placeholder netral | Tidak |
| 3 | Homepage | Logo klien | "Dyade" / "Channel Affairs" / "Rebel Cactus" / "Gro-up" / "Kids Foundation" (logo berulang, bergerak horizontal) | Sama, verbatim; bergerak horizontal loop 30000ms linear infinite (nilai CSS terminal) | Tidak |
| 4 | Homepage | Proyek | "WERK VAN DE STAPEL."; empat kartu: Dyade / Manager Marketing, Rebel Cactus / Marketingconsultant, Channel Affairs / Marketing & Sales Specialist, gro-up / Manager Marketing & Communicatie; masing-masing "Lees meer" | Sama, verbatim; "Lees meer" data-dead | Tidak |
| 5 | Homepage | Testimoni | "Vol lof."; kutipan pertama "Ik ervaar Studio Vesper 10 als een echte verbinder die heel goed begrijpt wat er moet gebeuren en dat dan ook voor elkaar krijgt."; nama pemberi testimoni [terpotong] | Sama, verbatim; nama pemberi testimoni ditulis "[terpotong]" sesuai laporan | Tidak |
| 6 | Homepage | Mijn kleurrijke verhalen | "Mijn kleurrijke verhalen."; paragraf "Marketing zit in mijn DNA..." verbatim; dua paragraf Amsterdam/Amstelveen [terpotong] | Sama, verbatim; paragraf yang terpotong tidak dilengkapi | Tidak |
| 7 | Homepage | Pita SAMENWERKEN | "SAMENWERKEN SAMENWERKEN" (berulang, bergerak horizontal) | Sama, verbatim; bergerak horizontal loop 30000ms linear infinite (nilai CSS terminal) | Tidak |
| 8 | Homepage | Kontak + formulir | "Klaar om je merk te laten groeien?" / "Neem contact op en laten we samen aan de slag gaan."; kolom "Hoi Studio Vesper 10..." / "Je naam" / "Je e-mailadres" / "Verstuur" | Sama, verbatim; formulir data-dead (tidak mengirim) | Tidak |
| 9 | Homepage | Footer | "Naar" / "hello@studiovesper10.example" / "Studio Vesper 10" / "Nederlands" / "English" / "Site by" / "studio honing" | Sama, verbatim | Tidak |
| 10 | Homepage | Load | Layar pemuatan krem + bentuk bunga sebelum konten muncul | Layar krem + bunga CSS; animasi bunga 1500ms, loader memudar 600ms (nilai CSS terminal); §8A #1 tetap BELUM TERAMATI (indikator loading) | Tidak — lihat "Yang tidak bisa direplika" |
| 11 | Homepage | Hover "over mij" | Garis bawah muncul (observasi: instan, tanpa gerakan terukur) | Garis bawah muncul instan tanpa transisi, sesuai observasi; kandidat CSS 400ms hanya di section INSPEKSI TERMINAL, tidak di §8A #3 | Tidak |
| 12 | Homepage | Klik "over mij" | Gulir halus ke "Mijn kleurrijke verhalen." (jangkar, bukan halaman baru) | Jangkar ke bagian yang sama di file ini (gulir halus, tanpa durasi yang diklaim) | Tidak |
| 13 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar pemuatan krem + bunga (§8A #1): layar pemuatan adalah indikator loading, bukan animasi — Status tetap BELUM TERAMATI dan durasi tetap "tidak tercatat" di §8A, meskipun CSS situs mengukur animasi loader bunga 1500ms (delay 1000ms) + loader memudar 600ms. Build memakai kedua nilai terukur itu untuk tampilan loader, dan keduanya dicatat sebagai kandidat di section INSPEKSI TERMINAL.
- Hover "over mij": observasi menyebut garis bawah muncul instan; CSS situs mengukur `transition: width .4s ease` = 400ms. Build mengikuti observasi (instan, tanpa transisi); 400ms hanya tercatat sebagai kandidat di section INSPEKSI TERMINAL, tidak dimasukkan ke §8A #3.
- Klik "over mij": gulir halus jangkar tanpa durasi terukur di CSS — build memakai gulir halus tanpa durasi yang diklaim; §8A #4 tetap "tidak tercatat".
- Foto potret hero dan foto bagian "Mijn kleurrijke verhalen." diganti kotak placeholder netral (tidak ada gambar).
- Testimoni selain kutipan pertama, kelanjutan paragraf Amsterdam/Amstelveen, dan isi detail tiap proyek di balik "Lees meer" (tidak dibuka) tidak teramati — §12.
- Animasi lain yang terukur di CSS tetapi tidak dicatat laporan (hero entrance `slide-up` 700–1400ms, reveal gambar 900ms + `scale-in-down` 1500ms, text-reveal 2000ms) dicatat di section INSPEKSI TERMINAL, bukan di §8A.
