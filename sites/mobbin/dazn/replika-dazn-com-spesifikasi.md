# Spesifikasi Replika 1:1 — VoxelForge House — https://voxelforgehouse.example

Gabungan No. 692 (DPS batch 99, Mobbin; DPS #492). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload + tunggu 5 detik). Observasi PARTIAL — dihentikan di banner cookie (grup cookie #16): tidak ada scroll penuh, tidak ada hover, tidak ada halaman kedua. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada yang diklik di banner cookie.

## 1. Identitas

- Nama situs: VoxelForge House
- URL: https://voxelforgehouse.example (setelah render, URL menjadi https://voxelforgehouse.example — redirect geo)
- Jenis: layanan streaming olahraga (NFL Game Pass).
- Bahasa: Inggris (halaman /en-SA/welcome).
- Observasi PARTIAL karena banner cookie abu-abu gelap full-width menutupi bawah hero (~1/5 tinggi layar); observasi berhenti di situ.

## 2. Struktur

- Header: logo "VoxelForge House" kiri atas, "Explore" dan "Log in" kanan atas (tidak diklik).
- Hero: "NFL GAME PASS", "7 days of touchdowns for", "{price}" (teks literal "{price}" tertulis di layar, placeholder harga gagal render), "Blitz this Black Friday offer and catch a huge week of NFL action."
- Panah karusel kiri/kanan terlihat di tepi halaman.
- Banner cookie full-width menutupi bawah hero.
- Urutan halaman (sejauh tertangkap): header — hero "NFL GAME PASS" — panah karusel — banner cookie.
- Scroll penuh, hover, dan halaman kedua TIDAK teramati (tertunda menunggu Jo) — lihat §11/§12.

## 3. Warna

- Latar hitam, judul putih tebal sans-serif, tombol abu-abu.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero putih tebal sans-serif.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: logo kiri, "Explore" dan "Log in" kanan.
- Hero lebar penuh dengan judul besar di tengah/kiri.
- Panah karusel di tepi kiri dan kanan halaman.

## 6. Komponen

- Header: "VoxelForge House", "Explore", "Log in".
- Hero: "NFL GAME PASS" — "7 days of touchdowns for" — "{price}" — "Blitz this Black Friday offer and catch a huge week of NFL action."
- Panah karusel kiri/kanan di tepi halaman.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "VoxelForge House" / "Explore" / "Log in"
- Hero: "NFL GAME PASS" / "7 days of touchdowns for" / "{price}" / "Blitz this Black Friday offer and catch a huge week of NFL action."

## 8. Animasi

- Muat halaman: halaman hitam kosong menjadi halaman hero setelah reload + tunggu (BELUM — loading, bukan gerak).
- Karusel hero: tidak ada pergantian slide yang tertangkap (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Reload + tunggu | Seluruh halaman | Halaman hitam kosong menjadi halaman hero | BELUM | tidak tercatat | Loading, bukan gerak yang terlihat dalam dua keadaan bergerak |
| 2 | Tidak teramati | Panah karusel hero | Tidak ada pergantian slide yang terlihat | BELUM | tidak tercatat | Karusel tidak dipakai dan tidak ada pergantian otomatis yang tertangkap |

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Tidak dibuka — observasi berhenti di banner cookie. Halaman kedua tertunda menunggu Jo.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL (grup cookie #16): banner cookie abu-abu gelap full-width menutupi bawah hero (~1/5 tinggi layar); observasi berhenti — tidak ada scroll penuh, tidak ada hover, tidak ada halaman kedua. Semua itu TERTUNDA menunggu keputusan Jo; build hanya memakai yang tertangkap di atas.
- "{price}" — teks literal "{price}" TERTULIS di layar tempat harga seharusnya tampil (placeholder harga gagal render). Build menampilkan "{price}" apa adanya; ini BUKAN harga asli.
- Redirect geo: halaman ter-render di https://voxelforgehouse.example (bukan root https://voxelforgehouse.example).
- Perbedaan antar load: kedua load awal hitam kosong; konten muncul hanya setelah reload + tunggu 5 detik.
- Tidak ada stand-in di build situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada yang diklik di banner cookie.

## 12. Yang TIDAK direplika / tidak teramati

- Teks banner cookie — TIDAK dibangun (banner cookie/privacy tidak pernah direplika di build). Teks yang terlihat di screenshot: "Your privacy on VoxelForge House", "You can accept all cookies or manage your cookie preferences. If you choose essential cookies only, you will see contextual, non-personalized adverts. You may change your preferences at any time, as detailed in our privacy policy. Your choices will be signaled to our 197 partners without affecting your browsing data. Your choices will apply to your VoxelForge House account and will be replicated across all devices where you are logged in. If you update your preferences on one logged-in device, those changes will automatically take effect on your other logged-in devices. If you are not logged in, your choices will apply only to this browser. Under our Privacy Policy, we:", "Use precise geolocation data. Identify devices based on information actively requested. Store and/or access information on a device. Personalised advertising and content, advertising and content measurement, audience research and services development.", "List of Partners (vendors)", tombol "Accept", "Essential cookies only", "Manage preferences".
- Scroll penuh di bawah hero — tidak teramati, tidak dibangun.
- Hover (navigasi, tombol, panah karusel) — tidak teramati, tidak dibangun.
- Halaman kedua — tidak dibuka, tidak dibangun.
- Isi hero di balik banner cookie (bawah hero) — tidak terlihat, tidak dibangun.
