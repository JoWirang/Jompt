# Spesifikasi — Stillwater Accord Inc. (batch 248, #1238)

Situs: https://stillwateraccord.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://stillwateraccord.example — judul "Stillwater Accord｜VISIONING Company｜希望となる変化を。". Tidak ada redirect.
- Panel pemblokir: TIDAK ada banner cookie, modal/pop-up, sign-in wall, bot check, atau CAPTCHA yang muncul di titik mana pun di keenam halaman.
- Header (logo "Stillwater Accord" di kiri; "サービス +", "事例紹介", "ブログ", "会社概要" di kanan) dan lencana bundar "Get in touch" dengan amplop di kanan bawah tetap fixed saat scrolling di sebagian besar scroll beranda.
- Saat pertama dimuat viewport di bawah header adalah bidang kuning chartreuse polos tanpa teks atau gambar sama sekali; setelah menunggu 10 detik tetap kuning polos. Ia tetap kuning polos selama sekitar 19 langkah scroll (~13 layar), thumb scrollbar bergerak turun dengan stabil, dengan hanya header dan lencana fixed yang terlihat. Di dekat bawah header dan lencana menghilang dan tanda peace/kupu-kupu line-art hitam muncul sendirian di bidang kuning. Di paling bawah footer ter-render dan bar hitam dengan logo/nav terlihat lagi di atas viewport.
- Home bekerja: satu tekanan kembali ke atas, dan hero lalu ter-render penuh. Reload bekerja: halaman dimuat ulang ke URL dan judul yang sama, tetapi hero awalnya putih kosong, dan setelah menunggu 10 detik lagi ia ter-render dengan kata hero yang berbeda — "Empowering Community" sebagai pengganti "Empowering NewValue" yang terlihat setelah Home. Jadi varian reload adalah hero kosong-lalu-ter-render dengan kata headline berputar yang berubah.
- H1: "Stillwater Accord", level 1 — SEEN, sebagai logo "Stillwater Accord" di kiri atas, terbaca jelas di screenshot (huruf kecil di gambar, huruf besar di listing/alt text halaman).
- Heading dalam urutan halaman, dengan level dan SEEN vs listing-only (listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot mana pun): H1 "Stillwater Accord" — SEEN (logo). H2 "サービス" — listing-only (menu layanan). H3 "ブランド開発" — listing-only. H2 "Vision" — listing-only. H2 "Our Approach" — listing-only. H3 "Brand Direction ブランド戦略の構築" — listing-only. H3 "Brand Action 共感を集めるアクションの実装" — listing-only. H2 "サービス" / "Service Menu" — listing-only. H3 "ブランド開発" — listing-only. Lalu H4 studi kasus (40, counter "01 / 40", semuanya listing-only, tidak pernah terlihat secara visual): 37 nama unik dibangun masing-masing sekali (lihat §3); listing carousel mengulangi banyak di antaranya sebagai duplikat (Client 06 ×3, Client 10 ×2). H2 "ブログ" — listing-only. H4 entri blog (13, listing-only — lihat §3). H2 "お知らせ" — listing-only. H4 "プレス" (×2, bertanggal 2025.09.10 dan 2025.07.03 di listing), H4 "お知らせ" (×1, 2025.04.23) — listing-only. H3 "資料ダウンロード" — listing-only. H3 "お問い合せ" — listing-only. H4 "Follow Us!" — listing-only. H3 "Podcast" — listing-only. H3 "Newsletter" — SEEN, di kartu newsletter biru pucat di kaki halaman.
- Sub-copy, DIRINGKAS: copy hero dan Vision menampilkan Stillwater Accord sebagai "VISIONING Company" yang menggambar visi, mengusulkan nilai dan sistem baru kepada masyarakat, dan menciptakan perubahan yang digerakkan harapan; seksi Approach menjelaskan dua langkah, membangun strategi merek (Brand Direction) dan mengimplementasikan aksi yang mengumpulkan empati (Brand Action); seksi layanan menawarkan pengembangan merek; seksi blog/berita mencantumkan kolom, catatan kasus, dan pengumuman.
- Produk/layanan unggulan, nama dan harga persis: satu-satunya layanan yang dinamai di listing adalah "ブランド開発" (dengan "Brand Direction" dan "Brand Action" sebagai dua langkah pendekatannya). Tidak ada produk untuk dijual dan tidak ada harga yang ditampilkan di mana pun di listing beranda atau screenshot — tidak ada harga yang dapat dicatat.
- NAMA testimoni saja: tidak ada — tidak ada seksi testimoni atau nama testimoni yang muncul di listing atau screenshot, dan tidak ada teks testimoni yang dikutip.
- Detail kontak footer, string persis: tidak ada alamat pos, nomor telepon, atau alamat email yang muncul di listing footer beranda atau di screenshot footer. Footer hanya menampilkan "©Stillwater Accord inc.", "プライバシーポリシー", "Page Top", dan tautan "サービス", "ブランド開発", "事例紹介", "ブログ", "会社情報", "お知らせ", "資料ダウンロード", "お問い合せ", plus kartu "Newsletter".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe. Lima elemen gambar terdaftar (logo, "Get in touch", "インサイドビジョン", "ニュースレター", footer "Stillwater Accord"); pemeriksaan gambar browser melaporkan 0 gambar HTML decoded di sebagian besar screenshot beranda.
- Gerakan/animasi yang diamati, TANPA menebak durasi: kata headline hero berubah antar kunjungan ("NewValue" setelah Home; "Community" setelah reload dan menunggu); bidang kuning polos bertahan tidak berubah di sebagian besar scroll, lalu berubah menjadi tanda peace hitam di dekat bawah. Tidak ada gerakan lain yang terkonfirmasi dari screenshot diam.
- Kegagalan pemuatan / area kosong: badan beranda (Vision, Approach, layanan, semua 40 kasus, blog, berita) tidak pernah ter-render secara visual di screenshot mana pun selama scroll awal — hanya bidang kuning polos, lalu tanda peace, lalu footer. Hero kosong saat pertama dimuat dan segera setelah reload. Ini adalah kegagalan rendering/area kosong di sesi browser ini, bukan ketiadaan dari listing halaman.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + lencana "Get in touch" fixed + hero "Empowering NewValue" + "サービス" + "Vision" + "Our Approach" + "Service Menu" + 37 studi kasus unik + "ブログ" (13 entri) + "お知らせ" + "資料ダウンロード" + "お問い合せ" + "Follow Us!" + "Podcast" + "Newsletter" SEEN + footer).
- `pricing.html` — halaman 404 (DUA H1: utama "お探しのページが見つかりません" SEEN + logo "Stillwater Accord"; grafis mata binokular hitam-putih di atas kuning; "Back to top").
- `about.html` — H1 "About Us About Us About Us" SEEN (teks berulang besar, terpotong) + breadcrumb "ホーム — Stillwater Accordについて" + daftar anchor ("ビジョン", "メンバー", "代表ご挨拶", "採用情報", "会社概要") + foto jendela kantor + H2 "ビジョン Company Vision" / H3 "希望となる変化を。" (listing-only).
- `blog.html` — halaman 404, identik layoutnya dengan /pricing (H1 utama "お探しのページが見つかりません" SEEN; tidak ada listing blog).
- `contact.html` — halaman 404, identik layoutnya dengan /pricing (H1 utama "お探しのページが見つかりません" SEEN; tidak ada formulir kontak).
- `careers.html` — redirect ke /about/#recruitment (TIDAK ada H1 di anchor; H2 "募集職種 Job Discription" SEEN + foto lima orang di kantor + banner kuning "ブランドディレクター").
- `style.css` — gaya (header fixed; lencana bundar kuning; hero serif; kartu newsletter biru pucat).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: setelah Home, latar putih, "Empowering" serif besar di atas "NewValue" hitam besar, dengan huruf "VALUE" outline raksasa berisi figur kartun kecil; di bawahnya blok sub-copy Jepang singkat dan baris "“VISIONING Company”". Setelah reload + 10 detik layout yang sama terbaca "Empowering Community" dengan figur berbeda di huruf "VALUE". Saat pertama dimuat dan segera setelah reload, hero tidak terlihat sama sekali (kuning polos, lalu putih kosong).
- H1: "Stillwater Accord" — SEEN (logo).
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- H4 studi kasus (37 nama unik, masing-masing dibangun sekali): Client 01, Client 02, Client 03, Client 04, Client 05, Client 06, Client 07, Client 08, Client 09, Client 10, Client 11, Client 12, Client 13, Client 14, Client 15, Client 16, Client 17, Client 18, Client 19, Client 20, Client 21, Client 22, Client 23, Client 24, Client 25, Client 26, Client 27, Client 28, Client 29, Client 30, Client 31, Client 32, Client 33, Client 34, Client 35, Client 36, Client 37. Listing carousel berisi 40 entri (counter "01 / 40") dan mengulangi Client 06 3 kali dan Client 10 2 kali sebagai duplikat.
- H4 entri blog (13, listing-only): 代表コラム, インドにおけるブランディング, 地域ブランドが描く未来, 15ブランドから読み解く「ビジョン」の作り方, エンジニアのキャリア, コロナキャンペーンの舞台裏, ブランド開発とは？, おりものシートのブランディング, エゴを捨て、ビジョンを描く, Sick Leave って何？, AI×コミュニティで社会を変える, PMFとビジョンの関係, ビジネスネームの作り方.
- H4 berita: "プレス" — 2025.09.10; "プレス" — 2025.07.03; "お知らせ" — 2025.04.23.
- Produk/layanan: hanya "ブランド開発" (Brand Direction + Brand Action); tidak ada harga.
- Testimoni: tidak ada.
- Footer: "©Stillwater Accord inc.", "プライバシーポリシー", "Page Top", tautan "サービス", "ブランド開発", "事例紹介", "ブログ", "会社情報", "お知らせ", "資料ダウンロード", "お問い合せ", plus kartu "Newsletter"; tidak ada alamat pos, telepon, atau email.
- Varian setelah reload: hero kosong-lalu-ter-render dengan kata headline berputar yang berubah ("NewValue" setelah Home; "Community" setelah reload + 10 detik). Build memakai keadaan pertama yang terverifikasi ("Empowering NewValue").

## §4 Sub-halaman
- /pricing: 404. H1 (utama, SEEN, besar): "お探しのページが見つかりません" (H1 logo "Stillwater Accord" juga ada — DUA H1). Fakta kunci di atas: grafis mata binokular hitam-putih di atas kuning, sub-copy diringkas sebagai "halaman tidak ditemukan / mungkin telah dipindahkan", dan tautan "Back to top".
- /about (/about/): H1 (SEEN, teks berulang besar, terpotong di tepi): "About Us About Us About Us". Breadcrumb "ホーム — Stillwater Accordについて". Daftar anchor di atas: "ビジョン", "メンバー", "代表ご挨拶", "採用情報", "会社概要". Foto jendela kantor besar mengisi atas, dengan "Stillwater Accord" terlihat terbalik melalui kaca. Heading berikutnya di listing adalah H2 "ビジョン Company Vision" / H3 "希望となる変化を。" (listing-only di atas).
- /blog: 404, identik layoutnya dengan /pricing. H1 (utama, SEEN): "お探しのページが見つかりません". Tidak ada listing blog yang ditampilkan di URL ini. Laporan hanya mencatat H1 utama untuk halaman ini (H1 logo tidak dicatat) — lihat §12.
- /contact: 404, identik layoutnya dengan /pricing. H1 (utama, SEEN): "お探しのページが見つかりません". Tidak ada formulir kontak yang ditampilkan di URL ini. Laporan hanya mencatat H1 utama untuk halaman ini (H1 logo tidak dicatat) — lihat §12.
- /careers (/about/#recruitment): redirect ke halaman About, berjangkar di seksi recruitment. TIDAK ada H1 di atas anchor. Seksi yang terlihat di atas adalah H2 "募集職種 Job Discription" (SEEN, besar), dengan foto lima orang di kantor dan banner kuning "ブランドディレクター" di bawahnya; daftar anchor di kiri menampilkan "採用情報" yang disorot. Satu gambar dilaporkan pending/tidak lengkap saat dimuat (1786 × 707 di posisi foto).

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 7 di HTML mentah (muted loop, preload none — lihat §12). Iframe: 0 di listing; 1 di HTML mentah (tag-manager noscript tersembunyi — lihat §12). Gambar: 61 `<img>` di HTML mentah (listing berisi 5 elemen gambar; pemeriksaan gambar browser melaporkan 0 decoded di sebagian besar screenshot beranda).
- Gerakan: kata headline hero berubah antar kunjungan; bidang kuning polos bertahan lalu berubah menjadi tanda peace hitam di dekat bawah. Tidak ada gerakan lain yang terkonfirmasi dari screenshot diam.
- Loading: badan beranda tidak pernah ter-render secara visual selama scroll awal — hanya bidang kuning polos, lalu tanda peace, lalu footer; hero kosong saat pertama dimuat dan segera setelah reload.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "grotesk sans" (sans) + "old-style serif" (serif) + "Japanese gothic sans" + "system Japanese gothic" (sans).
- Warna token: kuning chartreuse #eaff00 (latar lencana "Get in touch" dan bidang kuning); hitam #282828 (teks/header); abu-abu #d7d7d7 (teks header, mix-blend-mode:difference); biru pucat #97afe6 (kartu newsletter, teramati di browser).
- Elemen utama: `.CHeader { position:fixed; top:0; right:0; left:0; z-index:600; height:4.4375rem; transition:transform .6s cubic-bezier(.22,1,.36,1) }`; `.CHeader.-scroll { transform:translateY(-100%) }`; `.CContactButton .bg { background-color:#eaff00; border-radius:50% }`; `.CContactButton .circleText { animation:rotateAnim 14s linear infinite }`; `.bar:before { animation:scrollDown 2.4s cubic-bezier(.76,0,.24,1) infinite }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): rotateAnim 14s linear infinite (.CContactButton .circleText — teks melingkar lencana "Get in touch"); scrollDown 2.4s cubic-bezier(.76,0,.24,1) infinite (.bar:before — indikator scroll).
- Transisi: transform .6s cubic-bezier(.22,1,.36,1) (header); scale .6s cubic-bezier(.16,1,.3,1); transform .4s cubic-bezier(.22,1,.36,1); opacity .2s–1.8s; translate .45s cubic-bezier(.34,1.56,.64,1); height .6s cubic-bezier(.22,1,.36,1); border-radius .2s cubic-bezier(.22,1,.36,1).
- Keyframes: 3 (arrow-icon-move — TIDAK dipakai oleh aturan animation mana pun; rotateAnim; scrollDown).
- Easing tersering: cubic-bezier(.22,1,.36,1) ×12; cubic-bezier(.16,1,.3,1) ×7; cubic-bezier(.34,1.56,.64,1) ×5.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.CHeader) | tidak berlaku (position:fixed, terverifikasi di CSS; header fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Lencana "Get in touch" — teks melingkar rotateAnim | 14 detik (animation:rotateAnim 14s linear infinite pada .CContactButton .circleText, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Indikator scroll scrollDown | 2,4 detik (animation:scrollDown 2.4s cubic-bezier(.76,0,.24,1) infinite, terverifikasi di CSS) | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 4 | Transisi header transform .6s | 0,6 detik (transition:transform .6s cubic-bezier(.22,1,.36,1), terverifikasi di CSS) | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 5 | Transisi scale .6s | 0,6 detik (transition:scale .6s cubic-bezier(.16,1,.3,1), terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 6 | Transisi transform .4s | 0,4 detik (transition:transform .4s cubic-bezier(.22,1,.36,1), terverifikasi di CSS) | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 7 | 7 `<video>` di HTML mentah (muted loop) vs 0 di listing | tidak berlaku (7 video muted loop preload none, terverifikasi di HTML mentah) | tidak berlaku (tidak ada video terputar di browser) | Terverifikasi |
| 8 | 1 `<iframe>` di HTML mentah (tag-manager noscript) vs 0 di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Headline hero berputar (kata berubah antar kunjungan) | tidak tercatat (interval pergantian kata headline tidak terukur) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 7 di HTML mentah (muted loop, preload none). Iframe: 0 di listing; 1 di HTML mentah (tag-manager noscript tersembunyi). Gambar: 61 `<img>` di HTML mentah.
- Area kosong: badan beranda tidak pernah ter-render secara visual selama scroll awal; hero kosong saat pertama dimuat dan segera setelah reload.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga di mana pun; satu-satunya layanan adalah "ブランド開発".
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 7 (muted, loop, preload none, playsinline), listing 0 — video mentah adalah video latar/loop yang tidak terhitung di listing; build mengikuti listing (tidak ada panel video yang terputar di browser).
- Raw vs browser — iframe: mentah 1, listing 0 — iframe mentah adalah iframe noscript Google Tag Manager tersembunyi (`googletagmanager.com/ns.html`, display:none); build mengikuti listing.
- Raw vs browser — H1: mentah ×2, keduanya tanpa teks (H1 logo gambar — H1 mentah berisi gambar/SVG, bukan teks); listing ×1 "Stillwater Accord" (logo, huruf besar di listing/alt) — build mengikuti listing.
- Headline hero berputar: "Empowering NewValue" (setelah Home) vs "Empowering Community" (setelah reload + 10 detik) — build memakai keadaan pertama yang terverifikasi ("Empowering NewValue"); varian kedua dicatat di sini menunggu the inspector.
- Header menghilang di dekat bawah (sesuai observasi browser) — CSS membawa `.CHeader.-scroll { transform:translateY(-100%) }` (header bersembunyi saat scroll); bar hitam dengan logo/nav terlihat lagi di atas viewport di paling bawah.
- Listing carousel studi kasus berisi 40 entri (counter "01 / 40") dan mengulangi Client 06 3 kali dan Client 10 2 kali sebagai duplikat — build memakai 37 nama unik, masing-masing sekali.
- /blog dan /contact identik layoutnya dengan /pricing; laporan hanya mencatat H1 utama untuk keduanya (H1 logo tidak dicatat), jadi keduanya dibangun dengan satu H1.
- Keyframes arrow-icon-move ada di CSS tetapi tidak dipakai oleh aturan animation mana pun — tidak dibangun sebagai animasi.
