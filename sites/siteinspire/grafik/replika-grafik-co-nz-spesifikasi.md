# Spesifikasi Replika 1:1 — Loom Works Digital (loomworksdigital.example)

- Nomor gabungan: 476 (DPS-500 #276)
- Sumber: SiteInspire
- Jenis: Portofolio Studio Desain & Pengembangan Web
- URL: https://loomworksdigital.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:35 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2×, halaman About dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Loom Works Digital
- Deskripsi: studio desain dan pengembangan web di Wellington, Selandia Baru; dijalankan oleh solo designer dan developer Nick de Jardine.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://loomworksdigital.example
- Halaman kedua yang dibuka: About — https://loomworksdigital.example
- Menu overlay: "Work", "About Loom Works Digital", "Draw Something", "Drawing Gallery", "Guestbook", "Instagram".

## 3. Header & Navigasi

- Bar atas hitam tetap (fixed) di atas halaman: "Loom Works Digital®" di kiri, "MENU" di tengah, dan ikon mute/speaker di kanan.
- Klik "MENU" membuka overlay hitam layar penuh berisi daftar menu, teks studio, alamat, email, dan penghitung pengunjung.
- Overlay menu dibangun sebagai view kedua di file yang sama, tanpa animasi buka.

## 4. Hero / Cover

- Headline besar tebal berwarna oranye-merah di atas potret hitam-putih:
  - "Loom Works Digital, DESIGN & DEVELOPMENT WELLINGTON, NEW ZEALAND"
- Potret dan headline memudar masuk (fade-in) saat halaman dimuat dan saat reload.

## 5. Bagian Homepage

- Homepage berupa satu kolom yang sangat panjang berisi foto-foto proyek besar dengan caption kecil, di atas latar abu-abu pucat kekuningan dan putih.
- Teks/caption yang terlihat, sesuai urutan di halaman:
  - "Tom Gould"
  - "SOME DESIGN GOALS."
  - "BEINGS is an online directory to represent, explore, discover, and cast Aotearoa's POC, Rainbow, and Disabled talent."
  - "are often misrepresented because roles are given to those without lived experience."
  - "Digital design, Digital development, Identity design"
  - "2025—"
  - "If this project didn't feel so good, would it look so good?"
  - "A lot of people come to us as a big design studio, but they're very small and fast. The people at Loom Works Digital are super collaborative and open to ideas."
  - "I spent the first 18 years of my life wanting to be an astronaut."
  - "By Colour"
  - "By Type"
  - "Lloyd Platt"
  - "BEN PEARCE"
- Dekat kaki halaman terdapat area "Draw Something": area gambar pucat dengan outline persegi oranye dan tombol pensil ungu. Menggambar tidak diuji, jadi area ini dibangun sebagai area gambar statis.

## 6. Daftar Work

- Proyek yang namanya teramati di homepage:
  - "Tom Gould"
  - "Lloyd Platt"
  - "BEN PEARCE"
  - "BEINGS"
- Gambar proyek Michael McManus teramati saat hover (outline oranye muncul di sekelilingnya).
- Nama proyek lain tidak teramati secara legibel dan tidak dilengkapi.

## 7. Footer

- Tidak ada footer yang dibangun: teks kontak/copy footer tidak terbaca di screenshot — area footer tampak sebagai kanvas yang sangat pucat dan samar, sehingga footer hanya dicatat di §12.

## 8. Animasi & Interaksi

- Saat load/reload, potret hero dan headline oranye memudar masuk (fade-in).
- Saat scroll, bagian-bagian proyek tampil (reveal) dan gambar bergerak/parallax terhadap bar atas yang tetap.
- Saat hover di atas gambar proyek, outline oranye muncul di sekeliling gambar (teramati pada gambar Michael McManus) — muncul tanpa gerakan teramati.
- Klik "MENU" membuka overlay hitam layar penuh — terbuka tanpa slide/fade teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Fade-in potret hero dan headline oranye | Load/reload halaman | Terverifikasi | 650 ms, cubic-bezier(0.76,0,0.24,1) |
| 2 | Reveal bagian proyek dan parallax gambar saat scroll | Scroll, homepage | Terverifikasi | 650 ms, cubic-bezier(0.45,0,0.55,1) |
| 3 | Outline oranye muncul di sekeliling gambar proyek | Hover, gambar proyek | BELUM TERAMATI | tidak tercatat |
| 4 | Overlay MENU hitam layar penuh terbuka | Klik MENU | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 2. Belum teramati: 2 (No. 3, 4).

## 9. Warna & Tipografi

- Latar: putih dan abu-abu pucat kekuningan; bar atas dan overlay menu hitam; teks hitam.
- Oranye-merah dipakai untuk headline hero dan outline tipis di area gambar dekat kaki halaman; tombol pensil di area "Draw Something" ungu.
- Headline sangat besar dan tebal; caption proyek kecil; teks menu overlay putih di atas hitam.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — About

- URL: https://loomworksdigital.example
- Halaman About berlatar pucat dengan paragraf-paragraf berikut (verbatim):
  - "On the web, your brand only exists when someone visits. It's not the logo. It's not the colours sitting in a brand book nobody opens. It's the thing itself, alive for the few seconds a stranger decides whether you're worth their attention."
  - "Most people treat their website as the last item on the list. The place the brand gets parked once the real work is done. So it gets shoved into a template, or handed along a chain of people who never met the brand. It loads, it works, and it's forgotten by morning."
  - "I believe the website is the brand, not a container for it. It's the one that's alive, and everything else is just paper."
  - "So I make sites that feel like someone is home. A guest arrives empty handed and leaves carrying your name."
  - "I draw it and I build it. Nothing is handed off, so nothing is lost. Every decision stays connected to the original idea, right down to the way the site moves, responds and feels."
  - "It's the way I've always done it."
- Heading di halaman About: "Profile", "Clients", "Press", "Recognition" — isi di bawah heading-heading tersebut tidak terbaca secara legibel di screenshot dan tidak dilengkapi.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Semua foto proyek direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Penghitung live di overlay menu — "Hello Visitor 41,219." dan "1 Online." — adalah copy dinamis di situs asli; di build keduanya dibangun apa adanya sebagai teks tersebut.
- Area "Draw Something" dibangun sebagai area gambar statis; fungsi menggambar tidak diuji dan tidak direplika.
- Tidak ada pesan error saat pemuatan; kedua kali muat identik.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Footer: teks kontak/copy footer tidak terbaca di screenshot (area footer sangat pucat dan samar) — jangan karang isi footer.
- Teks overlay menu (verbatim):
  - "Loom Works Digital is a studio making websites that define brands. It's run by solo designer and developer Nick de Jardine."
  - "Level 1, 85 Victoria Street, Te Aro, Wellington, 6011, New Zealand"
  - "hello@loomworksdigital.example"
  - "Hello Visitor 41,219."
  - "1 Online."
- Tidak ada banner cookie/consent yang terlihat di homepage maupun halaman About.
- Preloader yang memudar (1,6 detik) dan shimmer di area "Draw Something" adalah indikator loading, bukan animasi §8A — nilainya hanya tercatat di section INSPEKSI TERMINAL prompt.md.
- Hover outline oranye: di CSS situs hanya ada outline oranye untuk `:focus-visible`, tidak ada aturan hover-outline — konsisten dengan status BELUM TERAMATI di §8A.
- Isi di bawah heading "Profile", "Clients", "Press", dan "Recognition" di halaman About tidak teramati; tidak dilengkapi.
