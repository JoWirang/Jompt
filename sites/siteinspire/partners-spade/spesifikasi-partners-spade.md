# Spesifikasi — Partners & Beacon Labs 88 (#903, SiteInspire, batch 181)

Replika 1:1 homepage Partners & Beacon Labs 88 (https://beaconlabs88.example) + 5 sub-halaman, dari laporan inspeksi visual batch 181 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## §1 Ringkasan
- Situs: Partners & Beacon Labs 88 — studio brand (Andy Beacon Labs 88). Judul tab homepage: "Partners & Beacon Labs 88".
- Homepage: satu layar putih yang sangat jarang. TIDAK ADA heading sama sekali (tanpa H1/H2/H3) — "Partners & Beacon Labs 88" + "Brand [kata berputar]" adalah elemen generik, dibangun sebagai display text BUKAN heading. Kanan atas hanya tautan "Contact". Kanan: satu foto potret besar ("Andy Beacon Labs 88"). TIDAK ADA footer, TIDAK ADA kontak di mana pun, TIDAK ADA menu nav. Homepage tepat satu viewport, tidak bisa di-scroll.
- Sub-halaman: kelima sub-page (/pricing, /about, /blog, /contact, /careers) adalah 404 Apache polos yang identik (H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443") — dibangun apa adanya, JANGAN invent 404 bermerek.
- TIDAK ADA harga. TIDAK ADA testimoni. TIDAK ADA cookie banner. 0 video/iframe di semua halaman.

## §2 Navigasi
- Homepage: wordmark "Partners & Beacon Labs 88" kiri atas, satu tautan "Contact" kanan atas. Tidak ada menu navigasi, search, atau footer di tampilan mana pun.
- Halaman 404: tidak ada navigasi, tautan, atau footer.

## §3 Homepage
- Layout: layar putih tunggal yang sangat jarang. Wordmark kiri atas; tautan "Contact" kanan atas; satu foto potret besar di kanan; teks besar "Partners & Beacon Labs 88" lalu "Brand" + kata kedua yang berputar.
- TIDAK ADA heading: struktur halaman tidak mengekspos elemen H1, H2 atau H3 sama sekali. Teks besar yang terlihat ada di elemen generik, bukan heading.
- Kata berputar setelah "Brand", dilihat berurutan di tampilan berurutan: "Identity.", "Books & Films.", "Culture.", "Retreats.", lalu "Identity." lagi, "Environments.", "Culture." lagi, dan "Identity." lagi setelah reload. Siklus penuh tidak terekam lengkap, jadi istilah lain mungkin ada. Tidak ada durasi yang diukur. Dalam satu tampilan kata kedua tidak terlihat sama sekali, konsisten dengan keadaan transisi tengah, tapi tidak ada durasi yang diukur.
- Tidak ada paragraf, pengantar, atau body copy di homepage. Satu-satunya kata yang terlihat adalah tiga item di atas.
- Foto: 1 gambar HTML (potret, alt text "Andy Beacon Labs 88"): pria berjas gelap dengan latar coklat kemerahan. Saat pertama load 0 decoded / 1 pending / 0 unavailable dan screenshot pertama menunjukkan area putih kosong di tempatnya; dari tampilan berikutnya 1 decoded / 0 pending / 0 unavailable dan foto tampil.
- TIDAK ADA footer yang dicapai/dilihat di homepage; TIDAK ADA footer di halaman 404.
- Scroll: enam percobaan scroll 0.7 layar membuat tampilan tidak berubah, tanpa scrollbar terlihat dan tanpa seksi/footer lebih lanjut — halaman tepat satu viewport pada ukuran ini (1919 × 998).

## §4 /pricing — 404 Apache
- Tetap di URL yang diminta, judul tab "404 Not Found". Halaman error Apache polos identik: H1 "Not Found", teks "The requested URL was not found on this server.", baris footer "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443". Tidak ada heading lain, copy, tautan, gambar, atau navigasi. Tidak ada konten pricing live di alamat ini.

## §5 /about — 404 Apache
- Sama persis seperti §4: H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443". Tidak ada konten about live.

## §6 /blog — 404 Apache
- Sama persis seperti §4: H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443". Tidak ada konten blog live.

## §7 /contact — 404 Apache
- Sama persis seperti §4: H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443". Tidak ada konten kontak live; tautan "Contact" di homepage mengarah ke halaman ini.

## §8 /careers — 404 Apache
- Sama persis seperti §4: H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.41 (Ubuntu) Server at beaconlabs88.example Port 443". Tidak ada konten careers live.

## §9 Animasi & timing
- Kata kedua setelah "Brand" berubah antar tampilan (JS-driven, aplikasi Vue); tidak ada durasi di CSS — durasi tidak tercatat.
- TIDAK ADA @beaconlabs88 di CSS; TIDAK ADA animation shorthand di CSS.
- Transisi terukur di CSS: opacity .15s ease-in (×8), color .15s ease-in, opacity .15s ease-out, transform .25s ease-out / ease-in-out, all .5s cubic-bezier(.165,.84,.44,1), opacity .5s cubic-bezier(.165,.84,.44,1), background-color .15s ease-in-out.
- 0 &lt;video&gt; di HTML mentah; 0 &lt;iframe&gt;; 0 &lt;img&gt;; 0 &lt;h1&gt; (homepage adalah aplikasi JS — #app kosong di HTML mentah).

### §8A Durasi & easing (10 baris; Status V/B/X)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | .15s (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 2 | Transisi color | .15s (terukur di CSS) | ease-in (terukur di CSS) | Terverifikasi |
| 3 | Transisi transform | .25s (terukur di CSS) | ease-out (terukur di CSS) | Terverifikasi |
| 4 | Transisi all | .5s (terukur di CSS) | cubic-bezier(.165,.84,.44,1) (terukur di CSS) | Terverifikasi |
| 5 | Kata berputar "Brand [kata]" | tidak tercatat (JS-driven Vue, tidak ada durasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Tidak ada @beaconlabs88 di CSS | tidak ada @beaconlabs88 di CSS (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 7 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 8 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 9 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 0 &lt;h1&gt; di HTML mentah | 0 &lt;h1&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

## §10 Media
- Video: 0 di semua halaman; tidak ada yang diputar.
- Gambar: homepage 1 gambar HTML (potret "Andy Beacon Labs 88"), pending di tampilan pertama lalu decode. Setiap halaman 404: 0 gambar.
- Iframe: 0 di semua halaman.

## §11 Form & kontak
- Tidak ada form di halaman yang diobservasi.
- Kontak: TIDAK ADA email, alamat atau nomor telepon di mana pun — tidak di homepage, tidak di atas sub-page mana pun.
- Cookie banner: TIDAK ADA di halaman mana pun.

## §12 Catatan & temuan
- RAW vs BROWSER: HTML mentah homepage hanya 2.200 byte — aplikasi Vue dengan #app kosong; semua konten terlihat (wordmark, kata berputar, foto) di-render JS, sehingga 0 &lt;img&gt; / 0 &lt;h1&gt; di HTML mentah vs 1 gambar + teks besar di browser. Meta description mentah (tentang pindah ke California setelah 30+ tahun di New York) tidak terlihat secara visual dan tidak dibangun.
- Kelima sub-page gagal sebagai 404 Apache polos — kegagalan konten/routing situs, bukan kegagalan loading browser.
- TIDAK ADA mata uang "USD" di situs ini (0 di HTML mentah).
- H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1 (kelima sub-page H1 "Not Found").

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10.
