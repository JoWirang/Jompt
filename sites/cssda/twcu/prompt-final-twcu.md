# Prompt Final — Halcyon Co 34 (batch 241, #1203)

Situs: https://halcyonco34.example (domain tanpa www TIDAK ter-resolve; observasi memakai https://halcyonco34.example yang redirect ke https://halcyonco34.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Beranda: https://halcyonco34.example judul "東京女子大学".
- H1 "東京女子大学" SEEN (logo header). Header putih fixed (markah merah, navigasi 6 item + EN / アクセス / 検索, tombol teal "総合型選抜", "対象者別"); tab vertikal teal "受験生の方" fixed di tepi kanan.
- Layar "LOADING" teal menutupi seluruh halaman setelah reload dan pada tangkapan pertama tiap sub-halaman, hilang setelah menunggu 10 detik.
- Hero foto besar mahasiswa di ruang kelas, tanpa headline; 3 banner tertaut (beasiswa, situs khusus penerimaan 2027, "LIBERAL ARTS MIRACLE"); "トピックス" dengan tiga kartu bertanggal, termasuk acara Natal 2026.11.27.
- Kelima sub-jalur semuanya membuka halaman 404 yang sama (H1 "404" di atas "PAGE NOT FOUND"; /blog dan /contact listing-only).
- TIDAK ADA HARGA; TIDAK ADA alamat, telepon, atau email di footer. Nama cerita saja: 唐澤真弓, 佐野正子, 松本朋子, 稲見朱莉, 宮林悠莉, 及川美紀, 小田浩一. Footer: "東京女子大学", "採用情報 Employment Information", "サイトポリシー", "個人情報保護に関する取組", "サイトマップ", "Copyright © Tokyo Woman's Christian University". 0 video, 1 iframe YouTube di listing.

## Struktur halaman
- `index.html` — beranda (header fixed + tab kanan fixed + panel LOADING + hero foto + 3 banner + トピックス + H2 bagian + fakultas + panel video YouTube + footer). H1 "東京女子大学" (logo header).
- `pricing.html` — halaman 404 (H1 "404" + "PAGE NOT FOUND" + ringkasan + tautan "サイトマップへ" / "ホームへ" + header + footer).
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing; H1 dan salinan listing-only).
- `contact.html` — halaman 404 (sama seperti /pricing; H1 dan salinan listing-only).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (latar #fbfbf7 + teal #30c1c1 / #0f9c9c, merah #900; Yu Gothic + a-otf-ryumin-pr6n).
- `script.js` — catatan + header dan tab kanan fixed.

## Homepage
- Header fixed putih (markah merah + H1 "東京女子大学" + nav 大学について / 学びの特色 / 学部・大学院 / 研究 / キャリア / 学生生活 / EN / アクセス / 検索 / 対象者別 + tombol teal "総合型選抜") + tab teal "受験生の方" fixed kanan + panel "LOADING" berlabel + panel foto hero berlabel (mahasiswa di ruang kelas, tanpa headline; tombol "戻る" / "進む") + panel catatan carousel + 3 banner (beasiswa — hibah 50万円 setahun selama empat tahun, hibah bukan harga; situs khusus penerimaan 2027; "LIBERAL ARTS MIRACLE") + H2 "トピックス" + kartu acara Natal 2026.11.27 + panel catatan dua kartu lainnya tidak tercatat + H2 "より自分らしく、自由であるための学び" + H2 "東京女子大学にまつわるストーリー" + nama-nama cerita (唐澤真弓, 佐野正子, 松本朋子, 稲見朱莉, 宮林悠莉, 及川美紀, 小田浩一) + panel catatan (teks cerita tidak terverifikasi) + H2 "歴史と伝統がある緑にあふれるキャンパス" + H2 "東京女子大学を体験する" + panel catatan kartu tidak terlihat + H2 "近日開催予定のイベント" + H2 "お知らせ" + H2 "学部・大学院" + fakultas (現代教養学部, 文学部, 人間科学部, 数理科学部, 国際社会学部) + pascasarjana / 学びの特色 / キャリア / 国際交流・留学 / オープンキャンパス / 1日東女生 / 受験生キャンパス見学 + panel video berlabel (YouTube "東京女子大学｜Tokyo Woman's Christian University") + footer ("東京女子大学", "アクセス", "お問い合わせ", "採用情報 Employment Information", "サイトポリシー", "個人情報保護に関する取組", "サイトマップ", "Copyright © Tokyo Woman's Christian University") + panel catatan (tanpa alamat/tel/email; "Live chat widget" listing-only).
- Ringkasan: universitas liberal arts khusus perempuan — pembelajaran lebih personal dan bebas, fakultas dan departemen, fitur, karier dan pertukaran internasional, cerita kampus, acara mendatang, berita dan pengumuman.

## Sub-halaman
- /pricing /about /careers: H1 "404" SEEN + "PAGE NOT FOUND" + ringkasan + tautan "サイトマップへ" / "ホームへ" + panel foto gedung/langit biru + panel catatan + footer.
- /blog /contact: sama, dengan panel catatan tambahan (H1 dan salinan listing-only; screenshot hanya menampilkan "LOADING").

## Media dan animasi — ringkasan
- Video: 0. Iframe: 1 di listing (YouTube). Gambar: 0 `<img>` mentah.
- Animasi teramati: tidak ada gerakan yang diamati di screenshot diam. Kontrol carousel ada di listing ("戻る", "進む", titik-titik). Gambar hero berbeda antar tangkapan — mungkin carousel, timing tidak diklaim.

## Warna dan tipografi (terukur dari terminal)
- Token: teal #30c1c1 / #0f9c9c / #83d2d2, merah #900, latar #fbfbf7. Font: "MFW-YuGoPr6N-Bold", Yu Gothic (body) + a-otf-ryumin-pr6n (serif).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco34.example — dicek terminal 29 Nov 2026, homepage 108.286 byte, CSS 2 file, total 294.858 karakter (app.css 286.117 + top.css 9.277; jalur relatif terhadap /main/).
- Font: "MFW-YuGoPr6N-Bold", "游ゴシック体", YuGothic (body) + a-otf-ryumin-pr6n (serif) + Roboto.
- Warna token: teal #30c1c1, teal #0f9c9c, teal muda #83d2d2, merah #900, latar #fbfbf7, #e6e6e6, teks #1a1a1a.
- Elemen utama: H1 mentah ×2 ("東京女子大学" ×2); video mentah 0; iframe mentah 2; img mentah 0; `<header class="m-pcGHeader js-sticky js-pcGHeader">` (sticky via JS, tanpa aturan position di CSS); `.m-cover{position:fixed;top:0;right:0;bottom:0;left:0;z-index:1000}` (layar LOADING); `.m-pcFixedCv{position:fixed;right:0;bottom:15px}` (tab kanan); `.t-top__kv{position:fixed;top:0;z-index:-1}` (hero).
- Durasi & easing: _mCoverDrawFlame/Divider/Shape/FadeMark 3s linear 1.2s both infinite; _mCoverLightUp 4s linear infinite; _tTopScrollAttention 2.4s cubic-bezier(0.19, 1, 0.22, 1) both infinite; transisi opacity 210ms ease-out (tersering); transisi masuk 420ms/480ms/600ms/900ms/1200ms cubic-bezier(0.19, 1, 0.22, 1); _jsFadeSliderProgress linear (durasi diatur JS); _jsStorySliderProgress calc(5s*1ms - 500ms) linear (durasi diatur JS).
- Layout & mobile: breakpoint max-width 959.98px / min-width 960px; min-width 1920px; prefers-reduced-motion TIDAK ADA (0 penyebutan).
- Yang BELUM TERAMATI: aturan position header tidak ada di CSS (sticky via JS); durasi fade slider dan story slider diatur JS, tidak ada di CSS; interval carousel hero tidak terukur.
