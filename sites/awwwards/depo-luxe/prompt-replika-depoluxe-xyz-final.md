# Prompt Replika Final — Nori Pantry (No. 227)

- **Nomor gabungan:** 227 (DPS-500 #27, Awwwards)
- **Situs asli:** https://noripantry.example
- **Sumber:** laporan inspeksi `../laporan-inspeksi-batch-06-dps.md` (bagian No. 227) dan `replika-depoluxe-xyz-spesifikasi.md`
- **Target:** satu file `index.html` self-contained (CSS/JS inline, tanpa aset eksternal, tanpa gambar) yang mereplika homepage + halaman proyek /guslo/numero-france/ situs asli 1:1.

## Instruksi umum

- Salin SEMUA teks VERBATIM persis seperti di spesifikasi, termasuk kontradiksi ejaan "Gus And Lo" (judul tengah) vs "Gus and Lo" (daftar arsip, §12 saja), "Número France" vs "Numero France", "The Most Wanted" vs "Most Wanted", dan pengulangan "Romeo — Turbo Anitta" untuk V, VI, dan VII.
- Daftar arsip (I–XIV), navigasi ("Featured", "Archive", "Talent", "Approach", "Contact"), dan footer HANYA data halaman — JANGAN masuk build. JANGAN buat footer.
- Heading halaman proyek "Número France Gus and Lo" dan "A strategic and cinematic approach to contemporary luxury" hanya data halaman — JANGAN masuk build; halaman proyek adalah video penuh layar saja.
- JANGAN PERNAH karang kode warna hex atau nama font. Deskripsikan dan terapkan warna hanya dengan kata-kata / nama warna CSS standar (mis. hitam, putih, navy). Font-family hanya generic: sans-serif / serif / monospace.
- Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
- Semua durasi animasi "tidak tercatat" — JANGAN karang angka milidetik.
- Video proyek diganti placeholder frame statis berlabel — TANPA autoplay, TANPA audio. Kontrol "Sound On" non-fungsional.
- Hover judul tengah: tidak ada perubahan terkonfirmasi — JANGAN tambahkan efek hover.
- Tanpa form yang diisi. Tanpa login.

## §1. Identitas situs

- Nama situs: Nori Pantry
- URL homepage: https://noripantry.example
- Halaman kedua yang diobservasi: https://noripantry.example — "Número France - Nori Pantry" (video penuh layar saja).
- Intro: layar putih dengan huruf berjarak "D E P O" / "L U X E" saat first paint (kedua load sama), lalu hero.
- Cookie box: kanan bawah, navy gelap dengan teks putih; tombol "Settings" / "Cancel" / "Accept" tidak diklik saat observasi.

## §2. Struktur halaman

1. Intro layar putih "D E P O" / "L U X E".
2. Hero penuh layar: film/foto fashion gelap, teks putih di atasnya; bar atas "Nori Pantry" kiri, "Featured" tengah, ikon menu kanan; garis vertikal tipis dengan angka Romawi di tepi kiri; judul tengah proyek yang berganti saat scroll.
3. Halaman proyek /guslo/numero-france/: video penuh layar saja; kontrol tepi muncul saat mouse bergerak/scroll ("Fullscreen", "Pause", "Sound On", "Close").
4. Footer: TIDAK tercapai secara visual saat scroll (layout tidak teramati — lihat §12).

## §3. Warna (kata-kata saja, tanpa kode warna)

- Intro: latar putih, huruf gelap.
- Hero: latar gelap (film/foto fashion), teks putih di atasnya.
- Cookie box: navy gelap dengan teks putih.
- Halaman proyek: video gelap penuh layar, kontrol putih di tepi.

## §4. Tipografi (kata-kata saja, tanpa nama font)

- Judul proyek: serif besar, kontras tinggi, elegan, dengan gaya miring (italic) untuk judul proyek.
- Label dan navigasi: kapital kecil sans.
- Intro: huruf berjarak lebar.

## §5. Navigasi (homepage)

- Bar atas: "Nori Pantry" kiri, "Featured" tengah, ikon menu kanan.
- Ikon menu: fungsinya tidak diuji saat observasi (lihat §12).
- Navigasi "Featured", "Archive", "Talent", "Approach", "Contact" hanya ada di data halaman, tidak terlihat di screenshot — TIDAK masuk build (§12).

## §6. Homepage — film unggulan (urutan scroll)

- Garis vertikal tipis di tepi kiri dengan angka Romawi (I, II, III, …).
- Judul tengah berubah bersamaan dengan angka Romawi saat scroll (teramati I→II→III→…→IX):
  - I — "Número France" / "Gus And Lo"
  - II — "The Most Wanted" / "Iamddb"
  - III — "Blue Voyage" / "Anitta"
  - IV — "Most Wanted" / "Iamddb"
  - V — "Romeo" / "Turbo Anitta"
  - VI — "Romeo" / "Turbo Anitta" (salinan kedua)
  - VII — "Romeo" / "Turbo Anitta" (salinan ketiga)
- Scroll melewati VII mengulang item yang sama (loop); tidak ada footer yang tercapai secara visual.
- Klik judul tengah membuka halaman proyek (lihat §9).
- Daftar arsip kiri (I–XIV, VIII–XIV mengulang I–VII persis) hanya data halaman — TIDAK masuk build (§12).

## §7. Cookie box

- Posisi: kanan bawah.
- Warna: navy gelap, teks putih.
- Teks: "This website uses its own and third-party cookies necessary for its operation and to analyze your browsing habits. Also, some cookies are related to functionalities offered on the web. For more information, please access our Cookies Policy".
- Tombol: "Settings", "Cancel", "Accept" (tidak diklik saat observasi).

## §8. Animasi dan interaksi

### 8A. Tabel per-animasi

| No. | Gerakan / Animasi | Pemicu — Elemen | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Intro: huruf berjarak "D E P O" / "L U X E" muncul lalu menyatu ke hero | Load — intro layar putih | Terverifikasi | tidak tercatat |
| 2 | Film unggulan crossfade ke still berikutnya; judul tengah dan angka Romawi kiri berubah bersamaan (I→II→III→…→IX teramati); gambar zoom/pan pelan | Scroll — film dan judul tengah | Terverifikasi | tidak tercatat |
| 3 | Video proyek berjalan — frame berubah (tirai biru / wanita, lalu close-up kupu-kupu) | Waktu berlalu — video proyek | Terverifikasi | tidak tercatat |
| 4 | Kontrol tepi halaman proyek ("Fullscreen", "Pause", "Sound On", "Close") fade masuk di tepi saat mouse bergerak/scroll | Gerakan mouse / scroll — halaman proyek | Terverifikasi | tidak tercatat |
| 5 | Hover judul tengah proyek 2× — tidak ada perubahan terlihat | Hover 2× — judul tengah | BELUM TERAMATI | tidak tercatat |
| 6 | Tautan daftar arsip tertutup hero penuh layar sehingga klik ditolak — tidak teruji | Klik — tautan daftar arsip | BELUM TERAMATI | tidak tercatat |
| 7 | Footer — tidak pernah tercapai secara visual saat scroll; layout footer tidak teramati | Scroll — footer | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan/elemen.

## §9. Halaman kedua — /guslo/numero-france/

- URL: https://noripantry.example — judul tab "Número France - Nori Pantry".
- Isi: video penuh layar saja. Scroll ke bawah tidak bergerak melewati video selama observasi.
- Heading "Número France Gus and Lo" dan "A strategic and cinematic approach to contemporary luxury" hanya ada di data halaman, tidak terlihat di layar — TIDAK masuk build (§12).
- Kontrol tepi muncul saat mouse bergerak/scroll: "Fullscreen" kiri atas, "Pause" tengah kiri, "Sound On" kiri bawah, "Close" kanan.
- Video berjalan: frame berubah (tirai biru / wanita, lalu close-up kupu-kupu) — di build diganti placeholder frame statis berlabel, TANPA autoplay (lihat laporan-beda).
- TANPA audio di build; kontrol "Sound On" non-fungsional.

## §10. Footer (homepage)

- Footer TIDAK tercapai secara visual saat scroll; layout tidak teramati.
- Teks footer hanya ada di data halaman — TIDAK masuk build (§12).

## §11. Kontradiksi dan typo (dipertahankan verbatim)

- Daftar arsip menulis "Gus and Lo" sedangkan judul tengah menulis "Gus And Lo".
- "Número France" (beraksen, judul tengah) vs "Numero France" (tanpa aksen, di daftar arsip).
- "The Most Wanted" vs "Most Wanted" untuk artis yang sama (Iamddb).
- "Romeo — Turbo Anitta" berulang untuk V, VI, dan VII; seluruh daftar 7 item berulang sebagai VIII–XIV.
- Scroll melewati VII mengulang item yang sama; tidak ada footer yang tercapai.

## §12. Tidak teramati / hanya data halaman (TIDAK masuk build)

- Daftar arsip kiri (I–XIV): "I Número France Gus and Lo", "II The Most Wanted Iamddb", "III Blue Voyage Anitta", "IV Most Wanted Iamddb", "V Romeo Turbo Anitta", "VI Romeo Turbo Anitta", "VII Romeo Turbo Anitta", lalu VIII–XIV mengulang I–VII persis — hanya data halaman, tidak terlihat di screenshot.
- Navigasi "Featured", "Archive", "Talent", "Approach", "Contact" — hanya data halaman, tidak terlihat di screenshot.
- Footer: "All work © Nori Pantry (and respective owners), 2026", "Instagram", "Vimeo", "Linkedin", "Information Security Policy", "Privacy Policy", "Legal Notice", "Cookies Policy" — hanya data halaman, tidak tercapai secara visual.
- Heading halaman proyek "Número France Gus and Lo" dan "A strategic and cinematic approach to contemporary luxury" — hanya data halaman, tidak terlihat di layar.
- Fungsi ikon menu di bar atas: tidak diuji saat observasi.
- Hover judul tengah 2×: tidak ada perubahan terkonfirmasi; tidak ada efek hover yang ditambahkan di build.
- Tautan daftar arsip: tertutup hero penuh layar sehingga klik ditolak — tidak teruji; tidak ada di build.
- Video proyek: konten bergerak tidak direplika sebagai video; di build diganti placeholder frame statis berlabel, tanpa autoplay dan tanpa audio.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Dicek terminal 27 Nov 2026 (curl, read-only). Sumber: https://noripantry.example — homepage 44.824 byte, CSS 1 file, total 76.444 karakter. Detail lengkap: `terminal-inspeksi-batch-06.md`.

- Font: EB Garamond, serif.
- Warna token: #000 (24×), #fff (3×), #999, #ff4f23, #4dc247, #ff0.
- Durasi & easing: variabel `--duration: .4s`; transisi `transform .5s cubic-bezier(.165,.84,.44,1)`, `opacity .2s / .4s cubic-bezier(.55,.085,.68,.53)`, `transform .4s cubic-bezier(.25,.46,.45,.94), opacity .1s`; marquee `.basic-marquee { --animation: 8s }` dengan keyframes `--marquee-100` / `--marquee100` / `--marquee-50` / `--marquee50`.
- Elemen utama: tidak ada inline `style="...transition..."`; H1 class `claim __claim`; tidak ada class max-w- / grid-cols- di HTML mentah.
- Layout & mobile: breakpoint min-width 480px (27×), 1650 / 1400 / 1900; max-width 480px (47×); radius var(--radius) (2×); font-size clamp(12px,1.1111vw,48px) (30×).
- Yang BELUM TERAMATI: tidak ada durasi terminal yang jelas milik satu baris §8A — crossfade film (No. 2) dan fade-in kontrol tepi (No. 4) hanya punya transisi generik .2s/.4s/.5s; marquee 8s bukan baris §8A (tidak ada marquee di §8A situs ini) — semua durasi §8A tetap "tidak tercatat".
