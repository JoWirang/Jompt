# Prompt Final — Beacon Labs Works (batch 234, #1169)

Situs: https://beaconlabsworks.example (redirect ke /en-ru). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — halaman Yandex SmartCaptcha).

## Ringkasan
- Homepage: Yandex SmartCaptcha di awal ("Подтвердите, что вы не робот", diselesaikan spesialis dengan puzzle slider). Banner cookie bar gelap tetap di bawah (~110 px), teks dimulai "R-Holding LLC uses data contained in cookies…" + tombol oranye "GOT IT, THANKS", TIDAK ditutup.
- TANPA modal/pop-up/sign-in wall. Tanda "||" tanpa label di tepi tengah-kiri hero di setiap halaman; tujuan tidak diketahui, tidak digunakan.
- Header: rel kiri oranye + logo api, "Beacon Labs Works" + "Book tours online — from search to payment", "+7 (495) 212-0-777", "Call online", nav "All last-minute tours", "Request a tour", "By country", "Search tours", formulir pencarian (Moscow / Moscow / Select dates / 2 adults / "Search").
- H1 SEEN "Last-minute tours online at fair prices".
- 12 tur dengan harga (Phu Quoc "from 5,677 ₽ per person" SEEN; Hurghada "from 3,900 ₽" SEEN setelah reload; 10 lainnya listing-only). Layanan tanpa harga.
- 8 NAMA testimoni saja (Оксана, Юлия, Светлана, Елена SEEN; Ренат, Александр, Алина, Женя listing-only) + "9.8/10", "Excellent", "752 reviews", "98% recommend" + panel "quote text not verified".
- Footer: "+7 (495) 212-0-777"; TANPA email/alamat. "© 2006—2026 Beacon Labs Works", "Member of RST", "Membership certificate No. 797", "ATA Member", "IATA Accredited Agent", "Code 65322014", "RUB Russian ruble", "English", "Customer care", "Privacy Policy"; Mastercard, Visa, Mir.
- 0 video; 0 iframe di listing. Gambar gagal dimuat ekstensif (hero hitam kosong, hingga 35 tidak tersedia). /pricing /blog /contact /careers 404 (H1 "ERROR 404"); /about → /about/ REAL (H1 "Beacon Labs Works").

## Struktur halaman
- `index.html` — homepage (rel oranye + header + hero H1 SEEN + formulir + 12 tur + 5 layanan + Before you go + reviews + In the Press + footer).
- `pricing.html` — 404 (H1 "ERROR 404" + "Page not found" + "HOME" + banner cookie).
- `about.html` — REAL, redirect ke /about/ (H1 "Beacon Labs Works" hero oranye + 2006/20/30).
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, oranye #ff7a00, bar cookie gelap).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Rel kiri oranye + logo api; header Beacon Labs Works + tagline + telepon + "Call online" + nav; hero H1 SEEN + tanda "||" + gambar hero hitam kosong + formulir pencarian + ringkasan (operator terkemuka, harga wajar tanpa biaya tersembunyi, deposit 30%, cicilan/bonus).
- H2 "Where to go" (listing-only); H3 "1 Tours and cruises" / "2 Flights and tickets" / "3 Hotel booking" / "4 Visas and insurance" / "5 Exclusive travel" (SEEN); 12 tur + harga; H2 "Services and benefits" / "Before you go" / "Traveler reviews" / "In the Press" (SEEN); 8 nama testimoni + ringkasan ulasan; footer H2 "SEARCH TOURS" / "Beacon Labs Works" + telepon + keanggotaan + pembayaran.

## Sub-halaman
- /pricing, /blog, /contact, /careers: H1 "ERROR 404" + "Page not found" + tombol oranye "HOME". Tab title "Page not found".
- /about: redirect ke /about/ — H1 "Beacon Labs Works" + ringkasan (dimulai 2006 satu agensi di Ivanovo, alat pemesanan sendiri, jaringan Rusia/Belarus/Kazakhstan/Uzbekistan) + "2006" founded / "20" years of experience / "30" offices in Russia. Tab title "About Beacon Labs Works — a travel agency network specializing in last-minute tours".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat.
- Animasi teramati browser: destinasi hero berputar sendiri (Phu Quoc → Hurghada → Pattaya); interval tidak terukur. Tidak ada animasi lain yang terverifikasi. Loader: tidak teramati di browser; mentah tidak tercatat.

## Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font tidak tercatat; oranye (#ff7a00) dari pengamatan browser.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabsworks.example — dicek terminal 29 Nov 2026, homepage 7.833 byte (halaman Yandex SmartCaptcha "Проверка браузера"), CSS 0 file — terminal DIBLOKIR (halaman challenge), tanpa bypass.
- Font: tidak tercatat.
- Warna token: tidak tercatat (oranye tombol/banner dari pengamatan browser).
- Durasi & easing: tidak tercatat — satu-satunya gerakan teramati browser adalah rotasi destinasi hero (interval tidak terukur).
- Layout & mobile: tidak tercatat.
- Yang BELUM TERAMATI: semua nilai CSS; H1 mentah; jumlah video/iframe mentah; elemen loader mentah; prefers-reduced-motion; posisi header; transisi.
