# Spesifikasi — Kaede-Rin LatticeCore East ROOMS (batch 241, #1201)

Situs: https://latticecoreeast.example (redirect ke https://latticecoreeast.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Beranda: https://latticecoreeast.example — redirect dari https://latticecoreeast.example ke www; judul tab "楓林学院大学".
- TIDAK ADA H1 di beranda (listing maupun screenshot). Teks overlay hero "人は、人に学ぶのだ。人は、人と学ぶのだ。" bukan H1.
- Header putih fixed di atas (logo "楓林学院大学 / Kaede-Rin LatticeCore East", tombol donasi "ご寄付のお願い(楓林学院パイオニア基金)", ikon lokasi, surat, pencarian, menu hamburger); bilah vertikal tepi kanan fixed (Instagram, X, Facebook, tombol biru "受験生サイト", tombol kuning "資料請求"); tombol kembali ke atas "^" kanan bawah muncul setelah scroll.
- Hero berperilaku seperti video (spinner di tengah, lalu gambar aula dan ruang kelas; tombol Pause; progres video 0–03:01); di bawah hero banner merah fakultas baru 2028 dan banner kuning "合格発表 / 志願者速報".
- /pricing, /blog, /contact, /careers semuanya halaman 404 yang sama (H1 "ページが見つかりませんでした 404 Page Not Found" SEEN; H2 "お探しのページは見つかりませんでした" SEEN).
- /about: H1 "楓林学院大学について About Kaede-Rin LatticeCore East" — bagian Jepang SEEN di kotak biru gelap; bagian Inggris listing-only.
- TIDAK ADA HARGA di mana pun; TIDAK ADA testimoni; TIDAK ADA alamat e-mail di footer.
- Footer dua kampus: 東キャンパス "〒000-0001", "架空市東区一番町1-1", "TEL.000-000-0000"; 西キャンパス "〒000-0002", "架空市西区二番町2-2", "TEL.000-000-0000"; "© KAEDE-RIN LatticeCore East.".
- 0 `<video>` di listing; 1 iframe (video-embed "楓林学院大学　新・第1体育館").

## §2 Struktur halaman
- `index.html` — beranda (header fixed + bilah kanan fixed + hero video + banner merah/kuning + NEWS + 第1体育館 + EVENT + 楓林学院大学を知る + 学部・大学院 + footer dua kampus + back-to-top). TIDAK ADA H1.
- `pricing.html` — halaman 404 (H1 "ページが見つかりませんでした 404 Page Not Found" + H2 "お探しのページは見つかりませんでした" + breadcrumb + peta situs "楓林学院大学について" + header + footer).
- `about.html` — halaman about (breadcrumb + area hero kosong + H1 "楓林学院大学について About Kaede-Rin LatticeCore East" + 6 bagian listing-only + header + footer).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (putih + biru #003396 / #0184dc; Japanese gothic sans + Japanese mincho serif; token terukur dari terminal).
- `script.js` — catatan + header dan bilah kanan fixed.

## §3 Homepage
- Atas (SEEN): header putih seperti di atas; area hero berupa video yang pada awalnya kosong/abu-abu dengan lingkaran pemuatan (spinner) di tengah, lalu setelah scroll memutar gambar interior aula dan ruang kelas. Di bawah hero ada banner merah tentang fakultas baru 2028 dan banner kuning "合格発表 / 志願者速報".
- H1: TIDAK ADA. Teks hero yang TERLIHAT setelah Home: "人は、人に学ぶのだ。人は、人と学ぶのだ。" — ini adalah teks overlay video, bukan H1.
- Sub-copy (diringkas): beranda adalah situs universitas berbahasa Jepang yang menampilkan berita, acara, pengenalan universitas, fakultas/pascasarjana, dan informasi penerimaan; tidak ada teks penjualan produk.
- Heading dalam urutan halaman: H2 "NEWS" — SEEN; H2 "楓林学院大学　新・第1体育館" — SEEN; H2 "EVENT" — SEEN; H2 "楓林学院大学を知る" — SEEN; H2 "学部・大学院" — SEEN; H3 "Faculty of Economics 経済学部" — SEEN; H3 "Faculty of Business Administration 経営学部" — SEEN; H3 "Faculty of Law 法学部" — SEEN; H3 "Faculty of Humanities 人文学部" — SEEN; H3 "Faculty of Engineering 工学部" — SEEN; H3 "Graduate School 大学院" — SEEN.
- Fakultas (nama persis): 経済学部 (経済学科, 地域経済学科), 経営学部 (経営学科, 経営情報学科), 法学部 (法律学科, 政治学科), 人文学部 (日本文化学科, 英米文化学科), 工学部 (社会環境工学科, 建築学科, 電子情報工学科, 生命工学科), dan 大学院 (経済学研究科, 経営学研究科, 法学研究科, 文学研究科, 工学研究科). TIDAK ADA HARGA: secara eksplisit tidak ada harga apa pun di beranda.
- Footer (string persis, SEEN): 東キャンパス — "〒000-0001", "架空市東区一番町1-1", "TEL.000-000-0000"; 西キャンパス — "〒000-0002", "架空市西区二番町2-2", "TEL.000-000-0000"; "© KAEDE-RIN LatticeCore East.". Tidak ada alamat e-mail di footer.

## §4 Sub-halaman
- /pricing, /blog, /contact, /careers — keempatnya menampilkan halaman 404 yang sama. H1 SEEN: "ページが見つかりませんでした 404 Page Not Found" (bagian Jepang besar TERLIHAT; "404 Page Not Found" kecil di atasnya juga TERLIHAT). H2 SEEN: "お探しのページは見つかりませんでした". Isi atas diringkas: halaman yang diakses mungkin telah dihapus, diubah, atau saat ini tidak tersedia, dan pengunjung diarahkan kembali ke halaman utama, tautan peta situs, atau pencarian situs. Fakta kunci di atas: breadcrumb "> ページが見つかりませんでした" TERLIHAT; bagian peta situs "楓林学院大学について" mulai muncul di bawahnya. Judul: "ページが見つかりませんでした | 楓林学院大学".
- /about: URL akhir https://latticecoreeast.example H1: "楓林学院大学について About Kaede-Rin LatticeCore East" — bagian Jepang "楓林学院大学について" SEEN di kotak biru gelap di bawah area hero; bagian Inggris "About Kaede-Rin LatticeCore East" hanya-daftar. Breadcrumb SEEN: beranda > "楓林学院大学について". Tidak ada paragraf isi di bagian atas; area gambar hero tampak kosong/putih dan 1 gambar dilaporkan masih pending saat tangkapan diambil. Fakta kunci di atas (hanya-daftar, di bawah lipatan atas): bagian "大学概要 / Overview", "歴史・伝統 / History, Traditions", "校章・校旗・シンボルマーク・学歌・学生歌 / Logos, Songs", "大学の取組", "大学紹介パンフレット・学報", dan "キャンパス・交通アクセス". Judul: "楓林学院大学について | 楓林学院大学".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (video-embed "楓林学院大学　新・第1体育館"); 6 di HTML mentah. Gambar: 20 `<img>` di HTML mentah.
- Animasi teramati: frame hero berubah antar tangkapan (aula → ruang kelas berisi mahasiswa); indikator progres video berubah (misalnya dari 0 ke 03:01 pada satu tampilan); spinner pemuatan awal berputar. Tidak ada durasi yang diukur atau diperkirakan.
- Kegagalan: hero awalnya kosong abu-abu dengan spinner; setelah reload hero kembali kosong putih/abu-abu selama setidaknya sekitar 5 detik pengamatan. Selain itu gambar-gambar lain dilaporkan decoded tanpa yang tidak tersedia pada tangkapan yang diperiksa.
- Varian setelah reload: tata letak, header, dan banner sama; hero kembali kosong dan progres video kembali ke 0; tidak ada perubahan isi yang TERLIHAT.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: biru #003396 (6×), biru #0184dc (8×), gelap #013 (11×), #fff (69×), #000 (24×), #444 (11×), teks #231815, abu #e5e5e5, latar #f7f7f7.
- Font: a Japanese gothic sans stack (body) + a Japanese mincho serif stack (judul serif).

## §7 Animasi — ringkasan
- Keyframes di CSS (1): swiper-preloader-spin (1s infinite linear).
- Durasi terukur: transisi .15s / .2s / .3s (tersering .3s ease-out); fade-in .7s (opacity:0; transform:translate(0,70px)); fade panjang opacity 10.8s ease-out; menu header height .3s, opacity .3s; spinner 1s linear infinite.
- Transisi terukur lainnya: .4s; background .3s; color .15s.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- Header: `#header{position:fixed;height:70px}` + `.nav_right{position:fixed}` (bilah tepi kanan) + `.page_top` (back-to-top).
- Hero video tidak ada di HTML mentah (0 `<video>`); 1 iframe video-embed di listing, 6 iframe di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header putih tetap di atas (position:fixed) | position:fixed, height:70px (terverifikasi di CSS; #header) | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Bilah vertikal tepi kanan tetap (position:fixed) | position:fixed, right:0 (terverifikasi di CSS; .nav_right) | tidak berlaku (bilah tetap, tanpa gerakan animasi) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah; 1 iframe video-embed | tidak tercatat (hitungan video bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 4 | Spinner pemuatan hero (swiper-preloader-spin) | 1 detik (swiper-preloader-spin 1s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,15/0,2/0,3 detik (tersering 0,3 detik, terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Elemen muncul dari bawah (fade-in) | 0,7 detik (opacity:0; transform:translate(0,70px); transition:.7s, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 7 | Fade panjang (opacity) | 10,8 detik (transition:opacity 10.8s ease-out, terverifikasi di CSS) | ease-out | Terverifikasi |
| 8 | prefers-reduced-motion di CSS | tidak ada di CSS (0 penyebutan) | tidak berlaku (tidak ada aturan PRM) | Terverifikasi |
| 9 | Menu navigasi header (buka/tutup) | 0,3 detik (transition:height .3s,opacity .3s, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan lain teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (video-embed); 6 di HTML mentah. Gambar: 20 `<img>` di HTML mentah.
- Hero awalnya kosong abu-abu dengan spinner; setelah reload kembali kosong putih/abu-abu selama setidaknya sekitar 5 detik pengamatan.

## §10 Testimoni
- Tidak ada. Tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang TERLIHAT atau tercantum; oleh karena itu tidak ada teks testimoni yang dikutip.

## §11 Harga
- Tidak ada harga apa pun di situs ini. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 mentah 0 (tidak ada `<h1>` di HTML mentah), cocok dengan observasi browser (beranda TIDAK ADA H1).
- Raw vs browser — video mentah 0 vs listing 0 (cocok); iframe mentah 6 vs listing 1 (listing hanya mencatat iframe video-embed "楓林学院大学　新・第1体育館"); hero berperilaku seperti video di browser tetapi tidak ada elemen `<video>` di HTML mentah.
- Raw vs browser — "経経営学研究科" di laporan observasi adalah salah ketik pekerja browser; build memakai bentuk yang benar "経営学研究科".
- Tidak ada literal "USD" di situs ini.
