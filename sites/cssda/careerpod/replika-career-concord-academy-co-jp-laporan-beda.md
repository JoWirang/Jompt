# Laporan Beda — Studio Curriculum (gabungan No. 949)

Perbandingan antara situs asli (laporan inspeksi batch 150) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kartu hero | Load 1: 11 gambar pending, beberapa kartu placeholder abu-abu; load 2: semua 18 gambar ter-decode, kartu terisi penuh | Dibangun TERISI PENUH (state load 2) + §11 mencatat state load 1 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Carousel "特集記事" | Posisi kartu identik antar observasi, tanpa auto-advance terlihat (desktop) | Dibangun statis, tanpa auto-advance + §11; nilai terminal autoplay 3000 ms mobile-only DITOLAK sebagai fill oleh parent | Tidak — §8A r2 BELUM |
| 3 | Homepage | Header sticky | Header tetap di atas saat scroll | Header dibangun sticky | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover tombol registrasi footer + "キャリアの手引き" | Tidak ada perubahan terlihat | Dibangun tanpa efek hover khusus + §11; nilai terminal hover opacity 0,3 detik (link sitemap) DITOLAK sebagai fill oleh parent | Tidak — §8A r4 BELUM |
| 5 | Homepage | Rak buku "就活の手引き" | Hitungan "486", "195", "270", "367", "311"; hitungan keenam tidak terbaca jelas di screenshot | Dibangun 5 hitungan teramati + §11; hitungan keenam TIDAK dikarang | Tidak |
| 6 | Homepage | Rak buku "キャリアの手引き" | Hitungan "773", "319", "222", "408", "118", "482" | Dibangun apa adanya (6 hitungan) | Tidak |
| 7 | Homepage | Hero | "キャリアの選択が、未来を変える", tab "長期インターン" / "ES・体験記", "業界", "勤務地", "キーワード入力", "詳細な条件から探す", "検索する", "無料 会員登録 一緒にキャリアを考える >" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Kartu hero | "就活の手引き", "キャリアの手引き 長期インターンのすすめ", "特集記事 (前編)結果にこだわる…", "長期インターン Unseed", "キャリアの手引き 総合商社…" (terpotong di tepi) | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 9 | Homepage | NEWS | "『総合商社業界の歩き方』シリーズの第4～6回を公開しました！" | Dibangun apa adanya | Tidak |
| 10 | Homepage | 厳選！長期インターン | "One Capital", "プロレド・パートナーズ", "EpicAI", "コンコードエグゼクティブグループ", "VoiceCast", "一覧ページへ" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Wawancara | "企業インタビュー", "卒業生インタビュー", tanggal "2026.10.29", "2025.10.08", "2025.08.07", "2025.02.20", "2024.06.03", "2025.11.28", "2025.12.02", "2026.06.03" | Dibangun apa adanya; pemetaan tanggal ke masing-masing wawancara tidak teramati, ditampilkan sebagai satu deret + §11 | Tidak |
| 12 | Homepage | 特集記事 | "キャリア Topics", "企業インタビュー", "卒業生インタビュー", "長期インターン体験談", "人気業界のキャリア分析", "記事一覧を見る", "記事タイトル", "「Studio Curriculum」は「Studio Curriculum」へリニューアルしました" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Footer | "ようこそStudio Curriculum Studio Curriculumへ", paragraf pengantar, kolom tautan, "無料 会員登録", "ログインする", "© Studio Curriculum Inc. All rights reserved." | Dibangun apa adanya | Tidak |
| 14 | /career/ | Halaman kedua "キャリアの手引き" | "自分の軸を探す", "PICK UP", "キャリア設計のはじめ方", "総合商社業界の歩き方", "官僚の歩き方", "コンサル業界の歩き方", "女性のキャリアデザイン論", "長期インターンのすすめ", "職種図鑑", "一覧ページへ"; sampul "官僚の歩き方" putih-kosong (gambar pending) | Dibangun sebagai view kedua di file yang sama (top view); sampul "官僚の歩き方" sebagai placeholder putih-kosong + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu hero load 1 (§11): 11 gambar pending, kartu placeholder abu-abu — dibangun state load 2 (terisi penuh); state load 1 dicatat di §11.
- Sampul "官僚の歩き方" (§11): gambar pending, putih-kosong — dibangun placeholder putih-kosong + §11.
- Hitungan keenam "就活の手引き" (§11): tidak terbaca jelas di screenshot — TIDAK dikarang; dibangun 5 hitungan teramati.
- §8A r1 (kvCard 2 detik), r2 (autoplay 3000 ms mobile-only), r3 (header--fixed), r4 (hover opacity 0,3 detik): semua kandidat terminal — DITOLAK sebagai fill oleh parent; semua baris tetap BELUM, durasi "tidak tercatat".
- Pemetaan tanggal wawancara (§11): tidak teramati mana tanggal milik "企業インタビュー" vs "卒業生インタビュー" — ditampilkan sebagai satu deret, tidak dikarang.
- Teks kartu hero terpotong ("特集記事 (前編)結果にこだわる…", "キャリアの手引き 総合商社…") — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman kedua.
