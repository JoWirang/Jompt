# Spesifikasi Replika 1:1 — Tessa Mercer — https://tessamercer.example

Gabungan No. 947 (DPS batch 150, CSSDA; DPS #747). Diobservasi live 29 Nov 2026 ~15:47–16:04 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll atas-bawah-kembali, hover 2×, halaman kedua PROJECTS (anchor internal), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun; tidak ada tautan privacy yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Tessa Mercer
- URL: https://tessamercer.example
- Jenis: portofolio personal creative developer.
- Bahasa: Inggris (judul proyek sebagian berbahasa lain di kartu yang terpotong).
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- State awal (load 1, load 2, reload akhir): halaman krem pucat nyaris kosong — hanya titik gelap kecil di tengah, dan samar di bawah: "Remember that you can", "Hold [spacebar] to switch" (teks gelap di dalam pill gelap, nyaris tidak terbaca), "during your experience".
- Setelah menahan prompt spasi sekitar dua detik: halaman beralih ke mode gelap — "Tessa Mercer", "Creative Developer", "Aiming to make feel and engage through narrative digital experiences", "Now available as freelance ↗", pill bawah dengan lingkaran dan ikon menu.
- Carousel proyek: "Selected Creative projects", kartu-kartu "360° video website", "Immersive installation", "3D website", "MIRAGE", judul kartu terpotong di tepi, misalnya "ERIC…D", "VAS…", "MIF…".
- Overlay menu setelah klik PROJECTS: "HOME", "PROJECTS", "ABOUT", "Hold [spacebar] to switch", "X".
- Section bawah ("Selected Useful projects", footer) TIDAK pernah terjangkau — scroll terjebak di carousel proyek yang berputar (looping).
- Urutan halaman: state krem awal — mode gelap (nama + tagline + pill bawah) — carousel "Selected Creative projects" — (section bawah tidak teramati).

## 3. Warna

- Mode awal: krem pucat; mode kedua: gelap nyaris-hitam dengan glow biru-abu lembut.
- Huruf putih besar untuk nama; huruf sans kecil abu untuk hint.
- Kartu proyek gelap dengan bola berwarna (ungu, merah).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama besar serif elegan putih dengan gaya italic; hint kecil sans abu polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- State awal: halaman kosong dengan titik gelap kecil di tengah dan hint samar di bawah.
- Mode gelap: nama besar di tengah, tagline di bawahnya, pill bawah dengan lingkaran dan ikon menu.
- Carousel proyek horizontal: kartu-kartu gelap berjajar, judul section "Selected Creative projects" di atasnya.
- Overlay menu: daftar menu vertikal dengan "X" penutup.

## 6. Komponen

- State awal: titik gelap kecil di tengah; hint bawah "Remember that you can", "Hold [spacebar] to switch", "during your experience".
- Mode gelap: "Tessa Mercer", "Creative Developer", "Aiming to make feel and engage through narrative digital experiences", "Now available as freelance ↗", pill bawah dengan lingkaran dan ikon menu.
- Carousel: "Selected Creative projects", kartu "360° video website", "Immersive installation", "3D website", "MIRAGE", judul terpotong "ERIC…D", "VAS…", "MIF…".
- Overlay menu: "HOME", "PROJECTS", "ABOUT", "Hold [spacebar] to switch", "X".
- Oval gelap dengan arc menyala yang mengikuti pointer (tengah → kartu kiri → kartu kanan di bawah kursor).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- State awal: "Remember that you can" / "Hold [spacebar] to switch" / "during your experience"
- Mode gelap: "Tessa Mercer" / "Creative Developer" / "Aiming to make feel and engage through narrative digital experiences" / "Now available as freelance ↗"
- Carousel: "Selected Creative projects" / "360° video website" / "Immersive installation" / "3D website" / "MIRAGE" / "ERIC…D" / "VAS…" / "MIF…"
- Overlay menu: "HOME" / "PROJECTS" / "ABOUT" / "Hold [spacebar] to switch" / "X"

## 8. Animasi

- Oval gelap dengan arc menyala mengikuti pointer — oval berada di posisi pointer pada screenshot berurutan (tengah setelah hold, lalu di atas kartu kiri, lalu di atas kartu kanan di bawah kursor setelah hover) — elemen mengikuti pointer (Terverifikasi).
- Tahan spasi krem→gelap — halaman krem beralih ke gelap; instant swap, tidak ada mid-transition yang tertangkap (BELUM).
- Carousel scroll-driven — kartu bergeser menyamping dan berputar (loop) saat scroll vertikal; scroll-driven (BELUM).
- Hover kartu proyek — tidak ada perubahan terlihat selain oval yang bergerak (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Menahan prompt spasi | Seluruh halaman | Krem pucat beralih ke gelap | BELUM | tidak tercatat | Instant swap, tidak ada mid-transition yang tertangkap. Tween `--spacebar-left` 1 detik easeInOut + timeline intro 1 detik ada di kode (kandidat terminal) — JANGAN isi §8A; nilai transisi mode gelap/terang itu sendiri tidak terisolasi |
| 2 | Scroll vertikal | Carousel proyek horizontal | Kartu bergeser menyamping dan berputar (loop) | BELUM | tidak tercatat | Scroll-driven. Smoothing scroll 0,3 detik di kode (terminal) BUKAN durasi animasi — JANGAN isi §8A |
| 3 | Gerakan pointer / hover | Oval gelap dengan arc menyala | Oval berada di posisi pointer pada screenshot berurutan (tengah setelah hold, lalu di atas kartu kiri, lalu di atas kartu kanan di bawah kursor setelah hover) — elemen mengikuti pointer | Terverifikasi | 0,5 detik, easeOut (GSAP quickTo x/y) | GSAP `quickTo` x/y duration 0,5 detik, ease easeOut (layout chunk); pointer dinormalisasi -1..1; oval = blob WebGL (terminal) |
| 4 | Hover pada kartu proyek | Kartu proyek | Tidak ada perubahan terlihat selain oval yang bergerak | BELUM | tidak tercatat | Hover tanpa gerak. Tidak ada aturan hover khusus kartu proyek di CSS/JS yang diperiksa (terminal-only) |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- PROJECTS — bukan halaman terpisah, melainkan anchor ke halaman yang sama: klik pertama membuka overlay menu, klik kedua menutupnya dan kembali ke section proyek, tanpa perubahan URL.
- Overlay menu berisi "HOME", "PROJECTS", "ABOUT", "Hold [spacebar] to switch", "X".
- PROJECTS dibangun sebagai section/overlay di file index.html yang sama, BUKAN sebagai view terpisah.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Mode GELAP (setelah tahan spasi) dibangun sebagai tampilan utama + state awal krem dengan prompt "Hold [spacebar] to switch" (keydown spasi beralih mode, seperti situs asli) + §11 ini.
- Carousel dibangun sebagai section horizontal scroll-driven + §11 ini (scroll vertikal menggerakkan kartu menyamping; nilai smoothing 0,3 detik di kode BUKAN durasi animasi, §8A r2 tetap BELUM).
- Oval gelap dibangun mengikuti pointer (JS ASLI mouse-follow 0,5 detik easeOut) + §11 ini (§8A r3 Terverifikasi).
- Section bawah ("Selected Useful projects", footer) TIDAK pernah terjangkau (scroll terjebak di carousel) → TIDAK dibangun + §11 ini.
- PROJECTS adalah anchor (overlay menu buka/tutup, URL tidak berubah) → dibangun sebagai section/overlay, BUKAN view + §11 ini.
- Konten utama homepage tidak terlihat saat load sama sekali — hanya muncul setelah hold spasi; reload akhir kembali ke state krem pucat kosong.
- Judul kartu "ERIC…D", "VAS…", "MIF…" terpotong di tepi — ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada cookie banner, strip, atau modal di situs ini; tidak ada tautan privacy yang terlihat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- "ERIC…D" / "VAS…" / "MIF…" [terpotong] — ditampilkan terpotong, JANGAN dilengkapi.
- Section bawah "Selected Useful projects" dan footer — tidak pernah terjangkau, TIDAK dibangun (§11).
- Isi kartu proyek di luar judul yang teramati di §6/§7 — tidak dikarang.
- Tidak ada banner cookie/privacy di situs ini.
