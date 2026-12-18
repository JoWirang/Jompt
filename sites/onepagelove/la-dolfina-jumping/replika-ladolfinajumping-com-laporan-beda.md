# Laporan Beda — La Fieldnote Guild Digital (gabungan No. 573)

Perbandingan antara situs asli (laporan inspeksi batch 75) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loading screen | Layar navy gelap + nama di tengah + progress bar tipis mengisi kiri→kanan (~55% lalu ~60% di reload) | Tidak dibangun; halaman tampil langsung | Tidak — indikator loading (§8A BELUM TERAMATI) |
| 2 | Homepage | Entrance H1 | "DELIVERING ACCESS" tajam sementara "TO EXCEPTIONAL BLOODLINES" masih blur lalu menajam (blur-to-sharp fade) | H1 tampil statis tajam sejak awal; tidak ada animasi blur | Tidak — durasi "tidak tercatat" (§8A Terverifikasi), tidak ada durasi terukur yang bisa dipakai |
| 3 | Homepage | Badge melingkar kiri-bawah | Berputar pelan | Berputar 9 detik, linear, infinite, berlawanan jarum jam | Tidak — sesuai §8A |
| 4 | Homepage | Scroll — kata latar + fade in paragraf | Kata latar raksasa parallax + baris paragraf fade in redup→penuh baris per baris | Kata latar bergeser mengikuti posisi scroll (JS, tanpa durasi); baris paragraf berubah redup→penuh saat masuk view (tanpa transisi berdurasi) | Tidak — mekanisme scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 5 | Homepage | Hover kartu stallion/mare | Tint biru + badge melingkar "VIEW MORE" muncul di kursor (terlihat pada NUMERO UNO lalu DONTHARGOS) | Hover state: kartu mendapat tint biru dan badge "VIEW MORE" mengikuti kursor; tanpa durasi | Tidak — hover state (§8A BELUM TERAMATI), tanpa durasi |
| 6 | Homepage | Custom cursor | Dot emas kecil dalam lingkaran mengikuti mouse | Dot emas dalam lingkaran mengikuti mouse, 0,3 detik, ease-in-out | Tidak — sesuai §8A |
| 7 | Homepage | Hero | Foto diam jalan berpohon, H1 "DELIVERING ACCESS TO EXCEPTIONAL BLOODLINES", badge "WORLD CLASS GENETICS, BRED IN ARGENTINA" | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak — foto asli adalah aset gambar |
| 8 | Homepage | An Exclusive Brand + Adolfo Cambiaso | Paragraf panjang program breeding; "Adolfo Cambiaso" (script emas) | Dibangun apa adanya; potret diganti placeholder berlabel | Tidak |
| 9 | Homepage | Breeding + auction | "FIRST AUCTION LA Fieldnote Guild Digital STUD" / "2026" / "Fieldnote Guild Digital STUD" + paragraf breeding | Dibangun apa adanya; foto kuda diganti placeholder berlabel | Tidak |
| 10 | Homepage | Stallions / Mares | 7 stallion (DONTHARGOS, NUMERO UNO, CHACOON BLUE, CHACFLY, CASALLCO, DIARON, DIABLUE); 3 mare (LA Fieldnote Guild Digital CHACOON CARRI, LA Fieldnote Guild Digital BALOUNA, LA Fieldnote Guild Digital CONTHACHICA) | Dibangun apa adanya sebagai grid kartu dengan placeholder foto berlabel | Tidak — foto asli adalah aset gambar |
| 11 | Homepage | Tour & Championship | "LA Fieldnote Guild Digital TOUR & CHAMPIONSHIP" + paragraf Palermo Polo Grounds, akhir November | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak |
| 12 | Homepage | Press | EMMA CAMPILONGO & INDIA ARANA, ISABELLE STROM AT AN EQUESTRIAN COMPETITION, MYLA CAMBIASO, AMAZONA | Dibangun apa adanya; foto diganti placeholder berlabel | Tidak |
| 13 | Homepage | Equipment | "LA Fieldnote Guild Digital EQUIPMENT" / "IT COMBINES THE LATEST EUROPEAN TRENDS AND TECHNICAL MATERIALS" / "SADDLES" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Frame embed + gap putih | Frame embed tidak terlihat isinya; gap putih besar antara Press dan Equipment | Frame diganti placeholder berlabel "[Frame]"; gap putih tidak direplika | Tidak — isi frame tidak teramati, bukan video (lihat §11) |
| 15 | Homepage | Footer | Teks footer tidak tercapture | Footer hanya memuat heading "CONTACT" dari nav, tanpa teks tambahan | Tidak — teks footer tidak teramati (§12) |
| 16 | Second view | BREEDING (anchor) | Nav BREEDING = smooth-scroll URL sama ke section Breeding | Klik "BREEDING" melakukan smooth-scroll ke section Breeding | Tidak — dibangun sebagai second view |
| 17 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen navy + progress bar: indikator loading (§8A BELUM TERAMATI); tidak dibangun.
- Entrance H1 blur-to-sharp: Terverifikasi tapi durasi "tidak tercatat" — tidak ada durasi terukur di CSS (tidak ada filter blur + transition pada H1); H1 tampil statis tajam.
- Foto-foto asli (hero, potret, kuda, kartu, tour, press): aset gambar; build memakai placeholder berlabel.
- Isi frame embed: tidak terlihat di screenshot; tidak diasumsikan sebagai video; build memakai placeholder berlabel "[Frame]".
- Gap putih besar antara Press dan Equipment: keadaan gap itu tidak direplika.
- Teks footer: tidak tercapture dalam screenshot yang legible; tidak dikutip dan tidak dibangun.
- Nilai durasi progress bar loader dari CSS tidak dipakai untuk §8A baris 1 (baris BELUM TERAMATI); nilai transisi label kursor yang janggal juga tidak dipakai — keduanya hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
