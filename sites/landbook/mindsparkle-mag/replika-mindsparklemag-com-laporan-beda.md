# Laporan Beda — Broadsheet Digital (gabungan No. 754)

Perbandingan antara situs asli (laporan inspeksi batch 111) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar promo hitam | "Ends in 2d 15:41:44" (kemudian "15:40:37") — "Black Friday \| *50% off Plus*" — "Unlock Insights" — "Search" — "Sign in" | Dibangun apa adanya sebagai bar statis; countdown statis "Ends in 2d 15:41:44" (angka tidak berjalan — §8A BELUM, "tidak tercatat") | Tidak |
| 2 | Homepage | Header putih | Header putih di bawah bar promo; setelah scroll-balik header tidak terlihat di screenshot atas (hanya bar promo + hero) | Dibangun sebagai header putih biasa di bawah bar promo; perilaku hilang setelah scroll-balik TIDAK dibangun (penyebab tidak teramati) | Tidak — dicatat di §11 spec |
| 3 | Homepage | Hero | Foto split dua tote bag latar terang dan gelap; teks pada tas "HURRAY!" / "WE HAVE TO START MEETING LIKE THIS" / "PoMo" / "TAKK! TAKK! TAKK!" / "Modern & Contemporary A Museum of"; tombol lingkaran "See more" | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — dua tote bag, latar terang dan gelap]"; tombol "See more" lingkaran di atas hero | Tidak |
| 4 | Homepage | Artikel | "PoMo's museum bags come with stickers so visitors finish the design" — "Alpha bank" — "KINTERA" — "The new identity and digital home of a creative" | Dibangun apa adanya; foto artikel diganti placeholder berlabel | Tidak |
| 5 | Homepage | Trending | "Trending" — "Emiglia" — "Different" — "Four characters" — "Modern Chemistry" — "MODERN CHEMISTRY" — "annade" | Dibangun apa adanya; foto kartu diganti placeholder berlabel | Tidak |
| 6 | Homepage | Menu / kategori | "Inspiration" / "Directory" / "Insights +" / "Jobs" / "Projects" / "Stories" / "Websites" / "Series" / "Submit" / "Sparkle*News" / "Plus Reader" / "Pro Member" | Dibangun sebagai baris menu di bawah header | Tidak |
| 7 | Homepage | Panel iklan + footer | "Design powered by humans." — "Readymag" — "INFO" — "About" — "Contact" — "Jobs" — "Insights +" — "Legal" — "Terms" — "Privacy Policy" — "Reset Cookie preferences" | Dibangun apa adanya; footer hitam dengan lettering besar | Tidak |
| 8 | Homepage | Countdown Black Friday | Angka detik berubah ("15:41:44" → "15:40:37") | Statis, angka tidak berjalan | Tidak — §8A BELUM, "tidak tercatat"; nilai terminal (update tiap 1000 ms, instant swap) terminal-only |
| 9 | Homepage | Hover "See more" | Tombol ada saat kursor di atas hero, tidak ada setelah kursor pindah ke bar atas | Tombol selalu terlihat di atas hero (tanpa perubahan hover) | Tidak — §8A BELUM, "tidak tercatat" |
| 10 | Homepage | Hover "Unlock Insights" | Garis bawah muncul saat hover (observasi); CSS bilang underline permanen | Garis bawah saat hover (mengikuti observasi) | Tidak — kontradiksi dicatat dua arah di §11 spec; §8A BELUM, "tidak tercatat" |
| 11 | Homepage | Kartu cookie | Kartu putih kanan bawah: "Cookies" / "This website uses cookies in order to enhance the overall user experience." / "Accept all" / "See our Privacy & Cookie Policy" / "Customize" | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 12 | Homepage | Pop-up newsletter | "Your weekly Best of is ready" / "Get a handpicked selection of standout projects, design trends, and fresh inspiration — every Friday, straight to your inbox." / "Email" / "Subscribe" / "By subscribing you agree to our Privacy Policy" | TIDAK dibangun; teks hanya di §12 spec | Tidak — aturan keras |
| 13 | Halaman kedua | About | "Redefining design Inspiration:" — "Outstanding projects, unseen Behind the scenes, Spotlight on" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu cookie — tidak diklik dan tidak dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Pop-up newsletter — ditutup dengan X-nya sendiri saat observasi, tidak dibangun; teksnya hanya dicatat di §12 spec.
- Header hilang setelah scroll-balik — penyebab tidak teramati di screenshot; tidak dibangun sebagai perilaku pasti, dicatat di §11 spec.
- Kontradiksi underline "Unlock Insights" — observasi bilang muncul saat hover, CSS bilang permanen; dicatat dua arah di §11 spec, tidak direkonsiliasi.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
