# Laporan Beda — Broadsheet Plus (gabungan No. 960)

Perbandingan antara situs asli (laporan inspeksi batch 152) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero (§8A r1) | Frame berganti dalam satu load: gitaris outdoor → close-up → wanita rambut hitam panjang → selfie grup di playground → gitaris tertawa; video 17,8 detik/loop, autoplay + loop + muted | Dibangun sebagai rangkaian 5 frame placeholder yang berganti mengikuti loop 17,8 detik (satu frame tiap 3,56 detik = 17,8 / 5, turunan dari durasi loop terukur) + §11 | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | /about | Entrance heading About (§8A r2) | Tertangkap mid-transition ("About the" terlihat, "campaign" belum di tempat + huruf terpotong); setelah reload final heading lengkap | Dibangun DENGAN entrance memakai nilai terukur terminal (fade-in 1,5 detik/kata, stagger 280 ms/kata, cubic-bezier(.23,1,.32,1), clip-path wipe), state akhir lengkap + §11 | Tidak — §8A r2 Terverifikasi, durasi terisi dari terminal |
| 3 | Homepage | Heading hero "71%…" (§8A r3) | Absen di screenshot sesaat setelah reload kedua, hadir di screenshot berikutnya | Dibangun LENGKAP ("71% of Americans say they have never met a transgender person") + §11 | Tidak — §8A r3 BELUM (beda antar load) |
| 4 | Homepage | Foto Corwin (§8A r4) | Samar saat masuk view, penuh lebih bawah | Dibangun penuh (state akhir, tanpa fade scroll-driven) + §11 | Tidak — §8A r4 BELUM (scroll-driven) |
| 5 | Homepage | Hover (§8A r5) | Tombol hamburger + "Real stories of transgender people. Scroll for more": tidak ada efek terlihat | Dibangun tanpa efek hover | Tidak — §8A r5 BELUM |
| 6 | Homepage | Menu hamburger (§8A r6) | Panel muncul, hero blur di belakangnya (instant swap) | Dibangun TERTUTUP saat load; panel menu sebagai view (klik hamburger membuka view menu) + §11; blur hero TIDAK direplika (pergantian view) | Tidak — §8A r6 BELUM (instant swap) |
| 7 | Homepage | Logo "Broadsheet Plus" | Kosong / belum render di dua screenshot pertama load 1; render mulai screenshot ketiga dan langsung di load 2 | Dibangun TERISI (logo + tanda sunburst) + §11 | Tidak |
| 8 | Homepage | Profil cerita | "Meet Mireya" + "I'm 20, born and raised in Port Larkin and I'm an artist at heart." + "Click Broadsheet Plus for my story"; "Meet Tavi" + "Hey I'm Tavi, I'm 25 and I'm a full-time content creator and foodie."; "Meet Corwin" + "I'm a husband, father, and business owner, and I've found my voice." | Dibangun apa adanya dengan placeholder foto masing-masing | Tidak |
| 9 | /about | Halaman kedua About | "About the campaign" + teks kampanye + "Clearlight Alliance" + "Lanternhouse Media" | Dibangun sebagai view kedua di file yang sama (top view), latar krem persik + teks ungu gelap | Tidak |
| 10 | Homepage | Footer | "Privacy Policy" di kanan bawah | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A r1, Terverifikasi): video asli diganti rangkaian 5 frame placeholder yang berganti mengikuti loop 17,8 detik terukur — STAND-IN: 3,56 detik/frame (turunan dari durasi loop 17,8 / 5), ditulis eksplisit di §11 spec, prompt, dan laporan-beda ini; §8A r1 tetap terisi 17,8 detik/loop dari terminal.
- Entrance heading About (§8A r2, Terverifikasi): dibangun dengan entrance memakai nilai terukur terminal (1,5 detik/kata, stagger 280 ms/kata, cubic-bezier(.23,1,.32,1), clip-path wipe), state akhir lengkap.
- Heading hero "71%…" (§8A r3, BELUM): beda antar load — dibangun lengkap + §11.
- Foto Corwin (§8A r4, BELUM): scroll-driven — dibangun penuh tanpa fade.
- Hover (§8A r5, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Menu hamburger (§8A r6, BELUM): instant swap — dibangun tertutup + panel sebagai view; blur hero di belakang panel tidak direplika (pergantian view) + §11.
- Logo (§11): load 1 sempat kosong — dibangun terisi.
- Tautan "About" hanya ada di dalam panel menu (tersembunyi sampai menu dibuka), sesuai aslinya + §11.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman About.
