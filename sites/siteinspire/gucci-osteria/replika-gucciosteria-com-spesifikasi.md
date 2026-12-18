# Spesifikasi Replika 1:1 — Vespera 190 (vespera190.example)

- Nomor gabungan: 457 (DPS-500 #257)
- Sumber: SiteInspire
- Jenis: Situs restoran — pemilih lokasi (Vespera 190, Tokyo, Seoul). Satu layar + satu halaman lokasi.
- URL yang diminta: https://vespera190.example
- Diobservasi live: 28 November 2026, ~00:53–01:03 Asia/Riyadh (batch 52, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh, hover 2×, scroll naik-turun dan reload, satu halaman kedua dibuka (Vespera 190).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Tidak ada gambar hero atau headline konvensional.
- Halaman landing putih/krem dengan wordmark serif di tengah "Vespera 190" dan, di bawahnya, "da Massimo Bottura" dalam serif miring.
- Di bawahnya ticker yang bergeser, lalu tiga kartu foto.

## §2 Navigasi

- Header: "Vespera 190" (logo), "BOOK" dan ikon pencarian.

## §3 Body — Homepage, Sesuai Urutan Screenshot

- "Vespera 190"
- "da Massimo Bottura"
- Ticker (segmen tengah terlihat penuh): "Vespera 190 da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities." (ujung kiri dan kanan terpotong di screenshot: "[terpotong]" di tiap ujung).
- Kartu: "Vespera 190", "ITALY", "Discover more"; "TOKYO", "JAPAN", "Discover more"; "SEOUL", "KOREA", "Discover more".

## §4 Tombol / Tautan

- "BOOK" (kanan atas), ikon pencarian, dan tiga tautan "Discover more" pada kartu.
- Hover kartu Vespera 190 dan Tokyo 2× tidak menghasilkan zoom, overlay, atau perubahan warna yang terlihat di screenshot.

## §5 Produk / Harga

- Tidak ada harga yang terlihat di homepage.
- Tidak ada menu atau daftar hidangan yang terlihat di homepage — homepage adalah pemilih lokasi.

## §6 Warna / Tipografi (Kata-Kata Saja)

- Latar krem/putih, teks hitam, hijau gelap hanya dipakai di layar intro.
- Serif elegan kontras tinggi untuk judul dan nama kota; sans polos kecil untuk "Discover more" (digarisbawahi) dan ticker.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §7 Struktur

- Homepage satu layar — header, judul tengah, ticker, tiga kartu foto sama besar (interior restoran Vespera 190, hidangan Tokyo, ruang makan Seoul).
- Tidak ada footer yang terlihat di homepage; scroll dan End tidak menghasilkan konten lebih lanjut.

## §8 Animasi — Umum

- Load pertama menampilkan layar intro hijau gelap, lalu homepage putih muncul.
- Teks ticker bergeser ke kiri antar screenshot berurutan.

### §8A — Status Terverifikasi / BELUM (2/3)

1. Trigger: load. Elemen: layar intro / preloader. Efek: layar penuh hijau gelap dengan arc putih melengkung di bawah, lalu reveal ke homepage putih. Durasi: tidak tercatat. Status: TERVERIFIKASI.
2. Trigger: — (berjalan terus). Elemen: ticker / marquee. Efek: teks ticker bergeser ke kiri antar screenshot berurutan. Durasi: 25s linear infinite. Status: TERVERIFIKASI.
3. Trigger: hover. Elemen: kartu lokasi (Vespera 190, Tokyo). Efek: tidak ada efek yang terlihat. Durasi: tidak tercatat. Status: BELUM.

## §9 Halaman Kedua — Vespera 190

- URL: https://vespera190.example — Judul tab: "Homepage ⏤ Vespera 190".
- Dilihat lewat dialog cookie yang sama, redup: hanya teks yang dikutip di bawah ini yang dibangun; halaman di bawah dialog tidak teramati penuh.
- Header: "SHOP", "GIFT CARDS", "MENU", "RESERVATION", "ABOUT", "CHEF", "GIARDINO", "CONTACT", "//", ikon tas dan "Close Modal".
- Hero: "The Holiday Selection" dan "DISCOVER MORE".
- Dialog cookie tidak diklik, sehingga halaman di bawahnya tidak teramati penuh.

## §10 Footer

- Tidak ada footer yang terlihat di homepage.

## §11 Loading / Error

- Load pertama menampilkan layar intro hijau gelap penuh dengan arc putih melengkung di bawah dan hanya "ITALY" / "TOKYO" / "JAPAN" / "KOREA" yang sebagian terlihat di kaki layar; homepage putih kemudian muncul.
- Dua gambar kartu masih pending di screenshot pertama.
- Pada load kedua muncul dialog cookie yang menutupi kartu Tokyo, sehingga tautan "Discover more" di bawahnya tidak bisa diklik; halaman Vespera 190 dibuka di tab baru dari tautannya.
- Scrollbar horizontal terlihat di bawah halaman Vespera 190.
- Tidak ada halaman error, tidak ada login wall.

## §12 Cookie / Login / Formulir — dan Catatan Page Data

- Tidak ada banner cookie pada load pertama; pada load kedua (reload) muncul dialog "We Use Cookies" dengan "Continue without Accepting", "COOKIES SETTINGS", "ACCEPT ALL COOKIES" dan "Cookie Policy".
- Tidak ada yang diklik di dialog itu. Dialog cookie TIDAK dibangun — hanya dicatat di sini.
- Tidak ada prompt login. Tidak ada formulir yang diisi.
- H1: TIDAK TERCATAT — tidak ada tag `<h1>` di HTML mentah (judul "Vespera 190" di-render JS / kemungkinan SVG — teks itu juga tidak ketemu di chunk JS yang didownload; lihat INSPEKSI TERMINAL pada prompt final).
