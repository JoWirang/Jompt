# Spesifikasi — Halcyon Co 34 (batch 241, #1203)

Situs: https://halcyonco34.example (domain tanpa www TIDAK ter-resolve; observasi memakai https://halcyonco34.example yang redirect ke https://halcyonco34.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Beranda: https://halcyonco34.example — redirect dari https://halcyonco34.example ; judul tab "東京女子大学". Domain tanpa www tidak ter-resolve (DNS name_not_resolved).
- H1: "東京女子大学" — SEEN, sebagai teks header/logo di screenshot ter-style dan sebagai heading pertama di pass pertama yang belum ter-style.
- Header putih fixed (markah merah + "東京女子大学", navigasi "大学について", "学びの特色", "学部・大学院", "研究", "キャリア", "学生生活", "EN", "アクセス", "検索", tombol teal "総合型選抜", "対象者別"); tab vertikal teal "受験生の方" fixed di tepi kanan.
- Layar pemuatan "LOADING" dengan grafis garis teal menutupi seluruh halaman setelah reload dan pada tangkapan pertama tiap sub-halaman, lalu hilang setelah menunggu 10 detik.
- Hero foto besar mahasiswa di ruang kelas, tanpa teks headline yang menumpuk; di bawah hero tiga banner tertaut (beasiswa, situs khusus penerimaan 2027, "LIBERAL ARTS MIRACLE"); "トピックス" dengan tiga kartu bertanggal, termasuk acara Natal bertanggal 2026.11.27.
- Kelima sub-jalur (/pricing, /about, /blog, /contact, /careers) semuanya membuka halaman 404 yang sama (/main/404/index.html, H1 "404" di atas "PAGE NOT FOUND"; /blog dan /contact listing-only).
- TIDAK ADA HARGA dan TIDAK ADA produk untuk dijual; TIDAK ADA alamat, telepon, atau email di footer.
- Nama cerita saja (teks cerita tidak dikutip): 唐澤真弓; 佐野正子; 松本朋子; 稲見朱莉; 宮林悠莉; 及川美紀; 小田浩一.
- Footer: "東京女子大学"; "採用情報 Employment Information"; "サイトポリシー"; "個人情報保護に関する取組"; "サイトマップ"; "Copyright © Tokyo Woman's Christian University".
- 0 `<video>` di listing; 1 iframe (YouTube "東京女子大学｜Tokyo Woman's Christian University").

## §2 Struktur halaman
- `index.html` — beranda (header fixed + tab kanan fixed + panel LOADING + hero foto + 3 banner + トピックス + H2 bagian + fakultas + panel video YouTube + footer). H1 "東京女子大学" (logo header).
- `pricing.html` — halaman 404 (H1 "404" + "PAGE NOT FOUND" + ringkasan + tautan "サイトマップへ" / "ホームへ" + header + footer).
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing; H1 dan salinan listing-only).
- `contact.html` — halaman 404 (sama seperti /pricing; H1 dan salinan listing-only).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (latar #fbfbf7 + teal #30c1c1 / #0f9c9c, merah #900; Yu Gothic + a-otf-ryumin-pr6n; token terukur dari terminal).
- `script.js` — catatan + header dan tab kanan fixed.

## §3 Homepage
- Atas (SEEN, ter-style, setelah reload): header putih dengan markah merah dan "東京女子大学", navigasi "大学について", "学びの特色", "学部・大学院", "研究", "キャリア", "学生生活", plus "EN", "アクセス", "検索", tombol teal "総合型選抜" dan "対象者別". Di bawahnya foto hero besar mahasiswa di ruang kelas, tanpa teks headline yang menumpuk di screenshot. Di bawah hero, tiga banner tertaut SEEN: banner beasiswa, banner situs khusus penerimaan 2027, dan "LIBERAL ARTS MIRACLE". Di bawahnya, "トピックス" dengan tiga kartu bertanggal, termasuk acara Natal bertanggal 2026.11.27, SEEN.
- H1: "東京女子大学" — SEEN, sebagai teks header/logo di screenshot ter-style dan sebagai heading pertama di pass pertama yang belum ter-style.
- Sub-copy (diringkas): halaman menyajikan universitas sebagai universitas liberal arts khusus perempuan, menggambarkan pembelajaran yang lebih personal dan bebas, memperkenalkan fakultas dan departemennya, fitur, karier dan pertukaran internasional, menyajikan cerita kampus dan kehidupan kampus, mencantumkan acara mendatang, serta berita dan pengumuman, termasuk pengumuman ujian masuk, biaya, dan beasiswa.
- Heading dalam urutan halaman (semuanya SEEN sebagai teks di screenshot selama scroll pertama yang belum ter-style; "トピックス" dan "東京女子大学を体験する" juga SEEN di screenshot ter-style): H1 "東京女子大学" — SEEN; H2 "トピックス" — SEEN; H2 "より自分らしく、自由であるための学び" — SEEN (pass belum ter-style); H2 "東京女子大学にまつわるストーリー" — SEEN (pass belum ter-style); H2 "歴史と伝統がある緑にあふれるキャンパス" — SEEN (pass belum ter-style); H2 "東京女子大学を体験する" — SEEN; H2 "近日開催予定のイベント" — SEEN (pass belum ter-style); H2 "お知らせ" — SEEN (pass belum ter-style).
- Bidang unggulan (situs universitas, bukan toko): fakultas-fakultas (現代教養学部, 文学部, 人間科学部, 数理科学部, 国際社会学部), sekolah pascasarjana, "学びの特色", "キャリア", "国際交流・留学", "オープンキャンパス", "1日東女生" dan "受験生キャンパス見学". Dinyatakan eksplisit tidak ada harga dan tidak ada produk untuk dijual di mana pun di listing beranda atau di screenshot SEEN mana pun. Jumlah beasiswa di banner/pengumuman tertaut (misalnya hibah yang dicadangkan digambarkan 50万円 setahun selama empat tahun) adalah hibah, bukan harga.
- Footer (teks SEEN): "東京女子大学"; "採用情報 Employment Information"; "サイトポリシー"; "個人情報保護に関する取組"; "サイトマップ"; dan "Copyright © Tokyo Woman's Christian University". Tautan "アクセス" dan "お問い合わせ" ada di daftar tautan footer, tetapi tidak memberi detail kontak sendiri. Tidak ada alamat jalan, nomor telepon, atau alamat email yang muncul di listing footer maupun di screenshot footer SEEN mana pun.

## §4 Sub-halaman
- Kelima jalur yang diminta membuka bagian atas 404 yang sama; tidak ada konten pricing, about, blog, contact, atau careers yang terpisah di URL itu.
- /pricing: H1 "404" — SEEN setelah menunggu 10 detik, di atas "PAGE NOT FOUND". Salinan atas diringkas: permintaan maaf yang mengatakan halaman yang diminta tidak dapat ditampilkan karena alamatnya berubah atau halaman telah dihapus, dengan tautan "サイトマップへ" dan "ホームへ". Fakta kunci di atas: header universitas yang sama seperti beranda, foto gedung/langit biru di belakang 404. Judul: "404 | 東京女子大学".
- /about: H1 "404" — SEEN setelah menunggu 10 detik, halaman, salinan, dan tautan yang sama seperti /pricing. Judul: "404 | 東京女子大学".
- /blog: H1 "404" — listing-only saat ditangkap (screenshot hanya menampilkan "LOADING"); URL akhir, judul, dan listing yang sama seperti halaman 404 lainnya, sehingga tampilan ter-stylenya tidak tertangkap terpisah. Judul: "404 | 東京女子大学".
- /contact: H1 "404" — listing-only saat ditangkap (screenshot hanya menampilkan "LOADING"); URL akhir, judul, dan listing yang sama seperti halaman 404 lainnya. Judul: "404 | 東京女子大学".
- /careers: H1 "404" — SEEN setelah menunggu 10 detik, halaman, salinan, dan tautan yang sama seperti /pricing. Judul: "404 | 東京女子大学".
- Sebuah "Live chat widget" muncul di listing halaman untuk beranda dan halaman 404, tetapi tidak ada gelembung chat atau widget yang SEEN di screenshot mana pun.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (YouTube); 2 di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Animasi teramati: tidak ada gerakan yang diamati di screenshot diam. Kontrol carousel ada di listing ("戻る", "進む", titik-titik untuk hero dan Topics). Gambar hero berbeda antar tangkapan (mahasiswa di kelas di atas setelah reload; semak hijau/seseorang berpakaian gelap di tangkapan posisi footer), yang mungkin menandakan carousel berputar, tetapi gerakan dan timing tidak diamati dan tidak diklaim.
- Kegagalan: domain tanpa www tidak ter-resolve; pemuatan beranda pertama belum ter-style — teks hitam polos di atas putih, tanpa tata letak CSS, tanpa gambar terlihat, dan pemeriksaan gambar alat melaporkan "0 decoded" untuk setiap tangkapan meskipun foto terlihat di screenshot ter-style berikutnya. Area putih/kisi kosong yang besar SEEN selama scroll belum ter-style dan, di tampilan ter-style, area putih kosong besar muncul di bawah heading "東京女子大学を体験する" tempat ketiga kartu pengalaman di listing tidak terlihat di screenshot itu. Layar "LOADING" bertahan sampai setelah menunggu 10 detik setelah reload.
- Varian setelah reload: segera setelah reload hanya "LOADING" yang SEEN; setelah 10 detik beranda ter-style muncul, dengan URL yang sama (https://halcyonco34.example), judul yang sama ("東京女子大学") dan isi listing yang sama, dan posisi scroll kembali ke footer. Bagian atas ter-style, kartu Topics, dan footer kemudian SEEN dengan jelas.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: teal #30c1c1 (30×), teal #0f9c9c, teal muda #83d2d2, merah #900 (8×), latar #fbfbf7 (30×), #e6e6e6 (70×), teks #1a1a1a.
- Font: "MFW-YuGoPr6N-Bold", "游ゴシック体", YuGothic (body) + a-otf-ryumin-pr6n (serif) + Roboto.

## §7 Animasi — ringkasan
- Keyframes di CSS (8): _jsFadeSliderProgress, _jsStorySliderProgress, _mCoverDrawDivider, _mCoverDrawFlame, _mCoverDrawShape, _mCoverFadeMark, _mCoverLightUp, _tTopScrollAttention.
- Durasi terukur: layar pemuatan _mCoverDrawFlame/Divider/Shape/FadeMark 3s linear 1.2s both infinite; _mCoverLightUp 4s linear infinite; perhatian scroll _tTopScrollAttention 2.4s cubic-bezier(0.19, 1, 0.22, 1) both infinite; transisi opacity 210ms ease-out (tersering); transisi masuk 420ms/480ms/600ms/900ms/1200ms cubic-bezier(0.19, 1, 0.22, 1); fade slider progress linear (durasi diatur JS); story slider progress calc(5s*1ms - 500ms) linear (durasi diatur JS).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- Header: `<header class="m-pcGHeader js-sticky js-pcGHeader">` — sticky via JS; tidak ada aturan position untuk header di CSS situs. Layar pemuatan: `.m-cover{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1000}`. Tab kanan: `.m-pcFixedCv{position:fixed;right:0;bottom:15px}`. Hero: `.t-top__kv{position:fixed;top:0;z-index:-1}`.
- H1 mentah ×2 ("東京女子大学" ×2); video mentah 0; iframe mentah 2; img mentah 0.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header putih tetap di atas (sticky via JS) | tidak tercatat (header sticky via JS; tidak ada aturan position untuk header di CSS situs) | tidak tercatat | Belum terverifikasi |
| 2 | Layar pemuatan "LOADING" (position:fixed) | 3 detik / 4 detik (_mCoverDrawFlame/Divider/Shape/FadeMark 3s linear 1.2s both infinite; _mCoverLightUp 4s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Hero fade slider (progress + opacity) | tidak tercatat (durasi animasi progress diatur JS, tidak ada di CSS) | linear (terverifikasi di CSS; _jsFadeSliderProgress) | Belum terverifikasi |
| 4 | Story slider progress | tidak tercatat (durasi diatur JS; calc(5s*1ms - 500ms) di CSS tidak memberi durasi pasti) | linear (terverifikasi di CSS) | Belum terverifikasi |
| 5 | Perhatian scroll (_tTopScrollAttention) | 2,4 detik (_tTopScrollAttention 2.4s cubic-bezier(0.19, 1, 0.22, 1) both infinite, terverifikasi di CSS) | cubic-bezier(0.19, 1, 0.22, 1) | Terverifikasi |
| 6 | Transisi umum (tersering di CSS) | 0,21 detik (opacity 210ms ease-out, tersering di CSS) | ease-out | Terverifikasi |
| 7 | Transisi masuk konten | 0,42/0,48/0,6/0,9/1,2 detik (cubic-bezier(0.19, 1, 0.22, 1), terverifikasi di CSS) | cubic-bezier(0.19, 1, 0.22, 1) | Terverifikasi |
| 8 | Tab tepi kanan "受験生の方" tetap (position:fixed) | position:fixed, right:0, bottom:15px (terverifikasi di CSS; .m-pcFixedCv) | tidak berlaku (tab tetap, tanpa gerakan animasi) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | tidak ada di CSS (0 penyebutan) | tidak berlaku (tidak ada aturan PRM) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan lain teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 di listing (YouTube); 2 di HTML mentah. Gambar: 0 `<img>` di HTML mentah.
- Pemutar video tidak SEEN di screenshot mana pun; hero tampak sebagai foto diam. Kartu-kartu "東京女子大学を体験する" ada di listing tetapi tidak terlihat di screenshot ter-style.

## §10 Testimoni
- Nama cerita saja (teks cerita tidak dikutip): 唐澤真弓; 佐野正子; 松本朋子; 稲見朱莉; 宮林悠莉; 及川美紀; 小田浩一. Satu cerita di listing memberi departemen dan tahun tetapi tidak ada nama pribadi. Tidak ada teks cerita yang dikutip.

## §11 Harga
- Tidak ada harga dan tidak ada produk untuk dijual di mana pun di listing beranda atau di screenshot SEEN mana pun. Jumlah beasiswa (misalnya hibah 50万円 setahun selama empat tahun) adalah hibah, bukan harga. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 mentah ×2 ("東京女子大学" ×2); browser menampilkan satu H1 "東京女子大学" (logo header); build memakai satu H1.
- Raw vs browser — iframe mentah 2 vs listing 1 (YouTube); img mentah 0 meskipun foto hero terlihat di screenshot ter-style (gambar dimuat via JS/lazy).
- Raw vs browser — domain tanpa www tidak ter-resolve; CSS diunduh dari /main/assets/css/ (jalur relatif terhadap /main/index.html); percobaan pertama mengunduh CSS dari /assets/css/ malah mengembalikan halaman 404 situs.
- Raw vs browser — layar "LOADING" hilang setelah menunggu 10 detik di browser; animasi gambarnya di CSS berdurasi 3 detik / 4 detik (loop).
- Tidak ada literal "USD" di situs ini.
