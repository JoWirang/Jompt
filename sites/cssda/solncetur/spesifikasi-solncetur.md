# Spesifikasi — Beacon Labs Works (batch 234, #1169)

Situs: https://beaconlabsworks.example (redirect ke /en-ru). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — halaman Yandex SmartCaptcha).

## §1 Ringkasan
- Homepage: bot check pemuatan pertama — Yandex SmartCaptcha di https://beaconlabsworks.example berkepala "Подтвердите, что вы не робот", diselesaikan spesialis bot-challenge dengan puzzle slider; lalu homepage dimuat. Tidak ada bot check lebih lanjut.
- Banner cookie: bar gelap tetap di bawah di homepage dan di halaman 404, teks dimulai "R-Holding LLC uses data contained in cookies…" + tombol oranye "GOT IT, THANKS". TIDAK ditutup. Banner tetap menempel saat scrolling, menutupi ~110 px bawah, sebagian menutupi judul kartu artikel dan strip footer paling bawah. Di viewport atas /about tidak ada banner cookie yang terlihat di screenshot, meskipun teksnya tetap ada di listing halaman.
- TANPA modal, pop-up, atau sign-in wall di keenam halaman.
- Pengguliran bekerja dari atas ke footer dalam langkah satu layar; Home bekerja; reload bekerja. Tidak ada gerakan horizontal (lebar 1919 px).
- Tanda "||" tanpa label di tepi tengah-kiri hero di setiap halaman; tujuannya tidak dinyatakan di listing halaman dan tidak digunakan.
- Header: rel kiri oranye dengan logo api, "Beacon Labs Works" + tagline "Book tours online — from search to payment", telepon "+7 (495) 212-0-777", tombol oranye "Call online", nav "All last-minute tours", "Request a tour", "By country", "Search tours", formulir pencarian (Departure city "Moscow", Where to "Moscow", When "Select dates", Who "2 adults", tombol oranye "Search").
- H1 SEEN "Last-minute tours online at fair prices".
- Tur unggulan (karusel hero; hanya dua pertama SEEN, sisanya listing-only): "Phu Quoc", "Vietnam", "from 5,677 ₽ per person" (SEEN); "Hurghada", "Egypt", "from 3,900 ₽" (SEEN setelah Home/reload); "Pattaya", "Thailand", "from 6,200 ₽"; "Sharm El Sheikh", "Egypt", "from 4,300 ₽"; "Istanbul", "Turkey", "from 3,100 ₽"; "Dubai", "UAE", "from 5,500 ₽"; "Sochi", "Russia", "from 1,200 ₽"; "Goa", "India", "from 3,200 ₽"; "Maldives", "from 7,000 ₽ per person"; "Paris", "France", "from 8,500 ₽"; "Hainan", "China", "from 4,800 ₽"; "Cyprus", "from 6,300 ₽". Layanan tanpa harga.
- NAMA testimoni saja: SEEN — Оксана, Юлия, Светлана, Елена; listing-only — Ренат, Александр, Алина, Женя. Ringkasan ulasan SEEN: "9.8/10", "Excellent", "752 reviews", "98% recommend".
- Footer: telepon "+7 (495) 212-0-777"; TANPA email dan TANPA alamat jalan/pos. "© 2006—2026 Beacon Labs Works", "Member of RST", "Membership certificate No. 797", "ATA Member", "IATA Accredited Agent", "Code 65322014", "RUB Russian ruble", "English", "Customer care", "Privacy Policy". Tanda pembayaran sebagai gambar: Mastercard, Visa, Mir.
- 0 video di listing; 0 iframe di listing.
- /pricing /blog /contact /careers 404 situs (H1 "ERROR 404"); /about → /about/ REAL (H1 "Beacon Labs Works").

## §2 Struktur halaman
- `index.html` — homepage (rel kiri oranye + header + hero H1 SEEN + formulir pencarian + 12 tur + 5 layanan + Before you go + Traveler reviews + In the Press + footer; TANPA email/alamat).
- `pricing.html` — 404 (H1 "ERROR 404" + "Page not found" + tombol oranye "HOME" + banner cookie).
- `about.html` — REAL, redirect ke /about/ (H1 "Beacon Labs Works" di hero oranye + fakta 2006/20/30).
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, oranye #ff7a00, bar cookie gelap; warna tidak terukur dari CSS — terminal diblokir, oranye dari pengamatan browser).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Rel kiri oranye dengan logo api; header "Beacon Labs Works" + tagline "Book tours online — from search to payment"; telepon "+7 (495) 212-0-777"; tombol oranye "Call online"; nav "All last-minute tours", "Request a tour", "By country", "Search tours".
- Hero: H1 "Last-minute tours online at fair prices" SEEN; tanda "||" tanpa label di tepi tengah-kiri; gambar hero besar (1897×645) tampil sebagai area hitam kosong (gagal dimuat); 4 ikon stat 24×24 gagal.
- Formulir pencarian: "Departure city" "Moscow"; "Where to" "Moscow"; "When" "Select dates"; "Who" "2 adults"; tombol oranye "Search".
- Sub-copy diringkas: mesin pencari situs mengumpulkan tur dari operator terkemuka, harga disajikan sebagai wajar tanpa biaya tersembunyi, tur dapat dipesan dengan deposit 30%, opsi cicilan dan bonus ditawarkan.
- H2 "Where to go" (listing-only — kartu negaranya terlihat, heading tidak tertangkap di viewport).
- H3 "1 Tours and cruises", H3 "2 Flights and tickets", H3 "3 Hotel booking", H3 "4 Visas and insurance", H3 "5 Exclusive travel" — semua SEEN.
- H2 "Services and benefits" SEEN; H2 "Before you go" SEEN; H2 "Traveler reviews" SEEN; H2 "In the Press" SEEN; H2 "SEARCH TOURS" (footer) SEEN; H2 "Beacon Labs Works" (footer) SEEN.
- 12 tur dengan harga (lihat §1); layanan tanpa harga.
- Testimoni: 8 NAMA saja (4 SEEN + 4 listing-only) + ringkasan "9.8/10", "Excellent", "752 reviews", "98% recommend" + panel "quote text not verified".
- Kegagalan pemuatan ekstensif: 0 gambar terdekod dan 5 tidak tersedia di atas; hingga 35 gambar tidak tersedia di tengah halaman (foto kartu negara/layanan gradien abu-abu; foto artikel "Before you go" kotak putih dengan ikon gambar rusak; ikon bendera 20×15 gagal); kartu stat pertama bar placeholder abu-abu. Beberapa gambar sempat dimuat kemudian: foto aplikasi seluler, logo pers, lencana footer.
- Varian setelah reload: bagian atas identik — H1, formulir, harga, banner cookie sama; hero tetap hitam/kosong; kartu stat pertama tetap placeholder. Destinasi hero sudah berubah ke Hurghada sebelum reload (rotasi karusel, bukan reload).
- Footer: telepon "+7 (495) 212-0-777"; "© 2006—2026 Beacon Labs Works"; "Member of RST"; "Membership certificate No. 797"; "ATA Member"; "IATA Accredited Agent"; "Code 65322014"; "RUB Russian ruble"; "English"; "Customer care"; "Privacy Policy"; Mastercard, Visa, Mir. TANPA email/alamat.

## §4 Sub-halaman
- /pricing, /blog, /contact, /careers: H1 "ERROR 404", salinan "Page not found", tombol oranye "HOME". Tidak ada konten pricing/blog/contact/careers di URL ini. Bagian atas 404 sebaliknya halaman putih polos dengan header normal dan banner cookie di bawah. Tab title "Page not found".
- /about: redirect ke /about/ — H1 "Beacon Labs Works" SEEN di hero oranye. Salinan atas diringkas: perusahaan dimulai pada 2006 sebagai satu agensi di Ivanovo, membangun alat pemesanan sendiri, kini jaringan di Rusia, Belarus, Kazakhstan, dan Uzbekistan. Fakta kunci SEEN: "2006", "founded"; "20", "years of experience"; "30", "offices in Russia". Tab title "About Beacon Labs Works — a travel agency network specializing in last-minute tours".
- Semua sub-halaman redirect ke /en-ru/… (mis. /en-ru/pricing).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat. Kontrol "||" tidak diuji, jadi tidak ada klaim video darinya.
- Animasi teramati browser: destinasi hero berputar sendiri antar tampilan — Phu Quoc di tampilan pertama, Hurghada setelah Home/reload (spesialis sebelumnya melihat Pattaya); interval tidak terukur. Tidak ada animasi lain yang terverifikasi.
- Loader: tidak ada elemen loader yang teramati di browser; mentah tidak tercatat (terminal diblokir).
- Home bekerja; reload bekerja.

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font tidak tercatat; oranye (#ff7a00) dari pengamatan browser (tombol "Call online"/"Search"/banner cookie).

## §7 Animasi — ringkasan
- Keyframes: tidak tercatat (terminal diblokir).
- Rotasi destinasi hero: berputar sendiri antar tampilan; interval tidak terukur.
- Banner cookie: tetap di bawah saat scrolling (teramati browser).
- Tidak ada animasi lain yang terverifikasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Rotasi destinasi hero | tidak tercatat (teramati browser, interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 2 | Banner cookie position:fixed (teramati browser) | position:fixed (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 4 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 5 | Tanda "||" (tujuan tidak diketahui, tidak digunakan) | tidak tercatat (tidak digunakan) | tidak tercatat | Belum terverifikasi |
| 6 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=4, B=6, X=0. Filled: 6/20.

## §9 Media
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat. Gambar: gagal dimuat ekstensif (hero hitam kosong, hingga 35 tidak tersedia di tengah halaman).

## §10 Testimoni
- 8 nama testimoni (4 SEEN: Оксана, Юлия, Светлана, Елена; 4 listing-only: Ренат, Александр, Алина, Женя) + ringkasan "9.8/10", "Excellent", "752 reviews", "98% recommend". Teks testimoni TIDAK dikutip — panel "quote text not verified".

## §11 Harga
- 12 harga tur di homepage (lihat §1): Phu Quoc "from 5,677 ₽ per person" sampai Cyprus "from 6,300 ₽". Layanan tanpa harga. Tidak ada harga di sub-halaman 404.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl homepage mengembalikan 7.833 byte — halaman Yandex SmartCaptcha "Проверка браузера" ("Подтвердите, что вы не робот"). Tidak ada file CSS yang dapat diambil; semua nilai CSS BELUM TERAMATI. Tanpa bypass, sesuai panduan.
- **Raw HTML:** tidak tersedia (terminal diblokir). H1 mentah tidak tercatat; H1 listing browser ×1 — "Last-minute tours online at fair prices".
- **Raw vs browser — video/iframe:** mentah tidak tercatat; listing browser 0 = 0.
- **Redirect:** homepage → /en-ru; semua sub-halaman → /en-ru/<path>.
- **Tab title:** homepage "Last-minute tours and vacation packages — book online | Beacon Labs Works"; /about "About Beacon Labs Works — a travel agency network specializing in last-minute tours"; /pricing, /blog, /contact, /careers "Page not found".
- **§8A counts:** V=4, B=6, X=0. Filled: 6/20.
