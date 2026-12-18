# Laporan Beda — Morrow Objects Craft (gabungan No. 1162)

Perbandingan antara situs asli (laporan inspeksi batch 193) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader (§8A r1) | Preloader kuning layar penuh dengan busur titik-titik putih di tengah, tanpa teks yang terbaca; load kedua bertahan ~15 detik | Preloader TIDAK dibangun + §11 | Tidak — preloader tidak pernah dibangun; §8A r1 BELUM, durasi "tidak tercatat" |
| 2 | Homepage | Sticky header (§8A r2) | Bar "ORTI GEOMETRICI" tetap di atas saat scroll | Header dibangun statis di atas halaman + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Galeri foto workshop (§8A r3) | Foto-foto miring bergeser posisinya saat halaman di-scroll; scroll-driven | Foto dibangun sebagai placeholder miring statis + §11 | Tidak — §8A r3 BELUM, scroll-driven |
| 4 | Homepage | Scroll fade-in (§8A r4) | Tidak ada fade atau slide yang tertangkap di tengah transisi | Teks dan gambar section dibangun statis + §11 | Tidak — §8A r4 BELUM; terminal: mekanisme fadeinup 1 detik, kandidat |
| 5 | Homepage | Hover (§8A r5) | Tidak ada perubahan yang terlihat setelah hover 2× masing-masing | Dibangun tanpa efek hover + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "Morrow Objects Craft" / "a workshop for increasing bodily awareness through Morrow Objects Craft" / "scroll down" / "menu→" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | ABOUT | "ABOUT" / "The workshop is inspired by somatic Morrow Objects Craft disciplines. While moving we focus on listening to the inner sensations allowing us to reconnect to our bodies and increase self-awareness." / "1,5 hours of practice to recuperate our primal language – Morrow Objects Craft" / "We will start with the guided dynamic practice for activating all body parts and experiencing Morrow Objects Craft as a non-stop flow." / "PREVIOUS WORKSHOPS" | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | Section bawah | "Little or no Morrow Objects Craft experience is required. All exercises are adaptable and everyone is welcome to move within their comfort zone." / "#practice #movement" | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | Testimoni | "LISTEN TO WORKSHOP PARTICIPANTS" + "Jacqui" / "Fabio" / "Milva" / "Katrin" | Dibangun verbatim (nama saja; kutipan tidak terbaca) + §11 | Tidak — teks kutipan tidak terbaca di screenshot |
| 10 | Homepage | Booking | "PARTICIPATE" / "TBA" / "ORTI GEOMETRICI" / "Strada Vicinale Francescone, 65125 Pescara, Italy" / "15€" / "Including a glass of Kombucha" / "BOOK A SPOT" / "Name" / "Email address" / "+39 (000) 0000-000" / "SEND" / "Submitting the form you agree with our Privacy Policy and Terms and conditions" | Dibangun verbatim; field form sebagai input data-dead, tidak pernah diisi; tombol "SEND" data-dead + §11 | Tidak |
| 11 | Homepage | Privacy Policy (404) | Tautan mengarah ke https://morrowobjectscraft.example halaman 404 "404 Page not found" | Halaman 404 TIDAK dibangun; didokumentasikan di §9 dan §12 + §11 | Tidak — tautan 404, didokumentasikan saja |
| 12 | Homepage | Footer | "whatsapp→" / "telegram→" / "e-mail→" / "for whom" / "guide" / "testimonials" / "participate" / "designed by Olga Kozmanidze" / "get in touch →" / "website's awards:" / "Awwwards' Honorable Mention" / "CSS Awards's special Kudos" / "Photo by Ksenia Telepova, Karsten Buch, Canva. Footages by Felix Jäkel" / "All content on this website is protected by the intellectual property laws and cannot be reproduced without the permission of the owner." | Dibangun verbatim + §11 | Tidak |
| 13 | Homepage | Strip cookie | Strip kecil di kanan bawah: "To provide a better experience on this website, we are using cookies." + tombol "IT'S OK" | Strip TIDAK dibangun; teks hanya di §12 + §11 | Tidak — cookie strip tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Preloader (r1, BELUM): preloader kuning ~15 detik TIDAK dibangun; diskrepansi terminal (kode menjadwalkan fadeOut 4000 ms vs ~15 detik teramati) dicatat di section INSPEKSI TERMINAL prompt final, nilai preloader tetap terminal-only + §11.
- Sticky header (r2, BELUM): bar tetap di atas saat scroll — header dibangun statis + §11.
- Galeri foto (r3, BELUM): foto bergeser saat scroll — placeholder miring dibangun statis + §11.
- Scroll fade-in (r4, BELUM): tidak ada fade/slide tertangkap — teks dan gambar dibangun statis; mekanisme fadeinup 1 detik terminal-only + §11.
- Hover (r5, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover + §11.
- Form booking: field dibangun sebagai input data-dead; form TIDAK PERNAH diisi + §11.
- Tautan Privacy Policy = 404 — didokumentasikan, halaman 404 TIDAK dibangun + §11.
- Strip cookie kecil di kanan bawah TIDAK dibangun — teks hanya di §12 + §11.
- Foto-foto workshop asli tidak tersedia sebagai aset — dibangun sebagai placeholder berlabel [GAMBAR] + §11.
- Beberapa bentang halaman berupa krem pucat polos tanpa teks yang terbaca — tidak ada teks yang dikutip dari bentang itu + §12.
