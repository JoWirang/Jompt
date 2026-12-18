# Laporan Beda — Verdant Health Craft (gabungan No. 859, DPS #659)

Perbandingan antara situs asli (laporan inspeksi batch 132) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "≡ Menu" kiri, "Verdant Health Craft" tengah besar, "Gift voucher" + "Book now" berkotak kanan; sticky; putih-di-atas-foto → hitam-di-atas-krem | Sama; header sticky, warna berubah saat scroll melewati hero | Tidak |
| 2 | Homepage | Hero | Load 1: close-up kolam (dinding marmer ochre/emas, dua pancuran, air gelap) + wordmark kecil abu "Verdant Health Craft", tanpa nav; setelah ~15 detik wide pool hall + nav + cookie box; load 2 mengulang urutan | Hero tampil langsung dalam keadaan settled (wide pool hall) dengan header lengkap; urutan intro close-up → wide TIDAK dibangun sebagai animasi | Tidak — urutan intro satu kali, §8A r1 BELUM |
| 3 | Homepage | Intro | "A holistic bathhouse and spa hidden in the heart of Glasgow. Verdant Health Craft - from ‘terra’, meaning land or earth - is rooted in Mediterranean wellness customs and a deep connection to ancient elements and natural rhythms." | Teks yang sama, di tengah halaman | Tidak |
| 4 | Homepage | An elemental ethos | "An elemental ethos" + 2 paragraf + "DISCOVER THE BATHHOUSE" | Sama; klik "DISCOVER THE BATHHOUSE" membuka view Bathhouse | Tidak |
| 5 | Homepage | Treatments | "Treatments" + paragraf + "OUR TREATMENTS" | Sama | Tidak |
| 6 | Homepage | Fitness | "Fitness" + paragraf Technogym + "LEARN MORE" | Sama | Tidak |
| 7 | Homepage | Memberships | "Memberships" + paragraf intro "Two memberships; two different levels of benefits..." + "SEE MEMBERSHIPS" | Sama; hanya heading + paragraf intro + "SEE MEMBERSHIPS" | Tidak — detail tier di page data tidak tertangkap terbaca, tidak dikutip |
| 8 | Homepage | JOIN Verdant Health Craft | "JOIN Verdant Health Craft" / "Become a member" | Sama | Tidak |
| 9 | Homepage | Café | "Discover Verdant Health Craft Café" + paragraf + "OPEN 9 AM - 7 PM DAILY" / "NO RESERVATIONS NEEDED" / "LEARN MORE" | Sama | Tidak |
| 10 | Homepage | Begin your journey | "Begin your journey to renewal" / "VISIT NOW" | Sama | Tidak |
| 11 | Homepage | Footer | Bidang gelap + wordmark raksasa "Verdant Health Craft" pudar + "89 Oswald Street, Glasgow G1 4PA, United-Kingdom" + jam buka + "FAQ" / "PRIVACY POLICY" / "COOKIES POLICY" / "MANAGE COOKIES" + "© 2026 Verdant Health Craft ALL RIGHTS RESERVED. DESIGN BY AESIR. DEVELOPMENT BY THEO PLAWINSKI." | Sama | Tidak |
| 12 | Homepage | Jarak antar section | Section berjarak sangat lebar dengan celah krem kosong yang besar | Dibangun apa adanya dengan jarak vertikal besar antar section | Tidak |
| 13 | Homepage | Foto section | Foto kolam, sauna, dan café muncul berpasangan | Placeholder berlabel [GAMBAR] berpasangan | Tidak — foto asli tidak tersedia |
| 14 | Homepage | Cookie box | Kotak kuning mustard kiri bawah, ~sepertiga lebar, teks §12 + "Decline" / "Accept"; tidak menutupi halaman | TIDAK dibangun | Tidak — cookie box tidak pernah dibangun; teks hanya di §12 |
| 15 | Homepage | Glow kursor | Glow putih lembut / vertical beam of light mengikuti posisi kursor antar screenshot | JS mouse-follow glow ASLI — lingkaran putih lembut mengikuti kursor tanpa durasi tetap | Tidak |
| 16 | Homepage | Fade-in teks scroll | Teks pucat low-contrast → gelap penuh, tertangkap mid-fade (§8A r2 Terverifikasi, durasi tidak tercatat) | Teks tampil settled (gelap penuh); fade-in tidak direplika sebagai animasi berwaktu | Tidak — durasi "tidak tercatat"; nilai 1,3 detik terminal hanya kandidat, bukan fill |
| 17 | Homepage | Hover | "Gift voucher" bergaris bawah; kotak "Book now" terisi kuning mustard solid; instant swap | Sama, instant swap tanpa durasi transisi | Tidak |
| 18 | Kedua | Bathhouse | Bagian atas saja (tidak di-scroll): header + foto full-screen ruang hammam batu hangat, meja marmer mangkuk putih, baskom batu + "Below the city streets, time / flows at a different pace" | View kedua bagian atas saja, sesuai teramati; bagian bawah tidak dibangun | Tidak — halaman kedua tidak di-scroll di observasi |
| 19 | Semua | Animasi | 2 Terverifikasi / 5 — r2 fade-in Terverifikasi tidak tercatat; r3 glow Terverifikasi tidak tercatat; r1, r4, r5 BELUM | Glow dibangun sebagai mouse-follow asli; r2 statis settled; r1, r4, r5 statis/instant | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero, foto kolam, sauna, dan café: diganti placeholder berlabel; foto asli tidak tersedia.
- Urutan intro close-up → wide hall (~15 detik): tidak dibangun — urutan intro/load satu kali, §8A r1 BELUM; nilai terminal (1,4 / 2,1 / 0,7 detik, batas tunggu 4000 ms) tidak menjelaskan ~15 detik.
- Fade-in teks saat scroll: tidak direplika sebagai animasi berwaktu — durasi "tidak tercatat"; nilai 1,3 detik (GSAP yIn) hanya kandidat, bukan fill.
- Cookie box kuning mustard: tidak pernah dibangun; teks hanya di §12 spesifikasi/prompt.
- Detail tier Membership: tidak dikutip dan tidak dibangun — hanya ada di page data, tidak tertangkap terbaca di screenshot.
- Bagian bawah halaman Bathhouse: tidak dibangun — halaman kedua tidak di-scroll di observasi.
- Tidak ada stand-in durasi di situs ini.
