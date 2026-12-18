# LAPORAN VERIFIKASI — Studio Vesper 42 (studiovesper42.example)
# URL: https://studiovesper42.example
# JENIS SITUS: Company profile / landing page — real-estate / single office building
# Tanggal observasi: 22 Nov 2026 (Fase 1 Tole: text/DOM fetch; Fase 0: 22 Nov 2026, 21:20–21:26 WIB, browser)
# Catatan: hex adalah perkiraan visual.
# PENTING: perbandingan berdampingan live vs replika TIDAK dilakukan di pass ini
# (tidak ada sesi browser live berdampingan). Item di bawah adalah verifikasi
# replika terhadap spesifikasi tertulis (Fase 0 + catatan Tole) dan perbedaan
# yang diketahui dari sumbernya. Perbandingan live berdampingan adalah SISA PEKERJAAN.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A animasi direvisi dari observasi live batch 33 (7 gerakan terverifikasi, 6 belum teramati/tidak terverifikasi); video hero terkonfirmasi tidak pernah main — tetap "buffering" di "0:00", Unmute/Fullscreen disabled.

---

## Ringkasan
Replika dibangun sebagai satu halaman panjang (index.html) + 3 halaman legal kerangka.
Semua teks kunci disalin verbatim dari spesifikasi; typo asli ("Adress", "thats", "quests")
sengaja TIDAK diperbaiki sesuai aturan Moy. Perbedaan terbesar yang diketahui:
foto berhak cipta diganti stand-in, video hero diganti placeholder (buffering saat observasi),
dan tiga konflik sumber (status The Red, email hello@studiovesper42.example vs hello@studiovesper42.example, urutan section)
yang memerlukan cek ulang live.

## Perbedaan yang diketahui (item bernomor)

### 1. | Homepage | Hero | Situs asli: video latar hero (player dengan kontrol pause/unmute/fullscreen) | Replika: kotak placeholder gelap bertanda "[Video placeholder …]" dengan label kontrol non-fungsional | Perbaikan: ganti placeholder dengan video latar asli atau rekaman setara setelah isi video terverifikasi live | Prioritas: High
- Alasan: isi video tidak terverifikasi — saat Fase 0 video tampak "buffering". Mengarang isi video dilarang; placeholder bertanda adalah pilihan yang benar untuk pass ini, tetapi tetap perbedaan visual yang besar.

### 2. | Homepage | Building / Amenities | Situs asli: foto interior ruang, foto wharf, foto amenitas (Framer-hosted, berhak cipta) | Replika: bidang warna/gradien stand-in + daftar teks bermarker ➊ | Perbaikan: tidak ada perbaikan legal tanpa lisensi foto; bila foto berlisensi tersedia, ganti stand-in dengan foto asli | Prioritas: High
- Foto berhak cipta tidak bisa disalin mentah; stand-in adalah batasan yang jujur, bukan kesalahan build.

### 3. | Homepage | Building — The Red | Catatan Tole: "The Red — Available from 400 sq.m. LFA" | Replika (mengikuti Fase 0): "The Red — Not Available" | Perbaikan: cek ulang live; bila live menunjukkan Available 400 sq.m. LFA, ubah replika | Prioritas: Critical
- KONFLIK SUMBER. Build mengikuti Fase 0 (observasi browser live, paling baru) sesuai instruksi tugas. Status availability bisa berubah antar waktu observasi — perlu verifikasi live berdampingan.

### 4. | Homepage | Footer / Get in touch — email PRIMO Real Estate | Footer menampilkan "hello@studiovesper42.example" di satu tempat; section kontak menampilkan "hello@studiovesper42.example" | Replika: footer "hello@studiovesper42.example", Get in touch "hello@studiovesper42.example" (keduanya dibangun di tempatnya masing-masing) | Perbaikan: cek ulang live mana yang benar di tiap tempat; bila salah satu salah, perbaiki | Prioritas: Critical
- KONFLIK SUMBER. Fase 0 sendiri mencantumkan "hello@studiovesper42.example" di bawah kolom footer "PRIMO Real Estate", bertentangan dengan catatan tugas bahwa footer menampilkan "hello@studiovesper42.example". Keduanya dicatat di §12 spesifikasi; jangan pilih satu diam-diam.

### 5. | Homepage | Urutan section | Catatan Tole: hero → colour spaces → story → four reasons → neighbourhood → amenities → location statement | Replika: hero → About ("One of a kind") → "Why are we the one?" → Building → Amenities → Access → Availability → Get in touch | Perbaikan: verifikasi urutan live berdampingan; susun ulang bila live berbeda | Prioritas: High
- Urutan replika mengikuti nav anchor Fase 0 (About, Building, Amenities, Access, Availability, Get in touch) — observasi browser live paling baru — tetapi penempatan "Why are we the one?" dan neighbourhood di dalam Amenities adalah sintesis, bukan observasi langsung.

### 6. | Homepage | Hero — kata berputar | Situs asli: 9 kata utama + "Active" dan "Starting" di rotasi berikutnya (per Tole) | Replika: rotasi 11 kata (9 + Active + Starting), interval 2,2 detik | Perbaikan: verifikasi urutan/interval rotasi live; sesuaikan bila berbeda | Prioritas: Medium
- Interval rotasi tidak tercatat di sumber mana pun; 2,2 detik adalah pilihan replika, bukan nilai terobservasi.

### 7. | Homepage | Top strip | Situs asli: strip "Adress, Primo Real Estate" berulang (marquee) | Replika: marquee CSS dengan teks yang sama, duplikat aria-hidden | Perbaikan: verifikasi kecepatan/arah marquee live | Prioritas: Low
- Kecepatan dan arah marquee tidak tercatat; perilaku replika adalah pendekatan.

### 8. | Homepage | Header | Situs asli: nav anchor in-page (label terverifikasi) | Replika: header sticky dengan nav anchor yang berfungsi | Perbaikan: verifikasi perilaku header saat scroll live (fixed? menyusut? hilang?) | Prioritas: Medium
- Perilaku header saat scroll TIDAK tercatat di kedua sumber; sticky adalah pilihan replika dan bisa salah.

### 9. | Homepage | Access — "Open Map App" | Situs asli: tautan keluar (URL persis tidak tercatat) | Replika: tautan ke pencarian Map App untuk alamat gedung (URL pendekatan, bukan URL terverifikasi) | Perbaikan: ambil href persis dari live site dan ganti | Prioritas: Medium
- Label tautan verbatim; URL tujuan adalah pendekatan yang ditandai di spesifikasi §12.

### 10. | Halaman legal | Privacy Policy / Cookies / Terms of use | Situs asli: tiga halaman legal terpisah (isi tidak terobservasi) | Replika: halaman kerangka dengan penanda "[Skeleton page …]" | Perbaikan: observasi isi ketiga halaman live, lalu bangun isinya verbatim | Prioritas: High
- Isi TIDAK dikarang — kerangka bertanda adalah pilihan yang benar untuk pass ini.

### 11. | Homepage | Footer — Disclaimer | Situs asli: paragraf "Disclaimer" ada (teks tidak tercatat) | Replika: heading "Disclaimer" + penanda bahwa teksnya tidak tercatat | Perbaikan: observasi teks disclaimer live, lalu isi verbatim | Prioritas: High
- Teks disclaimer TIDAK dikarang.

### 12. | Homepage | Footer — baris copyright/tahun | Situs asli: tidak tercatat | Replika: tidak dibangun | Perbaikan: observasi live; tambahkan bila ada | Prioritas: Low
- Tidak ada baris copyright yang dikarang.

### 13. | Homepage | Warna & tipografi | Situs asli: hex dan nama font tidak dipublikasikan | Replika: hex perkiraan visual (#e9e9e7, #1a1a1a, #e8291c, #2fae4e, #f5d90a, #f06ba7) dan font sistem sans (Arial/Helvetica) | Perbaikan: verifikasi visual berdampingan; sesuaikan hex bila observasi visual berbeda | Prioritas: Medium
- Semua hex di replika dilabeli perkiraan visual; tidak ada nama font yang dikarang.

### 14. | Homepage | Teks verbatim | Situs asli: "Adress", "Studio Vesper 42 thats multi-tenant", "you and your quests" | Replika: ketiganya disalin persis (tidak diperbaiki) | Perbaikan: TIDAK ADA — ini sudah benar menurut aturan Moy | Prioritas: —
- Penyimpangan SADAR dari generation prompt lama Tole: prompt lama memerintahkan memperbaiki ketiga typo itu (Adress → Address, quests → guests, thats → that's) dan menambahkan aksi per-space, form enquiry, dan facts strip. Aturan Moy MENANG: replika tidak memperbaiki typo dan tidak menambahkan apa pun. Bukan cacat — dicatat di sini supaya tidak "diperbaiki" di pass berikutnya.

### 15. | Homepage | Responsif | Situs asli: hanya desktop yang diamati | Replika: layout responsif dasar (grid auto-fit, clamp) | Perbaikan: observasi tablet/mobile live; sesuaikan | Prioritas: Medium
- Layout tablet/mobile BELUM TERVERIFIKASI di sumber mana pun.

## Sisa pekerjaan (belum dilakukan di pass ini)
1. Perbandingan berdampingan live vs replika (Fase 4 penuh) — TIDAK dilakukan di pass ini.
2. Cek ulang live untuk tiga konflik: status The Red, email hello@studiovesper42.example vs hello@studiovesper42.example, urutan section.
3. Observasi isi video hero (saat tidak buffering), isi tiga halaman legal, teks Disclaimer, baris copyright, URL persis "Open Map App", perilaku header saat scroll, dan layout tablet/mobile.
4. Verifikasi visual warna/hex dan tipografi berdampingan.

## Yang TIDAK ditambahkan (sesuai aturan Moy)
- Tidak ada perbaikan typo ("Adress", "thats", "quests" dipertahankan).
- Tidak ada tombol "Check availability" / "Join the waiting list" per ruang.
- Tidak ada form enquiry, facts strip, popup, banner cookie, atau newsletter.
- Tidak ada section/halaman/teks di luar spesifikasi.
