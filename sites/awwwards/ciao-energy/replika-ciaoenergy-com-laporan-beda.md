# Laporan Beda — Ridgeline (replika vs situs asli)

- **URL:** https://ridgeline.example
- **JENIS SITUS:** Produk / brand (minuman energi)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md) + replika-ciaoenergy-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Mentions légales sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, kuning, oranye, pink — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Ilustrasi kaleng asli (warna cerah: kuning, oranye, pink) | Blok placeholder berwarna (kuning/oranye) berlabel — ilustrasi asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Preloader, hero | Durasi / easing counter preloader dan reveal hero persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | La boisson, NOS BÉNÉFICES, Mentions légales | Paragraf lengkap ("Ridgeline est née d’une frustration simple …", "Nous avons voulu une boisson propre …", "98% des …", §5 dan §6 legal) | Disalin sampai titik potongnya + penanda "[terpotong di ekstraksi]" — tidak dilengkapi | Kutip teks lengkap dari situs asli | Medium |
| 5 | Homepage | NOS SAVEURS, FAQ | Gerakan scroll flavour/benefit, hover kartu flavour, gerakan buka accordion FAQ | Tidak diklaim di build (BELUM TERAMATI — loader reload mentok 90% sehingga tidak bisa diverifikasi) | Observasi ulang saat loader tidak mentok dan tambahkan gerakannya | Medium |
| 6 | Homepage | MENU | Menu (isi dan perilakunya) | Tautan "MENU" tidak membuka apa-apa (tidak dibuka saat observasi) | Buka menu di situs asli dan tambahkan isinya | Medium |
| 7 | Semua | Semua | Homepage + Mentions légales sebagai halaman terpisah (URL berbeda) | Satu file index.html; Mentions légales sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 8 | Homepage | Newsletter | Perilaku submit form asli | Submit di build hanya menampilkan teks terima kasih dari situs (tidak ada data yang dikirim) | Verifikasi perilaku submit asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Preloader hitam dengan logo vertikal "Ridgeline" outline + counter "0 %" naik persis.
- Header "Ridgeline", "MENU", "CONTACT" persis.
- Hero "L’ÉNERGIE QUI TE RESSEMBLE.", "L’Ridgeline drink parfaite", paragraf pengantar lengkap, "DÉCOUVRIR LA BOISSON" persis.
- "La boisson" + "L’ÉNERGIE QUI TE RESSEMBLE." (diulang) persis.
- Blok "NOS BÉNÉFICES" lengkap persis ("11G de sucres", "0% SUCRE AJOUTÉ", "0G de sucres ajoutés", "200 MG de caféine", "0% DE CAFÉINE AJOUTÉE", "0 MG de caféine ajoutée", "100% ARÔMES NATURELS", "0% d’arômes artificiels", "100 MG DE MAGNÉSIUM", "0% DE COLORANTS ARTIFICIELS", "0% DE CONSERVATEURS", "0% D’ÉDULCORANTS").
- "NOS SAVEURS" dengan 6 rasa, masing-masing tampil dua kali persis ("ORIGINAL", "PAMPLEMOUSSE", "CITRON", "POMME", "ORANGE SANGUINE", "FRUIT DU DRAGON").
- "Rejoins la communauté", "Sois le premier informé de nos nouveautés et de nos offres.", field "TON EMAIL", "S’INSCRIRE", pesan terima kasih lengkap persis.
- "Questions ?" + 8 FAQ dengan pertanyaan dan jawaban lengkap persis.
- Footer "REJOINS LA COMMUNAUTÉ", "© 2025 Ridgeline.", "MENTIONS LÉGALES", "CGU", "POLITIQUE DE CONFIDENTIALITÉ", "CONTACT" persis.
- Halaman Mentions légales: "MENTIONS LÉGALES", "Mise à jour : 22 Mai, 2026", section 1–4 lengkap verbatim, §5–§6 sampai titik potongnya persis.
- Kontradiksi dicatat apa adanya di kedua sisi: "11G de sucres" vs "4 g de sucre naturel pour 100 mL"; "© 2025 Ridgeline." vs "Mise à jour : 22 Mai, 2026".
- Animasi terverifikasi di build: counter preloader naik dari "0 %"; kaleng/ilustrasi hero + heading raksasa reveal saat scroll dimulai.
