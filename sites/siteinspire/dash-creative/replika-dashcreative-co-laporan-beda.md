# Laporan Beda — Solstice Roasters Lab Creative (gabungan No. 513)

Perbandingan antara situs asli (laporan inspeksi batch 63) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load pertama | Layar hitam beberapa detik, lalu hero + ribbon muncul (render setelah ~5 detik) | Langsung tampil ter-render, tanpa layar hitam | Tidak — fade/gerakan masuk tidak teramati; build menampilkan state ter-render sesuai instruksi |
| 2 | Homepage | Load kedua (reload) | Tetap hitam 13+ detik, tidak pernah render pada percobaan itu | Sama dengan load pertama: tampil ter-render | Tidak — kegagalan load dicatat §11, bukan direplika |
| 3 | Homepage | Ribbon 3D "S" | Ribbon oranye-merah glossy berputar lambat (canvas) | Bentuk ribbon statis + rotasi lambat stand-in | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 4 | Homepage | Hero | "Magnetic commerce for ambitious brands" ("Magnetic" dan "brands" serif miring) | Sama, "Magnetic" dan "brands" serif miring | Tidak |
| 5 | Homepage | Kartu proyek | 7 kartu; deskripsi Kindle & Co, Glass Spring, Nuvela tidak terbaca | 7 kartu; ketiga deskripsi itu hanya nama | Tidak — deskripsi tidak teramati |
| 6 | Homepage | Hover kartu proyek | Kartu "Pocketa" jadi abu-abu terang (perubahan warna, tanpa gerakan) | Ganti warna instan saat hover, tanpa transisi | Tidak — gerakan tidak teramati; nilai terminal nav/top-bar tidak dipakai |
| 7 | /work | Grid proyek | Grid tujuh proyek yang sama | Sama, nama saja | Tidak — deskripsi di halaman Work tidak terbaca |
| 8 | /work | Recognition | 8 baris (Pocketa ×3, Fermenta ×3, Freehaven, Sora Gardens) + pengantar terpotong "...and resul" | 8 baris sama; pengantar dikutip sampai "resul" | Tidak — teks terpotong tidak dilengkapi |
| 9 | /work | Footer | "Like what you see?" / "Tell us about your project" / "hello@solsticeroasterslab.example" / "London" / "12:11am" | Sama; "12:11am" statis | Tidak — jam dibangun statis, bukan live |
| 10 | Semua | Cookie modal | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ribbon 3D asli (canvas + video tersembunyi): diganti bentuk ribbon statis + rotasi lambat stand-in; durasi asli tidak tercatat.
- Layar hitam saat load: tidak direplika; build menampilkan state ter-render.
- Deskripsi Kindle & Co, Glass Spring, Nuvela dan deskripsi proyek di halaman Work: tidak teramati (terpotong di bawah viewport); hanya nama yang dibangun.
- Teks pengantar Recognition: terpotong di "...and resul"; tidak dilengkapi.
- Isi form "Start a project" dan halaman About/Services/Contact: tidak teramati; tidak dibangun.
- Durasi fade-in scroll halaman Work: asli "tidak tercatat"; build memakai nilai stand-in 0,6 detik yang diungkap di §11. Nilai terminal (nav rollover 0,55 detik, top-bar 0,35 detik) milik komponen lain dan tidak dipetakan ke baris §8A.
