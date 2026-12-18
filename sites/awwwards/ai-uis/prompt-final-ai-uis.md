Bangun ulang website ai-uis agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — ClearLedger House

- URL: https://clearledgerhouse.example
- Jenis situs: Koleksi UI untuk model AI generatif — satu viewport (index / daftar isi + grid A–Z)
- Tanggal observasi: 27 Nov 2026 (02:43–02:46 +03); homepage dibuka, di-reload sekali, di-scroll, dan kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: ClearLedger House ("aiuis")
- URL: https://clearledgerhouse.example
- Jenis situs: Koleksi UI untuk model AI generatif (WebGL/Astro/WebGPU) — satu viewport, index/daftar isi + grid A–Z
- Tanggal observasi: 27 Nov 2026 (02:43–02:46 +03), viewport desktop 1919×998
- Judul halaman: homepage "aiuis"; kelima path judul browser "Not Found"

## §2. PETA SITUS

Homepage satu viewport + kelima path 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu viewport, tidak bisa di-scroll) |
| Pricing | /pricing | 404 ("Page not found") |
| About | /about | 404 (identik) |
| Blog | /blog | 404 (identik) |
| Contact | /contact | 404 (identik) |
| Careers | /careers | 404 (identik) |

- Tidak ada dialog cookie yang muncul di tampilan mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Abu-abu muda pucat | #EDEDED | Latar seluruh halaman |
| Biru terang | #2244FF | Teks, grafis, wordmark, disc A–Z |
| Putih | #FFFFFF | Huruf di dalam disc biru |

- Hanya dua warna yang terlihat di seluruh situs: latar abu-abu muda pucat dan teks/grafis biru terang; tidak ada warna lain, foto, atau ilustrasi.

## §4. TIPOGRAFI

- Wordmark "aiuis" sangat besar, tiap huruf dalam gaya berbeda: "a" serif outline besar, "i" sempit, "u" solid tebal, "i" kedua miring seperti script, "s" outline.
- Huruf A–Z di grid bervariasi huruf demi huruf antara serif tipis, sans tebal, outline, italic/script dan small-cap.
- Heading section "Preface", "Foundations" dan "UIs" lebih besar dan tebal dari item bernomornya.
- Nama font dan nilai hex persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Satu layar, tidak bisa di-scroll: kolom isi sempit di kiri, grid A–Z besar memenuhi tengah dan kanan, diagram kanan atas, tautan sudut di bawah.
- Tidak ada scrollbar yang terlihat; scroll ke bawah satu halaman dan menekan End tidak mengubah apa pun.
- Tidak ada paragraf hero konvensional, tidak ada tombol hero, tidak ada statistik, tidak ada gambar (0 gambar HTML), dan tidak ada blok footer terpisah.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport): "Index" kiri atas + diagram "a/i/u/s" kanan atas → wordmark "aiuis" → daftar isi kiri → grid A–Z tengah/kanan → "013" kiri bawah + "Portfolio Twitter Instagram" kanan bawah.
Halaman 404 (×5): daftar isi kiri yang sama + wordmark "aiuis" + diagram kanan atas + "013" + "Portfolio Twitter Instagram", dengan hanya bagian tengah yang berubah menjadi heading "Page not found" dan tautan "Back to website".

## §7. PER SECTION

- Header / atas: teks biru kecil di kiri atas berbunyi "Index". Kanan atas adalah diagram garis biru kecil dari huruf "a", "i", "u", "s" yang dihubungkan garis — garis lurus dari "a" ke "i", garis ganda dari "i" ke "u", dan kurva putus-putus yang menghubungkan "a"/"s"/"u".
- Hero / wordmark: heading biru sangat besar "aiuis" di kiri atas, tiap huruf dalam gaya berbeda (lihat §4).
- Daftar isi kiri (navigasi situs, berwarna biru), persis sebagaimana terlihat:
  - "P. Preface"
  - "1. Foreword"
  - "2. Credits and License"
  - "3. Changelog"
  - "F. Foundations"
  - "4. Representing Thinking"
  - "5. Styleguides"
  - "6. Principles"
  - "7. Interactions"
  - "U. UIs"
  - "9. Infinite Article"
  - "10. Generative Moodboard"
  - "11. Sketch Generation"
  - "12. Filters"
  - "13. Type an Analytic"
  - "See All (6)"
  - INKONSISTENSI direplikasi apa adanya: penomoran melompat dari 7 ke 9 — tidak ada item "8." yang ditampilkan — dan hanya lima judul UI yang dicantumkan di bawah "UIs" meskipun tautannya berbunyi "See All (6)".
- Grid A–Z tengah/kanan: huruf A–Z dalam enam kolom (A–F, G–L, M–R, S–X, Y–Z), tiap huruf dalam weight/gaya berbeda. Enam huruf adalah disc biru solid dengan huruf putih dan merupakan tautan: K "Sketch Generation", L "Generative Moodboard", Q "FAQs", S "Infinite Article", V "Type an Analytic", W "Filters" (pasangan disc-ke-judul mengikuti urutan tautan di struktur halaman, bukan dari navigasi yang diklik). Huruf lain A–J, M–P, R, T, U, X, Y, Z adalah teks biru polos, bukan tautan.
- Bawah: kiri bawah menampilkan "013" berwarna biru (struktur halaman memberikannya sebagai "0", "1", "3"); kanan bawah menampilkan "Portfolio Twitter Instagram". Tidak ada teks footer lain, baris copyright, atau detail kontak yang terlihat.
- Halaman 404 (×5): sama seperti homepage, dengan bagian tengah berubah menjadi heading "Page not found" dan tautan "Back to website". Breadcrumb kecil di kiri atas berbeda per tab saat observasi: "Index / Pricing"; "Index / Pricing / About"; "Pricing / About / Blog"; "About / Blog / Contact"; "Blog / Contact / Careers". Breadcrumb ini cocok persis dengan urutan tab dibuka, jadi tampaknya itu jejak kunjungan tiga terakhir yang bergulir, bukan hierarki tetap untuk tiap URL — interpretasi itu TIDAK terverifikasi secara independen. Replika memakai breadcrumb statis "Index / <Path>" dengan catatan ini.
- Harga: TIDAK ADA harga, simbol mata uang, jumlah, paket, atau teks pembayaran di homepage atau di salah satu kelima halaman 404. Satu-satunya angka yang terlihat adalah nomor isi (P., F., U., 1–7, 9–13), "See All (6)" dan "013".

## §8. KOMPONEN & INTERAKSI

- Halaman satu viewport yang tidak bisa di-scroll; scrolling tidak menghasilkan gerakan.
- Tidak ada loader atau teks spinner yang terlihat. Catatan rendering: screenshot yang diambil segera saat load pertama, setelah satu reload, dan setelah menunggu 5 detik menampilkan viewport putih/abu-abu muda kosong; layout biru-di-atas-abu-abu penuh hanya muncul di screenshot berikutnya. Tidak ada loader yang terlihat selama interval itu; penyebab blank awal (keterlambatan loading vs capture) tidak ditetapkan.
- Hover di atas disc biru "K" ("Sketch Generation") tidak menghasilkan perubahan atau label yang terlihat di screenshot.
- Tidak ada video autoplay, tidak ada carousel, dan tidak ada animasi scroll.
- Tidak ada tautan yang diklik, jadi tujuan semua tautan tidak terverifikasi.

## §9. ALUR

- Tidak ada form, search, sign-in, atau alur lain di halaman ini.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader, video autoplay, carousel, animasi scroll, atau gerakan apa pun.
- Tidak ada harga, form, search, sign-in, dialog cookie, atau footer terpisah.
- Tidak ada gambar HTML (0 gambar).
- Tidak ada item "8." di daftar isi (penomoran melompat 7 → 9) dan tidak ada judul UI keenam di bawah "UIs".

## §12. YANG BELUM PASTI

- Penyebab screenshot awal yang kosong (keterlambatan loading vs capture) tidak ditetapkan.
- Mekanisme breadcrumb (jejak kunjungan bergulir vs hierarki tetap) tidak terverifikasi secara independen.
- Pasangan huruf-disc ke judul berasal dari urutan tautan di struktur halaman, bukan dari navigasi yang diklik.
- Tujuan semua tautan (Preface, Foreword, Credits and License, Changelog, Foundations, Representing Thinking, Styleguides, Principles, Interactions, UIs, kelima/keenam judul UI, "See All (6)", tautan disc A–Z, "FAQs", "Back to website", "Portfolio", "Twitter", "Instagram") tidak diperiksa; tidak ada chapter atau halaman eksternal yang dibuka.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader / spinner | Page load | TIDAK ADA loader atau teks spinner yang terlihat saat load pertama maupun reload; viewport awal kosong beberapa detik tanpa loader — penyebab blank tidak ditetapkan (rendering lambat, bukan loader) | tidak tercatat | X |
| 2 | Animasi scroll | Scroll | TIDAK ADA gerakan saat scroll — halaman satu viewport, tidak bisa di-scroll; menekan End tidak mengubah apa pun | tidak tercatat | X |
| 3 | Video autoplay | Page load | TIDAK ADA video autoplay di halaman ini | tidak tercatat | X |
| 4 | Carousel | Page load | TIDAK ADA carousel di halaman ini | tidak tercatat | X |
| 5 | Hover disc biru 'K' (Sketch Generation) | Hover | Hover di atas disc 'K' tidak menghasilkan perubahan atau label yang terlihat di screenshot — terverifikasi tidak ada perubahan | tidak tercatat | V |
| 6 | Hover disc A–Z lain | Hover | Hover disc selain 'K' tidak diuji saat observasi | tidak tercatat | B |
| 7 | Breadcrumb jejak kunjungan bergulir | Navigasi | Breadcrumb berbeda per tab sesuai urutan tab dibuka — mekanisme (jejak bergulir vs hierarki tetap) tidak terverifikasi secara independen | tidak tercatat | B |
| 8 | Blank viewport awal | Page load | Viewport putih/abu-abu muda kosong selama beberapa detik setelah load/reload sebelum layout muncul; penyebab (loading vs capture) tidak ditetapkan | tidak tercatat | B |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 3 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerhouse.example — dicek terminal 27 Nov 2026, homepage 110.191 byte, CSS 1 file, total 39.467 karakter (client-aOb4bqoY.css) + 1 blok <style> inline 33 karakter.
- Font: alte-haas (AlteHaasGroteskBold.woff2) + garara (Garara.woff2) + chivo-mono (ChivoMono-Bold.woff2); fallback -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial.
- Warna token: --color-key #00f (biru, teks/grafis); --color-paper #e9e9ea (latar abu-abu muda pucat); --color-blue-500 oklch(62.3% .214 259.815); --color-blue-100 oklch(93.2% .032 255.585).
- Elemen utama: wordmark "aiuis" (H1 sr-only, tanpa ukuran di CSS); grid A–Z 6 kolom; body overflow:hidden (satu viewport, tidak bisa di-scroll — konsisten dengan observasi).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms | cubic-bezier(.4, 0, .2, 1) | CSS client-aOb4bqoY.css (--default-transition-duration:.15s) |
  | Garis bawah tautan [animate-hover=underline] | 400ms (balik) / 800ms (hover) | cubic-bezier(.19, 1, .22, 1) (--ease-out) | CSS (--duration-back:.4s, --duration-short:.8s) |
  | Input .input-field | 300ms | (all) | CSS |
  | Variabel durasi | .8s short / 1s medium / 1.3s long / .4s back | — | CSS :root |
- Layout & mobile: container .contain max-width var(--max-w); breakpoint min-width 40/48/64/80/96rem; max-width 768px; H1 sr-only tanpa ukuran font di CSS; grid A–Z 6 kolom; prefers-reduced-motion: tidak ada.
- Yang BELUM TERAMATI: TIDAK ADA @keyframes dan TIDAK ADA animation shorthand di seluruh CSS — situs ini praktis statis (konsisten dengan observasi "tidak ada gerakan"); aturan [animate-hover=underline] ada di CSS tetapi atributnya 0 kemunculan di HTML homepage sehingga tidak terpetakan ke baris §8A mana pun; hover disc A–Z (baris 5–6) dirender React/klien — tidak ada durasi hover disc di CSS/HTML mentah; penyebab blank viewport awal (baris 8) tidak ada di code.
