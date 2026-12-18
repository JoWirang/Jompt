# Spesifikasi Replika 1:1 — Arjun Mehta Systems (1126)

- **URL:** https://arjunmehtasystems.example
- **JENIS SITUS:** Situs portofolio fotografi / eksperimen WebGL satu scene (Arjun Mehta Systems)
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final; viewport desktop 1919×998)
- **Sumber:** laporan inspeksi DPS batch 186 OnePageLove (laporan-inspeksi-batch-186-dps.md) — bagian No. 1126 — + terminal-inspeksi-batch-186.md (bagian 1126)
- **Status observasi:** Teramati (homepage + halaman kedua Snapfeed eksternal)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: Arjun Mehta Systems
- URL: https://arjunmehtasystems.example
- Jenis situs: Situs portofolio fotografi / eksperimen WebGL satu scene (Arjun Mehta Systems)
- Tanggal observasi: 30 Nov 2026
- Judul tab homepage: tidak tercatat di laporan

## 2. PETA SITUS

- Halaman utama: homepage (https://arjunmehtasystems.example)
- Halaman kedua yang dibuka: profil Snapfeed Arjun Mehta Systems (https://arjunmehtasystems.example) — EKSTERNAL, dokumentasi saja, TIDAK dibangun.
- Tautan lain: tidak ada tautan lain yang tercatat di laporan.
- Jumlah halaman situs secara keseluruhan: tidak tercatat di laporan.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar gradien merah gelap pekat ke nyaris hitam.
- Teks sudut: putih.
- Droplet tengah: gelap mengilap dengan highlight pucat terang dan oranye-merah hangat di tepi.
- Hujan: garis-garis pucat tipis vertikal; cincin ripple pucat samar di setengah bawah layar.
- Tidak ada warna lain yang tercatat.

## 4. TIPOGRAFI

(described, no font names published)

- Teks sudut: sans-serif polos, ringan, sempit; nama berupa huruf kapital semua.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Satu scene fullscreen, tanpa halaman scroll di bawahnya.
- Dua baris kecil teks putih di sudut atas saja (kiri dan kanan); selebihnya layar kosong.
- Satu droplet besar mengilap di tengah layar.
- Loading screen hitam muncul tiap reload (tidak dibangun — lihat §11).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur dari observasi visual).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://arjunmehtasystems.example)
1. Teks sudut atas — "1/7 FISH BALLS" (kiri) + "Arjun Mehta Systems" / "PHOTOGRAPHER/DIGITALARTIST" (kanan)
2. Scene tengah — droplet besar + hujan + ripple

### Halaman kedua — Snapfeed Arjun Mehta Systems (https://arjunmehtasystems.example eksternal — dokumentasi saja, TIDAK dibangun)
1. Profil Snapfeed "Arjun Mehta Systems (@arjunmehtasystems.hqn) • Snapfeed photos and videos" (lihat §7.3)

## 7. PER SECTION

### 7.1 Teks sudut atas (homepage)
- Kiri atas: "1/7 FISH BALLS"
- Kanan atas: "Arjun Mehta Systems"
- Di bawah nama, diikuti ikon kecil bergaya kamera/snapfeed lalu: "PHOTOGRAPHER/DIGITALARTIST"

### 7.2 Scene tengah — droplet + hujan + ripple (homepage)
- Satu droplet/blob besar mengilap berwarna gelap di tengah, dengan highlight pucat terang dan oranye-merah hangat di tepi; bentuknya terus berubah (tall teardrop, lalu rounder, lalu wider).
- Garis-garis hujan pucat tipis vertikal dan cincin ripple pucat samar di setengah bawah layar; posisi garis dan cincin bergeser antar screenshot.
- Tidak ada teks lain di scene.

### 7.3 Halaman kedua — Snapfeed Arjun Mehta Systems (eksternal, dokumentasi saja)
- "Snapfeed", "Log In", "Sign Up", "Arjun Mehta Systems.hqn", "288 followers", "1,213 following", "Arjun Mehta Systems", "Photographer/digital artist", "@arjunmehtasystems.hqn2"
- Label highlight: "Random", "Festival", "31days", "ModelForFri...", "Japan"
- Foto profil berupa lingkaran pucat kosong dan grid post berupa kotak placeholder pucat kosong.
- Tidak ada login yang dicoba.

## 8. KOMPONEN & INTERAKSI

- Klik "Arjun Mehta Systems": tab baru terbuka ke profil Snapfeed (https://arjunmehtasystems.example).
- Hover "Arjun Mehta Systems" (2x) dan "PHOTOGRAPHER/DIGITALARTIST" (2x): tidak ada perubahan ukuran, warna, atau underline yang terlihat di screenshot.
- Scroll tiga layar ke bawah: tidak ada perubahan — tetap "1/7 FISH BALLS", tidak ada section baru, tidak ada pergantian slide.
- Droplet berubah bentuk secara otonom antar screenshot; hujan dan ripple bergeser posisi antar screenshot.
- Loading screen hitam muncul tiap reload: garis pucat tipis horizontal di tengah dan satu baris kecil teks samar di bawahnya yang tidak terbaca — teks tidak dikutip.
- Tidak ada form yang diisi, tidak ada login yang dicoba, tidak ada banner/popup yang muncul.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing | Catatan |
| --- | --- | --- | --- | --- | --- |
| 1 | Load fade-in teks sudut — "1/7 FISH BALLS" dan "Arjun Mehta Systems" | Page load — sudut atas | Terverifikasi | fade-in 400 ms, delay 1 detik, stagger 10 ms/kata | Fill terminal (lihat section Inspeksi Terminal di prompt). |
| 2 | Hujan dan droplet — droplet outline morphs, Arjun Mehta Systems streaks dan ripple rings bergeser posisi | Continuous / automatic — droplet tengah, Arjun Mehta Systems streaks, ripple rings | Terverifikasi | hujan jatuh 300 ms + ripple 600 ms (siklus 0,9 detik); intro GSAP speed 3 detik / opacity 2 detik / ripple-opacity 3 detik; droplet = noise shader otonom (tanpa durasi tetap) | Fill terminal (lihat section Inspeksi Terminal di prompt). |
| 3 | Scroll — whole page | Scrolling down three screens — whole page | BELUM — no change, masih "1/7 FISH BALLS", no new section, no slide advance | tidak tercatat | — |
| 4 | Hover "Arjun Mehta Systems" (2x) dan "PHOTOGRAPHER/DIGITALARTIST" (2x) | Hover — dua tautan kanan atas | BELUM — no visible change in size, colour or underline | tidak tercatat | Nilai terminal 300 ms (transisi text-shadow) TIDAK dipakai sebagai fill — efek glow tidak terlihat di screenshot. |
| 5 | Klik "Arjun Mehta Systems" — tab baru terbuka ke profil Snapfeed | Click — tautan nama | BELUM — navigasi, bukan animasi | tidak tercatat | DEMOTE parent: agen observasi mencatat Terverifikasi; parent menetapkan BELUM karena klik = navigasi (buka tab Snapfeed), bukan gerakan/animasi. |
| 6 | Mouse-follow droplet — droplet tampak drift sedikit antar tampilan | Pointer movement — droplet tengah | BELUM — drift tidak bisa dipisahkan dari morphing otonom | tidak tercatat | TIDAK ADA mekanisme mouse-follow di kode aplikasi (lihat §11). |

Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Load halaman → loading screen hitam (tidak dibangun) → teks sudut fade-in + scene hujan/droplet.
2. Scroll tiga layar → tanpa perubahan (tetap "1/7 FISH BALLS").
3. Hover nama/peran (2x) → tanpa perubahan terlihat.
4. Klik "Arjun Mehta Systems" → tab baru profil Snapfeed (eksternal, dokumentasi saja).
5. Alur tautan lain: tidak ada tautan lain yang tercatat.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport 1919×998). Tablet dan mobile: not verified.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Droplet = WebGL/Three.js simplex-noise (BUKAN CSS): sphere + material transmisi + shader distorsi simplex-noise kustom (uniform uTime, uFrequency, uAmplitude, uSpeed; uProgress += delta × uSpeed per frame — morph otonom). Build menganimasikan bentuk droplet dengan CSS sebagai pendekatan visual; mekanisme shader tidak direplika.
- TIDAK ADA mouse-follow: tidak ada handler pointer→kamera/droplet di kode aplikasi (state.pointer 0x; pointermove yang ada hanya milik library tooltip, bukan perilaku situs). Drift droplet = noise otonom + squash kecepatan scroll.
- Loading screen hitam tiap reload TIDAK dibangun (garis tipis + teks tak terbaca, tidak dikutip).
- Judul slide 2/7–7/7 + "MORE..." hanya page data, tidak pernah terlihat — lihat §12, TIDAK dibangun.
- Halaman kedua Snapfeed eksternal — dokumentasi saja, TIDAK dibangun; foto profil placeholder kosong, tanpa login.
- Tidak ada banner cookie di situs (lihat §12).
- Stand-in durasi §8A: TIDAK ADA.

## 12. YANG BELUM PASTI

- Judul slide "2/7 OFFERINGS", "3/7 TORI", "4/7 OSAKA", "5/7 STREET", "6/7 RESTAURANT", "7/7 REFRESH RATE", "MORE..." = PAGE DATA ONLY — terdaftar di page data tapi tidak terlihat di screenshot mana pun; TIDAK dibangun, hanya dicatat di sini.
- Teks loading screen tidak terbaca di screenshot — tidak dikutip, tidak dibangun.
- Tidak ada teks cookie/privacy di screenshot mana pun. Teks cookie TIDAK dibangun — hanya dicatat di sini.
- Durasi / easing baris §8A yang BELUM: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
