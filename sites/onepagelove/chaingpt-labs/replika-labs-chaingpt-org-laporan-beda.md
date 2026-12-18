# Laporan Beda — Primer Lab Plus Labs (gabungan No. 558)

Perbandingan antara situs asli (laporan inspeksi batch 72) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Baris kecil "BACKING TOMORROW" terbaca penuh; huruf raksasa yang sama di belakang robot sebagian tersembunyi oleh robot | Baris kecil + sub-copy dibangun apa adanya; robot diganti placeholder berlabel; huruf raksasa TIDAK dibangun (sebagian tersembunyi, tidak dilengkapi) | Tidak — huruf raksasa tidak dilengkapi |
| 2 | Homepage | Load — layar oranye + logo | Layar oranye dengan logo hitam dulu, lalu hero muncul | Hero tampil langsung; keadaan layar loading tidak direplika | Tidak — pemuatan, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 3 | Homepage | Scroll — seksi dan robot | Seksi masuk pandangan normal; robot tidak berubah posisi | Seksi tampil statis dalam urutan yang sama; robot placeholder statis | Tidak — gerakan tidak terverifikasi |
| 4 | Homepage | Hover — tombol "APPLY NOW" | Di-hover 2×; tidak ada perubahan fill | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 5 | Homepage | Reload | Sama seperti load pertama | Sama (hero tampil langsung) | Tidak |
| 6 | Homepage | Statistik | "$1B+ COMMUNITY RAISED" / "$250M+ ASSETS UNDER MANAGEMENT" / "$46M+ INVESTED IN 100+ PROJECTS" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Our Programs | "Incubation" / "Grants" / "Residency Program" / "Primer Lab Plus Pad" | Dibangun apa adanya sebagai kartu; "Residency Program" membuka view kedua | Tidak |
| 8 | Homepage | Incubations / Portfolio | "INCUBATIONS 25" / "Discover the projects we incubate and accelerate." / "PORTFOLIO" / "All Projects 14" | Dibangun apa adanya; kartu memakai placeholder berlabel (bukan foto asli) | Tidak — foto asli adalah aset gambar |
| 9 | Homepage | In The Media | 11 nama media (Crypto Daily s.d. Crypto News Flash) | Dibangun apa adanya sebagai strip logo teks | Tidak |
| 10 | Homepage | Meet The Team | Judul "MEET THE TEAM"; nama tim terlalu kecil dibaca | Judul dibangun + placeholder kartu tanpa nama (nama tidak dikarang) | Tidak — nama tidak teramati (§12) |
| 11 | Homepage | Testimoni | Kata-kata testimoni terpotong di tepi kartu | Bagian testimoni dibangun sebagai judul + placeholder kartu tanpa kutipan yang dikarang | Tidak — teks terpotong tidak dilengkapi (§12) |
| 12 | Homepage | FAQ | 5 pertanyaan | Dibangun apa adanya sebagai daftar | Tidak |
| 13 | Homepage | Blog | 3 judul blog | Dibangun apa adanya; gambar kartu memakai placeholder berlabel | Tidak |
| 14 | Homepage | Call-to-action + footer | "READY TO SCALE YOUR WEB3 PROJECT?" + sub-copy; "© 2025" / "ALL RIGHTS RESERVED BY primerlabplus.example."; huruf raksasa "LABS" | Dibangun apa adanya; "LABS" dibangun sebagai teks footer raksasa | Tidak |
| 15 | Homepage | Panel cookie | Panel kecil kanan-bawah "We use third-party cookies..." / "ACCEPT" / "REJECT"; di load 2 sempat menutupi sebagian satu kartu programme | TIDAK ada di build | Tidak — banner cookie tidak pernah dibangun (§12) |
| 16 | Residency (internal) | Halaman kedua | "WE BACK BUILDERS" + sub-copy + "APPLY FOR RESIDENCY" / "LEARN MORE" + 3 poin (Hands-on support, Real network access, Customized growth plan) | Dibangun sebagai view kedua (klik "Residency Program"; klik kembali ke homepage) | Tidak |
| 17 | Semua | Marquee terminal | Nilai marquee 50s / textMoving 25s (inline) vs 10s (eksternal) terukur di CSS terminal (selector berbeda) | TIDAK ada marquee berjalan di build; nilai hanya di section INSPEKSI TERMINAL pada prompt final | Tidak — marquee BUKAN baris §8A, terminal-only |

## Yang tidak bisa direplika (dan kenapa)

- Huruf raksasa "BACKING TOMORROW" di belakang robot: sebagian tersembunyi oleh robot, tidak dilengkapi, tidak dibangun.
- Nama-nama anggota tim: terlalu kecil dibaca di screenshot; tidak dikutip, tidak dikarang.
- Kata-kata testimoni: terpotong di tepi kartu; tidak dikutip lengkap, tidak dilengkapi.
- Foto-foto hitam-putih, gambar kartu, dan robot 3D asli: aset gambar; build memakai placeholder berlabel.
- Panel cookie: tidak pernah dibangun; keadaannya yang sempat menutupi sebagian kartu programme di load 2 tidak direplika.
- Layar oranye saat load: pemuatan, bukan gerakan terverifikasi; tidak direplika.
- Nilai marquee/load terminal (`marquee 50s`, `textMoving 25s`/`10s`, `#line` grow 1s, `#zero` appear 0.2s): tidak dipetakan ke §8A — hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
