# PROMPT FINAL — REPLIKA Stillwater Goods Systems

Bangun ulang website Stillwater Goods Systems (https://stillwatergoodssystems.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim (termasuk teks Jepang). Jangan ubah angka/tanggal. Jangan invent isi halaman /collection/ dan /how-to-buy/ di luar judul. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Menu beranda memakai tulisan vertikal kanan-ke-kiri. Foto/gambar berhak cipta diganti panel berlabel dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video).

# SPESIFIKASI REPLIKA — Stillwater Goods Systems

- URL: https://stillwatergoodssystems.example
- Jenis situs: situs resmi merek fesyen (fashion — koleksi tahunan, penjualan terbatas, toko online biasanya tidak buka)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stillwater Goods Systems (ケイスケカンダ)
- URL: https://stillwatergoodssystems.example
- Jenis situs: situs resmi merek fesyen "Stillwater Goods Systems" karya desainer "神田恵介" (koleksi baru tahunan, penjualan terbatas, toko online biasanya tidak buka)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Stillwater Goods Systems (ケイスケカンダ) 公式サイト"

## §2. PETA SITUS

Situs BANYAK HALAMAN: beranda menu + /profile/ + /collection/ + /how-to-buy/ + /commons/news/form/inquiry.html; halaman 404 untuk /pricing/, /about/, /blog/, /contact/, /careers/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Profile ("Stillwater Goods Systemsとは") | /profile/ | Nav "Stillwater Goods Systemsとは" |
| Collection ("新作発表会") | /collection/ | Nav "新作発表会" |
| How to buy ("購入方法") | /how-to-buy/ | Nav "購入方法" |
| Inquiry ("お問い合わせ") | /commons/news/form/inquiry.html | Nav "お問い合わせ" |
| Pricing | /pricing | 404 (judul "エラー ｜ Stillwater Goods Systems(ケイスケカンダ) 公式サイト", teks "404 page not found　申し訳ありませんが、お探しのページは見つかりません。" diulang sebagai latar; hanya tautan logo "Stillwater Goods Systems" ke beranda dan "© 2005-2018 Candyrock Co., Ltd."); padanan live terdekat: /how-to-buy/ ("購入方法"), tanpa harga |
| About | /about | 404 yang sama; padanan live terdekat: /profile/ ("Stillwater Goods Systemsとは") |
| Blog | /blog | 404 yang sama; tidak ada padanan langsung yang diverifikasi, terdekat yang dibuka: /collection/ ("新作発表会") |
| Contact | /contact | 404 yang sama; padanan live: /commons/news/form/inquiry.html |
| Careers | /careers | 404 yang sama; padanan live terdekat: halaman "お問い合わせ" di atas, dengan pilihan "求人・インターンについて" |

Catatan peta situs:

- Beranda hanya satu layar menu — tulisan vertikal, kanan ke kiri — di latar krem; scroll tidak menampilkan konten tambahan; tidak ada footer terlihat.
- Nav beranda (tulisan vertikal, kanan ke kiri): "Stillwater Goods Systems", "Stillwater Goods Systemsとは", "ブランドの歴史", "新作発表会", "イベント", "SNS", "購入方法", "コラボレーション", "ファンクラブ", "MADE IN YOU", "お問い合わせ".

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Krem | #F5EFE3 | Latar utama beranda |
| Hitam | #1A1A1A | Teks utama |
| Putih | #FFFFFF | Latar halaman isi |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font serif Jepang untuk judul dan menu vertikal (teramati).
- Font sans-serif untuk teks tubuh dan form (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.
- Menu beranda memakai tulisan vertikal (tategaki), kolom dibaca kanan ke kiri.

## §5. LAYOUT UMUM

- Beranda: satu layar penuh latar krem; menu vertikal kolom-kolom kanan ke kiri; logo "Stillwater Goods Systems" sebagai H1 (gambar/logo); tidak ada tombol hero, tidak ada section, tidak ada footer.
- Halaman isi: layout horizontal biasa; H1 di atas; konten di bawah.
- Halaman 404: teks "404 page not found　申し訳ありませんが、お探しのページは見つかりません。" diulang sebagai latar; tautan logo "Stillwater Goods Systems" ke beranda; "© 2005-2018 Candyrock Co., Ltd."

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://stillwatergoodssystems.example):

1. Menu vertikal — "Stillwater Goods Systems", "Stillwater Goods Systemsとは", "ブランドの歴史", "新作発表会", "イベント", "SNS", "購入方法", "コラボレーション", "ファンクラブ", "MADE IN YOU", "お問い合わせ" — satu layar, latar krem. Tidak ada section lain; scroll tidak menampilkan konten tambahan; tidak ada footer.

Profile (/profile/): H1 "Stillwater Goods Systemsとは"; ringkasan isi — merek dimulai 2005 setelah Waseda dan Bunka Fashion, merayakan 20 tahun pada 2025; pakaian digambarkan seperti karakter dalam cerita, pemakainya adalah tokoh utama, dan merek ingin membuat pakaian untuk tantangan dan pertemuan baru; konten kunci: "1", tautan "目次へ戻る", gambar "Stillwater Goods Systems".

Collection (/collection/): halaman "新作発表会" — isi di luar judul tidak tercatat di observasi.

How to buy (/how-to-buy/): halaman "購入方法" — isi di luar judul tidak tercatat di observasi; tautan "オンラインストア" tidak dibuka.

Inquiry (/commons/news/form/inquiry.html): H1 "お問い合わせ"; langkah "入力", "確認", "完了"; "※必須入力です"; bidang formulir: "御名前 ※", "姓", "名", "漢字フルネームでご記入下さい。", "メールアドレス ※", "電話番号 ※", "お問い合わせの種別 ※", "お仕事のご依頼", "デザイナーへのメッセージ", "商品について", "発表会について", "求人・インターンについて", "その他", "お問い合わせの内容 ※", tombol "確認画面へ".

Halaman 404: judul "エラー ｜ Stillwater Goods Systems(ケイスケカンダ) 公式サイト"; teks "404 page not found　申し訳ありませんが、お探しのページは見つかりません。" (diulang sebagai latar); tautan logo "Stillwater Goods Systems" ke beranda; "© 2005-2018 Candyrock Co., Ltd."; tidak ada tombol.

## §7. PER SECTION

- Beranda: menu vertikal (tulisan vertikal, kanan ke kiri) — "Stillwater Goods Systems", "Stillwater Goods Systemsとは", "ブランドの歴史", "新作発表会", "イベント", "SNS", "購入方法", "コラボレーション", "ファンクラブ", "MADE IN YOU", "お問い合わせ"; H1 "Stillwater Goods Systems" (gambar/logo); tidak ada subteks; tidak ada tombol hero; tidak ada section; tidak ada footer.
- Profile: H1 "Stillwater Goods Systemsとは"; ringkasan isi seperti di §6 (ringkasan observasi, bukan teks verbatim panjang); "1"; tautan "目次へ戻る"; gambar "Stillwater Goods Systems".
- Collection: judul "新作発表会"; isi tidak tercatat di observasi — replika memakai panel berlabel jujur.
- How to buy: judul "購入方法"; isi tidak tercatat di observasi — replika memakai panel berlabel jujur; tautan "オンラインストア" tidak dibuka.
- Inquiry: H1 "お問い合わせ"; "入力", "確認", "完了"; "※必須入力です"; bidang seperti di §6; tombol "確認画面へ".
- Harga: tidak ada harga, paket, tarif, atau angka uang yang terlihat di halaman yang dibuka (beranda, /profile/, /collection/, /how-to-buy/, /pricing, /about, /blog, /contact, /careers, dan formulir "お問い合わせ"). Angka yang terlihat hanya tahun dan nomor halaman, bukan uang.
- Loader: tidak ada loader atau preloader yang terlihat pada pemuatan awal maupun dua kali reload beranda; halaman langsung menampilkan menu. Durasi: tidak tercatat.
- Video: tidak ada <video>, video tersemat, autoplay, pemutar, atau durasi yang terlihat di halaman yang dibuka.
- Cookie banner / pop-up / modal / form: tidak ada spanduk cookie, pop-up, atau modal yang terlihat; tidak ada yang diklik. Satu-satunya formulir yang terlihat adalah formulir "お問い合わせ" pada §6; formulir tidak diisi atau dikirim.

## §8. KOMPONEN & INTERAKSI

- Menu vertikal beranda (tulisan vertikal, kanan ke kiri).
- Form "お問い合わせ" tiga langkah ("入力", "確認", "完了").
- Tidak ada scroll reveal (scroll beranda tidak mengubah tampilan), carousel, marquee, counter, efek mengetik, atau hover yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll halaman | Scroll | Halaman di-scroll; tampilan tidak berubah — hanya satu layar menu di latar krem, tidak ada konten tambahan | tidak tercatat | V |
| 2 | Halaman "/history/" ("ブランドの歴史") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 3 | Halaman "/sns/" ("SNS") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 4 | Halaman "/collaboration/" ("コラボレーション") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 5 | Halaman "/fanclub/" ("ファンクラブ") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 6 | Halaman "/madeinyou/" ("MADE IN YOU") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 7 | Halaman "/farm/release.pdf" ("イベント") | Klik | Halaman tidak dibuka/diuji | tidak tercatat | B |
| 8 | Tautan "オンラインストア" di "/how-to-buy/" | Klik | Tautan tidak dibuka/diuji | tidak tercatat | B |
| 9 | Pengiriman form "お問い合わせ" | Klik | Form tidak diisi/dikirim | tidak tercatat | B |
| 10 | Efek hover | Hover | Efek hover tidak terverifikasi | tidak tercatat | B |
| 11 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 12 | Loader / preloader | Page load | TIDAK ADA loader atau preloader yang terlihat di load awal maupun di kedua reload beranda | tidak tercatat | X |
| 13 | Video | Page load | TIDAK ADA video, video embedded, autoplay, video player, atau durasi video yang terlihat di halaman yang dibuka | tidak tercatat | X |
| 14 | Cookie banner | Page load | TIDAK ADA cookie banner yang terlihat | tidak tercatat | X |
| 15 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 16 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 17 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 18 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 19 | Counter animasi | Scroll | TIDAK ADA counter animasi yang terverifikasi | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 21 | Scroll-reveal | Scroll | TIDAK ADA scroll-reveal — scroll beranda tidak mengubah tampilan | tidak tercatat | X |
| 22 | Autoplay | Page load | TIDAK ADA autoplay yang teramati | tidak tercatat | X |

Documented: 1 movement(s). Not observed: 21 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://stillwatergoodssystems.example — dicek terminal 27 Nov 2026, homepage 4.620 byte, CSS 2 file, total 29.259 karakter (kiso.css 18.397; style.css 10.862). Tidak ada blok `<style>` inline.
- Font: a-otf-ryumin-pr6n (serif, body), utopia-std (serif). Tidak ada woff2 di HTML mentah.
- Warna token: latar #f0ede3 (krem), teks #5d5d5d, #fff, #ddd.
- Prompt box / elemen utama: H1 berupa logo gambar (`<h1 class="logo"><img src="/assets/img/logo-v.svg" alt="Stillwater Goods Systems">`) — tanpa ukuran teks; tidak ada form/prompt box di homepage.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Dialog (.dialog) muncul/hilang | 300ms | — (display/overlay/opacity, --duration: 0.3s) | CSS, .dialog |
  | Tombol tutup dialog (.dialog__close-button) | 200ms | — (transition: 0.2s) | CSS |
  | Backdrop dialog | 300ms | — (opacity var(--duration)) | CSS, .dialog::backdrop |
- Layout & mobile: tidak ada breakpoint responsif di CSS (hanya @media print dan forced-colors); container max-width satu-satunya di CSS: calc(300px); radius tidak ada di CSS; font-size tersering calc(12rem/16)=12px, 1.25rem, 0.875rem; `prefers-reduced-motion` tidak ada.
- Yang BELUM TERAMATI: tidak ada @keyframes / animation sama sekali di CSS; dialog 300ms tidak dipetakan ke §8A — tidak ada modal/pop-up yang teramati live (baris 15–16 §8A X), perlu verifikasi ulang apakah .dialog itu menu/modal situs; durasi scroll, hover, layout mobile tidak ada di CSS; tidak ada elemen `<video>` di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Menghubungi: nav "お問い合わせ" → /commons/news/form/inquiry.html → isi "御名前 ※", "メールアドレス ※", "電話番号 ※", "お問い合わせの種別 ※", "お問い合わせの内容 ※" → "確認画面へ" → "確認" → "完了" (tidak diisi/dikirim).
- Membeli: nav "購入方法" → /how-to-buy/ → tautan "オンラインストア" (tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga; tidak ada loader; tidak ada video; tidak ada cookie banner, pop-up, atau modal; tidak ada carousel, marquee, counter, efek typing, atau scroll-reveal; tidak ada footer di beranda.

## §12. YANG BELUM PASTI

- "/history/", "/sns/", "/collaboration/", "/fanclub/", "/madeinyou/", "/farm/release.pdf" ("イベント"), tautan "オンラインストア" di "/how-to-buy/", efek hover, serta harga/video/animasi di halaman yang tidak dibuka.
- CATATAN REPLIKA: isi halaman /collection/ ("新作発表会") dan /how-to-buy/ ("購入方法") di luar judul tidak tercatat di observasi — replika memakai panel berlabel jujur, JANGAN invent isinya. Teks ringkasan halaman /profile/ adalah ringkasan observasi, bukan teks verbatim panjang situs asli. Tautan nav yang halamannya tidak dibuka mengarah ke "#" dengan catatan. Langkah "確認" pada form "お問い合わせ" di replika menampilkan data yang diisi dan tombol kembali — perilaku pengiriman tidak diuji di situs asli. Menu vertikal beranda memakai writing-mode vertikal; urutan kolom kanan ke kiri dipertahankan.
