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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage 1× dengan browser user-agent + bedah python3). Homepage HTTP 200, 102.423 byte (sama persis dengan cek silang parent). Tidak diblokir.

- CSS: TIDAK ADA file CSS eksternal. Halaman tidak merujuk file `.css` eksternal sama sekali (0 `<link rel="stylesheet">`, 0 URL `.css`). Yang ada hanya 4 blok `<style>` inline yang identik (2.858 karakter tiap blok: reset + animasi loader) dan 9 atribut `style=` inline. Hero/karusel dirender JS (sesuai observasi: "NFL GAME PASS" 0× di HTML).
- Font: tidak ada `font-family` di CSS inline (font default browser; hero JS-rendered).
- Warna: `#000` (latar `.container`/`.holder`/`.dzn-strm-ldng`), `#0c161c` (inline `background-color`), spinner conic-gradient `#fffa00`, `#ff4622`, `#40f87f` (masing-masing `conic-gradient(from 90deg, rgba(249, 250, 250, 0) 0deg, <warna> 360deg)`).
- Breakpoint / radius / ukuran teks: tidak ada di CSS inline.
- H1 / container / grid: tidak ada `<h1>` di HTML (JS-rendered). `.container` = wadah loader (`padding: 0; margin: 0; background-color: #000; display: flex; justify-content: center; align-items: center; height: 100%`). Grid: tidak ada.
- Inline style (9 atribut): `background-color: #0c161c`; `display: none`; 4× `display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 1000;` (overlay loader tersembunyi); 3× conic-gradient spinner. Tidak ada durasi inline.
- Keyframes loader (inline `<style>`, dipakai di HTML — class `dzn-ldr-anmtn`, `dzn-ldr-anmtn__logo`, `dzn-ldr-anmtn__spinner` ada):
  - `dzn-ldr-anmtn--timeline-anim`: `0% { opacity: 0 }` → `to { opacity: 1 }`
  - `dzn-ldr-anmtn__logo--timeline-anim`: `0% { opacity: 0.2 }`
  - `dzn-ldr-anmtn__spinner--timeline-anim`: `0%, 35% { opacity: 0 }` → `55%, to { opacity: 1 }`
  - `dzn-ldr-anmtn__spinner-rotate--anim`: `to { transform: rotate(1turn) }`
- CATATAN PEMETAAN §8A:
  - r1 (blank→hero, BELUM) → terminal-only, jangan isi §8A. Nilai loader TERPETAKAN ke fase loading r1 (elemen+efek cocok: ini animasi layar hitam loading yang terlihat sebelum hero muncul), tapi r1 statusnya BELUM (loading, bukan gerak) sehingga nilainya terminal-only:
    - `.dzn-ldr-anmtn` → `animation: dzn-ldr-anmtn--timeline-anim 0.05s linear 1s 1 both` (fade-in loader, delay 1s)
    - `.dzn-ldr-anmtn .dzn-ldr-anmtn__logo` → `animation: dzn-ldr-anmtn__logo--timeline-anim 4s linear 1s 1 alternate` (logo, delay 1s)
    - `.dzn-ldr-anmtn .dzn-ldr-anmtn__spinner` → `animation: dzn-ldr-anmtn__spinner--timeline-anim 4s linear 4s 1 both` (spinner muncul, delay 4s)
    - `.dzn-ldr-anmtn .dzn-ldr-anmtn__spinner svg` → `animation: dzn-ldr-anmtn__spinner-rotate--anim 1s linear 0s infinite both` (putaran spinner 1s linear infinite)
    - Transisi blank→hero itu sendiri (reveal hero) tidak punya durasi CSS — hero dirender JS, tidak ada CSS eksternal. Tidak tercatat.
  - r2 (carousel, BELUM) → tidak tercatat. Tidak ada CSS karusel apa pun di halaman (tidak ada file CSS eksternal; inline style hanya loader). Panah karusel JS-rendered; durasi pergantian slide tidak terukur dari terminal.
