# Spesifikasi Replika 1:1 — Meridian Studio — https://meridianstudio.example

Gabungan No. 577 (DPS batch 76, CSSDA; DPS #377). Diobservasi live 28 Nov 2026, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Experiments", reload 1×, satu halaman kedua dibuka ("Learn more" → dialog di halaman yang sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Meridian Studio (judul di daftar "Meridian Studio"; halaman "Farewell").
- URL: https://meridianstudio.example
- Jenis: situs perpisahan konsultan (farewell letter) satu halaman panjang, scroll-driven, transisi siang→malam, dengan dialog "Learn more" di halaman yang sama.
- Bahasa: Inggris (halaman /en/; ada pengalih bahasa "DE").
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero langit kuning dengan matahari oranye bermata dan headline putih melengkung "Farewell".
- Transisi scroll siang→malam (langit kuning → biru gelap, matahari tenggelam, bintang muncul).
- Section Experiments (carousel kartu + filter).
- Surat perpisahan panjang dalam chapter bertanggal dengan kolase foto.
- Wordmark bawah (terpotong).
- Halaman sangat panjang dan scroll-driven; beberapa scroll tetap di dalam satu sticky section.

## 3. Warna

- Langit kuning terang, matahari oranye bulat, awan putih.
- Langit malam biru gelap saat di-scroll.
- Section bawah krem dan off-white, teks hitam polos.
- Headline putih besar melengkung, label kecil kapital.
- Kartu foto multicolour.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline "Farewell" huruf putih besar melengkung.
- Teks isi hitam polos.
- Label kecil kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom, halaman panjang scroll-driven dengan sticky section.
- Top bar: wordmark kiri, tautan tengah/kanan, pengalih bahasa.
- Hero sticky dengan transisi siang→malam.
- Experiments: filter di atas, kartu berjajar (carousel).
- Surat: chapter bertanggal dengan kartu teks + kolase foto.

## 6. Komponen

- Top bar: "Meridian Studio", "Experiments", "Story", "About us", "More", "DE".
- Cloud badge: "Meridian Studio becomes part of HRpepper in 2027" / "Learn more →".
- Matahari oranye bulat dengan dua mata putih.
- Filter Experiments: "All", "Time", "Collaboration", "Places", "Network".
- Kartu Experiments: "4-Day Week", "Roles, not hierarchies", "Zero email", "Culture Book" — masing-masing dengan "Read more →".
- Chapter surat: "Brief", "2012", "2013 – 2017", "2018 – 2020", "2020 – 2022", "2023 – 2024", "2025 – 2026", "Now", "Thanks", "Us three".
- Dialog HRpepper (second view, halaman sama).
- Wordmark bawah (terpotong "NTRAPRE…").

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "Meridian Studio" / "Experiments" / "Story" / "About us" / "More" / "DE"
- Headline: "Farewell"
- Cloud badge: "Meridian Studio becomes part of HRpepper in 2027" / "Learn more →"
- "We're closing this chapter — but not the story."
- "Experiments"
- "What if we tried out work on ourselves first?"
- Filter: "All" / "Time" / "Collaboration" / "Places" / "Network"
- Kartu: "4-Day Week" / "Roles, not hierarchies" / "Zero email" / "Culture Book" — masing-masing "Read more →"
- Surat perpisahan: "DEAR EVERYONE WHO WAS PART OF IT," / "this is our farewell letter. After fourteen years, Meridian Studio ends as an independent consultancy. Before we tell you what comes next, we want to tell you what it was like. With everything that worked. And with everything that went wrong."
- Chapter: "Brief" / "2012" / "2013 – 2017" / "2018 – 2020" / "2020 – 2022" / "2023 – 2024" / "2025 – 2026" / "Now" / "Thanks" / "Us three"
- "2018-2020" / "Holidays at number one in the work charts."
- Dialog: "Meridian Studio becomes part of HRpepper" / "On 1 January 2027 our consulting business becomes part of the renowned Berlin transformation consultancy HRpepper." / ""We're the new ones!" That's what it said on our website and our business cards in the early years. In 2012 we" (terpotong di view)
- Wordmark bawah: "NTRAPRE…" (terpotong)

## 8. Animasi

- Scroll dari hero: langit kuning berubah ke biru gelap malam, bintang muncul, horizon putih melengkung, matahari tenggelam.
- Scroll: bentuk blur bergerak/membesar, kartu Experiments miring dan melebar ke samping.
- Scroll surat perpisahan: kartu dan kolase foto bergeser/susun ulang saat chapter berganti.
- Hover "Experiments" 2×: highlight pill pucat muncul di belakang tautan.
- Klik "Learn more": dialog terbuka di atas halaman yang meredup.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 2 dan baris 3 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll day→night — langit kuning→biru gelap, matahari tenggelam, bintang | Terverifikasi | tidak tercatat | Transisi scroll-linked; tidak ada satu durasi CSS |
| 2 | Scroll — bentuk blur bergerak/membesar + kartu Experiments miring/melebar | Terverifikasi | 0.9 detik, cubic-bezier(.65,0,.35,1) | Transisi transform kartu; morph saat ganti 0.9 detik |
| 3 | Scroll surat perpisahan — kartu + kolase foto bergeser/susun ulang per chapter | Terverifikasi | 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil 0.5 detik ease | Teks chapter masuk dari translateY(40px), opacity 0, blur 8px; veil pergantian chapter 0.5 detik ease |
| 4 | Hover "Experiments" — highlight pill pucat | BELUM | tidak tercatat | Hover state |
| 5 | Klik "Learn more" — dialog terbuka | BELUM | tidak tercatat | Dialog terbuka di atas halaman yang meredup |

Terverifikasi: 3 animasi. Belum: 2 animasi.

## 9. Halaman kedua

- Dialog "Learn more" — halaman sama (bukan alamat baru): klik "Learn more" di cloud badge membuka dialog di atas homepage yang meredup; dialog ditutup dan hero kembali.
- Isi dialog: "Meridian Studio becomes part of HRpepper" / "On 1 January 2027 our consulting business becomes part of the renowned Berlin transformation consultancy HRpepper." / ""We're the new ones!" That's what it said on our website and our business cards in the early years. In 2012 we" (terpotong di view).
- Dialog ini dibangun di build sebagai view kedua (dialog overlay di file yang sama; tombol tutup kembali ke hero).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Chapter "2018 – 2020" (penanda chapter, en dash berspasi) vs "2018-2020" (teks di bagian surat, hyphen tanpa spasi) — keduanya dicatat apa adanya.
- Surat perpisahan: hanya teks pembuka surat dan chapter "2018-2020" ("Holidays at number one in the work charts.") yang terlihat lengkap di screenshot; isi chapter akhir hanya sebagian terlihat.
- Heading footer tidak teramati — tidak dikutip dan tidak dibangun.
- Wordmark bawah terpotong "NTRAPRE…" — dikutip apa adanya, tidak dilengkapi.
- Heading lengkap hero ("Farewell" + kemungkinan teks lain) tidak sepenuhnya terlihat di screenshot — hanya "Farewell" yang dikutip sebagai headline.
- §8A baris 1 (Terverifikasi, tidak tercatat): transisi day→night adalah scroll-linked (JS mengatur variabel --night/--hold dan opasitas .sun-dusk); tidak ada satu durasi CSS untuk transisi itu — nilai terkait (gradien malam, fill 0.8 detik, sun-spin 160/100 detik, sun-sink 2.6 detik ikon panah) hanya kandidat, bukan durasi transisi; keyframe sun-sink adalah animasi ikon panah, BUKAN matahari hero. Di build transisi diimplementasikan sebagai scroll-linked (tanpa durasi tetap).
- §8A baris 2: kartu Experiments — transisi transform 0.9 detik, cubic-bezier(.65,0,.35,1); morph saat ganti (shape-morph) 0.9 detik. Bentuk blur (keyframe fl-move/fl-rot, bg-enter) didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat, belum pasti.
- §8A baris 3: teks chapter masuk 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil pergantian chapter 0.5 detik ease. Keyframe shelf-l/shelf-r (foto kolase) didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat untuk kolase foto, belum pasti.
- §8A baris 4 (BELUM): nilai terminal (background 200ms, cubic-bezier(.34,.8,.34,1)) TIDAK diisi ke §8A — baris berstatus BELUM, durasi tetap "tidak tercatat"; di build hover diimplementasikan sebagai hover state tanpa durasi.
- §8A baris 5 (BELUM): nilai terminal (sheet-in 0.7 detik + sheet-settle 1.25 detik, backdrop 0.45 detik ease) TIDAK diisi ke §8A — baris berstatus BELUM, durasi tetap "tidak tercatat"; di build dialog dibuka sebagai overlay tanpa durasi terukur.
- Foto kartu Experiments dan kolase foto surat: di build diganti placeholder berlabel "[Gambar] ..." karena foto asli tidak tersedia sebagai aset; dicatat di laporan-beda.
- Tidak ada video yang main; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Heading footer tidak teramati — tidak dikutip dan tidak dibangun.
- Wordmark bawah terpotong "NTRAPRE…" — tidak dilengkapi.
- Isi lengkap chapter akhir surat perpisahan hanya sebagian terlihat — tidak dilengkapi dan tidak dibangun.
- Heading lengkap hero selain "Farewell" tidak sepenuhnya terlihat — tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
