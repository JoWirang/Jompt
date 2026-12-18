# Spesifikasi Replika 1:1 — Vespera 58 (815)

- **URL:** https://vespera58.example
- **JENIS SITUS:** Produk robotika — Vespera 58 humanoid
- **Tanggal observasi:** 29 Nov 2026 ~11:53 Makkah (tugas browser 11:32–11:53, cloud Env 1)
- **Sumber:** laporan inspeksi DPS batch-123-dps-godly (laporan-inspeksi-batch-123-dps.md)
- **Status observasi:** PARTIAL cookie #28 (modal cookie menutupi hero; Accept/Reject dan tombol tutup tidak diklik, sesuai aturan)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja di luar section Inspeksi Terminal; tidak ada kode hex atau nama font yang dipublikasikan di luar section itu (described, no hex published).

## 1. IDENTITAS

- Nama situs: Vespera 58
- URL: https://vespera58.example
- Jenis situs: Produk robotika — Vespera 58 humanoid
- Tanggal observasi: 29 Nov 2026
- Page title homepage: tidak tercatat di laporan.
- Page title halaman kedua: tidak tercatat di laporan.

## 2. PETA SITUS

- Hanya yang tertangkap yang dipetakan; isi di bawah hero tidak teramati karena modal menutupi halaman.
- Halaman utama: homepage (https://vespera58.example)
- Halaman kedua: tidak teramati (tertunda, lihat §11).
- Tautan "Talk to sales" dan "Meet R-dog →": tujuan tidak tercatat di laporan (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Banner atas: kuning-hijau.
- Hero: foto Vespera 58 gelap yang diredupkan oleh overlay modal; interior latar hangat krem buram.
- Modal cookie: kartu putih dengan teks hitam dan tombol hitam.
- Headline: huruf putih besar polos (tertutup modal).

## 4. TIPOGRAFI

(described, no font names published)

- Headline: besar, polos, huruf putih.
- Teks modal: hitam, polos, ukuran kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Banner pengumuman di atas.
- Pil navigasi di tengah dengan "vespera58.example" dan "Talk to sales".
- Foto hero Vespera 58 dengan modal cookie menutupi bagian kiri bawahnya.
- Konten di bawah hero: tidak teramati.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://vespera58.example)
1. Banner atas — "R-dog is coming in 2027." — "Meet R-dog →"
2. Pil navigasi — "vespera58.example" — "Talk to sales"
3. Hero — foto besar kepala Vespera 58 humanoid putih-hitam dengan mata cincin bercahaya biru dan lampu hijau kecil di sisi, dengan latar interior hangat krem yang buram; keseluruhan hero diredupkan oleh overlay modal
4. Headline — tertutup modal, hanya fragmen "…ow," dan "…y" yang terlihat
5. Modal cookie — menutupi bagian kiri bawah hero (teks modal di §12 saja)

### Halaman kedua
- Tidak teramati (tertunda, lihat §11).

## 7. PER SECTION

### 7.1 Banner atas
- Verbatim: "R-dog is coming in 2027." — "Meet R-dog →".

### 7.2 Pil navigasi
- Verbatim: "vespera58.example" — "Talk to sales".

### 7.3 Hero
- Verbatim: foto besar kepala Vespera 58 humanoid putih-hitam dengan mata cincin bercahaya biru dan lampu hijau kecil di sisi, dengan latar interior hangat krem yang buram; keseluruhan hero diredupkan oleh overlay modal.
- Headline: tertutup modal — hanya fragmen "…ow," dan "…y" yang terlihat, jadi headline tidak dikutip lengkap. Fragmen ditulis apa adanya, JANGAN dilengkapi.

### 7.4 Modal cookie
- Teks modal hanya di §12, tidak dibangun.

## 8. KOMPONEN & INTERAKSI

- Load: modal cookie muncul identik di kedua load (load 1 dan reload).
- Load: hero di balik modal diredupkan; tidak ada gerak yang teramati.
- Hover / scroll / halaman kedua: tidak dilakukan, sesuai aturan cookie.
- Tidak ada form yang diisi, tidak ada yang sign-in.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Load | Modal cookie consent | Muncul identik di kedua load | BELUM | tidak tercatat | Statis |
| 2 | Load | Hero di balik modal | Diredukan; tidak ada gerak yang teramati | BELUM | tidak tercatat | Tanpa gerak |
| 3 | Hover/scroll/halaman kedua | — | Tidak dilakukan, sesuai aturan cookie | BELUM | tidak tercatat | Tidak dilakukan |

Terverifikasi: 0 dari 3 baris. BELUM: 3 baris (r1–r3).

## 9. ALUR

1. Load halaman → banner atas, pil navigasi, foto hero Vespera 58, dan modal cookie yang menutupi bagian kiri bawah hero.
2. Scroll, hover, dan halaman kedua: tidak dilakukan (tertunda, lihat §11).
3. Modal cookie: tidak diklik (Accept/Reject dan tombol tutup), sesuai aturan.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA / STAND-IN / KOREKSI

- PARTIAL cookie #28: situs ini hanya dibangun dari yang tertangkap — banner, pil navigasi, foto hero yang diredupkan, dan fragmen headline "…ow," / "…y". Modal cookie TIDAK dibangun di replika (teksnya §12 saja).
- Fragmen headline "…ow," dan "…y" ditulis apa adanya, JANGAN dilengkapi.
- Foto hero Vespera 58 dibangun sebagai placeholder berlabel "[GAMBAR]" dengan deskripsi foto (kepala Vespera 58 humanoid putih-hitam, mata cincin bercahaya biru, lampu hijau kecil di sisi, latar interior hangat krem buram) dalam keadaan redup.
- Scroll, hover, dan halaman kedua tertunda — butuh keputusan Jo (user menutup modal cookie di browsernya sendiri, baru protokol penuh bisa dijalankan).
- Konten di bawah hero tidak teramati — tidak dibangun.
- Tidak ada banner cookie di build; modal tidak direplika.

## 12. YANG BELUM PASTI

- Teks lengkap headline selain fragmen "…ow," dan "…y": tidak tercatat di laporan — jangan dikarang.
- Semua teks di bawah hero: tidak tercatat di laporan.
- Tujuan tautan "Talk to sales" dan "Meet R-dog →": tidak tercatat di laporan.
- Durasi / easing baris r1–r3: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Teks modal cookie (hanya dokumentasi, TIDAK dibangun): "This website uses cookies" — "We use cookies to personalize content and ads and to analyze our traffic. We also share information about your use of our site with our advertising and analytics partners who may combine it with other information you have provided to them or that they have collected from your use of their services. Privacy Policy" — checkbox "STRICTLY NECESSARY" (tercentang), "PERFORMANCE", "TARGETING", "FUNCTIONALITY", "UNCLASSIFIED" — tombol "ACCEPT ALL", "DECLINE ALL", "SHOW DETAILS", dan kontrol tutup "×". Tidak ada pilihan yang diklik.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Metode: curl homepage 1× dengan browser user-agent, 29 Nov 2026. Homepage HTTP 200, 138.101 B. Stack: Next.js. CSS 6 file, total 792.005 karakter: Phosphor icons (78.131 B), `6ca021dd…` (132.953 B), `16365b0d…` (169.798 B), `0bf5283f…` (39.148 B), `940ad6cc…` (364.419 B), `39dd38e3…` (7.552 B). H1: `h1.HeroMedia_title__AQduz` — "Robots for now, not someday".
- Font: `Yellix` (+ `Yellix, Helvetica Neue, Helvetica, Arial, sans-serif`; ikon `Phosphor`).
- Warna: `#262626` (×147), `#fff` (×96), `#f8f6f3` (×48), `#fff65d` (×18, kuning banner "R-dog is coming in 2027"), `#ecebea`, `#8e8d8a`.
- Radius: 24px (×43), 2.4rem (×29), 100px, 50%.
- Breakpoint: min-width 768px dominan (×1.062 aturan), lalu 650/900/1024/1200/1440px.
- Keyframes: hanya 1 di seluruh 792 ribu karakter — `fadeIn`. Transisi generik: `transform .4s cubic-bezier(.25,.46,.45,.94)` (×63), `transform/color/opacity .3s cubic-bezier(.455,.03,.515,.955)` (×21+11+9), `opacity .3s cubic-bezier(.215,.61,.355,1)`, `max-width/color/background .45s cubic-bezier(.16,1,.3,1)`. Hit `clock`/`ticker` di CSS hanyalah nama glyph font ikon Phosphor (mis. `.ph-clock`, `.ph-ticker`) — meragukan, diabaikan.
- Mapping §8A: 0/3 — tidak ada baris Terverifikasi, dan satu-satunya keyframe justru milik modal cookie itu sendiri. Bukti: `.cky-consent-container{overflow-y:hidden!important;opacity:0;animation:fadeIn .5s ease-in-out 2s forwards}` — modal cookie fade-in 0,5 detik ease-in-out dengan delay 2 detik. Nilai terminal-only untuk r1 (modal muncul): 0,5 detik + delay 2 detik. Nilai terminal-only lain: `ProductSlider_section` opacity 0,25 detik; transisi umum 0,3–0,4 detik di atas. Tidak ada marquee/rotasi/jam di terminal untuk r2/r3.
