# Laporan Beda — Papertrail (gabungan No. 1015)

Perbandingan antara situs asli (laporan inspeksi batch 163) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero headline fade-in | Kata-kata fade-in dari redup ke terang penuh, terulang load 2 + reload final | Kata-kata headline dianimasikan per kata: 0,6 detik/kata, stagger 50 ms/kata, delay 0, total urutan ≈1,1 detik | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Headline section fade-in saat scroll | Kata-kata muncul redup lalu lebih terang seiring scroll | Headline section dibangun terlihat statis, tanpa animasi reveal | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Work" | Link mendapat latar pill gelap | Hover memberi latar pill gelap secara instan (tanpa transisi) | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Services" | Link mendapat latar pill gelap | Hover memberi latar pill gelap secara instan (tanpa transisi) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Pill "See work" kartu Ledgerline | Pill gelap terlihat saat kursor di atas kartu, tanpa gerak tertangkap | Pill "See work" muncul instan saat hover kartu, tanpa gerak | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "NEW Papertrail" / "Work" / "Services" / "News" / "About" / "Join" / "Work with us" / "New Papertrail is a global design & technology studio accelerating tomorrow's ideas." / "Our work" | Dibangun apa adanya; gradasi hero dibuat dengan warna bernama (tanpa aset eksternal) | Tidak |
| 7 | Homepage | Intro | "A branding, product and web design studio in London and San Francisco, for the world's most disruptive" ["thinkers." belum terlihat] | Dibangun apa adanya, JANGAN dilengkapi | Tidak |
| 8 | Homepage | Klien | "Our trusted partners, from bold startups to global icons." + "Apex Ventures", "Echo Voices", "KNOTWELL", "Sylvane", "TESSARA", "DESIGN QUARTER", "zeed", "Ellis", "Lightbarrow", "Northmere Research Council", "AdShield", "Quorra" [sebagian tertutup panel cookie] | Dibangun apa adanya | Tidak |
| 9 | Homepage | Work | "Our work, from petal to planet." / "See all →" / "Ledgerline" / "A brand identity, product animation system, tone of voice and website for Ledgerline, the AI-native CRM." / "Artificial Intelligence" / "SaaS" / "Tavo" / "Creator marketing, run like performance" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Proses | "Our process, crafted through decades of exp…" [terpotong oleh sticky pill bawah] / "Think" / "Create" / "Build" / "Scale" | Dibangun apa adanya, teks ditampilkan terpotong | Tidak |
| 11 | Homepage | Berita | "Thoughts from our world, to yours." / "Read all" + 11 judul berita | Dibangun apa adanya | Tidak |
| 12 | Homepage | Newsletter / penutup | "Get dispatches from the edge of unknown" / "Every month, we promise to share what we're seeing, making, and thinking. Sign up if you dare." / "All our constellations, under one sky." | Dibangun apa adanya; gradasi oranye dibuat dengan warna bernama | Tidak |
| 13 | Homepage | Footer | "London" / "San Francisco" / "hello@papertrail.example" / "+44 20 7946 0100" / "hello@papertrail.example" / "+1 650 555 0142" / "14 Wharf Yard, Quay Walk, Riverton, Northmere" / "Linknet" / "Instagram" / "X" / "Join Us" / "Newsletter" | Dibangun apa adanya, tanpa nilai jam (tidak terverifikasi, §11) | Tidak |
| 14 | Homepage | Sticky pill bawah | Pill bawah tengah ("Clients", "Work", dst., dengan ikon search) tetap terlihat saat scroll dan menutupi baris bawah beberapa section di screenshot | Pill dibangun menempel di bawah tengah layar (§11) | Tidak |
| 15 | /work/ | Halaman kedua | "Our work" / "From idea to exit" / filter "All", "Strategy", "Design", "Technology", "Experience" / kartu "Ledgerline", "Tavo", "Ellis", "Overtone", "Apex Ventures", "J.A. Zedland" / "Space to think. Time to change." | Dibangun sebagai view kedua di file yang sama (klik "Work" atau "See all →") | Tidak |
| 16 | Homepage | Panel cookie | Panel putih membulat kanan bawah: "We use cookies to enhance your experience, analyse site traffic and deliver personalised content. Read our Privacy Policy." + tombol "Reject" dan "Accept" | TIDAK dibangun (aturan keras: banner cookie tidak pernah direplika); teksnya hanya dicatat di §12 spec/prompt | Tidak — panel sudut, BUKAN grup cookie |

## Yang tidak bisa direplika (dan kenapa)

- Angka ~4 detik di observasi untuk fade-in headline hero adalah jeda antar capture, BUKAN durasi animasi — durasi terukur dari terminal: 0,6 detik/kata, stagger 50 ms/kata, total urutan ≈1,1 detik (§8A r1, §11).
- Jam lokal footer berubah antar capture tapi TIDAK terverifikasi — tidak ada baris jam di §8A dan nilai jam tidak dibangun di build (§11).
- Nilai terminal-only (carousel hero 6 detik/slide; marquee kartu work 60 detik; caret-blink 1,25 detik; sub-headline delay 550 ms; hover header 0,15 detik) TIDAK dipakai mengisi §8A — tidak ada baris §8A Terverifikasi untuk elemen-elemen itu; nilai-nilai itu hanya didokumentasikan di section INSPEKSI TERMINAL pada prompt final.
- Sticky pill bawah menutupi baris bawah beberapa section di screenshot situs asli — pill dibangun menempel seperti aslinya; teks yang tertutupnya tetap dibangun lengkap sesuai teks verbatim yang teramati (§11).
- Panel cookie: panel sudut kanan bawah, tidak menutupi halaman — BUKAN grup cookie; tidak dibangun, teksnya hanya di §12.
