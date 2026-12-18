# Spesifikasi Replika 1:1 — Sightline Two van Sightline Two — https://sightlinetwo.example

Gabungan No. 551 (DPS batch 71, OnePageLove; DPS #351). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tautan "Framer", satu halaman kedua dibuka (Notes, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Sightline Two
- URL: https://sightlinetwo.example
- Jenis: situs pribadi — profil singkat, catatan (Notes), dan video; homepage satu viewport + halaman kedua Notes internal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman hitam dengan teks putih.
- Navigasi vertikal di kiri: "HOME", "NOTES", "VIDEOS".
- Kolom sempit terpusat di tengah: foto portrait kecil di atas, lalu headline, lalu paragraf-paragraf pendek.
- Homepage muat dalam SATU viewport — tidak ada konten lebih lanjut yang muncul saat di-scroll.
- Urutan halaman: navigasi kiri — foto portrait — headline — paragraf pendek.

## 3. Warna

- Latar hitam; teks headline dan isi putih.
- Teks sekunder abu-abu redup.
- Tautan "Framer", "Festina", dan "Koen" berbentuk pill biru gelap.
- Foto portrait kecil di tengah atas.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf polos tegak yang bersih; headline lebih besar dari isi.
- Navigasi kiri memakai label kecil huruf kapital ("HOME", "NOTES", "VIDEOS").
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom sempit terpusat di tengah halaman.
- Navigasi vertikal di sisi kiri halaman.
- Foto portrait kecil terpusat di atas headline.
- Paragraf-paragraf pendek mengikuti headline, satu kolom.

## 6. Komponen

- Navigasi vertikal kiri: "HOME", "NOTES", "VIDEOS".
- Foto portrait kecil di atas headline.
- Headline: "Hi, I'm Sightline Two. I run Framer and Festina."
- Tautan pill biru gelap: "Framer", "Festina", "Koen".
- Paragraf pendek (lihat §7).
- Baris sosial: "I'm on Linkedin, Twitter and Youtube."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi kiri: "HOME" / "NOTES" / "VIDEOS"
- "Hi, I'm Sightline Two. I run Framer and Festina."
- "What I do: I spend my time building & writing. Sometimes I make videos. I get in the most trouble when I try to do too much at once."
- "I'm currently focussed on making Framer's design tools great and turning Festina Lente into a real company."
- "Want to know how my week was? Check out my newsletter."
- "I help startups build world class brands and design products with taste."
- "I believe the work speaks for itself."
- "In a former life, I co-founded Koen — a design agency in the Netherlands, where I was a designer."
- "Work with me: I also take on a handful of clients per year. If you'd like to work with me, send me an email."
- "I'm on Linkedin, Twitter and Youtube."

## 8. Animasi

- Load: tidak ada efek yang teramati; halaman identik pada kedua load.
- Scroll: tidak ada gerakan atau perubahan konten yang teramati; homepage muat satu viewport.
- Hover 2× pada tautan "Framer": tidak ada perubahan terlihat.
- Video: tidak ada video yang teramati memutar.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Load — seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 2 | Scroll — halaman | BELUM TERAMATI | tidak tercatat |
| 3 | Hover — tautan "Framer" | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

- Notes — internal: https://sightlinetwo.example
- Layout: daftar catatan; tiap catatan menampilkan judul, kutipan satu baris, dan tanggal.
- Teks verbatim yang terlihat:
  - "Agent Templates" / "Templates need more than example pages to work well with Agents." / "SEPTEMBER 30, 2026"
  - "Make Haste, Slowly" / "Festina Lente is our reminder to move fast and build to last." / "MAY 7, 2026"
  - "Maker Taste" / "Using gives you opinions. Making gives you taste." / "APRIL 28, 2026"
  - "Walkie Talkie Problem" / "AI makes the first version easy. Getting it right is harder." / "APRIL 22, 2026"
- Tidak ada harga di halaman Notes.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "NOTES" di navigasi kiri; klik "HOME" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Foto portrait di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Tautan sosial "Linkedin", "Twitter", dan "Youtube" adalah tautan eksternal; alamat URL tujuannya tidak dikutip di laporan observasi, jadi di build tampil sebagai teks saja tanpa URL tujuan.
- "Check out my newsletter" dan "send me an email" hanya dikutip sebagai teks; tidak ada alamat email atau URL newsletter yang dikutip di laporan — tidak dibangun sebagai tautan tujuan.
- Kandidat terminal (TIDAK dipetakan ke §8A): preset link di CSS memakai transition 0.3s cubic-bezier(.44,0,.56,1) untuk anchor pill "Framer", "Festina", dan "Koen" — nilai ini hanya tercatat di section INSPEKSI TERMINAL pada prompt final; observasi tidak melihat perubahan saat hover, jadi §8A baris hover tetap BELUM TERAMATI dan durasinya tetap "tidak tercatat".
- Tidak ada harga di situs ini; tidak ada footer yang teramati.
- Tidak ada kontradiksi internal yang teramati antara teks-teks di atas.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman VIDEOS tidak dibuka — tidak dibangun dan isinya tidak dikutip.
- Apa pun di bawah satu viewport homepage: tidak ada; homepage muat satu viewport dan tidak ada konten lebih lanjut saat di-scroll.
- Tidak ada video yang teramati; tidak ada video yang dibangun.
- Tidak ada footer yang teramati; tidak ada footer yang dibangun.
- Alamat URL tujuan tautan sosial (Linkedin, Twitter, Youtube) tidak dikutip di laporan — tidak dibangun sebagai tautan.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
