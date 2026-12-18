# Spesifikasi Replika 1:1 — Beacon Learning — https://beaconlearning.example

Gabungan No. 608 (DPS batch 82, CSSDA; DPS #408). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, satu halaman kedua dibuka (/competition-2026/announcement/). Teks HANYA dari screenshot (bukan page data). TEMUAN RENDER: hero TIDAK PERNAH render di browser ini; rendering bergantian styled/unstyled saat scroll; beberapa gambar gagal load (ikon broken-image).

## 1. Identitas

- Nama situs: Beacon Learning
- URL: https://beaconlearning.example
- Jenis: situs kampanye / microsite peringatan 30 tahun (Beacon Learning 30th ANNIVERSARY) — Osaka Gas Urban Development; satu homepage panjang + halaman kedua pengumuman kompetisi (internal).
- Bahasa: Jepang (dengan kata Inggris "Beacon Learning", "HISTORY", "DIALOG", "NEWS", "PICKUP", "Beacon Learning").
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Loading screen: halaman putih, "Loading..." + dua baris marquee "Beacon Learning 30th ANNIVERSARY" (masing-masing delapan kali).
- Area hero — tidak pernah render (lihat §11).
- "HISTORY": marquee "Beacon Learning HISTORY Beacon Learning HISTORY …" di atas panel abu-abu pucat, dengan timeline horizontal (tahun dalam dua baris bertumpuk yang identik), lalu history yang sama sebagai daftar vertikal.
- Blok manifesto/intro putih, dengan paragraf yang sama ditampilkan dua kali berdampingan (di build tampil sekali — lihat §11).
- "DIALOG" dengan empat kartu.
- "NEWS" daftar bernomor (8 item).
- "PICKUP".
- Footer "(CONTENTS)" / "(SOCIAL MEDIA)" / wordmark raksasa / copyright.
- Halaman kedua: /competition-2026/announcement/ — pengumuman hasil 公開審査 (public judging) Beacon Learning Idea Competition 2026.
- Urutan halaman: loading — hero (tidak render) — HISTORY — daftar history vertikal — manifesto — DIALOG — NEWS — PICKUP — footer.

## 3. Warna

- Background putih seluruhnya; teks body dan navigasi sans-serif hitam.
- Tahun sans-serif hitam tebal sangat besar di timeline history di panel abu-abu terang pucat, dengan aksen biru navy gelap dan ilustrasi gedung 3D kecil putih/navy.
- Foto duotone biru gelap/ungu di DIALOG.
- Huruf "DIALOG" raksasa abu-abu hijau pucat dengan garis horizontal halus.
- Wordmark footer raksasa abu-abu pucat "Beacon Learning" / "Beacon Learning" bergaris, tagline Jepang abu-abu pucat.
- Link biru bergaris bawah di tampilan unstyled.
- Banner award di halaman kedua: biru navy gelap dengan teks hitam (kontras rendah).
- Baris copyright sans-serif hitam kecil di kaki.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks body dan navigasi memakai huruf sans-serif hitam.
- Tahun timeline memakai huruf sans-serif hitam tebal sangat besar.
- Judul "HISTORY" memakai huruf serif besar (dari inspeksi terminal: 11.8rem — nilai terminal hanya di prompt final).
- "DIALOG" raksasa memakai huruf abu-abu hijau pucat.
- Wordmark footer raksasa abu-abu pucat.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom vertikal, lebar penuh.
- Loading screen putih dengan "Loading..." kiri atas dan dua baris marquee.
- Area hero: dua baris "00%00%00%…" berulang, lalu blok besar garis horizontal tipis biru-abu tempat gambar hero seharusnya.
- HISTORY: panel abu-abu pucat dengan timeline horizontal (scroll sideways) di atas, daftar vertikal di bawah.
- Manifesto: blok putih, paragraf tampil dua kali berdampingan (di build sekali).
- DIALOG: empat kartu.
- NEWS: daftar bernomor 1–8.
- PICKUP: kartu.
- Footer: kolom "(CONTENTS)" dan "(SOCIAL MEDIA)", wordmark raksasa, copyright.
- Halaman kedua: heading "DETAILS", stat tiga kolom, daftar pemenang per kategori, kartu terkait, footer yang sama.
- Halaman punya overflow horizontal (scrollbar bawah terlihat dan ilustrasi terpotong di tepi kanan).

## 6. Komponen

- Loading: "Loading..." + dua baris "Beacon Learning 30th ANNIVERSARY" (masing-masing delapan kali).
- Navigasi (tampilan unstyled): "HOME", "DIALOG", "NEWS(08)", "CONTACT", "(SOCIAL MEDIA)", "X", "IG", tombol kotak "[MENU]".
- Hero placeholder: dua baris "00%00%00%…" + blok garis horizontal tipis biru-abu.
- HISTORY marquee: "Beacon Learning HISTORY Beacon Learning HISTORY …".
- Timeline horizontal: 10 entri tahun (1996, 2002, 2009, 2012, 2020, 2021, 2024, 2024, 2024, 2025) — tahun bertindak sebagai entri yang bisa diperluas.
- Daftar history vertikal: 14 entri (lebih lengkap — dipakai sebagai catatan utama).
- Manifesto: 5 paragraf (tampil dua kali di situs asli).
- DIALOG: heading "DIALOG" + 4 kartu, masing-masing dengan "READ MORE→".
- NEWS: 8 item bernomor.
- PICKUP: 1 kartu.
- Footer: "(CONTENTS)" / "HOME" / "DIALOG" / "NEWS(08)" / "CONTACT" / "PRIVACY POLICY"; "(SOCIAL MEDIA)" / "X" / "IG"; wordmark raksasa; "Beacon Learning"; "Daigus Group"; "(C)2026OSAKA GAS URBAN DEVELOPMENT Co., Ltd.ALL RIGHTS RESERVED."
- Halaman kedua: heading "DETAILS" + "公開審査結果発表"; stat "TOTAL ENTRIES 総エントリー数 575組" / "SUBMITTED ENTRIES 応募作品数 159作品" / "FINALIST 一次審査通過者 8名"; "WINNERS" dengan kategori GRAND PRIZE, 2nd GRANDPRIX, JUDGES AWARDS (4 penghargaan), HONORABLE MENTION (2 karya); kartu terkait + footer yang sama.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Loading: "Loading..." / "Beacon Learning 30th ANNIVERSARY" (delapan kali per baris, dua baris)
- H1 (judul tab / heading unstyled): "Beacon Learning賃貸の可能性をひらく、新たな選択。｜大阪ガス都市開発株式会社"
- Navigasi: "HOME" / "DIALOG" / "NEWS(08)" / "CONTACT" / "(SOCIAL MEDIA)" / "X" / "IG" / "[MENU]"
- Heading hero/HISTORY, terpotong di atas tampilan: "賃貸の可能性をひらく、新たな選択。"
- Timeline horizontal: "1996 都市に特化したマンション Beacon Learning登場" / "2002" (caption terpotong) / "2009 多様な暮らしに寄り添う マンションin東京" / "2012 地元" / "2020 自分の部屋みたいな 共用部" / "2021 数センチ" / "2024 室内窓のあるおこもり ワークスペース" / "2024 帰宅即 できる" / "2024 新生Beacon Learning ブランド誕生" / "2025 ひとつの住まい 暮らし方を試"
- Daftar history vertikal: "1996 都市に特化したマンション Beacon Learning登場" / "2002 気密・断熱を高め、" / "2007" / "2009 多様な暮らしに寄り添う マンションin東京" / "2012 地元の植物も一緒に育つ家 でグッドデザイン賞受賞" / "2014 デッドスペース撲滅! スペース効率を極める" / "2020 自分の部屋みたいな 共用部" / "2021 数センチでもよくばる、 キッチンカウンター" / "2023 チャリ、ゴルフ、キャンプ おまかせの玄関土間" / "2024 室内窓のあるおこもりワーク スペース" / "2024 帰宅即、 手洗いできる洗面所" / "2024 オンラインゲームつよつよ 10ギガネット部屋" / "2024 新生Beacon Learning ブランド誕生" / "2025 ひとつの住まいで、いろんな 暮らし方を試せる"
- Manifesto/intro (tiap paragraf ditampilkan dua kali di screenshot): "人生の約半分は、家で過ごす時間。 その過ごし方が、あなたの人生をかたちづくります。" / "大阪ガス都市開発は、 住む人の声に耳を傾けながら、 30年にわたり、都市の暮らしを進化させてきました。" / "いま改めて問いかけます。 「これからの賃貸は、どんな存在になれるだろう？」" / "借りて住む家は、 もっと自分らしく、もっと自由でいい。" / "Beacon Learning 賃貸の可能性をひらく、新たな選択。"
- DIALOG: heading "DIALOG" / "これからの賃貸は どんな存在になれるだろう？" / "みなさんとつくる、 住まいの未来" / "借りて住む家を、もっと自分らしく、もっと自由にするために。みなさんの想像力と、私たちの企画力をかけ合わせながら、これからの都市の暮らしに、新しい選択肢を提案していきます。" / Kartu 1: "公開審査結果発表" dan "8組のファイナリストが、プレゼンテーションにのぞみます。すべての発表を終えたのち、グランプリをはじめとする受賞作品を決定。授賞式まで行います。" dan "READ MORE→" / Kartu 2: "Beacon Learning Idea Competition 2026" / "SPECIAL TALK SESSION" dan "［Beacon Learningアイデアコンペティション2026］スペシャルトークセッション" dan "「ありふれた型」を超えて──Beacon Learningアイデアコンペティション2026の審査員が語る、共用部の可能性を広げるハードとソフト" dan "READ MORE→" / Kartu 3: "共用空間にも新たな選択肢を。 ［Beacon Learningアイディアコンペティション2026］開催！" dan "廊下、エントランス、ラウンジ、屋上。 賃貸マンションの共用部は もっと自由でいいのかもしれません。 住む人の“らしさ”を引き出し、 自由なふるまいを受けとめる場所になった ら。 そんな共用空間のあり方を、 あなたなりの視点で描いてください。" dan "READ MORE→" dan "受賞作品発表" / Kartu 4: "暮らしの妄想をかたちに。 ［100文字妄想ルーム］開催！" dan "つぶやいた妄想が、かたちになる。 みなさんの投稿を起点に、漫画や香り、イ ンテリア、そして実際の住まいづくりへとつ ながっていきます。" dan "READ MORE→"
- NEWS (heading "NEWS", subheading "最新情報"): "1. 2026.11.13 ［Beacon Learningアイデアコンペティション2026］について、公開審査結果を発表いたしました。" / "2. 2026.10.13 ［Beacon Learningアイデアコンペティション2026］について、一次審査通過者を発表いたしました。" / "3. 2026.07.31 ［Beacon Learningアイデアコンペティション2026］について、審査員3名の対談記事と質疑回答を公開いたしました。" / "4. 2026.07.30 100文字でつぶやかれた妄想をかたちにする［100文字妄想ルーム］の受賞作品を発表しました。" / "5. 2026.06.05 Beacon Learningの共用空間の新しい選択肢をひらくアイデアを募集する ［Beacon Learning アイデアコンペティション2026］の応募を開始いたしました。" / "6. 2026.05.25 100文字でつぶやかれた妄想をかたちにする「100文字妄想ルーム」の応募を終了いたしました。" / "7. 2026.03.24 つぶやいた“妄想”が、かたちになる。100文字でつぶやかれた妄想をかたちにする「100文字妄想ルーム」の応募を開始いたしました。" / "8. 2026.03.06 Beacon Learningの30周年を記念して特設サイト[Beacon Learning 賃貸の可能性をひらく、新たな選択]を公開いたしました。"
- PICKUP (heading "PICKUP", subheading "おすすめ"): "Beacon Learning Idea Competition 2026 公開審査結果発表" / "住む人の“らしさ”を引き出し、自由なふるまいを受けとめる場所になったら。 そんな共用空間のあり方を、あなたなりの視点で描いてください。" / "11月6日(金)に公開審査を実施いたしました。 公開審査結果を発表いたしました。"
- Footer: "(CONTENTS)" / "HOME" / "DIALOG" / "NEWS(08)" / "CONTACT" / "PRIVACY POLICY" / "(SOCIAL MEDIA)" / "X" / "IG" / "Beacon Learning" / "Beacon Learning" / "賃貸の可能性をひらく、新たな選択。" / "Beacon Learning" / "Daigus Group" / "(C)2026OSAKA GAS URBAN DEVELOPMENT Co., Ltd.ALL RIGHTS RESERVED." (persis seperti ditampilkan, tanpa spasi setelah "(C)2026" atau "Ltd.")
- Halaman kedua — judul: "公開審査結果発表｜Beacon Learningアイデアコンペティション2026｜Beacon Learning賃貸の可能性をひらく、新たな選択。｜大阪ガス都市開発株式会社" / Heading: "DETAILS" dan "公開審査結果発表" / "URABANEX アイデアコンペティション2026 公開審査結果発表" (dieja "URABANEX" di screenshot, tampil dua kali) / "このたびは、URABANEXアイデアコンペティション2026にご応募いただき、ありがとうございました。575組のエントリー、159点の作品が集まりました。" / "2026年11月6日(金)、オービックホールにて公開審査を行い、以下の作品が受賞しました。" / "TOTAL ENTRIES 総エントリー数 575組" / "SUBMITTED ENTRIES 応募作品数 159作品" / "FINALIST 一次審査通過者 8名" / "WINNERS" / "GRAND PRIZE グランプリ" — "1.5 ROOM" / "ENTRY ID UX_341" / "NAME 西田 浩二、 家門 生未" / "2nd GRANDPRIX 準グランプリ" — "大阪ガス 北浜ダシ" / "ENTRY ID UX_506" / "NAME 一級建築士事務所 PandA 井上 恵一、 堀 真美" / "JUDGES AWARDS 審査委員賞" — "山口賞" / "審査委員長 山口 陽登" — "Mansion in Mansion" / "ENTRY ID UX_731" / "NAME 谷口 愛翔、 藤本 維子" / "佐竹賞" / "審査委員 佐竹 雄太" — "BICYCLE LOUNGE" / "ENTRY ID UX_345" / "NAME 株式会社SaGAS 杉浦 岳、 関沢 伸太郎、 瀬島 蒼、 杉浦 麻理、 下山 順、 林 亜衣" / "宮田賞" / "審査委員 宮田 サラ" — "Beacon Learning Kitahama Re-cycle Lounge" / "ENTRY ID UX_423" / "NAME 安田 剛" / "大阪ガス都市開発賞" / "審査委員 大阪ガス都市開発株式会社 Beacon Learning プロジェクトチーム" — "へんげのもり - 木ルーバーが彩る共用空間 -" / "ENTRY ID UX_304" / "NAME 廣田 健史" / "HONORABLE MENTION 佳作" — "サ・サ・サウナ 〜ささっと入れる日常サウナ〜" / "ENTRY ID UX_533" / "NAME 吉原 涼花、 村田 遼亮、 植野 智貴、 松下 裕佳" / "COMMON CONVENIENCE" / "ENTRY ID UX_721" / "NAME 小野村 一弥" / Kartu terkait: "共用空間にも新たな選択肢を。 ［Beacon Learningアイディアコンペティション2026］開催！" dengan "READ MORE→" / Footer yang sama seperti homepage, berakhir "(C)2026OSAKA GAS URBAN DEVELOPMENT Co., Ltd.ALL RIGHTS RESERVED."

## 8. Animasi

- Loading screen bertahan 15–20 detik di kedua load (halaman putih, "Loading..." + marquee "Beacon Learning 30th ANNIVERSARY"); konten baru muncul setelah scroll.
- Rendering bergantian antara state styled dan unstyled saat scroll; tampilan unstyled menampilkan link biru besar bergaris bawah, daftar bullet dan ikon broken-image.
- Scroll vertikal menggerakkan timeline HISTORY ke samping (1996 → 2002 → 2009 → 2012 → 2020/2021 → 2024 → 2025) lalu menampilkan, berurutan, daftar history vertikal, manifesto, DIALOG, NEWS, PICKUP dan footer.
- Strip marquee berulang ("Beacon Learning 30th ANNIVERSARY", "Beacon Learning HISTORY") adalah satu-satunya elemen yang tampak seperti strip bergerak, tapi posisinya tidak berubah terukur antar screenshot.
- Hover kartu DIALOG 1 ("共用空間にも新たな選択肢を。 ［Beacon Learningアイディアコンペティション2026］開催！"): tidak ada perubahan terlihat di warna, underline, background atau ukuran.
- Hover kartu DIALOG 2 (special talk session): tidak ada perubahan terlihat.
- Tidak ada fade, slide atau animasi scroll lain yang terlihat terukur di screenshot; tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris yang terpetakan, dan untuk situs ini tidak ada baris yang terpetakan.

### 8A. Daftar per-animasi

1. Load — loading screen — layar "Loading..." + marquee "Beacon Learning 30th ANNIVERSARY" bertahan — BELUM — tidak tercatat — Layar "Loading..." bertahan 15–20 detik di kedua load (pengamatan durasi tampil, bukan durasi animasi terukur); tidak ada durasi animasi di CSS untuk loading
2. — — hero TIDAK PERNAH render — BUKAN BARIS — — — Bukan baris animasi; hero dibangun sebagai placeholder (§11)
3. Scroll — timeline HISTORY — timeline bergerak sideways saat scroll vertikal — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: dua marquee otomatis terukur (20 detik dan 100 detik), tapi keduanya bukan scroll-driven; tidak ada animation-timeline/scroll-timeline di CSS; .history/.historyItem tidak punya animasi/transisi gerak sideways — nilai terminal tidak masuk durasi §8A
4. Load — marquee strips — strip "Beacon Learning 30th ANNIVERSARY" dan "Beacon Learning HISTORY" — BELUM — tidak tercatat — Posisi strip tidak berubah terukur antar screenshot
5. Hover — kartu DIALOG 1 — tidak ada perubahan terlihat — BELUM — tidak tercatat — Hover state tanpa perubahan
6. Hover — kartu DIALOG 2 — tidak ada perubahan terlihat — BELUM — tidak tercatat — Hover state tanpa perubahan

Terverifikasi: 1 animasi. BELUM: 4 animasi. Bukan baris: 1.

## 9. Halaman kedua

- /competition-2026/announcement/ — internal: https://beaconlearning.example — dibuka dari kartu DIALOG pertama ("公開審査結果発表").
- Dibuka di layar "Loading..." + "Beacon Learning 30th ANNIVERSARY" yang sama, dan kontennya juga baru muncul setelah scroll, lagi-lagi bergantian antara rendering styled dan unstyled.
- Isi halaman kedua di §6–§7 (stat 575/159/8, daftar pemenang, kartu terkait, footer yang sama).
- Di halaman ini banner award biru navy gelap dengan teks hitam (kontras rendah di screenshot) dan huruf 3D besar ("C", "2GP", "JA", "HM"); beberapa gambar "作品パース画像" gagal load dan muncul sebagai ikon broken-image, dan satu blok teks pemenang tumpang tindih dengan ilustrasinya.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "READ MORE→" kartu DIALOG 1 membuka halaman pengumuman; "← HOME" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek (1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Hero TIDAK PERNAH render di browser ini (hanya "00%00%00%…" + blok garis) — build menampilkan hero sebagai placeholder: dua baris "00%00%00%…" + blok garis horizontal tipis + label "Placeholder hero — gambar hero tidak pernah render", dan JANGAN mengarang copy hero. Nilai hero placeholder DINYATAKAN di sini, di prompt, dan di laporan-beda.
- Manifesto tampil dua kali berdampingan di situs asli — build menampilkan kelima paragraf SEKALI saja; duplikasi dicatat di sini dan di laporan-beda.
- History dipakai daftar vertikal (14 entri) sebagai catatan yang lebih lengkap; timeline horizontal (10 entri) juga dibangun sebagai strip yang bisa di-scroll horizontal.
- Loading screen (§8A baris 1, BELUM): build menampilkan homepage dalam keadaan sudah dimuat, tanpa layar loading berdurasi; teks loading ("Loading..." + marquee "Beacon Learning 30th ANNIVERSARY") hanya didokumentasikan di §6–§7.
- Rendering styled/unstyled yang bergantian dan gambar yang gagal load adalah perilaku browser saat observasi, bukan konten yang direplika — build memakai tampilan styled; gambar yang gagal load di situs asli diganti placeholder berlabel "[Gambar]".
- Huruf 3D besar di banner award halaman kedua ("C", "2GP", "JA", "HM") dibangun pada banner kategori masing-masing sesuai urutan tampil (GRAND PRIZE "C", 2nd GRANDPRIX "2GP", JUDGES AWARDS "JA", HONORABLE MENTION "HM"); pemetaan huruf-ke-kategori mengikuti urutan tampil di laporan.
- Teks ilustrasi di halaman kedua ("「料理の完成品」ではなく、 「料理のはじまり」を提供する", "エントランスホール", "風除室", "おくどはん", "EV ホール") adalah teks di dalam ilustrasi pemenang 2nd GRANDPRIX — dicatat di sini sebagai teks ilustrasi; di build tampil sebagai label di placeholder gambar pemenang.
- Tombol "[MENU]": perilaku menu tidak teramati — di build tombol menampilkan/menyembunyikan daftar navigasi yang sama.
- "CONTACT" di navigasi: tidak ada section kontak yang teramati di homepage — di build tampil sebagai item navigasi tanpa target.
- "READ MORE→" kartu DIALOG 2, 3, 4: target halamannya tidak teramati — di build tampil sebagai teks tanpa navigasi.
- Tumpang tindih satu blok teks pemenang dengan ilustrasinya di halaman kedua adalah cacat tampil di situs asli — tidak direproduksi sengaja di build.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Banner cookie/privacy — tidak ada di situs ini — tidak dibangun.
- Copy hero — tidak pernah render — tidak dikarang; hero hanya placeholder (§11).
- Caption history yang terpotong — tidak dilengkapi: "2002" (timeline horizontal, caption terpotong); "2007" (daftar vertikal, caption terpotong di tepi viewport); "2002 気密・断熱を高め、" (sisanya terpotong di tepi viewport); "2012 地元" (timeline horizontal); "2021 数センチ"; "2024 帰宅即 できる"; "2025 ひとつの住まい 暮らし方を試"; karakter tunggal "気" dan "動" di tepi kanan entri 2002; "地元 / 家で"; "ひとつの住まい / 暮らし方を試"; marquee "Beacon Learning HISTORY" berakhir dengan "U" terpotong; "なった / ら。" terbelah di dua baris di teks kartu 3; "つぶやいた妄想が、かたちになる。 みなさんの投稿を起点に、漫画や香り、イ / ンテリア、そして実際の住まいづくりへとつ / ながっていきます。" (tanda hubung pemisah baris apa adanya); tagline footer "賃貸の可能性をひらく、新たな選択。" terpotong di tepi kanan; baris H1 keluar dari tepi kanan.
- Duplikasi manifesto kedua — tidak dibangun (§11).
- Gambar yang gagal load di situs asli — diganti placeholder berlabel "[Gambar]".
- Tumpang tindih teks pemenang dengan ilustrasi — tidak direproduksi (§11).
- Target "READ MORE→" kartu DIALOG 2, 3, 4 dan target "CONTACT" — tidak teramati — tidak dibangun sebagai navigasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 125.361 byte. Catatan terkonfirmasi: hero memang minim markup (H1 hanya logo). CSS: `/Beacon Learning/Beacon Learning/_astro/index.ClFQyzWn.css` HTTP 200, 29.028 byte; `/Beacon Learning/Beacon Learning/_astro/Layout.DD4Bu2wT.css` HTTP 200, 34.732 byte. Total 63.760 byte (63.760 karakter). Astro; tidak ada GSAP/ScrollTrigger di HTML.

- Durasi / easing: `.historyAccordionIntro .marqueeTrack` → `animation: 20s linear infinite marquee` (display inline-flex, gap .25em); `@keyframes marquee` 0% transform translate(0) — keyframe terpotong di minified CSS (hanya key 0% yang terbaca utuh, tapi nama + durasi 20s jelas). `.historyDialogMarqueeTrack` → `animation: 100s linear infinite historyDialogMarqueeScroll` (width max-content, will-change transform); `@keyframes historyDialogMarqueeScroll` 0% transform translate(0); di mobile (≤768px) animation none, transform translate(0). `.loadingMarqueeTrack` (layout.css) → `animation: 20s linear infinite marquee`, direction reverse pada satu varian. View transitions (layout.css): `::view-transition-group(root)` animation-duration .8s, timing cubic-bezier(.22,1,.36,1); old(root) fade-out-scale-down, new(root) slide-in-up; ui-layer animation none. Transisi: `.historyDialogNavBtn` opacity .25s, transform .2s (hover opacity .85; disabled opacity .35); `.historyDialog .closeBtn` opacity .3s (hover .8); accordion icon `:after` transform .3s; layout.css: transform .3s ease-in-out, opacity .3s ease-in-out, background-color,color .3s, opacity .3s + background-color .3s. **Tidak ada** `animation-timeline`, `scroll-timeline`, atau `view-timeline` di kedua file — tidak ada animasi scroll-driven di CSS.
- Font: `:root` (layout.css): --font-sans-ja "Noto Sans JP", sans-serif; --font-serif-ja "source-han-serif-jp-subset", serif; --font-aviano "aviano-didone", serif; --font-acumin "acumin-pro", sans-serif; --font-helvetica "helvetica-neue-lt-pro", sans-serif; --font-grotesk-display "neue-haas-grotesk-display", sans-serif; --font-grotesk-text "neue-haas-grotesk-text", sans-serif. Tidak ada @font-face / woff2 di kedua file; Noto Sans JP dimuat via Google Fonts (link di homepage). Judul HISTORY memakai var(--font-aviano), font-size 11.8rem, weight 700, line-height 79.657%, letter-spacing -.06em; detail memakai var(--font-serif-ja) 3.8rem.
- Warna token/hex: #ececec (3×, background .historyAccordion), #f9f9f9, #fff, #000; layout.css: #ffb (1×), #100964, #aaaaa0, #1f1625, #ccc, #eaeaea, #f6f6f6, #ededed, #00000080, #ffffff0d. Variabel warna (--color-navy, --color-history-bg, --color-bg, --color-white, --width-base, --noise-bg) **dipakai tapi tidak pernah didefinisikan** di kedua file CSS maupun homepage — nilainya tidak tercatat dari inspeksi ini.
- Breakpoint: width<=599px, <=768px, <=1023px, <=1919px; >=600px, >=769px, >=1024px, >=1440px; <=1439px; prefers-reduced-motion: reduce; any-hover:hover.
- Radius: 0, 2px, 3px, 4px, 5px.
- Font-size: 1.1rem–5rem; besar: 11.8rem (tahun HISTORY), 16.5rem (historyDialogMarquee), 3.8rem, 3.5rem, 3rem, 2.7rem, 2rem, 1.8rem, 1.5rem, 1.3rem, 1.2rem; banyak nilai fluid `max(calc((N / var(--width-base)) * 100vw), …rem)` (15–53) dan clamp di layout.css (clamp(1.3rem, calc((20/var(--width-narrow))*100vw), 2rem) dst).
- H1/container/grid: H1 `<h1 class="siteTitle">` berisi logo image (alt "Beacon Learning…｜大阪ガス都市開発株式会社"). Container max-width calc((920/var(--width-base))*100vw), 410px, 460px. Grid: `repeat(2,minmax(0,1fr))` (historyDialogShell), `calc((769/…) * 100vw) calc((608/…) * 100vw)`, `minmax(0,1fr) 66px`.
- CATATAN PEMETAAN §8A: r3 (scroll timeline HISTORY bergerak sideways) → KANDIDAT (bukan TERPETAKAN). Dua nilai sideways terukur tapi keduanya marquee otomatis (bukan scroll-driven): `.historyAccordionIntro .marqueeTrack` 20s linear infinite marquee (intro di atas timeline HISTORY) dan `.historyDialogMarqueeTrack` 100s linear infinite historyDialogMarqueeScroll (di dalam dialog HISTORY). Tidak ada animation-timeline/scroll-timeline di CSS, dan `.history` / `.historyItem` sendiri tidak punya animasi/transisi gerak sideways (hanya display flex, gap 13px, cursor pointer). Gerakan sideways saat scroll kemungkinan digerakkan JS (tidak terukur di CSS). Karena itu durasi §8A baris 3 tetap "tidak tercatat" dan nilai marquee ini tidak masuk §8A.
