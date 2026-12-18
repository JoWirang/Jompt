# Laporan Beda — Velora 69 (gabungan No. 678)

Perbandingan antara situs asli (laporan inspeksi batch 96) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel hero (§8A r1, Terverifikasi) | Foto hero dan kartu chat/poll berubah ke slide berbeda di screenshot berurutan ("Slide 1 of 5" → "Slide 2 of 5" → "Slide 3 of 5" / "Image 4 of 5") | Slide bergilir otomatis dengan interval STAND-IN 8 detik/slide (dinyatakan di §11 spec + prompt + laporan ini); §8A tetap "tidak tercatat"; tombol "Pause carousel" menghentikan rotasi | Tidak — stand-in dinyatakan (§11) |
| 2 | Homepage | Slide 1 carousel | Foto konser + ponsel "Alex Carter 4m Daniela Cardona anyone here yet? we all went to get merch" + ponsel "Skyla J 4m Coachella highlights +1115 Add yours 86 74 54 32" | Dibangun apa adanya; foto konser dan screenshot ponsel sebagai label placeholder [GAMBAR ...] | Tidak |
| 3 | Homepage | Slide 2 carousel | Foto house party + kartu poll "study tomorrow night? The library / The Commons, Votes: 3 • Ended Nov 2 at 5 PM" | Dibangun apa adanya; foto house party sebagai label placeholder [GAMBAR ...] | Tidak |
| 4 | Homepage | Slide 3 / "Image 4 of 5" | Label "Slide 3 of 5" / "Image 4 of 5" terlihat; isi slide 4 dan 5 tidak teramati | Dibangun sebagai slide dengan label "Slide 3 of 5" dan "Image 4 of 5" + placeholder gambar; isi slide 4 dan 5 tidak dibangun selain label | Tidak |
| 5 | Homepage | Load hero (§8A r2, BELUM) | Load 1: area gambar hitam/blank; load 2/3: termuat penuh | Build memakai keadaan menetap (load 2/3) — foto + kartu chat tampil; keadaan load 1 (hitam/blank) dicatat di §11, tidak dibangun sebagai keadaan awal | Tidak — §8A r2 BELUM |
| 6 | Homepage | Hover "Blog" (§8A r3, BELUM) | Tampak bergaris bawah di screenshot hover, tanpa gerak | Garis bawah saat hover, tanpa gerak | Tidak — §8A r3 BELUM |
| 7 | Homepage | Header pill (§8A r4, BELUM) | Header tetap terlihat saat scroll | Header dibangun menempel di atas | Tidak — §8A r4 BELUM |
| 8 | Homepage | Hero "Real chats happen here" | "Real chats happen here" / "Group chats that feel like group hugs. Keep your crew close, even when you're miles apart." / "Get App" / "Sign up" / "GET THE Velora 69 APP" | Dibangun apa adanya; tombol "Get App" / "Sign up" mati | Tidak |
| 9 | Homepage | Footer | Stempel "EST 2010" + logo smiley Velora 69, logo "Microsoft", ikon TikTok / X / Instagram, "© 2026 Microsoft", "Updates", "Terms", "Support", "Developers", "Your Privacy Choices", "Consumer Health Privacy", "Privacy & Cookies" | Dibangun apa adanya | Tidak |
| 10 | /404 | Halaman kedua "Features" | Link rusak → https://velora69.example heading "#( not found", sub-copy "Chat, we have a problem", tautan "Go home" | TIDAK dibangun (link rusak); didokumentasikan di §12 spec; tidak ada halaman kedua pengganti | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Carousel hero (§8A baris 1, Terverifikasi, "tidak tercatat"): TIDAK ADA NILAI TERMINAL untuk interval autoplay — nilai kandidat 0.3s hanya melekat pada dot/tombol pause dan varian appear generik, bukan pada slide; interval autoplay tidak ada di HTML — build memakai STAND-IN 8 detik/slide, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Keadaan load 1 hero hitam/blank (§8A baris 2, BELUM): perbedaan loading, bukan gerak — build memakai keadaan menetap (load 2/3); load 1 dicatat di §11, tidak dibangun.
- Halaman kedua "Features" → /404 (link rusak): didokumentasikan saja, TIDAK dibangun dan TIDAK ada halaman kedua pengganti; build homepage saja.
- Isi slide 4 dan slide 5 carousel: hanya label "Image 4 of 5" yang terlihat — tidak dibangun selain label slide.
- Foto konser, foto house party, dan screenshot ponsel di carousel — dibangun sebagai label placeholder [GAMBAR ...], bukan foto asli.
- Tidak ada section tengah di homepage — scroll dari hero langsung ke footer, dibangun apa adanya.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
