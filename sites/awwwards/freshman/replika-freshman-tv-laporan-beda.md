# Laporan Beda — Broadsheet East (gabungan No. 738)

Perbandingan antara situs asli (laporan inspeksi batch 108) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Adegan berubah, mobil di posisi berbeda: jalan → jalan pegunungan → close-up belakang Vanta | Adegan berganti dengan stand-in siklus 12 detik (§11); video diganti label placeholder | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat; 12 detik adalah stand-in, bukan nilai terukur |
| 2 | Homepage | Strip proyek | Strip bergerak sideways ke kiri; proyek berbeda di posisi berbeda | Strip bergerak sideways dengan stand-in 20 detik (§11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat; 20 detik adalah stand-in, bukan nilai terukur |
| 3 | Homepage | Tombol "+ MENU" | Oval merah muncul di sekitarnya saat hover | Oval merah muncul instant saat hover, tanpa transisi | Tidak — §8A r3 BELUM |
| 4 | Homepage | Thumbnail VANTA | Tulisan tangan merah "drag" muncul di atasnya saat hover | "drag" merah muncul instant saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Layar loading merah | Layar merah solid dengan catatan kamera sebelum hero muncul (load 2) | Tidak dibangun | Tidak — §8A r5 BELUM; loading indicator, preseden 606/608/616 |
| 6 | Homepage | Hero | "Broadsheet East" / "+ MENU" / "Broadsheet East is an award-winning production company that creates high-impact content that's impossible to ignore." / "[ReaL aLWAYS WINS]" / "2026©" | Dibangun apa adanya; video diganti label placeholder | Tidak |
| 7 | Homepage | Strip proyek | "VANTA" "ALL YOU ARE", "STRIDE & PALMA" "10 YEARS", "ROYAL FLUSH" "NUMBER TEN", "LEDGERLY" "SIDE HUSTLES", "CANARY MOBILE" "WE ARE", "KORU" "LIGHTNING BUGS", "THE TUMBLERS" "THE TUMBLERS & SEAGLASS", "OPEN FIELD CORPS" "BOLD" | Dibangun apa adanya; teks yang terpotong di tepi screenshot tidak dilengkapi | Tidak |
| 8 | /work/vanta-all-you-are | Halaman kedua | "VANTA" / "ALL YOU ARE" / "By Ines Marlow" / "(OVERView)" / "Play" / "Sculpted silhouettes, quiet reflections, and powerful stillness. This piece for Vanta explores identity through light, motion, and design. Ines Marlow crafts a moody portrait of introspection and" | Dibangun sebagai view kedua di file yang sama (klik "VANTA"); paragraf terpotong tidak dilengkapi | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A baris 1, Terverifikasi): video dirender JS; 0 tag video di HTML SSR dan CSS tanpa durasi — durasi tidak tercatat. Stand-in build siklus 12 detik (preseden 610) hanya stand-in — §8A tetap "tidak tercatat".
- Strip proyek (§8A baris 2, Terverifikasi): gerakan sideways digerakkan JS; tidak ada aturan animation untuk strip di CSS — durasi tidak tercatat. Stand-in build 20 detik (preseden 710 r2) hanya stand-in — §8A tetap "tidak tercatat".
- Layar loading merah (§8A baris 5, BELUM): preloader frame animation 1.7s steps(1) TERPETAKAN di terminal (siklus 17 frame, langkah 5.88%), tapi BUKAN fill karena status BELUM (loading indicator) — §8A tetap "tidak tercatat", dan layar loading TIDAK dibangun (preseden 606/608/616).
- Oval "+ MENU" dan "drag" VANTA (§8A baris 3–4, BELUM): kemunculan instant tanpa gerakan — dibangun instant tanpa transisi; "+ MENU" 0× di HTML SSR dan "drag" 0× di HTML maupun CSS.
- Strip cookie kecil pink di kanan bawah (§12): "WE USE COOKIES" / "MANAGE" / "ACCEPT ALL" — hanya muncul pada load 2, tidak diklik dan tidak dibangun.
- Teks strip proyek yang terpotong di tepi screenshot ("WE ARE", "BOLD") dan paragraf Vanta yang terpotong ("...introspection and") (§12): tidak dilengkapi.
- Tidak ada pop-up newsletter atau chat widget di situs ini.
