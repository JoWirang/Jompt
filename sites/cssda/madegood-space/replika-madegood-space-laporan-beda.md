# Laporan Beda — craftcohortnine.example (gabungan No. 603)

Perbandingan antara situs asli (laporan inspeksi batch 81) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reload — splash | Splash krem "Craft Cohort Nine GOOD" sebentar saat reload | Homepage tampil langsung (sudah dimuat); tanpa animasi splash | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Scroll — rumah + segmen | Scroll membangun ulang rumah gambar demi gambar + segmen progres menggelap | Rumah muncul lapis demi lapis mengikuti scroll (JS scroll-linked, tanpa durasi); 8 segmen progres aktif bertahap, segmen aktif scaleY(3) dengan transform 0,32 detik cubic-bezier(.19,1,.22,1) | Tidak — §8A Terverifikasi; segmen sesuai fill, rumah "tidak tercatat" |
| 3 | Homepage | Header sticky | Header sticky gelap-transparan → krem saat scroll | Header sticky; warna berubah instan gelap-transparan → krem saat scroll (tanpa durasi) | Tidak — §8A BELUM |
| 4 | Homepage | Hover Library | Hover "Library" → oranye-merah karat | Hover state: oranye-merah karat saat di-hover (tanpa durasi) | Tidak — §8A BELUM |
| 5 | Homepage | Hover Stokebridge | Hover "Stokebridge" tanpa perubahan | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 6 | Homepage | Hero | H1 "Extensions, lofts and full refurbishments across Harrowmere." / "Wendmoor · Full refurb · 38 weeks" / "Describe what you're after" + saran "open-plan kitchen", "loft with skylights", "steel-framed doors" | Dibangun apa adanya; kolom pencarian sebagai input placeholder, tidak diketik | Tidak |
| 7 | Homepage | Services / FIG | "THE EXISTING HOUSE · REAR AXONOMETRIC" / "SERVICES" / "What we take on" / "From one bathroom to a whole house. Each service opens onto the photographs of that work." / "— SCROLL TO REBUILD THE HOUSE" / FIG. 01 Extensions ("See extensions 29") / FIG. 03 Basements ("See basements") / FIG. 05 Kitchens ("See kitchens 15") | Dibangun apa adanya; gambar 02/04/06 sebagai placeholder berlabel tahap (§11) | Tidak |
| 8 | Homepage | Where we work | "WHERE WE WORK" / "Timber loft, Stokebridge · Loft · 12 weeks" / "Stokebridge 8" (gelap/aktif) / "Hatchley 8" / "Highcombe 7" / "Isleford 7" / "Wendmoor 9" | Dibangun apa adanya; "Stokebridge 8" gelap/aktif | Tidak |
| 9 | Homepage | Footer | Footer teal gelap: "START WITH A ROOM" / "HARROWMERE 03:58" / "Describe what you're after" / "Library" / "About" / "Contact" / "Photo credits" / "Back to the top" / "Craft Cohort Nine Good" / "© 2026 Craft Cohort Nine Good" / "Website by NORTHPINE STUDIO." | Dibangun apa adanya; "HARROWMERE 03:58" teks statis (satu bacaan, tidak berdetak) | Tidak |
| 10 | Library | Filter + grid | "LIBRARY" / "Describe what you're after" / filter jenis "All 61" (aktif), "Extension 29", "Kitchen 15", "Loft 8", "Basement 7", "Bathroom 8", "Full refurb 9" / filter area "All areas 61", "Chesterwick 8", "Claymarsh 7", "Elmfold 7", "Hatchley 8", "Highcombe 7", "Isleford 7", "Stokebridge 8", "Wendmoor 9" / "61 photos and projects, newest first" / grid lead "PROJECT · EXTENSION", "Rear extension, Elmfold", "Elmfold · 16 weeks" | Dibangun sebagai view kedua (klik "Library"); filter mengubah status aktif saja; grid hanya berisi lead yang teramati | Tidak — hanya lead grid yang teramati |
| 11 | Homepage | Strip Recent work | Strip "Recent work" parsial | Tidak dibangun | Tidak — parsial (§12) |
| 12 | Semua | Cookie / login | Tidak ada cookie banner/modal; tidak ada login | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Splash reload (§8A baris 1, BELUM, "tidak tercatat"): build menampilkan homepage dalam keadaan sudah dimuat.
- Rumah dibangun ulang (§8A baris 2, Terverifikasi sebagian): segmen .build__step-line transform 0,32 detik cubic-bezier(.19,1,.22,1), aktif scaleY(3) terpetakan; rumah dibangun ulang tetap "tidak tercatat" (.build__canvas/.build__frame digerakkan JS, tanpa animation-timeline/scroll-timeline) — build memakai JS scroll-linked tanpa durasi, gambar sebagai placeholder berlabel (§11).
- Header sticky (§8A baris 3, BELUM): sticky, warna saja — build berubah warna instan tanpa durasi.
- Hover Library (§8A baris 4, BELUM): hover state oranye-merah karat tanpa durasi.
- Footer "HARROWMERE 03:58" satu bacaan — tidak diklaim berdetak; build statis.
- Gambar 02/04/06 + teks rumah jadi tidak terbaca — tidak dibangun sebagai gambar/teks.
- Strip "Recent work" parsial — tidak dibangun.
- Halaman "About" dan "Contact" tidak dibuka — tidak dibangun sebagai halaman.
- Filter Library hanya mengubah status aktif; grid hanya berisi lead yang teramati ("Rear extension, Elmfold").
