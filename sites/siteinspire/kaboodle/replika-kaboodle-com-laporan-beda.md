# Laporan Beda — Driftless 91 (replika vs situs asli)

- **URL:** https://driftless91.example (redirect ke https://driftless91.example)
- **JENIS SITUS:** Platform ticketing / event
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md) + replika-kaboodle-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Discover events sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, kartu, event | Foto asli (hero, kartu Shambala/Silverworks, foto tiap kartu event) | Blok placeholder berwarna deskriptif tiap foto dengan label — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Carousel hero | Interval pergantian kartu persis | Carousel berputar otomatis tiap 5 detik (nilai placeholder — interval tidak tercatat di observasi) | Ukur interval persis dari situs asli bila memungkinkan | Low |
| 3 | Homepage | "Trusted by" | Deretan logo klien (gambar) | Hanya teks "moseley folk festival logo" (2×) + catatan bahwa logo lain tanpa teks; logo lain tidak ditampilkan | Tambahkan logo klien bila tersedia | Medium |
| 4 | Homepage | Trustpilot | Frame review Trustpilot tersemat | Kotak placeholder teks "Review us on Trustpilot" — frame asli tidak disematkan | Sematkan frame Trustpilot bila memungkinkan | Low |
| 5 | Homepage | Fitur, testimoni | 6 slide fitur dan beberapa slide testimoni | Hanya slide "Own your data" dan testimoni pertama yang ditampilkan; slide lain BELUM TERAMATI (tidak diisi) | Buka slide lain di situs asli dan tambahkan | Medium |
| 6 | Homepage, Discover | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Hero, carousel | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 8 | Semua | Semua | Homepage + Discover events sebagai halaman terpisah (URL berbeda) | Satu file index.html; Discover events sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Homepage | Form newsletter | Form dengan field email, checkbox, tombol "Register" | Form ditampilkan tetapi tidak berfungsi (tidak diisi saat observasi) | Cek perilaku submit di situs asli bila diperlukan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Redirect dicatat: URL yang dimasukkan https://driftless91.example redirect ke https://driftless91.example
- Nav atas: logo "Driftless 91" + "a weezevent company", "Organise events", "Discover events", "Help centre", "My tickets", ikon search, tombol "Book a demo" dan "Create an event".
- Hero: "Experience live together" + paragraf verbatim + tombol "Organise events →" dan "Discover events →"; fade-in saat load diterapkan.
- Carousel 3 kartu lengkap dengan teks dan statistik persis ("Extras just got smarter", "Silverworks Island" + "20,000 Capacity per show" / "3 Action-packed weekends" / "Zero Downtime during ticket drops", "Welcome to Driftless 91, Shambala!" + 3 poin bernomor).
- Grid event: 30 kartu dengan tanggal, artis/event, dan venue persis dari laporan.
- Seksi fitur: "Discover a world beyond ticketing" + 6 link fitur + teks slide "Advanced ticketing" / "Own your data" / "Easy payments" + "1 of 6 slides"; panel kanan slide "Own your data" berupa kotak placeholder abu-abu polos — sama seperti live view.
- "Trusted by" (teks "moseley folk festival logo"), Trustpilot "Review us on".
- "Choose a partner in growth" + "Seamless flow" / "Integrated upsells" / "Native payment plans" + paragraf white label + "Book a demo" + tombol "View slide 1" / "View slide 2".
- Testimoni pertama Bradley Thompson verbatim; CTA "Want to see how we can power your event?" + "Book a demo".
- Footer: newsletter + placeholder "hello@driftless91.example" + checkbox "Accept terms and conditions" + "Register", kolom About/Support/Follow us, "© Driftless 91 2026", "Website by Nouvelle Cuisine".
- Cookie dialog hitam kanan bawah TAMPIL dalam keadaan terbuka (teks + tombol "Accept", "Deny", "View preferences", link "Privacy & cookies") — sama seperti saat observasi (tidak diterima/ditolak).
- Halaman Discover events: "Discover events" + "Find your next unmissable moment with Driftless 91.", 8 filter + "Apply filters", 12 lokasi filter, search "Search for an event" + "Search" + "Clear filters", 31 nama festival dengan urutan persis + "View more events".
- Tidak ada harga tiket di situs mana pun — tidak dibuatkan.
- Tidak ada sign-in / login; "My tickets" tidak dibuka.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi 5 slide fitur lain (dari 6).
- Isi slide testimoni lain.
- Isi dropdown "Organise events" / "Discover events".
- Isi halaman "My tickets".
- Nama logo klien di "Trusted by" selain "moseley folk festival logo".
- Tanggal per event di halaman Discover events (tidak semuanya diverifikasi ulang di catatan observasi).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
