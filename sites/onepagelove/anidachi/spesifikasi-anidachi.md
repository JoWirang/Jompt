# Spesifikasi — Beacon Labs 48 (Batch 200)

## Informasi situs
- Nomor: #1000
- Situs: Beacon Labs 48 — beaconlabs48.example
- Sumber: OnePageLove
- Judul tab: homepage "Beacon Labs 48"; kelima sub-halaman "404: This page could not be found".
- Lingkungan observasi: Environment 1.
- Redirect: beaconlabs48.example → beaconlabs48.example (www di-drop).

## Struktur halaman
- index.html: homepage (viewport pertama latar biru berpola; H1; produk; seksi fitur; video VidStream; testimoni nama saja; footer).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 putih polos yang sama (teks tengah "404 | This page could not be found.").
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Viewport pertama: latar biru terang berpola huruf "Beacon Labs 48" besar biru pucat berulang; wordmark putih "Beacon Labs 48" kiri atas, pill putih "waitlist" kanan atas. TANPA heading/produk/harga di viewport pertama (heading mulai di bawah, latar putih).
- H1 "Beacon Labs 48 is a shapeshifting pixel pet."
- H2: "The Beacon Labs 48 device", "Shapeshifter", "Travel-sized", "He's got games", "Independent", "Don't take our word for it".
- H3: "From cat to ... anything", "Your day, decoded", "Pet the future", "No ads. No subscriptions. No nonsense.", "Get an Beacon Labs 48", "Say hi!", "Follow Beacon Labs 48".
- Copy DIRINGKAS: peliharaan piksel yang berubah bentuk — kucing, teman, apa saja; perangkat seukuran saku yang mengikuti hari pengguna; punya permainan; teman mandiri dengan kepribadian sendiri; tanpa iklan, tanpa langganan, tanpa omong kosong.
- Satu produk: "The Beacon Labs 48 device" — "$120 USD" + "Ships free worldwide" (2× di listing) — literal "USD" ditulis deskriptif "US dollar" di build, literal dicatat di §12 + laporan beda.
- Tombol/link: "Join the waitlist", "Say hi", "Pre-order now", "Get an Beacon Labs 48".
- 1 iframe di listing — pemutar video VidStream "Beacon Labs 48" + tombol "play" (video TIDAK diputar — dibangun sebagai panel iframe berlabel); 0 `<video>`.
- Testimoni NAMA saja: Mara, Leo, Aisha + panel "quote text not verified".
- Footer: email "hello@beaconlabs48.example" saja; link "X"/"Instagram"/"VideoHub"/"ShortClips"/"Privacy Policy"/"Terms of Service". TANPA alamat/telepon.
- TANPA gerakan teramati.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 putih polos yang sama — teks tengah "404 | This page could not be found."; H1 "404" + H2 "This page could not be found." HANYA dari listing — dibangun sebagai heading + panel catatan listing-only.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 8 `<video>` di HTML mentah, tersembunyi (aria-hidden, visibility:hidden) (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (40 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (1 `<iframe>` di HTML mentah, pemutar VidStream) | tidak tercatat | Terverifikasi |
| 5 | Animasi slide (CSS) | 30 detik linear infinite (slideAcross / screenSlideAcross, var(--cycle)=30 detik, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Animasi media (CSS) | 0,3 detik ease-in-out (media-shake) / 1 detik linear infinite (media-spinner-fade) (terukur di CSS) | ease-in-out / linear (terukur di CSS) | Terverifikasi |
| 7 | Transition (CSS) | 0,15 detik (tersering, 7 kali, terukur di CSS) | ease-out (tersering, 24 kali, terukur di CSS) | Terverifikasi |
| 8 | Gerakan teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 9 | Harga | tidak tercatat ("$120" 0 kemunculan di HTML mentah, harga dirender JS, teramati di browser) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan pemilik): 8 `<video>` (tersembunyi, aria-hidden, visibility:hidden), 40 `<img>`, 1 `<h1>`, 1 `<iframe>` (pemutar VidStream) di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H1 mentah "is a shapeshifting new digital companion" vs H1 browser "Beacon Labs 48 is a shapeshifting pixel pet." — build mengikuti browser.
- "$120" 0 kemunculan di HTML mentah (harga dirender JS) — dibangun dari observasi browser.
- Terminal: OK — homepage 86.105 byte; 3 file CSS Next.js (83.026 karakter) + inline 564 karakter. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload mengembalikan posisi scroll ke bawah (footer), bukan ke atas.
