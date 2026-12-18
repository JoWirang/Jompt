# Laporan Beda — Driftless Collective (gabungan No. 583)

Perbandingan antara situs asli (laporan inspeksi batch 77) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loading screen "Driftless Collective" | Huruf tipis + garis fade in, lalu hero muncul | TIDAK dibangun; homepage langsung menampilkan hero | Tidak — sesuai §8A (BELUM, loading screen) |
| 2 | Homepage | Scroll — statement | Baris heading blur lalu tajam saat masuk view | Baris yang terlihat dibangun ("We cultivate marketing strategies where focus and clarity" + "brighter future."); reveal blur→tajam tanpa durasi terukur | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 3 | Homepage | Scroll — garis vertikal + titik bercahaya | Garis vertikal putih + titik bercahaya menggambar ke bawah di tengah section | Garis vertikal putih dengan titik bercahaya dibangun statis di tengah section statement; tanpa durasi | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 4 | Homepage | Scroll/auto — marquee klien + spotlight | Logo bergeser horizontal, tiap klien (Fintonic, Ontruck) blur masuk/keluar; spotlight "Technical foundations for a leading fintech." | Nama klien dibangun sebagai baris horizontal statis; spotlight dibangun verbatim; tanpa durasi | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 5 | Homepage | Scroll — tiga panel | Gambar panel blur masuk/keluar | Panel dibangun dengan placeholder "[Gambar] …" statis; tanpa durasi | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 6 | Homepage | Hover "Contact" nav | Kurung muncul "( Contact )" | Link "Contact" menampilkan "( Contact )" saat di-hover; tanpa durasi | Tidak — sesuai §8A (BELUM, hover state); kontradiksi dengan nav screenshot dicatat di §11 |
| 7 | Homepage | Hover "Services" nav | Tidak ada menu yang terbuka dan tidak ada perubahan yang jelas | Tombol "Services +" tidak membuka menu dan tidak berubah saat di-hover (klik membuka view Services) | Tidak — sesuai §8A (BELUM) |
| 8 | Homepage | H1 + hero bulan | "Don't let the noise eclipse your business growth potential." di atas bulan purnama bercahaya | H1 dibangun apa adanya; bulan diganti placeholder "[Gambar] Bulan purnama bercahaya di langit malam" | Tidak |
| 9 | Homepage | Nama klien | "Paseo Studio", "ICDC", "Oxfam Int[er...]", "Norgestion", "Fintonic", "Médecins Sans Frontières", "Dormaka[ba]", "Ontruck", "Decimal", "Pentagra[m]" | Dibangun apa adanya, termasuk yang terpotong; tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 10 | Homepage | Panel tengah | Hanya terlihat "How..." | Dibangun "How..." apa adanya; judul lengkap tidak dilengkapi | Tidak — judul tidak terlihat utuh (§12) |
| 11 | Homepage | Footer | "Global boutique consultancy in Digital Strategy and AI." + kolom Services/Studio/Social + "Driftless Collective" | Dibangun apa adanya | Tidak |
| 12 | Services | Halaman kedua | H1 "Services"; "Three disciplines, one standard of craft."; kartu "01"/"02"/"03" — "Digital growth str[ategy]", "Web design & [development]", "AI consultancy" | Dibangun sebagai view kedua (klik "Services +" di nav); judul kartu dibangun apa adanya termasuk yang terpotong | Tidak — dibangun sebagai view kedua |
| 13 | Semua | Strip cookie | Strip kecil gelap tengah bawah, teks cookie + tombol "Reject", "Settings", "( Accept )" | TIDAK dibangun; teks hanya dicatat di §12 | Tidak — strip cookie §12 saja |
| 14 | Semua | Cookie modal menutupi / pop-up / chat widget | Tidak ada yang menutupi halaman | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi animasi: semua baris §8A "tidak tercatat" — tidak ada durasi yang diisi dari terminal (0 TERPETAKAN). Kandidat terminal (520ms blur-in, 0.5s/260ms panel, 600ms `kocoro-carga-entra`, 0.35s warna nav) tidak terikat eksplisit ke baris §8A, jadi tidak dipakai.
- Loading screen: BELUM — tidak dibangun.
- Statement: baris kedua blur tak terbaca — tidak dibangun; kalimat lengkap hanya ada di data halaman (JSON), bukan screenshot, jadi tidak dibangun.
- Judul kartu Services: "Digital growth str[ategy]" dan "Web design & [development]" terpotong di balik strip cookie — tidak dilengkapi.
- Nama klien terpotong: "Oxfam Int[er...]", "Dormaka[ba]", "Pentagra[m]" — tidak dilengkapi.
- Judul panel tengah: hanya "How..." yang terlihat — judul lengkap "How we think" tidak terlihat utuh, tidak dilengkapi dari pola.
- Strip cookie: tidak dibangun (aturan keras).
- Tidak ada harga, tidak ada tanggal, tidak ada video, tidak ada live clock/counter; tidak ada form yang diisi.
