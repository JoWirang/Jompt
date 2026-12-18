# SPESIFIKASI REPLIKA — VergeCloud Studio (game)
# URL: https://vergecloudstudio.example
# JENIS SITUS: Lain-lain — game web yang bisa dimainkan
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/awwwards-research-3-2026-11-22.md bagian "## 7. VergeCloud Studio (game) — 1 Nov 2026"
# (observasi live Fase 1, 22 Nov 2026) + replika-website/awwwards-fase-0-batch3-2026-11-22.md
# bagian "## 7. VergeCloud Studio (game)" (Fase 0).
# PENTING: START dan TUTORIAL TIDAK pernah ditekan saat observasi, jadi gameplay,
# animasi crowd, dan perilaku fee TIDAK terverifikasi — jangan dikarang.

---

## 1. IDENTITAS
- Nama situs: VergeCloud Studio (game)
- URL: https://vergecloudstudio.example
- JENIS SITUS: Lain-lain — game web yang bisa dimainkan (game satir: orang sangat kaya dan sangat tinggi berdiri di atas orang-orang; "keep everyone looking down"). Bukan landing page, bukan toko, bukan blog, bukan portofolio, bukan SaaS, bukan dokumentasi.
- Judul halaman: tidak tercatat di research file — jangan dikarang (lihat section 12).
- Tanggal observasi: 22 Nov 2026
- Awwwards: SOTD 1 Nov 2026, 7.25/10; DEV AWARD 7.44/10. Creator: Marcelo Reis Melo.
- SOTD breakdown (Design 40% / Usability 30% / Creativity 20% / Content 10%): 7.25 / 6.96 / 7.58 / 7.42. DEV breakdown (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive Design, Markup/Meta-data): 7.00 / 8.20 / 6.80 / 7.40 / 7.40 / 7.80.
- Awwwards description (verbatim): "You are very rich, very tall, and standing on quite a lot of people. Keep them entertained enough not to VergeCloud Studio up, and collect a trillion. A game about the price of attention."
- Awwwards detail URL: https://vergecloudstudio.example
- Technologies & tools (Awwwards): GSAP, Three.js, Vanilla JS.
- Categories (Awwwards): Games & Entertainment, Web & Interactive, Experimental, Animation, Clean, Minimal, Illustration, Storytelling, 3D.
- Highlighted elements (Awwwards): 3 tutorial (UI Components).

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Tanpa menu, tanpa navigasi footer. Seluruh situs adalah gamenya: layar judul dengan tombol START dan TUTORIAL, lalu gamenya sendiri (timer, wealth counter, state level/skor).
- Halaman utama (ditiru dulu, satu-satunya halaman): Homepage / game — https://vergecloudstudio.example
- Halaman lain: tidak ada. Tidak ada halaman legal, halaman tentang, atau sub-halaman yang tercatat.
- Hierarki: datar — satu halaman saja.
- Tautan eksternal (satu-satunya yang tercatat): kredit font "Made with FGD fonts, download here" (link "here") → vergecloudstudio.example.
- Tanpa login/paywall. Replikasi dulu: halaman tunggal (layar judul + state game).
- Sifat konten: DINAMIS/interaktif: game berbasis canvas dengan timer live, wealth counter, dan karakter animasi; state berubah saat dimainkan. Tanpa video, audio, peta, atau embed 3D yang teramati. Inggris saja; tanpa toggle gelap/terang (desain off-white).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: off-white #F4F3EF (palet Awwwards; HUD hitam di atas latar off-white halaman per DOM).
- Teks utama / HUD: near-black #14140F (palet Awwwards).
- Warna lain: TIDAK ADA warna lain yang terverifikasi visual. Visual halaman sendiri TIDAK ter-render di screenshot sesi observasi ini, jadi tidak ada warna scene game, warna crowd, atau warna aksen lain yang terverifikasi.
- Warna kuning: disebut hanya dalam teks instruksi "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM" — state kuning "noticed" itu sendiri TIDAK terlihat di sesi ini (tidak ada hex kuning yang terverifikasi).
- Semua hex di atas adalah palet yang dipublikasikan Awwwards / perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- HUD dan judul dalam typeface tebal, condensed, uppercase di teks DOM.
- Situs menyatakan "Made with FGD fonts, download here" (link "here").
- Tidak ada nama font yang dipublikasikan Awwwards, dan tidak ada nama font FGD spesifik yang terverifikasi.
- Jangan karang nama font; pakai typeface tebal, condensed, uppercase yang mirip (system condensed bold).
- Berat font: tebal (bold) — seperti teramati di teks DOM. Jangan ubah berat font.
- Radius sudut, bayangan, garis pemisah: tidak tercatat di research file — lihat section 12, jangan dikarang.

## 5. LAYOUT UMUM
- Satu halaman game, tanpa header/navigasi konvensional, tanpa footer konvensional.
- Layout yang tercatat adalah HUD game seperti di DOM live (lihat section 6 dan 7) — bukan halaman panjang dengan section bertumpuk.
- Lebar maksimum, padding sisi, jarak antar-section: tidak tercatat di research file — lihat section 12, jangan dikarang.
- Kotak opt-in cookie/analytics ("Count me / No thanks", Google Analytics) muncul kiri-bawah (Fase 0). Teks lengkap kotak itu tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Satu halaman — urutan elemen sesuai DOM live yang tercatat di research file (bukan urutan visual yang ditebak):
1. Baris status atas (HUD): "THEY ARE ORGANISING" / "$0" / "—" / "TARGET $1 TRILLION" / "0:00" / "ELAPSED"
2. Panel distraction/fee: "A DISTRACTION / 5% / FEE" dengan tombol "−" (Lower the fee) dan "+" (Raise the fee), dan status "working it out…"
3. Tombol: "Inspect the crowd" dan "Pause and read the tutorial"
4. "AT YOUR FEET / 0 / looking up / recruiting others"
5. Instruksi: "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM"
6. Baris kontrol: "SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE"
7. Kredit: "Made with FGD fonts, download here" (link)
8. Gambar judul "VergeCloud Studio" dan baris "You are very rich, very tall, and standing on quite a lot of people."
9. Tombol: "START" dan "TUTORIAL", dengan indikator "LOADING .."
10. Kotak opt-in cookie/analytics ("Count me / No thanks", Google Analytics), kiri-bawah (Fase 0).

## 7. PER SECTION
### 7.1 Baris status atas (HUD)
- Teks, verbatim, berurutan seperti di DOM: "THEY ARE ORGANISING" / "$0" / "—" / "TARGET $1 TRILLION" / "0:00" / "ELAPSED".
- "$0" adalah wealth counter (awal). "TARGET $1 TRILLION" adalah target. "0:00" adalah elapsed timer (awal). "ELAPSED" adalah label timer.
- "—" tampil sebagai pemisah/nilai di antara "$0" dan "TARGET $1 TRILLION" — jangan diganti dengan angka atau teks lain.
- Perilaku live counter/timer saat dimainkan TIDAK terverifikasi (START tidak ditekan).

### 7.2 Panel distraction / fee
- Teks, verbatim: "A DISTRACTION" / "5%" / "FEE".
- Tombol: "−" (Lower the fee) dan "+" (Raise the fee).
- Status: "working it out…".
- Nama-nama distraction yang bisa dipilih TIDAK tercatat. Perilaku perubahan fee saat tombol ditekan TIDAK terverifikasi — jangan dikarang.

### 7.3 Tombol Inspect / Tutorial (di HUD)
- Tombol, verbatim: "Inspect the crowd" dan "Pause and read the tutorial".
- Isi tampilan "Inspect the crowd" dan isi tutorial TIDAK terverifikasi — tutorial TIDAK dibuka saat observasi. Jangan dikarang.

### 7.4 AT YOUR FEET
- Teks, verbatim: "AT YOUR FEET" / "0" / "looking up" / "recruiting others".
- "0" adalah angka awal. Arti/tingkah angka ini saat dimainkan TIDAK terverifikasi.

### 7.5 Instruksi kuning
- Teks, verbatim: "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM".
- State kuning "noticed" pada crowd TIDAK terlihat di sesi ini. Cara "DROP IT ON THEM" bekerja TIDAK terverifikasi — jangan dikarang.

### 7.6 Baris kontrol
- Teks, verbatim: "SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE".
- Pemisah memakai "·" (middle dot) seperti tertulis. Arti tiap kontrol di luar teks ini TIDAK terverifikasi (menu apa yang dibuka SPACE, pilihan 1–9 apa saja — tidak tercatat).

### 7.7 Kredit font
- Teks, verbatim: "Made with FGD fonts, download here" — kata "here" adalah tautan → vergecloudstudio.example.
- Tidak ada nama font FGD spesifik yang terverifikasi.

### 7.8 Gambar judul + tagline
- Gambar judul: "VergeCloud Studio" (gambar judul; teks alt/judul seperti tercatat).
- Baris di bawahnya, verbatim: "You are very rich, very tall, and standing on quite a lot of people."
- Isi visual gambar judul (ilustrasi/figur) TIDAK terverifikasi — visual halaman tidak ter-render di screenshot sesi ini.

### 7.9 Tombol START / TUTORIAL + indikator loading
- Tombol, verbatim: "START" dan "TUTORIAL".
- Indikator: "LOADING .." (dengan dua titik, seperti tertulis).
- START dan TUTORIAL TIDAK ditekan saat observasi — apa yang terjadi setelah ditekan TIDAK terverifikasi.

### 7.10 Kotak opt-in cookie/analytics (Fase 0)
- Muncul kiri-bawah. Tombol: "Count me" dan "No thanks". Terkait Google Analytics.
- Teks lengkap kotak ini TIDAK tercatat di research file — jangan dikarang (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Komponen: game HUD ($ counter, target, elapsed timer, fee −/+, pemilih distraction), "Inspect the crowd", tombol tutorial, tombol START/TUTORIAL, indikator loading.
- Animasi/interaksi yang benar-benar teramati: TIDAK ADA di sesi live selain indikator "LOADING .." — START dan TUTORIAL tidak ditekan, jadi tidak ada gameplay, animasi crowd, atau perilaku perubahan fee yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Indikator "LOADING .." | load | Indikator "LOADING .." tampil di layar judul; satu-satunya animasi yang teramati di sesi live awal | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Crowd walk (layar judul + gameplay) | load, kontinu | Canvas: kerumunan orang kecil berjalan kiri→kanan di bawah dua sepatu raksasa di kanan atas; kaki/tangan bergerak, tubuh bergoyang; orang baru masuk dari sisi kiri | kontinu (loop); easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, inspeksi-animasi-pilot-5-situs-2026-11-22.md §1.1) |
| 3 | Speech-bubble pop | kontinu, acak per orang | Bubble putih kecil dengan teks ("as usual", "hey!", "i noticed you", "wait, what?", "hm", "something") muncul di atas seseorang lalu hilang; teks berganti | ~1–3 s per bubble (estimasi dari stills); easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.2) |
| 4 | Koin jatuh/berputar | load, kontinu | Koin emas kecil jatuh/berputar di udara di atas crowd (terlihat di tengah-atas layar judul, satu koin kecil di udara saat gameplay) | kontinu; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.3) |
| 5 | Money counter | START game | Total "$" kiri-atas naik terus: $792M → $839,5M → $855,4M → $997M → $1,03B; "PER SECOND" juga naik | tick per-frame/per-detik ~$105M/detik; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.4) |
| 6 | Timer ELAPSED + progress bar merah | START game | "ELAPSED 0:00" berdetak naik per detik (0:00→0:01→0:02→0:03 real time); bar merah tipis di tepi paling atas memanjang | tick 1 detik; easing tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.5) |
| 7 | Modal tutorial | klik START | Modal 5 langkah (gambar + "1 of 5", Next/Skip) muncul di atas game; crowd tetap berjalan di belakangnya | tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.6) |
| 8 | State "Noticed" | gameplay (seseorang melihat ke atas) | Figur kuning menonjol dekat ujung sepatu; counter "AT YOUR FEET 3" kiri-bawah; bubble "PLANT DISTRACTIONS" kanan-bawah; panel "FEE $2.9M/SEC" kanan-atas muncul setelah Skip | tidak tercatat | Terverifikasi (sumber: observasi pilot 22 Nov 2026, §1.7) |
| 9 | Hover START / TUTORIAL | hover mouse | Tidak ada perubahan terlihat di stills (tombol tetap pill hitam, kursor jadi pointer); perubahan skala/warna saat hover, bila ada, di bawah yang terlihat di stills | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tombol START/TUTORIAL dan amati perubahan skala/warna |
| 10 | Space menu | tekan Space | Tidak ada panel baru di still setelah Space ditekan; game tidak pause (timer dan money terus naik). Isi menu sudah ada di DOM. Apakah Space mengganti sesuatu di luar layar tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan Space dan amati apa yang dibuka/diganti menu itu secara visual |
| 11 | Perubahan fee (−/+) | klik | Tombol "−" (lower the fee) dan "+" (raise the fee) ada; perilaku perubahan fee tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tekan −/+ dan amati pengaruhnya pada game |
| 12 | Pemilih distraction (1–9) | klik | Cara memilih distraction (tombol 1–9) tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pilih distraction dan amati apa yang terjadi |
- Model interaksi: game berbasis canvas dengan timer live, wealth counter, dan karakter animasi; state berubah saat dimainkan (Fase 0). Detail model interaksi (cara memilih distraction, cara menjatuhkan sesuatu ke crowd, cara fee memengaruhi game, aturan menang/kalah, level/skor) TIDAK terverifikasi — jangan dikarang.
- State komponen: state awal yang teramati: "$0", "0:00", "5%", "0" (AT YOUR FEET), "THEY ARE ORGANISING", "working it out…", "LOADING ..". State lain (saat bermain, saat menang/kalah, saat error, saat kosong) TIDAK terverifikasi.
- Tech yang tercatat di Awwwards: GSAP, Three.js, Vanilla JS. Tidak ada embed 3D yang teramati di sesi ini — lihat section 12.
- Tidak ada form, keranjang, checkout, pencarian, pagination, filter/sort, atau login yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Alur game (layar judul → START → bermain → target tercapai) TIDAK terverifikasi — START tidak ditekan, jadi langkah-langkah alur tidak bisa dicatat. Jangan dikarang.
- Satu-satunya alur yang tercatat: satu-satunya tautan eksternal adalah kredit font ("here" → vergecloudstudio.example); kotak opt-in cookie/analytics kiri-bawah dengan pilihan "Count me" / "No thanks".

## 10. RESPONSIF
- Ukuran layar observasi (desktop/tablet/mobile) TIDAK tercatat di research file untuk situs ini.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tulis "unverified", bukan asumsi.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi, tidak ada navigasi footer, tidak ada header konvensional.
- Tidak ada halaman lain selain halaman game tunggal.
- Tidak ada harga (game web gratis seperti disajikan — tidak ada harga yang ditampilkan).
- Tidak ada login/paywall.
- Tidak ada video, audio, peta, atau embed 3D yang teramati.
- Tidak ada form, newsletter, keranjang, checkout, pencarian, atau pagination yang tercatat.
- Tidak ada footer dengan tautan legal/kontak/sosial yang tercatat.

## 12. YANG BELUM PASTI
- KONFLIK / KOREKSI 23 Nov 2026 (observasi pilot animasi, inspeksi-animasi-pilot-5-situs-2026-11-22.md §1): pernyataan lama di dokumen ini bahwa "START dan TUTORIAL TIDAK pernah ditekan" dan "tidak ada gameplay/animasi crowd yang terverifikasi" SUDAH TIDAK BERLAKU untuk animasi — pilot 22 Nov menekan START, membuka modal tutorial 5 langkah, dan mengamati langsung crowd berjalan, speech bubble, koin, money counter ~$105M/detik, timer ELAPSED + bar merah, dan state kuning "Noticed" (lihat §8A baris 2–8). Pernyataan lama itu hanya masih berlaku untuk hal yang memang belum ditekan/diamati di pilot: perubahan fee (−/+), pemilih distraction 1–9, efek Space menu, dan hover START/TUTORIAL. Semua keyframes/durasi/easing tetap "tidak tercatat" karena DevTools tidak bisa dibuka di browser cloud saat pilot.
- Visual scene game TIDAK terverifikasi: visual halaman sendiri TIDAK muncul di screenshot halaman yang dikembalikan sesi ini (auto view tidak mengembalikan screenshot/gambar untuk tab ini); crowd, figur pemain, dan state kuning "noticed" TIDAK terlihat. Gambar judul "VergeCloud Studio" juga tidak terlihat secara visual — hanya tercatat sebagai gambar judul di DOM.
- Gameplay TIDAK terverifikasi: START dan TUTORIAL tidak ditekan. Tutorial TIDAK dibuka. Tidak ada gameplay, animasi crowd, atau perilaku perubahan fee yang terverifikasi. Aturan main (cara memilih distraction 1–9, cara "DROP IT ON THEM", pengaruh fee, cara wealth bertambah dari $0 menuju $1 TRILLION, arti "THEY ARE ORGANISING", arti "AT YOUR FEET / 0 / looking up / recruiting others", kondisi menang/kalah, level/skor) — SEMUANYA tidak terverifikasi. JANGAN dikarang.
- Nama-nama distraction (pilihan 1–9): tidak tercatat.
- Isi tutorial: tidak tercatat.
- Isi tampilan "Inspect the crowd": tidak tercatat.
- Warna selain #F4F3EF / #14140F: tidak ada warna lain yang terverifikasi visual, termasuk hex kuning untuk state "noticed".
- Nama font FGD spesifik: tidak terverifikasi. Tidak ada nama font yang dipublikasikan Awwwards.
- Judul halaman (title tag): tidak tercatat di research file.
- Teks lengkap kotak opt-in cookie/analytics: hanya tombol "Count me" / "No thanks" dan "Google Analytics" yang tercatat.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Tech Three.js tercatat di Awwwards, tetapi tidak ada embed/3D yang teramati di sesi ini — sifat pemakaian Three.js (canvas 2D vs 3D) tidak terverifikasi.
- Konten dinamis: timer live, wealth counter, dan state game adalah dinamis — di replika, bangun dengan nilai awal yang teramati saat observasi ("$0", "0:00", "5%", "0") dan catat di laporan verifikasi bahwa logika game penuh tidak direplikasi 1:1 dari observasi tertulis.
- Gambar berhak cipta: gambar judul "VergeCloud Studio" tidak bisa disalin mentah — replika memakai teks judul sebagai pengganti dan mencatatnya sebagai perbedaan di laporan verifikasi.
