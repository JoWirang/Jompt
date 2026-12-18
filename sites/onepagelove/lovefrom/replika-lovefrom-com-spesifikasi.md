# Spesifikasi Replika 1:1 — Type & Grid North — https://typegridnorth.example

Gabungan No. 572 (DPS batch 75, OnePageLove; DPS #372). Diobservasi live 28 Nov 2026 ~04:37–04:49 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh, hover 2× pada wordmark dan tombol info, satu halaman kedua dibuka (panel info, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Type & Grid North
- URL: https://typegridnorth.example
- Jenis: situs satu viewport — creative collective; satu tampilan penuh layar + panel info overlay di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu viewport penuh, tanpa scroll.
- Latar putih polos; wordmark "Type & Grid North," (dengan koma) di tengah.
- Tombol info kecil (lingkaran ⓘ / ✕) di kanan atas.
- Beruang hitam kecil berjalan kanan→kiri melintasi layar, melewati wordmark.
- Klik tombol ⓘ membuka panel info di tengah, di URL yang sama.
- Urutan halaman: satu viewport — wordmark mengetik — beruang berjalan — tombol info — panel info (overlay).

## 3. Warna

- Latar putih polos; teks hitam.
- Wordmark hitam, huruf serif elegan.
- Teks panel info hitam, huruf serif.
- Beruang hitam.
- Tombol info hitam (lingkaran kecil dengan ⓘ / ✕).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Wordmark memakai huruf serif elegan, besar, di tengah layar.
- Teks panel info memakai huruf serif kecil.
- "Founded by Jony Ive with Marc Newson." — "Jony Ive" miring dan berupa tautan.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu viewport penuh (100vw × 100vh); halaman tidak scroll.
- Wordmark terpusat di tengah layar.
- Tombol info di kanan atas.
- Panel info terpusat di tengah layar saat dibuka.
- Tidak ada navigasi, tidak ada footer, tidak ada konten lain.

## 6. Komponen

- Wordmark "Type & Grid North," (dengan koma) — dibangun sebagai teks.
- Garis kursor vertikal yang berkedip di samping huruf yang sedang diketik.
- Beruang hitam kecil yang berjalan kanan→kiri.
- Tombol info (lingkaran ⓘ; berubah jadi ✕ saat panel terbuka).
- Panel info (overlay, URL sama).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Wordmark: "Type & Grid North,"
- "Type & Grid North is a creative collective."
- "architects, artists, engineers, filmmakers, graphic designers, industrial designers, interaction designers, motion designers, musicians, sound designers, type designers, writers"
- "Founded by Jony Ive with Marc Newson." ("Jony Ive" miring, berupa tautan)
- TIDAK ADA headline teks lain — wordmark gambar "Type & Grid North," (dengan koma) dibangun sebagai teks.

## 8. Animasi

- Load: halaman putih kosong, lalu wordmark mengetik huruf per huruf dengan garis kursor vertikal ("Love" → "LoveFro" → "Type & Grid North,"); identik di load ke-2.
- Beruang hitam kecil berjalan kanan→kiri dengan kaki melangkah, lewat di atas wordmark (posisi berubah antar view: tepi kanan → ~85% → ~78% → ~66% lebar layar).
- Tombol info fade in di kanan atas setelah mengetik selesai.
- Panel info: baris-baris fade in dari abu pucat ke hitam, atas→bawah, saat dibuka.
- Hover wordmark + tombol info 2×: tidak ada perubahan.
- Scroll: halaman tidak scroll; satu viewport.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — wordmark mengetik huruf per huruf + garis kursor vertikal | Terverifikasi | ≈1,9 detik (frames 0–1900 ms) + delay awal 2,5 detik; kursor blink 1 detik | "Love" → "LoveFro" → "Type & Grid North,"; identik di load ke-2 |
| 2 | Beruang hitam berjalan kanan→kiri dengan kaki melangkah | Terverifikasi | delay mulai 3,5 detik (comma3) / ≈2,67 detik (comma2); durasi penyeberangan TIDAK tercatat; mengulang tiap 60 detik | Beruang lewat di atas wordmark; posisi berubah antar view (tepi kanan → ~85% → ~78% → ~66%) |
| 3 | Tombol info fade in kanan-atas setelah mengetik selesai | Terverifikasi | tidak tercatat | Muncul setelah mengetik selesai |
| 4 | Panel info — baris fade in abu pucat→hitam, atas→bawah, saat dibuka | Terverifikasi | tidak tercatat | Baris fade in atas→bawah saat panel dibuka |
| 5 | Hover wordmark + tombol info | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan |
| 6 | Scroll — halaman tidak scroll | BELUM TERAMATI | tidak tercatat | Satu viewport penuh, tanpa scroll |

Terverifikasi: 4 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- Panel info — URL sama (second view / overlay, bukan navigasi): dibuka dengan mengklik tombol ⓘ di kanan atas; tombol berubah jadi ✕ untuk menutup.
- Isi panel: "Type & Grid North is a creative collective."; daftar "architects, artists, engineers, filmmakers, graphic designers, industrial designers, interaction designers, motion designers, musicians, sound designers, type designers, writers"; "Founded by Jony Ive with Marc Newson." ("Jony Ive" miring, berupa tautan).
- Tautan "Jony Ive" dibangun sebagai teks dengan tautan mati (data-dead).
- Panel info ini dibangun di build sebagai second view (overlay).
- Tidak ada halaman/konten lain.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA headline teks — wordmark gambar "Type & Grid North," (dengan koma) dibangun sebagai teks.
- Satu viewport penuh, tanpa scroll (`body { overflow: hidden }` di CSS situs — konsisten dengan observasi).
- Animasi ketik dibangun dengan JS nyata di build (huruf per huruf + kursor berkedip), memakai jadwal frame terukur: frames 0–1900 ms + delay awal 2,5 detik; kursor blink 1 detik.
- Beruang berjalan dibangun di build sebagai siluet hitam (bentuk CSS, bukan gambar asli) yang bergerak kanan→kiri; mulai 3,5 detik setelah animasi koma (comma3) dan mengulang tiap 60 detik — keduanya terukur. Durasi penyeberangan beruang TIDAK tercatat, jadi kecepatan jalan di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs.
- Fade-in tombol info dan fade-in baris panel info di build memakai durasi stand-in — durasi asli "tidak tercatat" di §8A; nilai di build diungkap di sini dan di laporan-beda, bukan nilai terukur situs.
- `bearDelay` adalah delay mulai jalan, BUKAN durasi penyeberangan — jangan dibaca sebagai durasi jalan.
- `info-button { transition: scale .2s }` di CSS situs adalah scale, bukan fade — tidak dipetakan ke §8A baris 3.
- `a.nav-link { transition: color .5s ease-out }` di CSS situs adalah warna link di dalam panel, bukan fade baris — tidak dipetakan ke §8A baris 4.
- `fadeSpring` panel info tidak punya nilai detik yang terpetakan — baris 4 tetap "tidak tercatat".

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada halaman/konten lain di luar satu viewport dan panel info — tidak ada yang dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
