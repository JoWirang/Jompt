# Laporan Beda — Bramble Labs (replika vs situs asli)

- **URL:** https://bramblelabs.example
- **JENIS SITUS:** Brand / Kampanye
- **Tanggal observasi:** 27 Nov 2026, 07:44–07:57 +03
- **Sumber:** laporan inspeksi DPS batch 01 (laporan-inspeksi-batch-01-dps.md) + replika-decathlonyestalgia-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman kedua bramblelabs.example sebagai view dokumentasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Hero adalah VIDEO (scene berubah seiring waktu: kaki terangkat di depan TV skor "2" dan "5"; BMX di tepi laut; boombox "NOSTALGIA") | Frame hero statis berbingkai (boombox "NOSTALGIA") dengan catatan jujur bahwa pemutaran video tidak direplikasi — tanpa aset video | Sediakan aset video asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu pucat, kuning, pink, oranye, teal — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, Menu, Carousel | Durasi / easing pembesaran hero, bentuk dekoratif, menu, dan carousel persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Hero | Foto/video asli dan bentuk dekoratif retro asli | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 5 | Homepage | Menu | Menu layar penuh hijau mint dengan kaset bertumpuk (isi menu selain "LA COLLECTION" tidak tercatat rinci) | Menu hanya menampilkan "LA COLLECTION" — item menu lain tidak dikarang | Buka menu di situs asli dan catat item lainnya | Medium |
| 6 | Homepage | Strip koleksi | Foto produk asli di atas putih | Blok placeholder putih dengan nama + harga — foto produk tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 7 | Semua | Semua | Homepage + halaman produk bramblelabs.example sebagai situs terpisah (tab baru) | Satu file index.html; halaman kedua sebagai view dokumentasi berlabel (bukan replika toko Bramble Labs) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan; toko Bramble Labs tetap tidak direplika | Low |
| 8 | Homepage | Header | "BOUTIQUE" tampil dua kali | Dua pil "BOUTIQUE" ditampilkan seperti tercatat | Tidak perlu diperbaiki | Low |
| 9 | Homepage | Carousel keluarga | Gambar tengah adalah potret keluarga asli yang miring | Blok placeholder potret yang miring — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Halaman kedua | Banner | Placeholder harfiah "Encore {{jours}} {{heures}} et {{compte}} minutes." di teks halaman vs countdown bekerja "00j 18h 08m 23s" di screenshot | Keduanya ditampilkan apa adanya di view dokumentasi (placeholder + countdown "00j 18h 08m 23s" seperti terlihat di screenshot) | Tidak perlu diperbaiki — kontradiksi dicatat apa adanya | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk heading "Bramble Labs", "À VOS CÔTÉS", "DEPUIS 1976", "PLONGEZ AU COEUR DE", "LA DÉCENNIE LA PLUS", "VIBRANTE QUI SOIT".
- 13 produk strip koleksi dengan nama varian, nama huruf kapital, dan harga persis ("T-SHIRT GRAPHIQUE - ROSE", "20 €"; "OG2K - VIOLET", "45 €"; "VESTE DE SURVETEMENT - VIOLET", "35 €"; "SWEAT GRAPHIQUE - GRIS", "30 €"; "PANTALON DE SURVETEMENT - VIOLET", "30 €"; "T-SHIRT CROP - VIOLET", "15 €"; "LEGGING ÉVASÉ - ROSE", "25 €"; "SAC - VERT & ROSE", "30 €"; "SHORT - VERT", "18 €"; "LUNETTES DE SOLEIL - BLANC & ORANGE", "20 €"; "CASQUETTE - BLANC CASSÉ & VERT", "12 €"; "ROLLER - VIOLET", "90 €"; "CHAUSSETTES - BLANC & VERT", "15 €").
- Daftar bernomor [01]–[13] dengan 13 nama produk yang sama persis.
- Section artis: "SALUT,", "JE SUIS", "DALKHAFINE", "ARTISTE", "BASÉE", "À", "MONTREAL", "ET", "PARIS." dan body terpotong disalin apa adanya.
- Carousel keluarga: "LA FAMILLE Bramble Labs", "Previous", "Next", anggota "LES GRANDS-PARENTS", "LA FILLE", "LE FILS", "LA MÈRE", "LE PÈRE" (diulang dua kali di daftar, seperti tercatat); klik "Next" mengganti anggota ("LA FILLE" ke "LE FILS") dan gambar tengah bergeser/miring.
- Teks lanjutan terpotong disalin apa adanya ("TOUT COMMENCE DANS L'EFFERVESCENCE DES COURS DE RÉCRÉATION DES ANNÉES 80, AVANT QUE NOTRE VISION NE", "AUX CÔTÉS DE L'EMBLÉMATIQUE RR2K, ELLE S'IMPOSE AUJOURD'HUI COMME L'ATOUT MAÎTRE DES FANS DE LA TEND").
- Footer homepage: hanya "MENTIONS LÉGALES", "CRÉDITS" — tidak ada teks footer lain yang ditambahkan.
- Halaman kedua didokumentasikan dengan teks verbatim: banner "Exclu web le 26/11 et 27/11 : -5% supp. avec le code BF5 sur", "ce compteur vélo", placeholder "Encore {{jours}} {{heures}} et {{compte}} minutes.", countdown "00j 18h 08m 23s", "Dernières quantités", "Tee-shirt graphique mixte, Bramble Labs, rose", "13 avis", "ID8993674", "Couleur", "rose bonbon", "Prix actuel", "19,99€", "Mon panier 1 produit", dan baris lainnya.
- Kontradiksi dipertahankan apa adanya di kedua sisi: harga 20 € vs 19,99€; "DEPUIS 1976" vs "LES ANNÉES 80"; placeholder countdown vs countdown bekerja.
- Animasi §8A: video hero membesar ke layar penuh saat scroll, bentuk dekoratif berubah ukuran/posisi ikut scroll, menu mint terbuka, carousel keluarga berganti anggota + gambar miring — diterapkan; pemutaran video hero, hover tile produk, lompatan "LA COLLECTION", reveal per huruf / efek ikut kursor — ditandai belum teramati, tidak dibuat.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pemutaran video hero (scene berubah seiring waktu).
- Hover tile produk (tidak ada perubahan teramati).
- Gerakan pada klik "LA COLLECTION" (lompatan halaman, tanpa gerakan teramati).
- Reveal teks per huruf / efek ikut kursor.
- Tujuan tautan "BOUTIQUE", pemilih bahasa, "MENTIONS LÉGALES", "CRÉDITS".
- Isi menu selain "LA COLLECTION".
- Isi di balik "Ajouter au panier" dan keranjang ("Mon panier 1 produit" sudah tampil saat halaman dibuka; tidak ada yang ditambahkan ke keranjang selama observasi).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
