# Spesifikasi Replika 1:1 — Bramble & Oak Plus

- **URL:** https://brambleoakplus.example
- **JENIS SITUS:** Toko online poster & art (artiste & illustrateur — poster/art shop)
- **Tanggal observasi:** 29 Nov 2026, browser cloud Env 1, desktop, load 2x + scroll + hover 2x + klik Work + klik Braking Bad + reload final
- **Sumber:** laporan inspeksi DPS batch 185 (laporan-inspeksi-batch-185-dps.md) — bagian No. 1125
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published). Nilai hex dan nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt final.

## 1. IDENTITAS

- Nama situs: Bramble & Oak Plus
- URL: https://brambleoakplus.example
- Jenis situs: Toko online poster & art (poster/art shop)
- Tanggal observasi: 29 Nov 2026
- Judul tab homepage: tidak tercatat di laporan
- Bahasa halaman: Prancis (teks situs) dengan nama produk Inggris

## 2. PETA SITUS

- Satu halaman yang teramati (homepage); halaman kedua TIDAK terbuka.
- Halaman utama: homepage (https://brambleoakplus.example)
- Halaman kedua yang dicoba: "Work" (klik Work tanpa navigasi; URL tetap homepage) dan produk "Braking Bad" (klik, outcome tidak diketahui; screenshot berikutnya tetap grid produk homepage, tanpa halaman produk).
- Navigasi header: logo script "Bramble & Oak Plus", "SHOP" (merah), "WORK", "INFO, CONTACT", "CART".
- Tujuan klik "SHOP", "INFO, CONTACT", dan "CART": BELUM TERAMATI (tidak diklik).
- Tujuan klik produk selain Braking Bad: BELUM TERAMATI (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman putih, teks hitam.
- Ticker atas merah.
- "SHOP" merah; tombol "CART" merah.
- Ikon bundar biru pucat.
- Judul "POSTER / AND ART / SHOP" hitam besar tebal; judul produk hitam besar tebal.
- Logo berupa tulisan tangan (script).
- Poster berwarna-warni dengan bingkai kayu muda.
- Popup newsletter putih dengan strip ilustrasi berwarna di kirinya.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Typeface sans polos besar dan tebal untuk judul dan judul produk; tulisan tangan (script) untuk logo.
- Harga sans polos kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Ticker merah di atas, teks berulang.
- Header: logo script "Bramble & Oak Plus", navigasi "SHOP" (merah) "WORK" "INFO, CONTACT" "CART".
- Hero: judul besar "POSTER / AND ART / SHOP" dengan gambar hero di kanan; intro di bawah judul.
- Grid produk: kartu poster berbingkai dengan judul dan harga.
- Popup newsletter kiri-bawah muncul belakangan dan menutupi kiri-bawah (teksnya hanya di §12; TIDAK dibangun).
- Footer dan delivery strip TIDAK tertangkap di screenshot mana pun.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://brambleoakplus.example)
1. Ticker merah — "FRAIS D'EXPEDITIONS OFFERTS VERS LA FRANCE :)" berulang
2. Header — "Bramble & Oak Plus" (logo script) / "SHOP" (merah) "WORK" / "INFO, CONTACT" "CART"
3. Hero — "POSTER / AND ART / SHOP" + gambar hero + intro
4. Grid produk — "DOWNHILL MANOR", "DOCTOR WHEN", "SAD MEN", "BRAKING BAD", "GAME OF CROWNS"
5. Footer + delivery strip — TIDAK tertangkap (teks tidak dikutip)

## 7. PER SECTION

### 7.1 Ticker atas
- Ticker merah, leftmost instance cut: "ONS OFFERTS VERS LA FRANCE :)" then "FRAIS D'EXPEDITIONS OFFERTS VERS LA FRANCE :)" repeated.
- Load 2: ticker "FRAIS D'EXPEDITIONS OFFERTS VERS LA FRANCE :)" repeated, last instance cut "FRAIS D'EXPEDIT" at the right edge.
- Final reload: header without the ticker in the screenshot.

### 7.2 Header
- "Bramble & Oak Plus" (script logo)
- "SHOP" (red) "WORK"
- "INFO, CONTACT" "CART"
- Hover 1, Shop, by visual target: no visible change to "SHOP" in the screenshot.
- Hover 2, Work, by visual target: no visible change except the pointer over "WORK"; no dropdown appeared in the screenshot.

### 7.3 Hero
- "POSTER / AND ART / SHOP"
- Load 1, on posters: "SOUTH / AMERICA", "HOLY / WATER" (partly cut).
- Load 2: hero image now a person reading a blue book, posters "LANZAROTE Islas Canarias" and a colourful tower poster.
- Intro: "Hey ! Je m'appelle Bramble & Oak Plus, je suis un artiste et illustrateur français qui adore jouer avec les • couleurs. Voici ma collection d'affiches et mes peintures."

### 7.4 Grid produk
- "DOWNHILL MANOR 29,90€"
- "DOCTOR WHEN 29,90€ 40X30CM"
- "SAD MEN 29,90€ 40X30CM"
- "BRAKING BAD 29,90€" (title partly covered by the popup in one screenshot)
- "GAME OF CROWNS 29,90€ 40X30CM"
- No other product titles or prices were captured in a screenshot; the footer and the delivery strip were not captured in a screenshot, so their text is not quoted here.
- Final reload: two framed posters; "GAME OF CROWNS 29,90€" "40X30CM"; the Braking Bad title was covered by the popup in that screenshot.

### 7.5 Popup newsletter (teks saja — TIDAK dibangun)
- Popup newsletter kiri-bawah, teks lengkapnya ada di §12.
- Popup kembali setelah reload/scroll dan menutupi kiri-bawah (judul Braking Bad tertutup).
- Load 2: no newsletter popup in this screenshot.
- Scroll attempts at the top: same hero, newsletter popup returned at bottom-left with the same text as Load 1.

## 8. KOMPONEN & INTERAKSI

- Load: gambar hero kanan berbeda di load 1 vs load 2 ("SOUTH AMERICA" / "HOLY WATER" vs orang membaca buku biru + "LANZAROTE Islas Canarias") (BELUM, r1 — beda antar load saja).
- Popup newsletter: tidak ada di satu screenshot load 2, muncul lagi di screenshot belakangan dalam load yang sama (BELUM, r2 — muncul tanpa frame slide/fade).
- Hover "SHOP": tidak ada perubahan yang terlihat (BELUM, r3).
- Hover "WORK": tidak ada perubahan yang terlihat kecuali pointer di atas "WORK"; tidak ada dropdown (BELUM, r4).
- Klik "WORK": tidak ada navigasi dan tidak ada panel baru yang terlihat; grid produk yang sama tetap tampil (BELUM, r5).
- Scroll nyaris tidak menggerakkan halaman; tombol End tidak mencapai footer di screenshot.
- Final reload mempertahankan posisi scroll tengah grid, bukan kembali ke atas.
- Tidak ada animasi lain yang teramati.

### 8A. Tabel per-animasi

| No. | Pemicu | Elemen | Efek | Status | Durasi |
| --- | --- | --- | --- | --- | --- |
| 1 | Load | Hero image on the right | "SOUTH AMERICA" / "HOLY WATER" image in Load 1, different image in Load 2 | BELUM | tidak tercatat |
| 2 | Time / scroll | Newsletter popup | Popup absent in one Load 2 screenshot, present in later screenshots in the same load | BELUM | tidak tercatat |
| 3 | Hover on Shop | Shop link | No visible change | BELUM | tidak tercatat |
| 4 | Hover on Work | Work link | No visible change | BELUM | tidak tercatat |
| 5 | Click on Work | Work page/panel | No visible change or navigation | BELUM | tidak tercatat |

Terverifikasi: 0 animasi. BELUM: 5 animasi.

## 9. ALUR

1. Load 1 homepage → ticker merah berulang, header, "POSTER / AND ART / SHOP", poster "SOUTH / AMERICA" dan "HOLY / WATER" (partly cut), popup newsletter kiri-bawah.
2. Load 2 homepage → ticker yang sama, hero berubah: orang membaca buku biru, poster "LANZAROTE Islas Canarias" dan poster menara berwarna; intro "Hey ! Je m'appelle Bramble & Oak Plus, ..."; tidak ada popup newsletter di screenshot ini.
3. Scroll di atas → hero yang sama, popup newsletter kembali di kiri-bawah dengan teks yang sama seperti Load 1.
4. Grid produk → "DOWNHILL MANOR 29,90€", "DOCTOR WHEN 29,90€ 40X30CM", "SAD MEN 29,90€ 40X30CM", lalu "BRAKING BAD 29,90€" (judul partly covered by the popup di satu screenshot) dan "GAME OF CROWNS 29,90€ 40X30CM".
5. Hover "SHOP" → tidak ada perubahan yang terlihat. Hover "WORK" → tidak ada perubahan kecuali pointer di atas "WORK"; tidak ada dropdown.
6. Klik "WORK" → tidak ada navigasi dan tidak ada panel baru; grid produk yang sama tetap tampil.
7. Klik "BRAKING BAD" → outcome tidak diketahui; screenshot berikutnya tetap grid produk homepage yang sama, tanpa halaman produk.
8. Reload akhir → header tanpa ticker di screenshot; dua poster berbingkai; "GAME OF CROWNS 29,90€" "40X30CM"; popup newsletter lagi di kiri-bawah; judul Braking Bad tertutup popup. Reload mempertahankan posisi scroll tengah grid.
9. Footer dan delivery strip TIDAK tertangkap di screenshot mana pun; scroll nyaris tidak menggerakkan halaman dan tombol End tidak mencapai footer.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di halaman yang dikunjungi.
- Tidak ada halaman kedua yang terbuka (klik Work tanpa navigasi; klik Braking Bad outcome tidak diketahui).
- Tidak ada dropdown saat hover "WORK".
- Tidak ada perubahan visual saat hover "SHOP" atau "WORK".
- Footer dan delivery strip TIDAK tertangkap — tidak dikutip dan tidak dibangun.
- Popup newsletter TIDAK dibangun (teksnya hanya di §12).
- Nilai terminal-only (TIDAK masuk §8A, tapi BOLEH dipakai di build sebagai transisi/animasi halus tanpa klaim §8A):
  - Ticker merah atas (bukan baris §8A): marquee 10 detik linear infinite (terminal-only) — build menganimasikan ticker dengan durasi 10 detik + §11 ini.
  - r2 popup newsletter: timer 5 detik, tampil instan tanpa transisi fade/slide (terminal-only, TERPETAKAN) — TIDAK dipakai di build karena popup tidak dibangun sama sekali + §11 ini.
  - r5 klik Work: fade-out 0,3 detik + fade-in 0,3 detik via fetch, ikon soleil animation library 1 detik (terminal-only, TERPETAKAN) — TIDAK dipakai di build karena observasi menunjukkan klik Work tidak menghasilkan perubahan/navigasi yang terlihat; link Work dibangun data-dead + §11 ini.
- Tidak ada stand-in berangka lain di build ini.

## 12. YANG BELUM PASTI

- Hero kanan (r1, BELUM): gambar berbeda antar load — beda antar load saja; durasi "tidak tercatat" di §8A. Build menampilkan gambar hero load 2 (orang membaca buku biru + "LANZAROTE Islas Canarias") sebagai state yang diamati + §11 ini.
- Popup newsletter (r2, BELUM): muncul tanpa frame slide/fade — durasi "tidak tercatat" di §8A. Teks popup, verbatim: "Newsletter" "Abonnez-vous et profitez de 10% de réduction sur votre première commande." "On vous écrira de temps en temps — juste ce qu'il faut — avec nos nouveautés, offres exclusives et actualités. Frais d'expéditions offerts vers la France !" "VOTRE EMAIL" "J'ACCEPTE LA POLITIQUE DE CONFIDENTIALITÉ". Popup ini BUKAN cookie modal — duduk di kiri-bawah, tidak menutupi seluruh halaman, dan tidak disentuh (tidak diklik, tidak diketik). Teksnya hanya dicatat di sini; popup TIDAK dibangun.
- Hover "SHOP" (r3, BELUM) dan hover "WORK" (r4, BELUM): tidak ada perubahan yang terlihat — durasi "tidak tercatat" di §8A.
- Klik "WORK" (r5, BELUM): tidak ada navigasi/panel baru yang terlihat — durasi "tidak tercatat" di §8A.
- Klik "BRAKING BAD": outcome tidak diketahui; tidak ada halaman produk yang terlihat di screenshot berikutnya.
- Produk lain selain 5 yang dikutip di §7.4: tidak tertangkap di screenshot — tidak dikutip, tidak dibangun.
- Footer dan delivery strip: tidak tertangkap — teksnya tidak dikutip, tidak dibangun.
- Tujuan klik "SHOP", "INFO, CONTACT", dan "CART": BELUM TERAMATI (tidak diklik).
- Durasi / easing semua animasi: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
