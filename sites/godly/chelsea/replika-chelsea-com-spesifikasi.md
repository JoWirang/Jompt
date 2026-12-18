# Spesifikasi Replika 1:1 — Folio System Lab — https://foliosystemlab.example

Gabungan No. 787 (DPS batch 118, Godly; DPS #587). Diobservasi live 29 Nov 2026 ~11:05 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover tiap elemen utama 2×, halaman kedua dibuka. Observasi PENUH dengan batas visibilitas yang dicatat (FULL 3/6). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang terlihat.

## 1. Identitas

- Nama situs: Folio System Lab
- URL: https://foliosystemlab.example
- Jenis: creative production company (bukan klub sepak bola) — roster sutradara / kreator, longform, award highlights.
- Bahasa: Inggris.
- Observasi PENUH dengan batas visibilitas: kalimat intro di bawah hero tidak terlihat; atas halaman /roster hitam di screenshot.

## 2. Struktur

- Layar intro beige hangat: logo raksasa bertumpuk "CH / EL / SEA.".
- Hero: area video hitam.
- Daftar "Roster" hitam dengan nama-nama sutradara biru terang.
- Celah hitam besar.
- "Award Highlights": strip horizontal kartu proyek.
- Footer: logo biru "CH EL SEA.", kontak representasi, dan baris legal.
- Urutan halaman: intro beige — hero video hitam — Roster — celah hitam — Award Highlights — footer.

## 3. Warna

- Layar intro beige hangat dengan tipe hitam berat.
- Hero dan Roster hitam; nama roster biru terang, putih saat hover.
- Footer hitam dengan logo biru.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Tipe sans polos sangat besar dan berat: hitam di beige, biru terang di hitam, putih untuk item yang di-hover.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Intro: "CH / EL / SEA." bertumpuk raksasa memenuhi layar beige.
- Hero: area video hitam penuh lebar.
- Roster: daftar nama vertikal di latar hitam, dengan filter "US" / "INT'L".
- Award Highlights: strip kartu horizontal yang melampaui viewport kanan.
- Footer: logo "CH EL SEA." biru, kolom kontak representasi (East / Mid / West / UK), alamat kantor, baris legal.

## 6. Komponen

- Intro / header: "CH" "EL" "SEA." "Roster" "Longform" "Latest" "Team".
- Hero video: film still dengan label di telepon-telepon tua.
- Roster: filter "US" "INT'L" + 14 nama sutradara.
- Award Highlights: 4 kartu proyek (kartu keempat terpotong di tepi kanan).
- Footer: logo, kontak representasi, alamat kantor, legal.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Intro / header: "CH" "EL" "SEA." "Roster" "Longform" "Latest" "Team"
- Hero video (film still): label di telepon-telepon tua berbunyi "NEWFOUNDLAND & LABRADOR" "QUÉBEC" "ONTARIO" "NOVA SCOTIA" "PRINCE EDWARD ISLAND". Video hero mula-mula hanya menampilkan frame hitam; gambar muncul setelah menunggu sebentar. Kalimat intro di bawah hero TIDAK terlihat di screenshot mana pun — band itu tampak hitam kosong — jadi tidak dikutip di sini.
- Roster: "US" "INT'L" — "Glenn F. Clements." "Anna & Ewan." "Alex Gibney." "David Gordon Green." "Dumas Haddad." "Nadia Hallgren." "Lalou & Joaquin." "Nadav Kander." "Johan Kramer." "Josh Locy." "Stacy Peralta." "Simon Ratigan." "Caroline Suh." "Marie Tomanova." (Hover nama mengubahnya dari biru menjadi putih; "Lalou & Joaquin." terlihat putih saat di-hover.)
- Award Highlights: "Award Highlights" — "NFL & NoMore.org" "Listen" "Grey" "Nadav Kander" — "Apple Music" "Where's Usher?" "Trailer" "David Gordon Green" — "Christie's" "The Last daVinci" "Droga5" "Nadav Kander" — "Little Caesars" (terpotong di tepi kanan; strip melampaui viewport)
- Footer: "CH" "EL" "SEA." — "East" "Representation Co." — "Mid" "Get Reehl" "Get Davis" — "West" "Get Reehl" "Get Davis" — "UK" "Lisa Mehling" — "Office" "1945 N Curson Ave." "Los Angeles, CA 90046 / 323-935-8030" — "Terms & Conditions" "© 2026" "Privacy Policy" "All Rights Reserved" — "SPECIAL OFFER, INC"
- Halaman kedua, /roster: halaman dimuat di https://foliosystemlab.example tetapi area atasnya hitam di screenshot yang tertangkap (daftar roster itu sendiri tidak terlihat di sana); scroll ke bawah menampilkan strip "Award Highlights" dan footer yang sama seperti di homepage.

## 8. Animasi

- Transisi intro: "CH / EL / SEA." hitam raksasa di beige memberi jalan ke hero video hitam (Terverifikasi, §8A r1).
- Video hero utama: frame film berubah; beberapa frame hitam (Terverifikasi, §8A r2).
- Lingkaran biru solid mengikuti kursor (Terverifikasi, §8A r3 — terlihat di posisi yang berbeda).
- Hover nama roster: biru menjadi putih (BELUM, §8A r4 — colour swap).
- Hover link nav ("Roster", "Longform", "Latest", "Team"): underline muncul (BELUM, §8A r5).
- Strip "Award Highlights" melampaui tepi kanan, mengisyaratkan gerak horizontal (BELUM, §8A r6 — gerak sendiri tidak terukur).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Logo intro "CH / EL / SEA." di latar beige | Transisi intro: logo menyusut, memberi jalan ke hero video hitam | Terverifikasi | logo menyusut 1,5 detik (delay 1 detik, desktop) + appear 0,3 detik | Fill terminal: .splash-logo shrink 1,5 detik linear, delay 1 detik (desktop min-width 769px); appear 0,3 detik |
| 2 | Otomatis | Video hero utama | Frame film berubah (beberapa frame hitam) | Terverifikasi | tidak tercatat | Stand-in §11: siklus frame 4 detik/frame. Terminal: 0 tag video di HTML, tanpa durasi — terminal-only |
| 3 | Gerak kursor | Lingkaran biru solid | Lingkaran mengikuti kursor | Terverifikasi | tidak tercatat | Terminal: tidak ada kode mouse-follow maupun elemen lingkaran di file homepage — tanpa nilai; baris berdiri dari observasi browser saja. Build memakai JS mouse-follow asli tanpa mengklaim durasi |
| 4 | Hover | Nama roster | Biru menjadi putih | BELUM | tidak tercatat | Colour swap; terminal: .t-list-item transisi all 0,3 detik — terminal-only |
| 5 | Hover | Link nav | Underline muncul | BELUM | tidak tercatat | Terminal: underline expandWidth 0,1 detik linear — terminal-only |
| 6 | Otomatis | Strip "Award Highlights" | Strip melampaui tepi kanan | BELUM | tidak tercatat | Gerak sendiri tidak terukur; terminal: draggable carousel (drag manual), bukan marquee otomatis — terminal-only |

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Roster — https://foliosystemlab.example — dibangun sebagai view terpisah di file yang sama.
- Teks kunci yang terlihat (verbatim dari screenshot): area atas halaman hitam di screenshot yang tertangkap (daftar roster tidak terlihat di sana); scroll ke bawah menampilkan strip "Award Highlights" dan footer yang sama seperti homepage (lihat §7).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Situs ini adalah Folio System Lab, creative production company — BUKAN klub sepak bola. Jangan membangun apa pun yang berhubungan dengan sepak bola.
- Stand-in §8A r2 (video hero utama): siklus frame 4 detik/frame. Nilai ini PILIHAN DRAFTING (stand-in), bukan nilai terukur — §8A r2 tetap "tidak tercatat". Build menampilkan frame video sebagai placeholder berlabel yang berganti tiap 4 detik (frame 1: label telepon-telepon tua; frame 2: frame hitam; frame 3: frame film berikutnya).
- Kalimat intro di bawah hero tidak terlihat di screenshot mana pun (band hitam kosong) — kalimat itu TIDAK dikutip dan tidak dibangun.
- Atas halaman /roster hitam di screenshot yang tertangkap (daftar roster tidak terlihat di sana) — build menampilkan band hitam kosong di atas view /roster, sesuai yang terlihat.
- Strip "Award Highlights" melampaui viewport kanan ("Little Caesars" terpotong di tepi kanan) — build menampilkan strip horizontal yang melampaui viewport dengan scroll horizontal.
- Lingkaran biru mengikuti kursor — dibangun dengan JS mouse-follow asli; durasi/easing tidak diklaim karena §8A r3 "tidak tercatat".
- Tidak ada kontradiksi internal yang ditemukan di situs ini.
- Tidak ada cookie banner yang terlihat di screenshot.

## 12. Yang TIDAK direplika / tidak teramati

- Kalimat intro di bawah hero — tidak terlihat (band hitam kosong), tidak dikutip, tidak dibangun.
- Atas halaman /roster — hitam di screenshot, daftar roster tidak terlihat di sana; tidak dibangun isinya.
- Kartu "Award Highlights" keempat ("Little Caesars") terpotong di tepi kanan — kartu dibangun sampai bagian yang terlihat; tidak ada kartu kelima yang terlihat, tidak dibangun.
- Hover nama roster (§8A r4, BELUM), hover nav underline (§8A r5, BELUM), strip award (§8A r6, BELUM): efeknya dibangun (nama jadi putih saat hover, underline muncul, strip tampil melampaui viewport), durasinya tidak diklaim karena "tidak tercatat"; nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- Tampilan selain desktop — not verified, tidak dibangun.
