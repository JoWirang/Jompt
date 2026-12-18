# Laporan Beda — Broadsheet Press (gabungan No. 585)

Perbandingan antara situs asli (laporan inspeksi batch 77) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel karakter hero | Berputar otomatis (The Observer → The Socialite → The Late-Nighter → The Neon Kid → The Concertgoer/The Storyteller) + progress bar "Time until the next type" terisi | Carousel berputar otomatis dengan transisi 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1) + fade 0.6 detik ease-out; progress bar "Time until the next type" terisi | Tidak — sesuai §8A baris 1; interval rotasi tetap tidak tercatat (build memakai interval stand-in 8 detik, tidak diklaim sebagai nilai terukur) |
| 2 | Homepage | Kartu grid karakter | Slide/fade in saat scroll | Kartu fade/slide in saat masuk view (transisi 0.6s ease-out, stand-in dari keyframe ohako-fade-in terukur) | Tidak — §8A baris 2 Terverifikasi, tidak tercatat; durasi build tidak diklaim di §8A |
| 3 | Homepage | "HOW TO PLAY" | Langkah geser horizontal dalam carousel | Tiga langkah dalam baris carousel horizontal (scrollable) | Tidak — sesuai §8A baris 3; teks langkah 02/03 terpotong dikutip apa adanya |
| 4 | Homepage | "HOW TO READ THE CODE" | Bar segmen terisi + nilai muncul (DANCEABILITY 40%, ACOUSTICNESS 40%) | Bar segmen dibangun terisi settled 40% untuk DANCEABILITY dan ACOUSTICNESS | Tidak — sesuai §8A baris 4; VALENCE/ENERGY tidak dibangun (§12) |
| 5 | Homepage | Jam footer | Tick per detik ("06:04:55" → "06:06:30"); tanggal "SATURDAY, NOVEMBER 28, 2026" | Jam JS nyata, tick per detik, format "Nov.28,2026 06:04:55"; tanggal hero live format "WEEKDAY, MONTH DD, YYYY" huruf besar | Tidak — sesuai §8A baris 5 |
| 6 | Homepage | Hover "Start"/kartu karakter | Tidak ada perubahan jelas | Tidak ada hover state khusus | Tidak — §8A baris 6 BELUM |
| 7 | Homepage | H1 | "Your taste in music, sorted into 16 types" (blok highlight ungu dan biru di samping "Broadsheet Press") | Dibangun apa adanya; "Your taste in music," highlight ungu, "sorted into 16 types" highlight biru | Tidak |
| 8 | Homepage | Logo | "NO18™" (digambar sebagai "NO18") | Dibangun sebagai teks "NO18™" di header dan footer raksasa | Tidak — lihat §11 |
| 9 | Homepage | Grid karakter | The Shimmer BCDT, The Observer MCST, The Socialite BEDA, The Night Owl MEDT, The Late-Nighter MCDT, The Introspective MCSA | Dibangun apa adanya dengan kode masing-masing | Tidak |
| 10 | Homepage | HOW TO PLAY langkah 01 | "Search for songs and artists you love" / "Press "Start" and type a name. Search by artist or by song." | Dibangun apa adanya | Tidak |
| 11 | Homepage | HOW TO PLAY langkah 02/03 | "Pick five or more songs or a playlist [terpotong]" / "Meet your type, [terpotong] the card" [terpotong] | Dibangun dengan penanda [terpotong] apa adanya; bagian terpotong tidak dilengkapi | Tidak |
| 12 | Homepage | Slider DANCEABILITY / ACOUSTICNESS | "S" / "Still" / "40%" dan "A" / "Acoustic" / "40%" + deskripsi masing-masing | Dibangun apa adanya; ujung berlawanan slider tidak dibangun karena tidak teramati | Tidak |
| 13 | /characters | Halaman kedua | Intro 16 tipe/4 grup; MC · The Whisper (4 tipe + kode), BC · The Hum (4 tipe + kode), ME · The Growl (4 nama, kode di bawah fold [terpotong]) | Dibangun sebagai view kedua (klik "See all characters" / "Characters"); grup MC dan BC lengkap dengan kode; grup ME hanya nama, tanpa kode | Tidak — kode ME di bawah fold (§12); grup BE tidak terlihat (§12) |
| 14 | Semua | Footer | "Music Profile by Broadsheet Press", "Home", "Characters", "Privacy Policy", "Terms", "Credits", "© 2026 Broadsheet Press", logo raksasa "NO18™" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Interval rotasi carousel (§8A baris 1): transisi pergantian 650ms + fade 0.6s terpetakan, tetapi interval rotasi otomatis dan durasi pengisian progress bar tidak ada di CSS/HTML yang diunduh (teks "Time until the next type" dirender JS) — build memakai interval stand-in 8 detik agar carousel berputar; interval ini BUKAN nilai terukur dan tidak diklaim di §8A.
- Warna latar hero per karakter: tiga warna karakter terukur di CSS (ungu, biru, ungu muda) dipakai bergantian sebagai latar hero, tetapi pemetaan warna ke tiap karakter tidak terukur — stand-in visual, bukan klaim.
- Kartu grid karakter (§8A baris 2, Terverifikasi, tidak tercatat): kandidat `ohako-attract-in` .7s dan transisi inline 600ms tidak terikat eksplisit ke kartu grid; build memakai fade 0.6s ease-out (nilai keyframe ohako-fade-in terukur) sebagai stand-in, tanpa diklaim di §8A.
- Slider (§8A baris 4, Terverifikasi, tidak tercatat): kandidat transisi segmen 460ms/420ms tidak berlabel DANCEABILITY/ACOUSTICNESS; build memakai nilai settled 40%.
- Kode grup ME dan grup BE: tidak terlihat / di bawah fold — tidak dibangun (§12).
- Langkah HOW TO PLAY 02/03 dan kalimat "Move the handle..." terpotong — bagian terpotong tidak dilengkapi (§12).
- Nilai VALENCE dan ENERGY: tidak tertangkap — tidak dibangun (§12).
- "See The Observer" adalah tautan tersembunyi (slide carousel off-screen) — tidak dipakai sebagai halaman kedua; "See all characters" dipakai.
- Tidak ada video yang main; tidak ada form yang diisi; tidak ada harga; tidak ada cookie notice/pop-up/chat widget.
