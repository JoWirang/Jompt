# Laporan Beda — Forma Studio Digital (gabungan No. 385)

Perbandingan antara situs asli (laporan inspeksi batch 37 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Forma Studio Digital", "Design", "Film", "About", "Contact" | Sama, verbatim | Tidak |
| 2 | Homepage | Daftar proyek | 13 nama ("January" s.d. "Apple Music"), satu per baris, huruf sangat besar dan tebal | Sama, verbatim, satu per baris | Tidak |
| 3 | Homepage | Hover proyek | Hover nama: nama membesar + panah "→", nama lain mengecil, preview di kanan berganti, latar berubah (Tempest → peach-beige pucat + ilustrasi hitam-putih kecil); hanya keadaan akhir yang tertangkap, tanpa gerakan antara | Sama, sebagai perubahan keadaan akhir yang INSTAN (tanpa transisi berdurasi); preview berganti; latar menjadi peach-beige pucat saat "Tempest" di-hover | Tidak — durasi gerakan tidak terukur (hidup di IX2) dan hanya keadaan akhir yang teramati |
| 4 | Homepage | Preview Tempest | Preview menampilkan teks: "WEEK 2 Addiction & the Brain", "A WARM WELCOME", "PRE-SCHOOL", "WEEK 1 Personal Recovery Map" s.d. "WEEK 8 How to Quit Anything", "ORIENTATION", "WHAT WE'LL COVER", dst. | Placeholder netral yang memuat teks preview tercatat itu, verbatim, tanpa gambar | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 5 | Homepage | Preview Burn to Give | Preview dua ponsel: "NORTHFACE 20KM TRAIL CHALLENGE", "RUN 20KM", "BURN 1,000 CALORIES", "GIVE £20 TO CHARITY", "1KM = 50 CALORIES = £1 DONATED", "LOG YOUR RUN", "JOIN NOW" | Placeholder netral yang memuat teks itu, verbatim, tanpa gambar | Tidak |
| 6 | Homepage | Preview proyek lain | Preview berganti per proyek (isi gambar tidak tercatat di laporan) | Kotak placeholder netral berisi nama proyek saja | Tidak — isi preview proyek lain tidak tercatat, tidak dikarang |
| 7 | Homepage | Film | Daftar film + tahun lengkap, termasuk "Max" 2×, "Ben" 2×, "James" 2× | Sama, verbatim, termasuk semua duplikasi | Tidak |
| 8 | Homepage | Bagian hitam | "Services" (9 item), "Clients" (10), "Bio" (7 paragraf), "Recognition" (9), "Press" (5) | Sama, verbatim | Tidak |
| 9 | Homepage | Footer | "hello@formastudiodigital.example", "Twitter", "Instagram", "Vimeo", "Available from April", "© 2026" | Sama, verbatim | Tidak |
| 10 | Homepage | Otomatis / scroll / load | Tidak ada gerakan otomatis; bagian muncul saat scroll tanpa gerakan terukur; tidak ada animasi loading | Build statis; tidak ada gerakan otomatis atau loading | Tidak |
| 11 | Tempest | Halaman kedua | "Tempest", "Helping people from marginalised groups build a life free from alcohol", "Role: Design Lead", "Contribution: UI/UX & motion design", "Duration: 3 months", "Platform: Web", 2 paragraf panjang, "TechCrunch", "Bustle", "Vogue", footer; gambar hero dengan tombol play (tidak diklik); tidak ada animasi teramati | Didokumentasikan lengkap di §10 spec; tidak dibangun sebagai halaman terpisah; tidak ada video di build | Tidak — build satu file hanya homepage; tombol play tidak diklik |
| 12 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi hover proyek tidak terukur — gerak digerakkan Webflow IX2 (122 `data-w-id` di homepage; keadaan awal `translate3d(30vw, 0, 0)` terkonfirmasi di `<style>` inline, tanpa durasi); build memakai perubahan keadaan akhir yang instan, dan §8A #1 tetap "tidak tercatat".
- Nilai 0.2s di CSS hanya milik `.second-hand` (jarum detik komponen jam, 0× di homepage) dan 0.8s hanya milik `.w-lightbox-spinner` (0× di homepage) — keduanya bukan durasi hover proyek dan tidak dipakai.
- Ilustrasi hitam-putih kecil saat hover Tempest (wanita dengan burung, pria membaca) tidak digambar ulang — build hanya mengubah latar menjadi peach-beige pucat; ilustrasi tidak dikarang.
- Halaman Tempest didokumentasikan di §10 tetapi tidak dibangun sebagai halaman terpisah (build satu file = homepage).
- Kontradiksi internal dicatat kedua caranya: "Duration:" tertulis "3 months", tetapi teks isi menyebut "We designed & built Tempest in 6 months".
- Isi preview proyek selain Tempest dan Burn to Give tidak tercatat di laporan — preview proyek lain hanya kotak placeholder berisi nama proyek, tidak dikarang.
