# Spesifikasi Replika 1:1 — Rule & Space House — https://rulespacehouse.example

Gabungan No. 427 (DPS batch 46, SiteInspire). Diobservasi live 28 Nov 2026 (~00:28–00:35 +03). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diklik. Tidak ada cookie banner yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Rule & Space House
- URL: https://rulespacehouse.example
- Jenis: situs brand strategy and design studio, satu homepage + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hero biru royal solid; section statement, case-study, testimonial, dan process berlatar hitam; CTA akhir biru royal.
- Teks putih dan krem pucat; headline sangat besar dalam huruf sans-serif membulat, lembut, dan tebal; label kecil huruf kapital sans-serif dan tombol pil.
- Bentuk dekoratif berwarna di tepi hero (bentuk putih/krem kanan atas, bentuk gelap kiri bawah, bentuk biru kecil di kanan).
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Kiri atas: wordmark kecil "Rule & Space House".
- Tautan atas (huruf kapital putih kecil): "CASE STUDIES", "ABOUT", "BLOG", "GET IN TOUCH" (yang terakhir berupa pil putih).
- Tidak ada menu, search, atau tombol lain yang terlihat.

## 4. Hero

- Latar biru royal solid.
- Tengah, huruf putih sans-serif membulat sangat besar: "Be opinionated".
- Di bawahnya, teks putih lebih kecil: "We help companies find their edge and say it loud."
- Lalu: "Rule & Space House is a brand strategy and design studio for people who think different. We’re not for everyone. We’re for the ones who mean it."
- Dua tombol: pil putih "GET IN TOUCH" dan pil outline transparan "VIEW CASE STUDIES".
- Bentuk dekoratif di tepi (bentuk putih/krem kanan atas, bentuk gelap kiri bawah, bentuk biru kecil di kanan) — tidak ada gerakan kontinu yang teramati.

## 5. Isi homepage

- (1) Hero biru seperti di atas.
- (2) Strip logo "TRUSTED BY FOUNDERS AT" — logo yang terlihat: "ens", "Wischoff Ventures", "Rho", "Paradigm" [logo lain masih loading/kosong di screenshot dan tidak disebutkan namanya].
- (3) Statement scroll besar: "We help you say the thing your customer is already thinking, just out loud. — Elan Miller, Founder" (dengan portrait lingkaran kecil).
- (4) "What we do" — layanan bernomor.
- (5) Grid case study.
- (6) Testimonial.
- (7) Langkah process.
- (8) Kartu "FAQ’s".
- (9) CTA akhir "Be opinionated." dengan detail kontak.
- Layanan "What we do", berurutan: "01" / "Brand Strategy" — "Name it before anyone else does."; "02" / "Brand Identity" — "A look they won’t forget."; "03" / "Web Design" — "A site that sells while you sleep."; "04" / "Pitch Decks" — "Every slide argues for you."; "05" / "Messaging" — "Say it like you mean it."; "06" / "Brand Systems" — "Built to scale."; "07" / "Naming" — "Own the word, own the category."; "08" / "Launch" — "Ship it. Loudly."
- Case study (judul yang terlihat): "Nayms"; "Rho"; "Paradigm"; "Afore"; "Lendflow"; "Wischoff Ventures" [ubin case-study lain berwarna putih/kosong dengan gambar masih pending di screenshot dan tidak dikutip].
- Tombol: "READ THE CASE STUDY", "READ ALL CASE STUDIES".
- Testimonial yang terlihat: "Elan has a unique ability to capture the spirit of a company and turn it into a brand that moves people." — "Sara, CEO at Nayms".
- Process: "01. Discover", "02. Strategize", "03. Build", "04. Launch", dengan label "Brand Strategy", "Messaging", "Website", "Identity", "Launch".
- Pertanyaan FAQ yang terlihat: "What’s the difference between strategy and design?", "What does a brand strategy include?", "How long does a project take?", "How much does a project cost?". Jawaban FAQ tidak terlihat di screenshot dan tidak dikutip.
- CTA akhir: "Be opinionated."; tombol "GET IN TOUCH" dan "BOOK A CALL".

## 6. Footer

- "Be opinionated."; "Rule & Space House is a brand strategy and design studio for people who think different."; "Let’s build a brand people can’t ignore."; "Email", "LinkedIn", "X", "Substack", "RSS".
- Tidak ada alamat atau baris copyright yang terlihat di screenshot footer yang diambil.

## 7. Halaman kedua — About (https://rulespacehouse.example)

- Latar hitam. Atas: logo kecil di tengah.
- Hero: "The best story wins" (hanya itu yang terlihat mula-mula; badan halaman berada di bawah lipatan).
- Tampilan setelah di-scroll: "Our mission is to turn great companies into brands people love. The kind that grow through word of mouth."
- Tombol: "GET IN TOUCH".
- Label section di bawah screenshot itu: "OUR SUPERPOWERS".

## 8. Animasi

- Scroll-linked word brightening: di section statement, kata-kata berubah dari abu-abu redup ke putih terang kata demi kata saat halaman di-scroll ke bawah, dan berbalik saat di-scroll ke atas. Trigger: posisi scroll. Efek: pencerahan warna/opacity per kata. Durasi: terikat scroll, bukan waktu tetap — nilai terukur dari inline GSAP: stagger tiap huruf 0.02s, scrub 1.2, ease "none".
- Logo strip stagger: logo muncul progresif/fade-in saat section itu masuk viewport. Trigger: scroll ke dalam tampilan. Durasi: tidak tercatat.
- Bentuk dekoratif hero: tidak ada gerakan kontinu yang teramati antar screenshot; tidak ada rotasi atau gerakan yang diklaim.
- Hover: hover tidak dites dua kali secara terukur di situs ini; tidak ada durasi hover yang diklaim.
- Kartu FAQ dan tombol tidak menunjukkan gerakan di screenshot.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll word-brightening: kata berubah dari abu-abu redup ke putih terang kata demi kata saat scroll, berbalik saat scroll ke atas | Scroll, section statement homepage | Terverifikasi | stagger 0.02s/huruf, scrub 1.2, ease "none" (scroll-linked, bukan ms tetap) |
| 2 | Logo strip stagger fade-in: logo muncul progresif saat section masuk viewport | Scroll ke dalam tampilan, strip "TRUSTED BY FOUNDERS AT" | Terverifikasi | tidak tercatat |
| 3 | Bentuk dekoratif hero | Hero homepage | BELUM (tidak ada gerakan kontinu teramati) | tidak tercatat |
| 4 | Hover | Homepage | BELUM (tidak dites 2×) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: hero ("GET IN TOUCH" / "VIEW CASE STUDIES") — strip logo "TRUSTED BY FOUNDERS AT" — statement scroll ("We help you say the thing your customer is already thinking, just out loud. — Elan Miller, Founder") — "What we do" (layanan 01–08) — grid case study ("READ THE CASE STUDY", "READ ALL CASE STUDIES") — testimonial — process (01–04) — kartu "FAQ’s" — CTA akhir "Be opinionated." ("GET IN TOUCH", "BOOK A CALL") — footer. "ABOUT" membuka halaman About.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Logo lain di strip "TRUSTED BY FOUNDERS AT" masih loading/kosong di screenshot dan tidak disebutkan namanya — jangan dikarang.
- Ubin case-study lain berwarna putih/kosong dengan gambar masih pending di screenshot — tidak dikutip; gambar ubin diganti blok placeholder berlabel.
- Jawaban FAQ tidak terlihat di screenshot — kartu FAQ hanya menampilkan pertanyaan.
- Pemasangan label process ("Brand Strategy", "Messaging", "Website", "Identity", "Launch") ke tiap langkah (01–04) tidak terekam di laporan — build menampilkan langkah dan label sebagai dua daftar terpisah, jangan dipasangkan paksa.
- Bentuk dekoratif hero diganti bentuk CSS statis (tanpa aset eksternal, tanpa gambar).
- Tidak ada harga yang terlihat; FAQ menanyakan "How much does a project cost?" tapi tidak ada harga yang ditampilkan di screenshot.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Atribusi "Elan Miller, Founder" pada statement terlihat di data halaman; di screenshot statement itu sendiri dan atribusinya terlihat.
- "BOOK A CALL" terlihat di area CTA akhir di data halaman; di screenshot CTA akhir menampilkan "GET IN TOUCH" dan "BOOK A CALL" — keduanya terlihat.
- Paragraf founding/mission di atas statement halaman About tidak sepenuhnya terlihat di screenshot dan tidak dikutip.
- Beberapa gambar case-study dan logo berwarna putih/kosong dan dilaporkan masih loading di screenshot yang diambil — dicatat sebagai observasi loading pada saat kunjungan.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
