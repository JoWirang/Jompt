# Spesifikasi Replika 1:1 — Driftwood Stay Studio — https://driftwoodstaystudio.example

Gabungan No. 929 (DPS batch 146, CSSDA; DPS #729). Diobservasi live 29 Nov 2026 ~15:48–16:02 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll atas-bawah-kembali, hover 2×, halaman kedua Cornelia Suite (internal), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Modal musiman "SEE YOU NEXT SPRING" ditutup dengan tombol "CLOSE" agar homepage bisa diobservasi. Tidak ada cookie banner, strip, atau modal cookie yang terlihat.

## 1. Identitas

- Nama situs: Driftwood Stay Studio (Hotel du Driftwood Stay Studio)
- URL: https://driftwoodstaystudio.example
- Jenis: situs hotel butik di Sorrento, Italia.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Hero layar penuh: foto, "A POETIC / SENSE OF PLACE", "HOTEL du Driftwood Stay Studio", "SORRENTO", lima bintang, "SCROLL DOWN".
- Setelah scroll: header "MENU", "BOOK NOW" muncul.
- "WHERE / time / STOPS" di tepi bawah (sebagian terpotong).
- "SUITES and ROOMS": "CORNELIA SUITE", "ARMIDA SUITE".
- "RISTORANTE Driftwood Stay Studio", "VIEW MORE".
- Footer di atas foto laut: nama hotel, alamat, telepon, email, kode CIN, kode GDS, "PRIVACY POLICY", "FOLLOW US".
- Urutan halaman: hero — "WHERE / time / STOPS" — SUITES and ROOMS — RISTORANTE Driftwood Stay Studio — footer.

## 3. Warna

- Latar krem dan beige pucat, huruf cokelat gelap yang elegan, foto hijau lembut dan biru, band footer cokelat gelap, modal putih dengan teks gelap.
- Tidak ada kode hex yang dicatat di observasi browser. Inspeksi terminal DIBLOKIR (HTTP 520 Cloudflare) — tidak ada nilai hex/font terukur sama sekali; section INSPEKSI TERMINAL pada prompt final hanya mencatat pemblokiran itu.

## 4. Tipografi

- Judul tinggi, elegan, spasi lebar, dengan satu kata bergaya tulisan tangan mengalir; teks isi kecil dan polos.
- Tidak ada nama font yang dicatat di observasi browser. Inspeksi terminal DIBLOKIR — tidak ada nama font terukur.

## 5. Layout

- Hero layar penuh dengan foto dan teks di tengah.
- Header tersembunyi di hero, muncul hanya setelah scroll.
- Section suites dengan foto kamar besar.
- Section restoran dengan tombol "VIEW MORE".
- Footer band gelap di atas foto laut.

## 6. Komponen

- Hero: "A POETIC / SENSE OF PLACE", "HOTEL du Driftwood Stay Studio", "SORRENTO", lima bintang, "SCROLL DOWN".
- Header (muncul setelah scroll): "MENU", "BOOK NOW".
- "WHERE / time / STOPS" (sebagian terpotong di tepi bawah).
- SUITES and ROOMS: "SUITES and ROOMS", "CORNELIA SUITE", "ARMIDA SUITE".
- RISTORANTE Driftwood Stay Studio: "RISTORANTE Driftwood Stay Studio", "VIEW MORE".
- Footer: "HOTEL du Driftwood Stay Studio", "SORRENTO", "PIAZZA DELLA VITTORIA, 6 | SORRENTO, ITALY", "TEL. +39 081.878.01.18 | hello@driftwoodstaystudio.example", "CIN: IT063080A120R4MQ25", "CODICI GDS:", "Amadeus: RRODUT", "Sabre: 620895", "Galileo/Apollo: DK665", "Worldspan: A2172", "Pegasus: 98473", "PRIVACY POLICY", "FOLLOW US".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "A POETIC / SENSE OF PLACE" / "HOTEL du Driftwood Stay Studio" / "SORRENTO" / "SCROLL DOWN"
- Header setelah scroll: "MENU" / "BOOK NOW"
- "WHERE / time / STOPS" (sebagian terpotong di tepi bawah)
- "SUITES and ROOMS" / "CORNELIA SUITE" / "ARMIDA SUITE"
- "RISTORANTE Driftwood Stay Studio" / "VIEW MORE"
- Footer: "HOTEL du Driftwood Stay Studio" / "SORRENTO" / "PIAZZA DELLA VITTORIA, 6 | SORRENTO, ITALY" / "TEL. +39 081.878.01.18 | hello@driftwoodstaystudio.example" / "CIN: IT063080A120R4MQ25" / "CODICI GDS:" / "Amadeus: RRODUT" / "Sabre: 620895" / "Galileo/Apollo: DK665" / "Worldspan: A2172" / "Pegasus: 98473" / "PRIVACY POLICY" / "FOLLOW US"

## 8. Animasi

- Load — fade-in hero: "A POETIC / SENSE OF PLACE" pucat hampir tak terlihat di screenshot pertama, cokelat penuh di screenshot berikutnya, tanpa input (Terverifikasi).
- Navigasi — fade-in Cornelia Suite: krem kosong di screenshot pertama setelah klik, foto kamar penuh di screenshot berikutnya (Terverifikasi).
- Waktu — modal musiman muncul antar observasi, tanpa gerak kontinu (BELUM).
- Hover ("SCROLL DOWN", logo "HOTEL du Driftwood Stay Studio"): tidak ada perubahan yang terlihat (BELUM).
- Scroll — section reveal: scroll-driven, tidak ada mid-transition tertangkap (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Hero "A POETIC / SENSE OF PLACE" | Fade-in (pucat → cokelat penuh, tanpa input) | Terverifikasi | tidak tercatat | Tertangkap mid-transition antar screenshot tanpa input; terminal diblokir (HTTP 520 Cloudflare), tidak ada nilai durasi |
| 2 | Navigasi | Cornelia Suite | Fade-in (krem kosong → foto kamar penuh) | Terverifikasi | tidak tercatat | Tertangkap mid-transition setelah klik; terminal diblokir, tidak ada nilai durasi |
| 3 | Waktu | Modal musiman "SEE YOU NEXT SPRING" | Muncul antar observasi, tanpa gerak kontinu | BELUM | tidak tercatat | Muncul tertunda antar observasi; bukan animasi berdurasi |
| 4 | Hover | "SCROLL DOWN" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Hover tanpa gerak |
| 5 | Hover | Logo "HOTEL du Driftwood Stay Studio" | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Hover tanpa gerak |
| 6 | Scroll | Section reveal | Reveal saat scroll | BELUM | tidak tercatat | Scroll-driven, tidak ada mid-transition tertangkap |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Cornelia Suite (internal), https://driftwoodstaystudio.example — "CORNELIA SUITE", "SCROLL DOWN".
- Halaman kedua internal — dibangun sebagai top view di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- "MENU" dan "BOOK NOW" tersembunyi di hero, muncul hanya setelah scroll → build memakai header yang muncul saat scroll (JS) + §11 ini.
- Modal musiman ("SEE YOU NEXT SPRING", tutup musim dingin, buka lagi 24 Mar 2027) → teks §12 saja, TIDAK dibangun sebagai popup (preseden 757/760).
- Paragraf intro sempat tertutup modal di satu screenshot → TIDAK dikutip, §11 ini.
- "WHERE / time / STOPS" sebagian terpotong di tepi bawah screenshot → ditampilkan apa adanya, JANGAN dilengkapi.
- Fade-in hero (§8A r1) dan fade-in Cornelia Suite (§8A r2) Terverifikasi tapi durasi tidak tercatat (terminal diblokir) → build memakai fade-in 1 detik sebagai stand-in; nilai ini BUKAN nilai terukur situs asli.
- Tidak ada cookie banner, pop-up cookie, atau chat widget yang terlihat di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Modal musiman — teksnya saja, TIDAK dibangun sebagai popup: "SEE YOU NEXT SPRING" / "JOIN US AGAIN" / "STARTING MARCH 24, 2027." / "Hotel du Driftwood Stay Studio is closing its doors for the winter season and will reopen on March 24, 2027. We look forward to welcoming you back with new experiences, new flavours, and the same timeless views over the Gulf of Sorrento." / "CLOSE".
- Paragraf intro di balik modal — TIDAK dikutip (tertutup modal di screenshot).
- "WHERE / time / STOPS" [sebagian terpotong di tepi bawah] — ditampilkan apa adanya, JANGAN dilengkapi.
- Tidak ada banner cookie/privacy di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~16:07–16:30 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3, hanya baca).

- Status: DIBLOKIR — HTTP 520 Cloudflare, STOP tanpa retry. curl 1×: balasan 16 byte, isi persis `error code: 520`. Sama seperti cek parent 29 Nov ~16:03 (520, retry 7.431 B, "Driftwood Stay Studio" 0×).
- Homepage TIDAK terambil; 0 file CSS; tidak ada nilai CSS yang bisa diambil.
- Observasi browser penuh tetap berlaku (preseden: curl block tidak membatalkan observasi browser).
- CATATAN PEMETAAN §8A:
  - r1 (fade-in hero — Terverifikasi): tidak ada nilai terminal (diblokir); durasi tetap tidak tercatat.
  - r2 (fade-in Cornelia Suite — Terverifikasi): tidak ada nilai terminal (diblokir); durasi tetap tidak tercatat.
  - r3 (modal musiman — BELUM): tidak ada nilai terminal.
  - r4 (hover "SCROLL DOWN" — BELUM): tidak ada nilai terminal.
  - r5 (hover logo — BELUM): tidak ada nilai terminal.
  - r6 (section reveal — BELUM): tidak ada nilai terminal.
