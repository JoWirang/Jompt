# Laporan Beda — OpenDesk Learn West (gabungan No. 560)

Perbandingan antara situs asli (laporan inspeksi batch 72) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loading screen burung + counter % | Counter live "12%" → "31%" → "100%"; load 1 menunggu >20 detik, load 2 >12 detik (waktu tunggu, BUKAN durasi) | TIDAK ada layar loading di build; halaman langsung menampilkan seksi OpenDesk Learn West | Tidak — indikator loading, §8A BELUM TERAMATI |
| 2 | Homepage | Scroll — scroll-snap + dot + alamat | Snap ke seksi full-screen berikutnya; alamat berubah /experience/ /vineyards/ /contact-us/; dot indicator pindah | Dibangun: seksi full-screen dengan scroll-snap, 7 dot vertikal yang pindah mengikuti seksi aktif, label alamat berubah per seksi; tanpa durasi | Tidak — §8A Terverifikasi, tidak tercatat |
| 3 | Homepage | Hover — "Get in Touch" / "Change Country" | Di-hover 1× masing-masing; tidak ada perubahan yang tertangkap | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 4 | Homepage | Reload | Loading screen kembali, lalu seksi Experience muncul kembali | Halaman dimuat ulang dari seksi OpenDesk Learn West; layar loading tidak direplika | Tidak — pemuatan ulang, §8A BELUM TERAMATI |
| 5 | Homepage | Wordmark | Hanya wordmark "OpenDesk Learn West" + logo burung emas dan kata yang sama pada label botol; H1 "OpenDesk Learn West" TIDAK terbaca | Wordmark "OpenDesk Learn West" + logo burung (teks) dibangun; H1 tidak dibangun sebagai headline | Tidak — H1 tidak terbaca (§12) |
| 6 | Homepage | Intro OpenDesk Learn West | "THE LOVE FOR WINE & LAND" + paragraf winery keluarga + dua kartu wine (MARLBOROUGH OpenDesk Learn West SAUVIGNON BLANC / CENTRAL OTAGO OpenDesk Learn West PINOT NOIR) + "View tasting notes" + "Select a Vintage" / "2025 Sauvignon Blanc" | Dibangun apa adanya; botol memakai placeholder berlabel | Tidak |
| 7 | Homepage | Experience / Vineyards | Kolase foto (Experience) dan gambar anggur terbelah (Vineyards); headline seksi TIDAK terbaca | Dibangun sebagai seksi full-screen dengan placeholder foto + label seksi; headline tidak dikarang | Tidak — headline tidak teramati (§12) |
| 8 | Homepage | Contact Us | "CONTACT US" / "Get in Touch" + sub-copy + form "First Name" / "Last Name" / "Email Address" / "Message" / "SEND MESSAGE" + "Our Office" / "Change Country" / "© 2026 OpenDesk Learn West"; form TIDAK diisi | Dibangun apa adanya; form statis (label + kolom isian saja, tanpa pengiriman) | Tidak — form tidak diisi di observasi |
| 9 | Our Story (internal) | Halaman kedua | "OUR STORY" + intro lengkap (founded 2009) + "Conservation" / "The Family"; menu "OpenDesk Learn West" / "EXPERIENCE" / "SERVING SUGGESTIONS" / "OUR STORY" / "VINEYARDS" / "CONTACT US" | Dibangun sebagai view kedua (klik "OUR STORY" di menu; klik "OpenDesk Learn West" kembali ke homepage) | Tidak |
| 10 | Semua | Foto | Foto full-bleed kebun anggur, anggur, botol, orang | Placeholder berlabel "[Foto] ..." | Tidak — foto asli adalah aset gambar |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |
| 12 | Semua | Terminal | Inspeksi terminal DIBLOKIR Cloudflare 520 — tidak ada nilai terminal | Tidak ada nilai terminal di build; section terminal pada prompt final mencatat blokir | Tidak — blokir terminal, observasi browser berlaku |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen burung + counter %: indikator loading (§8A BELUM TERAMATI); waktu tunggu >20 detik / >12 detik adalah waktu tunggu, bukan durasi — tidak direplika.
- H1 "OpenDesk Learn West": page title saja, tidak ada teks H1 yang terbaca di screenshot — tidak dibangun sebagai headline.
- Headline seksi Experience dan Vineyards: tidak ada teks headline yang terbaca — tidak dikarang, tidak dibangun.
- Body tasting-note 2025 Sauvignon Blanc: terpotong di screenshot — tidak dikutip lengkap, tidak dilengkapi.
- Seksi Serving Suggestions, Marlborough, dan Pinot Noir detail sebagai view full-screen terpisah: tidak teramati sebagai seksi terpisah — tidak dibangun.
- Foto-foto asli: aset gambar; build memakai placeholder berlabel.
- Form kontak: tidak diisi di observasi; build statis, tanpa pengiriman.
- Terminal diblokir Cloudflare 520: tidak ada nilai CSS terukur — semua durasi tetap "tidak tercatat".
