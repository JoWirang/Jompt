# PROMPT FINAL — REPLIKA Axis Collective 60

Bangun ulang website Axis Collective 60 (https://axiscollective60.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf "USD" di build (tulis deskriptif bila perlu). Redirect https://axiscollective60.example → https://axiscollective60.example dan /about → /about/ serta /contact → /contact/ direplika dengan halaman redirect (meta-refresh) di mana berlaku.

# SPESIFIKASI REPLIKA — Axis Collective 60

- URL: https://axiscollective60.example (redirect dari https://axiscollective60.example (redirect ke https://axiscollective60.example))
- Jenis situs: perusahaan total branding Jepang ("THE TOTAL BRANDING COMPANY")
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Axis Collective 60
- URL: https://axiscollective60.example (redirect dari https://axiscollective60.example (redirect ke https://axiscollective60.example))
- Jenis situs: perusahaan total branding Jepang ("THE TOTAL BRANDING COMPANY")
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "ブラビス・インターナショナル｜トータルブランディングカンパニー"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage + /about/ + /contact/ + /recruit/ + /reports/ + /projects/ + /features/ live (judul termuat); halaman 404 untuk /pricing, /blog, /careers.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| About Us | /about/ | Nav/footer "ABOUT US" |
| Contact | /contact/ | Nav/footer "CONTACT" |
| Recruit | /recruit/ | Nav/footer "RECRUIT" |
| Reports & News | /reports/ | Nav/footer "REPORTS & NEWS" |
| Projects | /projects/ | Nav/footer "PROJECTS" |
| Features | /features/ | Tombol hero "OUR FEATURES" / nav "FEATURES" |
| Pricing | /pricing | Diketik langsung — 404 (H1 "404 The page you’re looking for can’t be found. 申し訳ありません。 お探しのページは一時的にアクセスができない状況にあるか、存在いたしません。", tombol "TOPに戻る") |
| Blog | /blog | Diketik langsung — 404; padanan live terdekat: /reports/ (H1 "REPORTS & NEWS レポート & ニュース") |
| Careers | /careers | Diketik langsung — 404; padanan live terdekat: /recruit/ (H1 "RECRUIT 採用情報") |

Catatan peta situs:

- Redirect: https://axiscollective60.example → https://axiscollective60.example (redirect ke www); /about → /about/; /contact → /contact/.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Merah Axis Collective 60 | #E60012 | Loader full-screen, footer, tombol hamburger, lingkaran "OUR FEATURES" |
| Putih | #FFFFFF | Latar hero, teks di footer merah |
| Pink lembut | #FFB6C1 | Blob hero |
| Kuning | #FFD966 | Blob hero |
| Oranye | #FFA500 | Blob hero |
| Hitam | #111111 | Teks utama |

## §4. TIPOGRAFI

- Font sans-serif untuk headline dan isi (teramati).
- Headline hero adalah teks gambar: "Axis Collective 60", "BRANDING COMPANY", "STRATEGY CREATIVE &DIGITAL".
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header: logo "Axis Collective 60" kiri atas, "JP" kanan atas, tombol hamburger merah melingkar; tidak ada link nav inline di header.
- Hero putih dengan blob pink/kuning/oranye yang melayang; area scroll putih panjang yang sebagian besar kosong dengan blob mengambang; footer merah.
- H1 di DOM kosong — headline hero adalah teks gambar.

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://axiscollective60.example):

1. Header — logo "Axis Collective 60" (kiri atas), "JP" (kanan atas), tombol hamburger merah melingkar.
2. Hero — headline teks gambar "Axis Collective 60", "BRANDING COMPANY", "STRATEGY CREATIVE &DIGITAL"; tombol "OUR FEATURES", "ALL PROJECTS", "01 コーポレート ブランディング", "02 パッケージ ブランディング", "03 デジタル ブランディング", "04 グローバル ブランディング", "05 ブラビスについて", "06 レポート ＆ニュース"; label "PROJECTS" terpotong di bawah hero.
3. Area scroll putih panjang yang sebagian besar kosong dengan blob mengambang.
4. Footer merah — "TOP", "FEATURES", "PROJECTS", "ABOUT US", "REPORTS & NEWS", "CONTACT", "RECRUIT", "note", "Instagram", "Pinterest", "プライバシーポリシー", "環境への取り組み", "アクセス", "Global", "JP", "EN", "KR", "中簡", "© Axis Collective 60", "Axis Collective 60". Tidak ada telepon atau alamat di footer itu sendiri.

About Us (/about/): H1 "ABOUT US ブラビスについて"; subtext "ブランド戦略チーム、デザインクリエイティブチーム、デジタルチームの3チームが3本の柱となり協力し合い、" dan "コンセプト開発から携わり、総合的に、企業ブランド・商品/サービスブランドの価値を飛躍させる。"; detail perusahaan "株式会社ブラビス・インターナショナル", "〒150-0031 東京都渋谷区桜丘町10-10", "Tel : +81.3.6455.1240", perwakilan "フミ・ササダ" / "笹田 陽勇"; juga "1996年にブラビス・インターナショナル（Axis Collective 60)を立ち上げました。", "2026年には30周年を迎えるブラビス", "アジアNo. 1を目指します。", "私たちは世界中に6つの支社を持っています。"

Contact (/contact/): H1 "CONTACT お問い合わせフォーム"; copy "必要事項をご入力のうえ、送信してください。" / "※は必須項目です。" / "2～3日以内に折り返しご連絡させていただきます。"; form (field di §7); "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply."

Recruit (/recruit/): H1 "RECRUIT 採用情報"; "賞与年1回" (tanpa jumlah); link "採用応募フォーム" (https://axiscollective60.example) — form tidak dibuka saat observasi.

Reports & News (/reports/): H1 "REPORTS & NEWS レポート & ニュース"; daftar/item artikel tidak terverifikasi.

Projects (/projects/): judul "PROJECTS - ブラビス・インターナショナル｜トータルブランディングカンパニー"; H1/daftar proyek tidak muncul di DOM saat loader masih tampil — tidak terverifikasi.

Features (/features/): judul termuat; isi body tidak terverifikasi secara visual.

## §7. PER SECTION

- Loader: overlay full-screen merah solid dengan "Axis Collective 60" putih di tengah dan, kadang, spinner melingkar putih kecil di bawahnya; tampil di homepage dan di /about/, /contact/, /recruit/, /reports/, /projects/; masih merah setelah ~15 detik di load pertama dan setelah reload pertama; homepage baru terlihat setelah menunggu ~20 detik lagi setelah reload kedua; /about/ dan /projects/ masih merah di screenshot setelah 20–30 detik. Loader lambat / berumur panjang, bukan splash singkat. Durasi persis "tidak tercatat".
- Hero: headline teks gambar "Axis Collective 60", "BRANDING COMPANY", "STRATEGY CREATIVE &DIGITAL"; 5 gambar hero dilaporkan "unavailable" di tampilan jelas pertama.
- Cookie banner: kartu putih tengah bawah; teks "当ウェブサイトでは、よりよいエクスペリエンスを提供することを目的に、Cookieを利用しています。" / "Cookieの利用に関しては、「プライバシーポリシー」をご確認ください。"; tombol "閉じる" (tidak diklik saat observasi).
- Form kontak (field verbatim): "お問い合わせ種別※" (opsi "選択してください", "プロジェクトのご相談", "新卒・中途採用について", "講演・取材のご依頼", "その他"), "お名前※", "会社名 / 団体名", "メールアドレス※", "お問い合わせ詳細※", teks consent "個人情報の取扱いに関する要項「プライバシーポリシー」をご確認のうえ、ご同意いただける場合は「同意する」にチェックを入れてください。", tombol "送信内容を確認する". Form tidak diisi atau dikirim.
- Harga: tidak ada harga, plan, mata uang, atau jumlah yang terlihat di homepage, /about/, /contact/, /recruit/, atau halaman 404. Angka non-uang: "1996", "2026年には30周年", "6つの支社", "3チーム", "賞与年1回" (Recruit, tanpa jumlah).
- Tidak ada video. Tidak ada pop-up/modal lain selain cookie banner.

## §8. KOMPONEN & INTERAKSI

- Loader merah full-screen dengan spinner (lihat §7) — lambat.
- Blob pink/kuning/oranye melayang di hero dan area scroll.
- Cookie banner kartu putih tengah bawah dengan tombol "閉じる".
- Tombol hero "OUR FEATURES" menampilkan ikon mirip play di lingkaran merah (tidak diklik; apakah membuka video belum terverifikasi).
- Tidak ada carousel, marquee, counter animasi, efek typing, atau fade ber-timing yang teramati.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Spinner loader berputar | Page load | Spinner melingkar putih kecil di bawah "Axis Collective 60" pada overlay merah full-screen; loader masih merah setelah ~15 detik di load pertama dan setelah reload pertama; homepage baru terlihat setelah menunggu ~20 detik lagi setelah reload kedua; /about/ dan /projects/ masih merah di screenshot setelah 20–30 detik | 0.6s linear infinite (loading-rot, .gl-loading-ring, CSS) | V |
| 2 | Blob pink/kuning/oranye melayang di hero dan area scroll | Otomatis saat halaman terlihat | Blob lembut pink/kuning/oranye melayang di hero putih dan area scroll kosong; posisinya berbeda antar screenshot, termasuk blob pink/merah besar dan lingkaran merah "OUR FEATURES" di kanan pada tampilan hero jelas pertama, yang hilang di tampilan atas halaman berikutnya | tidak tercatat | V |
| 3 | Menu hamburger membuka | Klik tombol hamburger merah melingkar | Menu hamburger tidak diklik/diuji saat observasi | tidak tercatat | B |
| 4 | Ganti bahasa "EN" / "KR" / "中簡" | Klik switch bahasa | Ganti bahasa tidak diklik/diuji saat observasi | 0.4s cubic-bezier(.165,.84,.44,1) (opacity, .langs, CSS) | B |
| 5 | Tombol "OUR FEATURES" (ikon mirip play) | Klik tombol | Tombol tidak diklik; apakah membuka video belum terverifikasi | 0.2s cubic-bezier(.165,.84,.44,1) (background-color + color, .btnTop, CSS) | B |
| 6 | Tombol "ALL PROJECTS" dan tombol 01–06 | Klik tombol | Tombol-tombol tidak diklik/diuji saat observasi | 0.2s cubic-bezier(.165,.84,.44,1) (background-color + color, .btnTop, CSS) | B |
| 7 | Proyek individual di /projects/ | Klik proyek | H1/daftar proyek tidak muncul di DOM saat loader masih tampil; proyek individual tidak dibuka | tidak tercatat | B |
| 8 | Daftar/item artikel di /reports/ | Tampil / klik | Daftar/item artikel di /reports/ tidak terverifikasi | tidak tercatat | B |
| 9 | Isi body /features/ | Tampil | Judul /features/ termuat, isi body tidak terverifikasi secara visual | tidak tercatat | B |
| 10 | Form aplikasi /recruit/entry/ | Klik "採用応募フォーム" | Form tidak dibuka saat observasi | tidak tercatat | B |
| 11 | Iframe Google Map di /about/ | Tampil | Iframe Google Map di /about/ tidak terverifikasi | tidak tercatat | B |
| 12 | Link buku/bab di /about/ | Klik link | Link buku/bab di /about/ tidak diklik/diuji | tidak tercatat | B |
| 13 | Link sosial "note" / "Instagram" / "Pinterest" | Klik link | Link sosial tidak diklik/diuji | 0.4s cubic-bezier(.165,.84,.44,1) (opacity, .sns, CSS) | B |
| 14 | Halaman "プライバシーポリシー" / "環境への取り組み" / "アクセス" | Klik link | Halaman-halaman tidak dibuka/diuji | 0.4s cubic-bezier(.165,.84,.44,1) (opacity, .other, CSS) | B |
| 15 | Tombol "閉じる" cookie banner | Klik "閉じる" | Banner cookie tidak diklik saat observasi | tidak tercatat | B |
| 16 | Isi/submit form kontak | Isi + klik "送信内容を確認する" | Form tidak diisi atau dikirim saat observasi | tidak tercatat | B |
| 17 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 18 | Marquee bergerak | Otomatis | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 19 | Counter animasi | Scroll / page load | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 20 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 21 | Video muncul | Page load / klik | TIDAK ADA video — tidak ada elemen video di DOM atau screenshot halaman mana pun yang dibuka | tidak tercatat | X |
| 22 | Fade ber-timing | Page load / scroll | TIDAK ADA fade ber-timing yang teramati | tidak tercatat | X |

Documented: 2 movement(s). Not observed: 20 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://axiscollective60.example — dicek terminal 27 Nov 2026, homepage 130.951 byte, CSS 5 file, total 82.307 karakter (Footer.PlzjxG3z.css 24.639; common.BWaVNOMn.css 7.252; entry.Dal4bRIm.css 5.902; base.css 37.546; typekit hao5bow.css 6.968) + 17 blok `<style>` inline, total 89.712 karakter.
- Font: "franklin-gothic-atf" (sans), "ivyora-display" (display), "Noto Sans JP" / "Noto Sans SC". Tidak ada woff2 di HTML mentah.
- Warna token: #fff (37×), #000, merah brand #e50012, #eee.
- Prompt box / elemen utama: tombol .btnTop (pill merah, border 2px, radius 9999px, min-height 68px); H1: TIDAK ADA tag `<h1>` di HTML mentah (konsisten dengan observasi — H1 di DOM kosong); class H1 ada di CSS (.wrapper>h1 font-size 240px, text-align center) tapi elemennya tidak ada di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Spinner loader .gl-loading-ring (loading-rot) | 0.6s linear infinite | linear | base.css |
  | Tombol .btnTop (background-color + color) | 0.2s | cubic-bezier(.165,.84,.44,1) | inline style |
  | Link bahasa .langs (opacity) | 0.4s | cubic-bezier(.165,.84,.44,1) | inline style |
  | Link footer .sns / .other / .links1 (opacity) | 0.4s | cubic-bezier(.165,.84,.44,1) | inline style |
  | Tombol back-to-top .btn-pagetop (transform) | 0.2s / 0.4s | cubic-bezier(.165,.84,.44,1) / cubic-bezier(.77,0,.175,1) | inline style |
  | Ring hero .gl-top-b1Ring dkk. | 0.3s | ease-out | entry.css |
  | Bola fitur .gl-feature-s7BallIn (gl-feature-s7BallRot) | 40s linear infinite | linear | base.css |
  | Tombol fitur .gl-feature-s7Btn | 0.2s | — | base.css |
  | Gambar proyek .glProject-itemImg | 0.3s | — | base.css |
- Layout & mobile: breakpoint max-width 767/1279/600/1200px (desktop-first); radius tersering 50% (lingkaran), lalu 8px; font-size tersering 14px, 16px, 18px; max-width 1080/1200/1300/1500px; tidak ada prefers-reduced-motion.
- Yang BELUM TERAMATI: durasi tampil loader (berapa lama overlay merah tampil) — hanya putaran spinner 0.6s yang terukur; durasi melayang blob hero — tidak ada animasi blob di CSS (rotasi 40s adalah bola gambar di section FEATURES, bukan blob hero); transisi menu hamburger, cookie banner, dan form kontak — tidak ada di CSS; H1 tidak ada di HTML mentah.

## §9. ALUR

- Menghubungi: klik "CONTACT" → /contact/ → isi form (tidak diuji) → klik "送信内容を確認する" (tidak diuji).
- Melihat perusahaan: klik "ABOUT US" → /about/ → baca detail perusahaan.
- Melamar: klik "RECRUIT" → /recruit/ → klik "採用応募フォーム" (tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing, blog, atau careers live (semua 404); tidak ada harga/plan/mata uang; tidak ada video; tidak ada pop-up/modal selain cookie banner; tidak ada carousel, marquee, counter animasi, efek typing, atau fade ber-timing.

## §12. YANG BELUM PASTI

- Menu hamburger; ganti bahasa "EN", "KR", "中簡"; tombol "OUR FEATURES", "ALL PROJECTS", dan tombol 01–06 tidak diklik/diuji.
- Proyek individual di /projects/; daftar/item artikel di /reports/; isi body /features/; form /recruit/entry/; iframe Google Map di /about/; link buku/bab di /about/; link sosial "note"/"Instagram"/"Pinterest"; halaman "プライバシーポリシー"/"環境への取り組み"/"アクセス" tidak dibuka/diuji.
- Tombol "閉じる" cookie banner dan isi/submit form kontak tidak diuji.
- Durasi persis loader "tidak tercatat"; durasi animasi lain tidak dicatat.
- Tampilan mobile/responsive tidak terverifikasi.
