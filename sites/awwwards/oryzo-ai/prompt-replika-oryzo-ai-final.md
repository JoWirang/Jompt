# Prompt Replika 1:1 — LatticeCore

- **URL:** https://latticecore.example
- **JENIS SITUS:** Landing produk fiksi (tatakan gabus "AI-designed") / satu halaman panjang scroll-jacked dengan anchor nav (homepage + seksi Product/Reviews di halaman yang sama)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-28-awwwards (laporan-inspeksi-batch-28.md) + spesifikasi di bawah (verbatim)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## RINGKASAN AUDIT / OBSERVASI

- Landing produk fiksi: tatakan gabus "LatticeCore" yang diklaim "AI-designed", satu halaman panjang scroll-jacked dengan intro load close-up cakram gabus (~8 detik, lalu zoom-out ke hero), tatakan berputar 3D saat scroll, filmstrip bergerak di seksi wearable, pil thank-you berputar di kartu power-draw, dan prompt "SCROLL TO CONTINUE" yang tetap pinned.
- KONTRADIKSI dicatat kedua sisinya: situs menampilkan LatticeCore sebagai "a state-of-the-art model", "the best model out there", "AN OPEN-WEIGHT MODEL" dan "Powered by AI*", sementara footnote bilang "*No, it isn't. But it's nice to have it on a slide." dan footer bilang produk tidak ada dan tidak dijual; klaim "37.9% More Circular" berdampingan dengan "Perfectly Round, Seriously"; rating keseluruhan "[ 4.9/5 ]" dengan "CUSTOM REVIEWS [ 364 ]" berdampingan dengan rating individual 5/5, 5/5, 5/5, 5/5 dan 4.5/5.
- Seksi Product berasal dari text layer halaman (tidak tercapai sebagai pemberhentian visual yang berbeda saat scroll; nama warnanya tidak terbaca) — dicatat di spek §12, bukan konten tampil yang terverifikasi.
- Tidak ada harga di mana pun di situs; tidak ada banner cookie; tidak ada login yang diminta.
- Yang terpotong di ekstraksi tidak dilengkapi: akhir kartu "100% PLANT-BASED" ("bull…"), akhir kutipan GOL D. ROGER ("togethe"), akhir baris kartu power-draw ("guilt f…"), akhir disclaimer footer ("NO PRODUCTS ARE FOR"), dan kalimat penuh baris Product ("…is the best model out there. Trust me bro.", "…present LatticeCore").

## SPESIFIKASI LENGKAP (verbatim dari replika-oryzo-ai-spesifikasi.md)

# Spesifikasi Replika 1:1 — LatticeCore

- **URL:** https://latticecore.example
- **JENIS SITUS:** Landing produk fiksi (tatakan gabus "AI-designed") / satu halaman panjang scroll-jacked dengan anchor nav (homepage + seksi Product/Reviews di halaman yang sama)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-28-awwwards (laporan-inspeksi-batch-28.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: LatticeCore
- URL: https://latticecore.example
- Judul tab: "LatticeCore"
- Jenis situs: Landing produk fiksi (tatakan gabus), satu halaman panjang scroll-jacked
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- SATU HALAMAN. Seluruh situs adalah satu halaman panjang scroll-jacked; link nav adalah anchor di halaman yang sama (URL tetap https://latticecore.example).
- Seksi Product (dari nav) melompat ke area reviews — itulah "halaman kedua" yang dibuka saat observasi.
- Halaman lain yang terdaftar di navigasi tapi efek kliknya BELUM TERAMATI: "INTRO", "FEATURES", "CONTACT" (anchor di halaman yang sama; tidak diklik saat observasi).
- Halaman di balik login: tidak ada login yang dibutuhkan untuk melihat situs; tidak ada halaman di balik login yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar halaman krem/beige hangat.
- Panel dan teks hijau zaitun/gelap.
- Heading hitam.
- Marka dimensi oranye dan aksen oranye.
- Frame bertepi pelangi di kartu AI ("Powered by AI*").
- Seksi reviews cokelat gelap dengan tatakan pucat di tengah.
- Tatakan gabus: gabus cokelat muda di atas cutting mat hijau, meja kayu.
- Intro load: latar hijau zaitun dengan cakram gabus polos, lingkaran ukur putus-putus, dan bar dimensi oranye.

## 4. TIPOGRAFI

(described, no font names published)

- Heading sangat besar, tebal, kapital condensed.
- Body gaya polos kecil yang mudah dibaca.
- Label kapital kecil berjarak.
- Formula termodinamika ditampilkan sebagai teks rumus.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Load 1 dan load 2 (reload): keduanya dibuka close-up cakram gabus polos dengan lingkaran ukur putus-putus dan bar dimensi oranye, di atas latar hijau zaitun, tanpa teks yang terlihat; setelah sekitar 8 detik tampilan settle ke hero. Identik di kedua load.
- Header/nav (sticky, di semua tampilan): kiri atas wordmark hitam "LatticeCore"; kanan atas "INTRO", "FEATURES", "PRODUCT", "CONTACT" (item aktif digarisbawahi garis putus-putus). Tab vertikal di tepi kanan bertuliskan "LatticeCore MODEL".
- Hero: kiri bawah "SCROLL TO CONTINUE" dengan panah melingkar (tetap pinned saat adegan berganti); kanan bawah thumbnail video kecil berlabel "LatticeCore PLAY" menampilkan pria di luar ruangan.
- Scroll-nya pinned/scroll-jacked: tiap langkah scroll hanya memajukan cerita sedikit dan halaman butuh banyak langkah scroll untuk berpindah dari hero ke area footer.
- Seksi reviews cokelat gelap; footer/contact di bawahnya.
- Tidak ada banner cookie yang terlihat.
- Tidak ada harga di mana pun di situs — produk ini fiksi dan tidak dijual (lihat footer).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://latticecore.example — satu halaman panjang)
1. Intro load (close-up cakram gabus + lingkaran ukur putus-putus + bar dimensi oranye di atas hijau zaitun, tanpa teks; ~8 detik, lalu zoom-out ke hero)
2. Header (wordmark "LatticeCore" + "INTRO" / "FEATURES" / "PRODUCT" / "CONTACT" + tab vertikal "LatticeCore MODEL")
3. Hero: "MADE FOR MUGS. BUILT FOR TABLES." + "LatticeCore" + body + "DESIGNED BY LUSION, THE AWARD-WINNING DESIGN STUDIO." + "The world's most unnecessarily sophisticated cork coaster." + "SCROLL TO CONTINUE" (kiri bawah) + thumbnail "LatticeCore PLAY" (kanan bawah)
4. "INTRO — LatticeCore ISN'T JUST A COASTER." (cakram gabus besar di tengah + "IT'S A 3D MODEL. NOT A COASTER." + cetakan kecil)
5. Seksi cakram berputar edge-on (baris yang sama dengan seksi Intro)
6. "FEATURES" — "Powered by AI*" (frame bertepi pelangi, tangan memegang tatakan)
7. "Unnecessarily sophisticated"
8. "Invisible by design"
9. "So portable, it's wearable" (filmstrip gambar bergerak horizontal)
10. Spread gaya majalah ("ISSUE NO. 00124", "AI SLOP IDEAS FOR THIS WINTER", "We Are So Cooked!", "LatticeCore IS TAKING EVERYONE'S JOBS... AND REPLACING THEM WITH AI!", "LatticeCore AN OPEN-WEIGHT MODEL DESIGNED TO BE LIGHTWEIGHT AND EASY TO CARRY.")
11. "THERMODYNAMIC STABILITY — HANDLES EXTREMES WITH EASE" (formula TDM + setting CREATIVE / BALANCED / DETERMINISTIC)
12. "Now 37.9% More Circular — Perfectly Round, Seriously — RoPE: Roundness Optimization & Perimeter Engineering"
13. Kartu spek "FEATURES" (4 kartu: "100% PLANT-BASED — VEGAN-FRIENDLY", "AVERAGE AGE OF FIRST HARVEST", "HARVESTING INTERVAL", "POWER DRAW WHILE IN USE")
14. Seksi Product — "CHOOSE YOU OWN" + "PICK YOUR COLOR" (dari text layer halaman; tidak tercapai sebagai pemberhentian visual yang berbeda saat scroll; nama warnanya tidak terbaca)
15. Reviews — "People all around the world love LatticeCore" (5 review, dicapai via link nav "Product")
16. Footer/contact — "WE CAUGHT YOUR ATTENTION WITH A NON-EXISTENT PRODUCT. IF WE CAN SELL A COASTER, IMAGINE WHAT WE CAN DO FOR YOUR BRAND." + link + newsletter + disclaimer fiksi (terpotong di akhir)

## 7. PER SECTION

### 7.1 Intro load

- Tampilan dibuka close-up cakram gabus polos dengan lingkaran ukur putus-putus dan bar dimensi oranye, di atas latar hijau zaitun, tanpa teks yang terlihat.
- Setelah sekitar 8 detik tampilan settle ke hero (zoom-out ke hero penuh).
- Load 2 (reload): identik.

### 7.2 Header / navigasi

- Kiri atas: wordmark hitam "LatticeCore".
- Kanan atas: "INTRO", "FEATURES", "PRODUCT", "CONTACT" (item aktif digarisbawahi garis putus-putus).
- Tab vertikal di tepi kanan: "LatticeCore MODEL".
- Efek klik "INTRO" / "FEATURES" / "CONTACT": BELUM TERAMATI (tidak diklik saat observasi).
- Klik "PRODUCT" di nav melompat ke area reviews (teramati — lihat §7.11).

### 7.3 Hero

- Baris kecil: "MADE FOR MUGS. BUILT FOR TABLES."
- Heading raksasa: "LatticeCore".
- Body: "Designed to lift, insulate, and grip in all the right ways. LatticeCore makes the simplest moment feel considered."
- Kotak kecil: "DESIGNED BY LUSION, THE AWARD-WINNING DESIGN STUDIO."
- Di bawah: "The world's most unnecessarily sophisticated cork coaster."
- Kiri bawah: "SCROLL TO CONTINUE" dengan panah melingkar (tetap pinned saat adegan berganti).
- Kanan bawah: thumbnail video kecil berlabel "LatticeCore PLAY" menampilkan pria di luar ruangan (efek kliknya BELUM TERAMATI).
- Gambar hero: foto top-down tatakan gabus di atas cutting mat hijau di meja kayu, dengan stylus dan craft knife di sampingnya.

### 7.4 INTRO — LatticeCore ISN'T JUST A COASTER.

- Heading: "INTRO — LatticeCore ISN'T JUST A COASTER."
- Cakram gabus besar di tengah.
- Baris: "IT'S A 3D MODEL. NOT A COASTER."
- Cetakan kecil: "THE WORLD'S FIRST AI-DESIGNED COASTER. OR IS IT THE WORLD'S FIRST COASTER-DESIGNED AI? WE DON'T KNOW EITHER."

### 7.5 Seksi cakram berputar edge-on

- Cakram berputar edge-on.
- Baris yang sama: "THE WORLD'S FIRST AI-DESIGNED COASTER. OR IS IT THE WORLD'S FIRST COASTER-DESIGNED AI? WE DON'T KNOW EITHER."

### 7.6 FEATURES — Powered by AI*

- Label seksi: "FEATURES".
- Heading: "Powered by AI*".
- Body: "LatticeCore is a state-of-the-art model that learns from millions of tables to determine the best place to rest your mug. *No, it isn't. But it's nice to have it on a slide."
- Tangan memegang tatakan di dalam frame bertepi pelangi.

### 7.7 Unnecessarily sophisticated

- Heading: "Unnecessarily sophisticated".
- Body: "Every curve, every edge, every pixel of LatticeCore was refined to perfection. No one asked for it, but we made it anyway."

### 7.8 Invisible by design

- Heading: "Invisible by design".
- Body: "Noticed, but never in the way. LatticeCore blends into your space, staying silent until you need it — then it just works."

### 7.9 So portable, it's wearable

- Heading: "So portable, it's wearable".
- Body: "Hang it, clip it, wear it. LatticeCore follows you everywhere, so your mug always has a home."
- Catatan: di satu viewport heading terpotong di tepi kanan dan hanya "it's wea" yang terbaca; heading penuh terkonfirmasi di tampilan berikutnya.
- Filmstrip gambar bergerak horizontal melintasi seksi ini.

### 7.10 Spread gaya majalah

- "ISSUE NO. 00124"
- "AI SLOP IDEAS FOR THIS WINTER"
- "We Are So Cooked!"
- "LatticeCore IS TAKING EVERYONE'S JOBS... AND REPLACING THEM WITH AI!"
- "LatticeCore AN OPEN-WEIGHT MODEL DESIGNED TO BE LIGHTWEIGHT AND EASY TO CARRY."

### 7.11 THERMODYNAMIC STABILITY

- Heading: "THERMODYNAMIC STABILITY — HANDLES EXTREMES WITH EASE".
- Body: "From piping-hot mugs to ice-cold drinks - LatticeCore stays perfectly stable. Your coffee table already tapped out three sips ago."
- "THERMAL DIFFUSION MODEL (TDM) — A visualization, not a warranty"
- Formula: "p_i(T) = e^(z_i / T) / Σ_j e^(z_j / T)"
- Setting: "CREATIVE T = 10, BALANCED T = 1, DETERMINISTIC T = 0.1"

### 7.12 Now 37.9% More Circular

- Heading: "Now 37.9% More Circular — Perfectly Round, Seriously"
- Sub-heading: "RoPE: Roundness Optimization & Perimeter Engineering"
- Body: "We spent weeks on a metric that matters to no one — except us. LatticeCore's roundness isn't an accident; it's engineering. If it were any more circular, it would simply roll away."

### 7.13 Kartu spek FEATURES (4 kartu)

- Kartu 1 — "100% PLANT-BASED — VEGAN-FRIENDLY — Pure cork sourced sustainably. Completely vegan - no cows were harmed, but it might be full of "bull…" [terpotong di sini — ekstraksi terpotong, kalimat tidak dilengkapi].
- Kartu 2 — "AVERAGE AGE OF FIRST HARVEST — Cork oaks are typically first harvested at around 25 years, once the bark is thick enough to remove safely." (dengan angka raksasa "25" di belakang teks).
- Kartu 3 — "HARVESTING INTERVAL — After each harvest, the bark takes about 9 years to regrow, making cork a renewable material." (dengan gambar log pohon gabus).
- Kartu 4 — "POWER DRAW WHILE IN USE — No compute. No tokens. So you can say “please” and “thank you” as much as you want, guilt free." (dengan cincin pil gelap berputar bertuliskan "MERCI", "GRAZIE", "多謝", "SALAMAT PO", "ДЯКУЮ", "GRACIAS" — di satu tampilan baris terakhir kartu ini pudar/terpotong di tepi kartu dan hanya "guilt f…" yang terbaca).

### 7.14 Seksi Product

- Seksi ini berasal dari text layer halaman; tidak tercapai sebagai pemberhentian visual yang berbeda saat scroll, dan nama warnanya tidak terbaca.
- Heading: "CHOOSE YOU OWN" (seperti ditampilkan — "YOU", bukan "YOUR").
- Heading: "PICK YOUR COLOR".
- Teks diawali: "THE PERFECT COASTER, THE WAY YOU WANT IT…"
- "DESIGNED TO BE STARDOUT" (seperti ditampilkan — "STARDOUT").
- Baris: "…is the best model out there. Trust me bro." dan "…present LatticeCore" (ekstraksi memotong baris-baris ini; kalimat penuh tidak terbaca di tampilan).
- Tidak ada harga yang ditampilkan di mana pun di situs — produk ini fiksi dan tidak dijual (lihat footer).
- Warna-warna yang bisa dipilih: TIDAK TERBACA (nama warnanya tidak terbaca di tampilan) — tidak dikarang.

### 7.15 Reviews

- Dicapai via link nav "Product".
- Heading: "People all around the world love LatticeCore".
- Sub-heading: "Do not take our word for it, see what people say after living with LatticeCore."
- Label: "RATING & REVIEWS", "CUSTOM REVIEWS [ 364 ]", "[ 4.9/5 ]", "LatticeCore IN USE".
- Review 1 — "[ 5/5 ] — "This is the best coaster that I've ever used. I can't go to the spacewithout it" — EDAN K. — NASA ASTRONAUT WANNABE" (catatan: "spacewithout", seperti ditampilkan, tanpa spasi).
- Review 2 — "[ 4.5/5 ] — "My coaster? If you want it, I'll let you have it. Look for it! I left everything I gathered togethe…" — GOL D. ROGER — OLD-SCHOOL PIRATE" (ekstraksi memotong kutipan di "togethe"; kalimat tidak dilengkapi).
- Review 3 — "[ 5/5 ] — "We are so cooked. Hollywood is not ready for a coaster this cinematic." — JAMIE R. — AI INFLUENCER, EX-WEB3 INFLUENCER".
- Review 4 — "[ 5/5 ] — "I tried the wearable mode. I achieved… attention." — JULES M. — MINIMALIST".
- Review 5 — "[ 5/5 ] — "My table hasn't been this protected since I stopped trusting gravity." — PRIYA K. — FLAT EARTH BELIEVER".

### 7.16 Footer / contact

- Heading: "WE CAUGHT YOUR ATTENTION WITH A NON-EXISTENT PRODUCT. IF WE CAN SELL A COASTER, IMAGINE WHAT WE CAN DO FOR YOUR BRAND."
- Link: "lusion.co", "BUILT BY LUSION WITH LOVE".
- "SHARE WITH FRIENDS IF YOU LIKE IT" dengan tombol "Copy URL".
- "SUBSCRIBE TO LUSION'S NEWSLETTER:" (kotak email dan tombol "Subscribe to newsletter" — tidak ada yang dimasukkan).
- "NEW BUSINESS: hello@latticecore.example"
- "GENERAL ENQUIRES:" (seperti ditampilkan — "ENQUIRES", bukan "ENQUIRIES") "hello@latticecore.example"
- Link: "X", "Instagram", "Linkedin", "Terms & Conditions", "Privacy Policy".
- Disclaimer, seperti diekstrak (terpotong di akhir): "THIS ENTIRE SITE IS A FICTIONAL CREATIVE PROJECT BY LUSION. LatticeCore DOESN'T EXIST. NO PRODUCTS ARE FOR" — kata-kata terakhir tidak terbaca di tampilan dan tidak dilengkapi.

## 8. KOMPONEN & INTERAKSI

- Intro load: close-up cakram gabus + lingkaran ukur putus-putus + bar dimensi oranye, lalu zoom-out ke hero penuh.
- Scroll-jacked: tiap langkah scroll hanya memajukan cerita sedikit; tatakan berputar 3D dari top-down ke edge-on dan kembali; teks hero dan teks seksi slide masuk; filmstrip gambar bergerak horizontal melintasi seksi wearable; pil thank-you berputar melingkar di kartu power-draw; prompt "SCROLL TO CONTINUE" tetap pinned saat adegan berganti.
- Klik "PRODUCT" di nav melompat ke area reviews.
- Klik "INTRO" / "FEATURES" / "CONTACT", "LatticeCore PLAY", "LatticeCore MODEL", "Copy URL", "Subscribe to newsletter", dan link footer: efek kliknya BELUM TERAMATI (tidak diklik saat observasi).
- Tidak ada harga, tidak ada form yang diisi, tidak ada banner cookie.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Intro load: close-up cakram gabus dengan lingkaran ukur putus-putus dan bar dimensi oranye, lalu zoom-out ke hero penuh | Load — homepage | Terverifikasi | tidak tercatat |
| 2 | Reload identik (intro load yang sama, lalu hero yang sama) | Reload — homepage | Terverifikasi | tidak tercatat |
| 3 | Tatakan berputar 3D dari top-down ke edge-on dan kembali | Scroll — homepage | Terverifikasi | tidak tercatat |
| 4 | Teks hero dan teks seksi slide masuk | Scroll — homepage | Terverifikasi | tidak tercatat |
| 5 | Filmstrip gambar bergerak horizontal melintasi seksi wearable | Scroll — "So portable, it's wearable" | Terverifikasi | tidak tercatat |
| 6 | Pil thank-you ("MERCI", "GRAZIE", "多謝", "SALAMAT PO", "ДЯКУЮ", "GRACIAS") berputar melingkar | Load — kartu "POWER DRAW WHILE IN USE" | Terverifikasi | tidak tercatat |
| 7 | Prompt "SCROLL TO CONTINUE" tetap pinned saat adegan berganti | Scroll — homepage | Terverifikasi | tidak tercatat |
| 8 | Klik "PRODUCT" di nav melompat ke area reviews | Klik — header | Terverifikasi | tidak tercatat |
| 9 | Klik "INTRO" / "FEATURES" / "CONTACT" di nav | Klik — header | BELUM TERAMATI | tidak tercatat |
| 10 | Klik thumbnail "LatticeCore PLAY" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 11 | Klik tab vertikal "LatticeCore MODEL" | Klik — tepi kanan | BELUM TERAMATI | tidak tercatat |
| 12 | Klik "Copy URL" ("SHARE WITH FRIENDS IF YOU LIKE IT") | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 13 | Klik "Subscribe to newsletter" / isi kotak email newsletter | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 14 | Klik link footer ("lusion.co", "X", "Instagram", "Linkedin", "Terms & Conditions", "Privacy Policy") | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 15 | Interaksi pemilih warna ("PICK YOUR COLOR" — nama warnanya tidak terbaca) | Klik — seksi Product | BELUM TERAMATI | tidak tercatat |
| 16 | Durasi animasi apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 8 gerakan. Belum teramati: 8 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://latticecore.example) → intro load (close-up cakram gabus + lingkaran ukur putus-putus + bar dimensi oranye di atas hijau zaitun, tanpa teks) → zoom-out ke hero ("MADE FOR MUGS. BUILT FOR TABLES." + "LatticeCore" + body + "DESIGNED BY LUSION, THE AWARD-WINNING DESIGN STUDIO." + "The world's most unnecessarily sophisticated cork coaster." + "SCROLL TO CONTINUE" + thumbnail "LatticeCore PLAY") → scroll → "INTRO — LatticeCore ISN'T JUST A COASTER." (cakram besar + "IT'S A 3D MODEL. NOT A COASTER.") → cakram berputar edge-on → "FEATURES" — "Powered by AI*" → "Unnecessarily sophisticated" → "Invisible by design" → "So portable, it's wearable" (filmstrip bergerak) → spread majalah ("ISSUE NO. 00124" … "LatticeCore AN OPEN-WEIGHT MODEL DESIGNED TO BE LIGHTWEIGHT AND EASY TO CARRY.") → "THERMODYNAMIC STABILITY" (formula TDM + setting) → "Now 37.9% More Circular" (RoPE) → 4 kartu spek FEATURES → seksi Product ("CHOOSE YOU OWN" + "PICK YOUR COLOR") → Reviews ("People all around the world love LatticeCore", 5 review) → footer ("WE CAUGHT YOUR ATTENTION WITH A NON-EXISTENT PRODUCT…" + newsletter + disclaimer fiksi).
2. Klik "PRODUCT" di nav → melompat ke area reviews (URL tetap https://latticecore.example).
- Tidak ada form yang diisi, tidak ada keranjang, tidak ada checkout di situs ini.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada harga di mana pun di situs ini (produk fiksi, tidak dijual).
- Tidak ada banner cookie.
- Tidak ada form yang diisi, keranjang, atau checkout.
- Tidak ada isi halaman di balik login (tidak ada login yang dibutuhkan).
- Tidak ada nama warna yang terbaca di seksi Product ("PICK YOUR COLOR") — tidak dikarang.

## 12. YANG BELUM PASTI

- Kalimat penuh baris Product "…is the best model out there. Trust me bro." dan "…present LatticeCore": BELUM TERAMATI (ekstraksi memotong baris-baris ini).
- Akhir kutipan kartu "100% PLANT-BASED — VEGAN-FRIENDLY" ("…but it might be full of "bull…"): BELUM TERAMATI (ekstraksi terpotong).
- Akhir kutipan review GOL D. ROGER ("…I left everything I gathered togethe…"): BELUM TERAMATI (ekstraksi terpotong).
- Akhir baris terakhir kartu "POWER DRAW WHILE IN USE" ("…guilt f…"): BELUM TERAMATI (pudar/terpotong di tepi kartu).
- Akhir disclaimer footer ("THIS ENTIRE SITE IS A FICTIONAL CREATIVE PROJECT BY LUSION. LatticeCore DOESN'T EXIST. NO PRODUCTS ARE FOR"): BELUM TERAMATI (kata-kata terakhir tidak terbaca).
- Efek klik "INTRO" / "FEATURES" / "CONTACT", "LatticeCore PLAY", "LatticeCore MODEL", "Copy URL", "Subscribe to newsletter", link footer, dan pemilih warna "PICK YOUR COLOR": BELUM TERAMATI.
- Tablet dan mobile: not verified.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://latticecore.example — dicek terminal 27 Nov 2026, homepage 71.633 byte (HTTP 200),
CSS 1 file, total 69.220 karakter.
- css_1: https://latticecore.example — 200, 69.220 byte

Font: Literata (2×), DM Mono (1× + 1× "DM Mono,monospace"); token --display-font,
--body-font; token "halyard-text-variable". Tidak ada file *_Variable*.woff2 di HTML mentah.

Warna token: #ffedd7, #100904, #6c5f51, #445231, #5d6c49, #f6e0c6, #dc5000, #382416;
hex lain #fff (2×), #000 (2×), #e07010 (2×), #ff6b6b (2×), #ffa000, #bbac97, #4b5c3d.

Elemen utama / inline style: tidak ada inline style transition di homepage; tidak ada class
`transition` di HTML. Tidak ada <h1> di HTML mentah.

Durasi & easing:
| Nilai | Sumber |
| --- | --- |
| Animasi shorthand 1s (3×) | CSS — pasangan keyframe spesifik tidak terpetakan dari shorthand |
| Keyframes: bikini-btn-pulse-animation, grip-instruction-wheel-dash, hero-card-dot-blink, newsletter-btn-loading | CSS |
| Easing: linear 8×, ease 17×; cubic-bezier .3,0,.66,-.3 (1×) | CSS |

Layout & mobile: tidak ada max-w-[...] / grid-cols di HTML mentah; breakpoint min-width 768
(3× — hanya satu breakpoint, HP/tablet tidak terpisah jelas). Radius var(--r) (7×), 50% (4×),
3em (3×), 100% (2×), 2em, 1.75em. Font-size var(--default) (3×), --btn (3×),
calc(var(--px)*220) (3×), --h3/--body2/--body3 (2×), --h1/--h2/--h4/--h5/--body1 (1×).
prefers-reduced-motion: 0.

Yang BELUM TERAMATI: semua durasi §8A tetap "tidak tercatat" — 1s (3×) tidak terpetakan ke
keyframe spesifik; keempat keyframe bernama (pulse tombol, dash roda instruksi, blink dot kartu
hero, loading tombol newsletter) tidak punya baris §8A yang jelas miliknya.
