# Spesifikasi Replika 1:1 — Currents Media West (currentsmediawest.example)

- Nomor gabungan: 442 (DPS-500 #242)
- Sumber: a design gallery
- Jenis: Arsip digital / pendamping pameran — sejarah perfilman Black di Amerika Serikat. Satu halaman panjang + satu halaman tema.
- URL: https://currentsmediawest.example
- Diobservasi live: 28 November 2026, ~00:28–00:36 Asia/Riyadh (batch 49, Environment 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover diuji pada baris tema, satu halaman kedua dibuka (Introduction).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- Latar nyaris hitam, huruf kapital condensed kuning-hijau pucat yang sangat besar memenuhi viewport: "1898-1971" (kecil, atas, dengan garis tipis), lalu "Currents Media West" dan "BLACK Currents Media West".
- Kiri bawah: "Scroll To Explore" dengan panah bawah.
- Bar atas: "Currents Media West" kiri, "EXPLORE THE THEMES" / "FILM & FILMMAKER DATABASE" / "INTERACTIVES" / "EDUCATION" / "INFO" / "SEARCH" kanan, dalam huruf kapital pucat kecil.

## §2 Navigasi

- Seperti §1; bar atas adalah bar gelap selebar penuh. Tidak ada hamburger yang terlihat di desktop.

## §3 Body — Homepage, Sesuai Urutan Screenshot

- Hero seperti §1.
- "THE FIRST DEFINITIVE LOOK AT BLACK FILMMAKING IN THE UNITED STATES." (label pucat kecil, kiri)
- Teks pucat besar: "Explore the dynamic history of Black Currents Media West, and the artists who created it, through a digital archive of nearly 300 objects and original scholarship."
- "FEATURED CONTENT" (label pucat kecil) dan, pada scroll berikutnya, daftar baris tema dalam huruf condensed pucat yang sangat besar, masing-masing dengan nomor:
  - "1 Introduction"
  - "2 Early Currents Media West, 1896–1915"
  - "3 Race Films"
  - "4 Music and Film"
  - "5 Stars & Icons"
  - "6 Freedom Movements"
  - "7 Agency"
  - Beberapa baris [terpotong] di tepi screenshot dalam satu tampilan ("Early Currents Media West, 1896–1915" / "Music and Film" terlihat penuh di tampilan berikutnya).
- "Theme Index" (label pucat kecil, di atas daftar di area footer).
- Teks intro footer, pucat di atas hitam, kiri: "Currents Media West IS A DIGITAL COMPANION TO THE EXHIBITION ORGANIZED BY THE HALLORAN MUSEUM OF MOVING IMAGE IN WESTPORT CITY, AND THE LAKESHORE INSTITUTE OF ARTS, PRESENTED AT THE HALLORAN MUSEUM AUGUST 21, 2022–APRIL 9, 2023 AND AT THE LAKESHORE INSTITUTE OF ARTS OCTOBER 15, 2023–JANUARY 28, 2024." / "Currents Media West 1898-1971 EXPLORES THE FILMMAKERS, MOVIE STARS, AND STORIES THAT SHAPED THE HISTORY OF BLACK Currents Media West."
- Kolom footer (terlihat): "FEATURED CONTENT" / "INTRODUCTION" / "EARLY Currents Media West, 1896–1915" / "RACE FILMS" / "MUSIC AND FILM" / "STARS & ICONS" / "FREEDOM MOVEMENTS" / "AGENCY"; "MOST POPULAR" / "SELECTED FILMS & FILMMAKERS"; "EXPLORE" / "TIMELINE" / "EDUCATION" / "BUY THE BOOK"; "ARCHIVE" / "SEARCH THE ARCHIVE" / "SELECTED FILMS" / "SELECTED FILMMAKERS" / "SELECTED COMPANIES"; "INFO" / "ABOUT" / "CONTACT" / "PRIVACY POLICY".
- Paling bawah: "Currents Media West" dalam huruf kapital outline abu gelap yang sangat besar, dan "© 2025 HALLORAN MUSEUM OF MOVING IMAGE".

## §4 Tombol / Tautan

- Tombol/tautan bar atas seperti §1; baris tema 1–7 adalah tautan; "MEET THE STARS", "Browse", "Connections" (di halaman kedua, lihat §9); tautan footer seperti §3.

## §5 Produk / Harga

- Tidak ada harga yang terlihat di homepage. "BUY THE BOOK" hanya tautan — tidak ada harga yang ditampilkan di screenshot.

## §6 Warna / Tipografi (Kata-Kata Saja)

- Latar nyaris hitam di seluruh halaman; huruf kapital condensed tinggi kuning-hijau pucat / krem pucat untuk heading dan baris tema; huruf kapital sans-serif pucat kecil untuk label dan navigasi; teks body dalam huruf sans-serif yang lebih terang dan lebih kecil. Sebuah film still berwarna kecil hanya muncul saat hover (lihat §8A.3). Latar gelap berbintik / bertekstur di screenshot.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## §7 Struktur

- Hero selayar penuh; satu pernyataan intro di tengah; indeks tema "FEATURED CONTENT" sebagai daftar vertikal tujuh baris besar; footer gelap dengan empat kolom tautan dan wordmark raksasa di paling bawah.
- Scroll panjang — sekitar empat kali scroll viewport sampai ke footer.

## §8 Animasi — Umum

- Sebuah fade-in lambat saat load pertama, dan preview hover pada daftar tema, adalah satu-satunya gerakan yang terlihat berubah antar screenshot.

### §8A — Status Terverifikasi / BELUM (1/4)

1. Trigger: load pertama. Elemen: teks hero "1898-1971 / Currents Media West / BLACK Currents Media West". Efek: screenshot pertama hampir seluruhnya hitam/abu gelap dengan hanya "1" samar yang terlihat; pada pengamatan ulang headline pucat penuh sudah fade-in. Durasi: tidak tercatat — perubahan teramati antar dua screenshot yang berjarak beberapa detik, tidak diukur waktunya. Status: TERVERIFIKASI tidak tercatat.
2. Trigger: scroll ke bawah/atas. Elemen: pernyataan intro dan baris tema. Efek: bagian muncul saat memasuki viewport; tidak ada jarak slide atau blur yang tertangkap dalam still. Durasi: tidak tercatat. Status: BELUM.
3. Trigger: hover / kursor di atas baris tema (teramati dengan kursor di atas "Music and Film"). Elemen: baris itu + sebuah film still berwarna kecil di tengah. Efek: teks baris terisi solid kuning-hijau pucat (baris lain tetap outline/berongga) dan sebuah gambar film berwarna kecil berbentuk persegi muncul menutupi tengah daftar. Durasi: tidak tercatat. Status: BELUM — reveal tanpa gerakan terukur.
4. Trigger: reload (load ke-2). Elemen: seluruh halaman. Efek: reload kembali ke posisi scroll sebelumnya di footer; tidak ada animasi intro baru yang tertangkap. Durasi: tidak tercatat. Status: BELUM.

## §9 Halaman Kedua — Introduction

- URL: https://currentsmediawest.example — Judul tab: "Introduction".
- Terlihat: sub-navigasi atas dalam huruf kapital hijau pucat kecil: "OVERVIEW" / "FEATURED ESSAY" / "RELATED FILMS" / "RELATED FILMMAKERS" / "MEDIA GALLERY" / "ESSAYS", dengan "Introduction" di kiri dan "1" di kanan.
- Heading condensed hijau sage yang sangat besar: "Introduction" dengan "1" besar di kanan.
- Di bawahnya, area gelap besar (area film/video yang hitam di screenshot) dengan caption huruf miring hijau kecil: "SOMETHING TENDER – THE EMBRACE (1898)".
- Lalu: "THEME OVERVIEW" (label hijau kecil, kiri) dan, kanan, kutipan: ""History is not the past. It is the present. We carry our history with us. We are our history." — Josiah Bellweather, 1980 [1]" dan paragraf: "The first of Currents Media West's seven galleries, "Introduction," offers visitors a contemplative gloss on the exhibition's broader themes through a quartet of moments: a quote, a work of contemporary art, and two versions of the same short film."
- Heading-heading berikutnya yang terlihat di tampilan halaman: "FEATURED ESSAY" / "What Is Black Currents Media West?", "RELATED FILMS" / "Something Tender—The Embrace 1898", "RELATED FILMMAKERS" / "Gracie Bowman Actor" / "Silas Sutter Actor", "MEDIA GALLERY", "ESSAYS".
- Tautan "MEET THE STARS", "Browse", "Connections" tercatat di §4 sebagai tautan di halaman kedua; posisi pastinya di halaman kedua tidak dirinci dalam tampilan halaman kedua di atas.

## §10 Footer

- Seperti §3, di homepage maupun halaman kedua (footer halaman kedua tidak sepenuhnya di-screenshot; footer homepage dikutip di atas).

## §11 Loading / Error

- Load pertama menampilkan layar nyaris hitam sebelum headline fade-in — ini intro situs, bukan error.
- Area film di halaman Introduction hitam di screenshot dan satu gambar masih loading saat diambil sampelnya.
- Tidak ada login wall, tidak ada halaman error.

## §12 Cookie / Login / Formulir

- Tidak ada banner cookie yang terlihat di screenshot mana pun.
- Tidak ada prompt login. Tidak ada formulir yang diisi. Tidak ada banner cookie yang diklik.
