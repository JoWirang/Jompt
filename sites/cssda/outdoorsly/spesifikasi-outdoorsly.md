# Spesifikasi — Cinder Works One (batch 235, #1173)

Situs: https://cinderworksone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl mengembalikan 16 byte "error code: 522").

## §1 Ringkasan
- Situs TIDAK PERNAH dimuat — keenam URL mengembalikan halaman error Cloudflare, tanpa redirect, setiap judul tab "cinderworksone.example | 522: Connection timed out". Dicoba di dua environment: Environment 1 (12:19–12:22 +03) dan Environment 2 (12:23–12:26 +03), hasil sama.
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang terlihat; tidak ada yang diklik (bahkan kontrol "Click to reveal" di halaman error pun tidak diklik); tidak ada yang ditutup.
- Halaman error Cloudflare: H1 "Connection timed out", label "Error code 522"; status "Browser — Working", "Cloudflare — Working", "cinderworksone.example — Host — Error"; H3 "Browser", "Cloudflare", "Host"; H2 "What happened?", "What can I do?"; H3 "If you're a visitor of this website:", "If you're the owner of this website:".
- Sub-copy diringkas: koneksi awal antara jaringan Cloudflare dan server web asal kehabisan waktu; pengunjung disuruh mencoba lagi dalam beberapa menit; pemilik disuruh menghubungi penyedia hosting.
- TIDAK ada H1 situs, heading, produk, layanan, harga, testimoni, detail kontak footer, email, telepon, atau alamat yang terlihat, karena tidak ada konten situs yang dimuat.
- 0 video, 0 iframe di listing. Lokasi Cloudflare: "Dallas" (Environment 1), "Detroit" (Environment 2).
- KANDIDAT PENGGANTIAN PENUH: keenam halaman dibangun hanya sebagai catatan halaman error Cloudflare, dan diganti penuh begitu observasi langsung berhasil.

## §2 Struktur halaman
- `index.html` — catatan halaman error Cloudflare (H1 "Connection timed out" + "Error code 522" + status + "What happened?" / "What can I do?" + panel catatan).
- `pricing.html` — catatan halaman error yang sama.
- `about.html` — catatan halaman error yang sama.
- `blog.html` — catatan halaman error yang sama.
- `contact.html` — catatan halaman error yang sama.
- `careers.html` — catatan halaman error yang sama.
- `style.css` — gaya (halaman error putih polos).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Satu-satunya halaman yang ditampilkan adalah halaman error Cloudflare — satu layar error pendek, tanpa header situs, hero, konten, atau footer.
- H1 "Connection timed out" SEEN di viewport + label "Error code 522".
- Status: "Browser — Working", "Cloudflare — Working", "cinderworksone.example — Host — Error".
- H2 "What happened?" + H2 "What can I do?" + H3 "If you're a visitor of this website:" + H3 "If you're the owner of this website:".
- Scroll 0,7 layar tidak mengungkapkan konten situs; Home tidak mengubah halaman; reload mengembalikan error yang identik.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing mengembalikan halaman Cloudflare "Connection timed out / Error code 522" yang sama di URL yang diminta, dengan judul tab yang sama. Tidak ada H1 sub-halaman, salinan atas, atau fakta kunci yang dapat diamati. Tidak ada konten situs yang terlihat di atas halaman mana pun.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat.
- Animasi: tidak ada yang teramati di halaman error.
- Gambar: 0 terdekod, 0 pending, 0 tidak tersedia di listing.

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font dan warna tidak tercatat; build memakai sans-serif netral (putih, teks gelap).

## §7 Animasi — ringkasan
- Keyframes: tidak tercatat (terminal diblokir).
- Tidak ada gerakan teramati di halaman error.
- Loader: tidak tercatat (terminal diblokir).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 2 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 3 | Halaman error 522 (statis, tidak ada gerakan) | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 5 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 6 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 7 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | Jumlah video mentah | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Jumlah iframe mentah | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 4/20.

## §9 Media
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat. Gambar: 0 terdekod, 0 pending, 0 tidak tersedia.

## §10 Testimoni
- Tidak ada bagian testimoni; tidak ada nama testimoni — tidak ada konten situs yang dimuat.

## §11 Harga
- Tidak ada harga — tidak ada konten situs yang dimuat.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl homepage mengembalikan 16 byte ("error code: 522"). Tidak ada file CSS yang dapat diambil; semua nilai CSS BELUM TERAMATI. Tanpa bypass, sesuai panduan.
- **Raw HTML:** tidak tersedia (terminal diblokir). H1 mentah tidak tercatat; jumlah video/iframe mentah tidak tercatat.
- **Raw vs browser — video/iframe:** mentah tidak tercatat; listing browser 0 = 0.
- **Timestamp dan Ray ID per kunjungan TIDAK dibangun dan TIDAK masuk SPOT** (string per-kunjungan browser, preseden Moneda b108). Lokasi Cloudflare berbeda antar environment ("Dallas" vs "Detroit") — hanya dicatat di sini.
- **Tab title:** keenam halaman "cinderworksone.example | 522: Connection timed out".
- **Redirect:** tidak ada; setiap URL akhir persis URL yang diminta.
- **§8A counts:** V=4, B=6, X=0. Filled: 4/20.
