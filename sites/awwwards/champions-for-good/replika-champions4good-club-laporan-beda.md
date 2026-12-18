# Laporan Beda — Vespera (gabungan No. 722)

Perbandingan antara situs asli (laporan inspeksi batch 105) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero scale | Judul hero dan oval scale dari ukuran settle lebih kecil (load 1) ke lebih besar (load 2–3) | Judul hero scale-in 0,7 detik (FILL terminal TERPETAKAN, §8A r1 Terverifikasi); oval scale 0,9 detik sebagai pendukung | Tidak — durasi terukur dari terminal, BUKAN stand-in |
| 2 | Homepage | Reveal heading "FINALLY / NO BORING / NETWORKING" | Huruf reveal, tertangkap "NO BOR" dan "NETWOR" lalu penuh | Heading reveal huruf dengan stand-in 0,6 detik (§11) | Tidak — §8A r2 Terverifikasi, durasi tidak tercatat; 0,6 detik adalah stand-in, bukan nilai terukur |
| 3 | Homepage | Reveal "CLUB MEMBERSHIP" | Huruf akhir tampak abu-abu saat reveal; hanya satu keadaan | Judul dibangun apa adanya, tanpa animasi reveal | Tidak — §8A r3 BELUM |
| 4 | Homepage | Header | Warna berubah mengikuti posisi scroll | Header berubah warna saat scroll (ungu gelap → putih) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Join" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover "Members" | Teks miring, tanpa gerakan; foto rowing muncul sekali lalu hilang, tidak reproducible | Teks miring saat hover; foto rowing TIDAK dibangun | Tidak — §8A r6 BELUM; foto sekali muncul bukan efek hover yang diklaim |
| 7 | Homepage | Hero | "YOUR" "NETWORK" "OF" "GAME CHANGERS" + oval foto pemain anggar di atas ungu gelap | Dibangun apa adanya; oval diganti label placeholder [GAMBAR — oval foto pemain anggar] | Tidak |
| 8 | Homepage | "FINALLY / NO BORING / NETWORKING" | "[terpotong]SONDERN" + "SPORTLICHE EVENTS, ECHTE BEGEGNUNGEN UND NEUE CHANCEN FUER ALLE MITGLIEDER. IN EINER FAMILIAEREN ATMOSPHAERE." | Dibangun apa adanya; "[terpotong]SONDERN" tidak dilengkapi | Tidak |
| 9 | Homepage | "COMMUNITY VOICES" | Testimoni Jana Feldhoff, "Olympiasiegerin Bob-Zweier" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "UNSER ZIEL" / "OUR VALUES" | "NEUE CHANCEN" "FUER ATHLETEN" + teks misi; "01 OFFENE KOMMUNIKATION … 08 INKLUSION" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "CLUB MEMBERSHIP" | Kartu "BOOSTER" "1.020€/Jahr" + benefit + "Join"; kartu lain terlipat/terputar, copy tidak terbaca penuh | Kartu BOOSTER dibangun penuh; kartu lain sebagai placeholder terlipat tanpa copy karangan | Tidak |
| 12 | Homepage | "YOUR BENEFITS" / "READY TO JOIN?" / footer | Benefit 01–03; "VEREINBARE EIN GESPRAECH …" + "Join"; footer "© 2026 \| Vespera GmbH" + "Website made by Studio Doppelpass" | Dibangun apa adanya | Tidak |
| 13 | /member | Halaman kedua | "DIESE ATHLET-INNEN" "SIND DABEI" + 3 foto potret kartu berbingkai pink; nama atlet di bawah fold | Dibangun sebagai view kedua di file yang sama (klik "Members"); 3 placeholder foto; nama atlet tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Reveal heading (§8A baris 2, Terverifikasi): durasi tidak tercatat — kandidat terminal `[data-intro-title-animation]` 0× di HTML statis, jadi BUKAN fill. Stand-in build 0,6 detik (preseden 639) hanya stand-in, bukan nilai terukur — §8A tetap "tidak tercatat".
- Hero scale (§8A baris 1, Terverifikasi): 0,7 detik adalah FILL dari terminal (title-span scale .85→1; intro-image 0,9 detik sebagai pendukung), BUKAN stand-in — §11 tidak lagi menulis stand-in "1,2 detik" untuk baris ini.
- Nama atlet di /member (§12): jatuh di bawah fold saat observasi — tidak dibangun.
- Copy kartu membership selain BOOSTER (§12): terlipat/terputar, tidak terbaca penuh — hanya placeholder terlipat, tanpa copy karangan.
- Foto rowing saat hover "Members" (§8A baris 6, BELUM): muncul sekali, tidak reproducible — tidak dibangun.
- Suara ("Sounds") — tidak diklik dan tidak dibangun; tidak ada elemen audio di build.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
