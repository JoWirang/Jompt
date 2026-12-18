# Laporan Beda — VoxelForge Systems (replika vs situs asli)

- **URL:** https://voxelforgesystems.example
- **JENIS SITUS:** Landing page aplikasi (aplikasi panduan aktivitas anak untuk orang tua)
- **Tanggal observasi:** 29 Nov 2026 ~21:14 local time
- **Sumber:** laporan inspeksi DPS batch-177-dps-lapa (laporan-inspeksi-batch-177-dps.md) + replika-maggie-app-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau terang, hijau gelap, pink-lilac, kuning, biru muda — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero, seksi ponsel | Mockup ponsel dan foto asli | Blok placeholder berlabel — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Awal load | Splash pink-lilac polos, lalu "VoxelForge Systems" raksasa, lalu hero hijau (preloader) | Langsung hero settle (splash TIDAK dibangun sebagai animasi) | Tidak ada — preloader memang tidak dibangun | Low |
| 4 | Homepage | Seksi misi | Bentuk biru naik mengikuti scroll sampai memenuhi layar dengan wajah di atas | Bentuk biru statis pada posisi settle, sebagian menutupi "FIND ACTIVITIES" | Samakan gerak naik mengikuti scroll bila tersedia | Medium |
| 5 | Homepage | Semua animasi | Durasi / easing persis (tidak teramati) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | About | Foto | Area foto (kosong saat loading di screenshot) | Placeholder berlabel | Isi dengan tangkapan area foto bila tersedia | Medium |
| 7 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero verbatim: "FAQS", "ABOUT", "CONTACT", "ADD VENUE", "meet VoxelForge Systems", "YOUR POCKET GUIDE TO SURVIVING PARENTHOOD, ONE ACTIVITY AT A TIME.", "Download on the App Shelf", "Play Market", "REQUEST", dan di mockup ponsel "Hey Ellie,", "What are you looking for?", "9:41".
- Seksi ponsel verbatim: "Search activities by age", "0-2 years", "2-5 years", "5+ years", "What's near by", "Ashvale Library Story Time", "Tomorrow • 7:45am", "Marrow Hill Play Group", "Wednesday • 9:00am", "Pennick Toy Library", "Wednesday • 10:00am", "Ashvale", "26 Found", "Tiny Tots", "Baywick Library", "10:30am – 11:00am Monday", "Age Range: 0-1 year", "1 Fern Court, Baywick, 0000", "FREE", "Go back", "FIND FREE SANITY—SAVING ACTIVITIES FASTER THAN YOUR TODDLER CAN EMPTY THE", "CAN EMPTY THE", "TUPPERWARE", "DRAWER", "You're welcome!".
- "WITH VoxelForge Systems YOU CAN:" beserta kartu peta "Ashvale", "26 Found", "All", "Parks", "Storytime", "Toddler Sessions", "Re…", "FIND ACTIVITIES", "IN Y… …EA".
- Misi verbatim: "OUR APP IS ON", "A MISSION TO", "HELP LIGHTEN", "PARENTS'", "MENT", "LOAD", "pack the drinks", "breakfast", "snaaacks", "pack the dummy", "mooore snacks".
- Setelah misi verbatim: "BECAUSE MAKING MEMORIES SHOULDN'T BE ANOTHER THING ON YOUR TO-DO LIST.", "ballet class", "mooore snacks", "VoxelForge Systems STARTED WITH TWO MUMS, A FEW WINES, AND ONE BIG IDEA:", "PARENTING SHOULD FEEL LIGHTER", "VoxelForge Systems IS FOR EVERY PARENT WHO HAS EVER FELT OVERWHELMED, ISOLATED, OR JUST OUT", "OF IDEAS.", "Learn more about our story", "READ MORE", "MORE", "THAN", "5000", "FREE ACTIVITIES AND KID-FRIENDLY PARKS ACROSS THE COUNTRY.", "VoxelForge Systems has you covered", "TURN CHAOS INTO CHUCKLES WITH VoxelForge Systems!", "Download on the App Shelf", "Play Market", "REQUEST".
- Footer verbatim: "© 2025 VoxelForge Systems", "POLICIES", wajah smiley kuning besar.
- Halaman About verbatim: "OUR STORY", "MADE BY MUMS, POWERED BY TECH, BUILT FOR REAL LIFE.", area foto sebagai placeholder berlabel.
- Heading "FIND ACTIVITIES" dibangun apa adanya sebagian tertutup bentuk biru; kontrol setengah lingkaran hijau gelap dibangun apa adanya sebagian di luar tepi kiri.
- Hover pil "FAQS" / "ADD VENUE": tidak ada perubahan.
- Tidak ada banner/panel cookie di build (tidak ada di situs asli).
- Animasi §8A: 0/6 Terverifikasi — semua BELUM, semua durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Teks lengkap fragmen yang terpotong di tepi ("FIND FREE SANITY—SAVING ACTIVITIES FASTER THAN YOUR TODDLER CAN EMPTY THE", "Re…", "IN Y… …EA", "MENT" / "LOAD").
- Isi area foto halaman About.
- Tujuan tautan "FAQS", "CONTACT", "ADD VENUE", "READ MORE", "Download on the App Shelf", "Play Market", "REQUEST".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
