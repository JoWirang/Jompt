# Laporan Beda — Harbor Craft House (replika vs situs asli)

- **URL:** https://harborcrafthouse.example
- **JENIS SITUS:** Landing page / situs camp (tempat berkemah resor gunung, multi-halaman)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua facilities-price; daftar harga di bawah fold tidak terbaca)
- **Sumber:** laporan inspeksi DPS batch 191 CSSDA (laporan-inspeksi-batch-191-dps.md) — bagian No. 1155 — + replika-hodaigi-camp-jp-spesifikasi.md + terminal-inspeksi-batch-191.md (bagian 1155)
- **Build yang dibandingkan:** index.html (satu file; homepage + view kedua facilities-price, slideshow hero crossfade aktif)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero slideshow | 3 foto asli (anak-anak di hammock di hutan; api barbecue dengan jagung dan penjepit; tenda-tenda di hutan) | Placeholder kotak berlabel [GAMBAR] untuk tiap slide (gunakan mockup atau gambar generated sebagai pengganti foto
| 2 | Homepage | MAP, STAFF, ABOUT, RENTAL, footer | Foto-foto asli + peta gambar tangan + peta interaktif | Placeholder kotak berlabel [GAMBAR] (peta, foto staff, foto section) | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Peta | Tombol zoom peta lingkaran 100 px, selalu ada di DOM (terminal: `.b01__map_img .zoom`) | Lingkaran gelap TIDAK dibangun — hanya satu state yang teramati, per catatan drafting parent (§11 saja) | Observasi ulang tampilan tombol zoom di berbagai state; bila terkonfirmasi tampil, bangun sebagai tombol zoom | Low |
| 4 | Halaman kedua | Fasilitas & harga | Daftar harga di bawah heading "オートキャンプサイト" | Hanya heading "オートキャンプサイト" yang dibangun (daftar di bawah fold, tak terbaca) | Observasi ulang daftar harga bila ada | Medium |
| 5 | Homepage | Header | Menu hamburger membuka menu navigasi | Tombol menu data-dead — menu tidak dibuka (menu tidak dibuka saat observasi, brief hover-only) | Observasi ulang dengan menu dibuka untuk mencatat isinya | Low |
| 6 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hijau gelap, merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Header, footer | Tautan ikon (レンタル, 体験コーナー, dll.), tombol-tombol "…をみる", "予約する", "マップで開く", "プライバシーポリシー" menuju tujuan tertentu | Tautan tidak berfungsi di build kecuali "施設・料金" (ke view kedua) dan "トップへ戻る" (scroll ke atas); tujuan lain BELUM TERAMATI — tidak diklik | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: logo "Harbor Craft House" / "MOUNTAIN RESORT" / "北嶺かざね ハーバークラフトキャンプ場", "予約する", baris ikon, pengumuman "10/18 キャンプ場営業終了！" / "大好評！「Skyboat」予約受付中!!" / "本日のハーバークラフトキャンプ場 10.18 日曜" / "天気：晴れ 気温：4℃/16℃", section CAMP / MAP / STAFF / ABOUT / RENTAL / NEWS (4 berita dengan tanggal), kartu peta footer, "〒000-0000 北嶺県架空郡かざね町青葉12-3" / "TEL 000-00-0000" / "©2021 ハーバークラフトキャンプ場", serta halaman kedua "施設・料金" / "環境保全協力金（ゴミ処理代を含む）" / "ご宿泊1泊につき、おとな500円、こども300円いただいております。" / "オートキャンプサイト".
- Slideshow hero crossfade dibangun aktif: 3 slide, transisi fade 2 detik, interval autoplay 2 detik, loop (§8A r1 Terverifikasi).
- Video TIDAK dibangun — situs ini tidak punya video (0× `<video>`).
- Animasi §8A: 1/6 Terverifikasi (r1); 5 baris BELUM dengan durasi "tidak tercatat".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie. Tidak ada loader/preloader yang dibangun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Daftar harga di bawah "オートキャンプサイト" (halaman kedua).
- Tujuan tautan ikon, tombol-tombol "…をみる", "予約する", "マップで開く", dan "プライバシーポリシー".
- Isi menu hamburger.
- Durasi / easing baris §8A r2–r6 (tidak tercatat).
- Lebar maksimum, padding sisi, dan radius sudut.
- Tablet dan mobile: not verified.
