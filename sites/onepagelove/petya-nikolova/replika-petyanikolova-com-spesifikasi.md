# Spesifikasi Replika 1:1 — Atelier Nord Two — https://ateliernordtwo.example

Gabungan No. 564 (DPS batch 73, OnePageLove; DPS #364). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, klik "MIX IT UP!", reload, satu halaman kedua dibuka (savian.bio, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Strip cookie kecil di bawah tidak menutupi halaman dan tidak diklik.

## 1. Identitas

- Nama situs: Atelier Nord Two
- URL: https://ateliernordtwo.example
- Jenis: situs portofolio web developer, satu homepage panjang + halaman kedua proyek eksternal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.

## 2. Struktur

- Hero, paragraf about, "Projects." dengan screenshot proyek, "Testimonials." (slider), "Skills." dalam kotak ber-outline oranye, "Contact.", dan footer.
- Hero: heading besar dengan blob oranye tidak beraturan di belakang bagian kiri; kanan atas "about me", "testimonials", dan tombol ungu "MIX IT UP!"; kiri atas badge kecil "One Page Love Award".
- Urutan halaman: hero — about — Projects. — Testimonials. — Skills. — Contact. — footer.

## 3. Warna

- Latar arang gelap; heading putih besar dan tebal; blob oranye dan aksen ungu; isi huruf putih tipis yang kecil.
- Kursor berupa lingkaran putih yang mengikuti pointer.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading memakai huruf sans-serif putih yang sangat besar dan tebal; huruf di atas blob tampak ungu, di tempat lain putih.
- Isi memakai huruf sans-serif putih yang tipis dan kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh; hero memenuhi layar.
- Bagian "Projects." menampilkan screenshot proyek; "Skills." dalam kotak ber-outline oranye.
- Tombol "MIX IT UP!" fixed di kanan atas.

## 6. Komponen

- Tombol "MIX IT UP!" (ungu, kanan atas).
- Tautan "about me" dan "testimonials" (kanan atas).
- Badge "One Page Love Award" (kiri atas).
- Kursor lingkaran putih yang mengikuti pointer.
- Daftar proyek dengan screenshot.
- Slider "Testimonials.".
- Kotak "Skills." ber-outline oranye.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "One Page Love Award"
- "about me" / "testimonials" / "MIX IT UP!"
- "GOOD MORNING, I AM Atelier Nord Two"
- "I'm a web developer, living and working in London. I have more than 6 years of experience in buildin"
- "I have worked with various clients in different business areas - corporate, fashion, hospitality, ar"
- "I'm also a Front End teacher at the #1 rated coding bootcamp - Le Wagon and a lead speaker for many of the workshops organised by them."
- "Drop me a line if you are interested in working with me!"
- "hello@ateliernordtwo.example"
- "Projects."
- "saván" / "LUXURY INSPIRED BY NATURE"
- "Preto" / "BRAZILIAN STEAKHOUSE"
- "Testimonials."
- "Atelier Nord Two is a delightful developer to work with. She is a dedicated problem solver who has the rare abi"
- "Skills." — "Front End Development", "HTML, CSS, Javascript, React, Typescript", "Webflow Development", "Wordpress Development", "Web Design"
- "Contact."
- "hello@ateliernordtwo.example"
- "© 2022 | ateliernordtwo.example"

## 8. Animasi

- Load: layar oranye solid dengan monogram putih kecil, lalu hero gelap muncul.
- Scroll reveal: heading "Projects." dan gambar proyek muncul sebagian dulu (blok oranye menutupi sebagian gambar proyek) lalu penuh saat masuk viewport.
- Hover 2× pada "MIX IT UP!" dan "testimonials": kursor lingkaran putih jadi hijau di atas "MIX IT UP!"; tidak ada perubahan lain yang terlihat.
- Klik "MIX IT UP!": ganti tema instan — blob oranye jadi pink pucat, tombol ungu jadi kuning, huruf di atas blob jadi kuning; selesai dalam screenshot berikutnya tanpa gerakan teramati.
- Reload: tema oranye kembali (reset state).
- Custom cursor: lingkaran putih mengikuti pointer sepanjang kunjungan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — layar oranye solid + monogram lalu hero gelap | BELUM TERAMATI | tidak tercatat | Layar loading, bukan gerakan terverifikasi |
| 2 | Scroll reveal — heading "Projects." + gambar proyek | Terverifikasi | 0.7s ease-out lalu 0.7s ease-in (cover scaleY) + 0.6s (gambar opacity) | Muncul sebagian dulu (blok oranye menutupi sebagian) lalu penuh saat masuk viewport; nilai dari ScrollMagic |
| 3 | Hover 2× — kursor jadi hijau di atas "MIX IT UP!" | BELUM TERAMATI | tidak tercatat | Hover state (ganti warna kursor), tanpa gerakan teramati |
| 4 | Klik "MIX IT UP!" — ganti tema instan | BELUM TERAMATI | tidak tercatat | Blob oranye→pink pucat, tombol ungu→kuning, huruf di atas blob jadi kuning; selesai instan |
| 5 | Reload — tema oranye kembali | BELUM TERAMATI | tidak tercatat | Reset state, bukan animasi |
| 6 | Custom cursor — lingkaran putih mengikuti pointer | Terverifikasi | 0.3s | Mengikuti pointer sepanjang kunjungan; nilai dari TweenLite follow |

Terverifikasi: 2 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- savian.bio — EKSTERNAL: https://ateliernordtwo.example ("Savian - Luxury inspired by nature") — didokumentasikan saja, TIDAK dibangun.
- Teks verbatim yang terlihat:
  - "saván"
  - "LUXURY INSPIRED BY NATURE"
  - "(1) OVERVIEW" / "(2) OUR STORY" / "(3) LOOKBOOK" / "(4) CONTACT"
- Halaman kedua berupa foto bulu hitam satu layar penuh dengan "saván" krem serif miring di tengah. Form kontaknya tidak diisi.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- H1 tidak terbaca di screenshot; heading hero yang terlihat "GOOD MORNING, I AM Atelier Nord Two" dibangun sebagai teks. Di HTML mentah situs asli tidak ada H1 (shell React; heading hero = h2).
- Sapaan BERUBAH menurut jam (kode JS: getHours <12 → "morning") — "GOOD MORNING" terlihat pukul 04:45–04:47, konsisten. Di build, sapaan dibangun sebagai teks statis sesuai observasi; varian siang/sore ada di kode tetapi tidak teramati.
- Kontradiksi dua arah — warna loader: observasi menyebut layar loading "oranye" solid, sedangkan CSS terukur `.page-loader` berwarna pink pucat (lihat section INSPEKSI TERMINAL pada prompt final). Keduanya dicatat apa adanya; build tidak memakai layar loading.
- Klik "MIX IT UP!" = ganti tema instan (§8A BELUM, tanpa gerakan). Di build, tema oranye default dipakai dan klik tombol mengganti tema sebagai state instan tanpa durasi: blob jadi pink pucat, tombol jadi kuning, huruf di atas blob jadi kuning.
- Kandidat terminal (tidak dipetakan ke §8A): `.page-loader` delay 1.5s + huruf hero 1s (stagger) = kandidat load BELUM; dekorasi tombol .2s ease-out = hover dekorasi, bukan perubahan warna kursor; ganti tema = state React, tanpa transition warna di CSS.
- Foto-foto proyek di build memakai placeholder berlabel "[Foto] ..." — bukan foto asli.
- Akhir paragraf about terpotong di screenshot (lihat §12); teks yang terpotong tidak dilengkapi — dua kalimat about dan satu kutipan testimonial di §7 dikutip sampai huruf terakhir yang terbaca saja.
- Scroll reveal cover (§8A baris 2, Terverifikasi): nilai terukur dua fase — cover scaleY 0.7s ease-out lalu 0.7s ease-in + gambar opacity 0.6s. Di build disederhanakan jadi satu fase tersingkap 0.7s ease-out + opacity gambar 0.6s; penyederhanaan ini diungkap di sini dan di laporan-beda.

## 12. Yang TIDAK direplika / tidak teramati

- Wording H1: tidak terbaca di screenshot — tidak masuk build.
- Akhir paragraf about: terpotong di screenshot — ujung kalimat tidak dilengkapi dan tidak dibangun.
- Ikon sosial footer: tidak terbaca di screenshot — tidak dibangun.
- Halaman kedua savian.bio (eksternal): didokumentasikan saja di §9, TIDAK dibangun.
- Strip cookie kecil di bawah: "This website uses cookies." dengan tombol oranye "I understand" — tidak menutupi halaman, tidak diklik, hanya dicatat di sini, TIDAK dibangun.
- Tidak ada pop-up atau chat widget yang terlihat; tidak ada yang dibangun.
