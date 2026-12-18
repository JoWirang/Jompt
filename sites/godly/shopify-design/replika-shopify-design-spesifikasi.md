# Spesifikasi Replika 1:1 — Tidewater Goods Lab Design — https://tidewatergoodslab.example

Gabungan No. 327 (DPS batch 26, Godly). Diobservasi live 27 Nov 2026 (19:22–19:46 Makkah, Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka ("Our design philosophy" — dialog layar penuh, URL tetap). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Tidewater Goods Lab
- URL: https://tidewatergoodslab.example
- Jenis: situs portofolio/showcase tim desain Tidewater Goods Lab, homepage + dialog halaman kedua (bukan URL baru).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih/abu-abu muda; teks dan kartu hitam, dengan aksen terang — hijau, ungu/biru langit, oranye, pink, dan kuning di kartu.
- Huruf sans-serif hitam tebal untuk hero dan sans-serif biasa untuk body dan label kartu.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Kiri atas: tautan logo "Tidewater Goods Lab Design".
- Kanan atas: tautan pil "Open Studio NYC — Dec 2".
- Tidak ada menu navigasi lain; tidak ada footer terpisah.

## 4. Hero

- Heading tebal hitam raksasa: "Make the new normal".
- Subheading kecil: "How we work is changing shape. So is what’s possible."
- Label: "LIVE", "FROM ARTIFACT".

## 5. Isi homepage

- Grid masonry tiga kolom kartu karya berujung membulat (gambar dan video loop pendek), tiap kartu berupa tombol dengan label:
  - "Tidewater Goods Lab Supply", "Tidewater Goods Lab Mobile", "Basket", "Onboarding Graphic", "Renaissance", "Tidewater Goods Lab Racing", "Artifact Identity", "Visual Search", "Tidewater Goods Lab Editions Fall ’26", "Tidewater Goods Lab Admin", "Markets Graph", "Shop Week", "Immersive Search", "Send Money", "Text Strings", "Duo Studio", "Canvas", "Everywhere", "Start Page Hero", "Tinker", "Sidekick", "Shop App Card Stacks", "Card Sorting".
- Section pernyataan (latar abu-abu): "Make commerce better for everyone.", "Every 26 seconds, a merchant makes their first sale on Tidewater Goods Lab. That kind of scale changes the job and how we approach design.", tautan "Our design philosophy".
- Section "Design in public": "Design in public", "Ideas and conversations shaping how we design at Tidewater Goods Lab.", dengan entri:
  - "Open Deep End Club", "Play", "DORIAN BLAKE"
  - "Open Why small details are worth it, even when you can't prove it", "GRACE NOTES", "OCT 2026"
  - "Open Seedline Accelerator", "MARLON SCHWARTZ"
  - "Open Against Nostalgia", "ELIN GOODWIN"
  - "Open Fingerprints are the work", "MAGDA FROST"
  - "Open Maker Fund", "CASE STUDY"
  - "Open Codeshelf", "Technical Walkthrough of Spring 2026 Editions", "ANDERS THELL", "JUN 2026"
  - "Open Assemble Warm Up", "Open NYC Housewarming + Demo Night", "Open Design Apprentice Program", "DAP", "LEARN MORE", "KATRIN BATES"
  - "Open We won a Wavey!", "2026"
  - "Open DESIGN.MD REEL", "APR 2026"
  - "Open Demo Night", "Open design.md"
  - "Open Product Design Studio", "Building Artifact", "APRIL 2026"
  - "Open Sneak Peek", "KAYDEN CATTON", "NOV 2025"
- Section lokasi: "Remote by design.", "Together in", "Toronto, Ontario, Canada", "Ottawa, Ontario, Canada", "New York, New York, USA", "View the studio", "Montreal, Quebec, Canada", "Seattle, Washington, USA", "TIDEWATERDESIGN", "2026".
- Section penutup: "Help shape what comes next", "Join Tidewater Goods Lab Open Roles".

## 6. Footer

- Tidak ada footer terpisah; halaman ditutup section lokasi ("TIDEWATERDESIGN", "2026") dan section penutup ("Help shape what comes next", "Join Tidewater Goods Lab Open Roles").

## 7. Halaman kedua — "Our design philosophy" (dialog, URL tetap https://tidewatergoodslab.example)

- Terbuka sebagai dialog hitam layar penuh (bukan URL baru; URL tetap https://tidewatergoodslab.example), dengan tombol close; ditutup dengan Escape.
- Teks yang terlihat di dalamnya: "Design is how it works." dan "Our goals", "Hire the best people", "Build an environment where the best people can do their best work", "Define the interaction patterns of AI in commerce", "That's it."
- Teks dialog tampak motion-blur/berlapis saat scroll di dalamnya (artefak tampilan saat scroll, bukan konten).

## 8. Animasi

- Scroll: elemen garis/busur diagonal oranye bergerak melintasi halaman seiring posisi scroll berubah — terlihat sebagai busur oranye besar di dekat footer, lalu sebagai garis diagonal oranye curam melintasi section "Make commerce better for everyone." setelah dialog ditutup. Ini grafis terikat scroll — pemicu: scroll; efek: garis/busur oranye berubah posisi/sudut; durasi tidak tercatat (mengikuti posisi scroll bukan berjalan dengan timer; tidak ada nilai CSS untuk elemen ini).
- Marquee pil kanan atas: teks pil tampak terpotong/bergerak ("… NYC · Open Studi…") mengindikasikan marquee, tapi tidak ada gerakan berkelanjutan yang terukur di tangkapan. Durasi dari inspeksi terminal: pill-marquee 48s linear infinite (lihat section INSPEKSI TERMINAL pada prompt.md).
- Load: hero dan kartu muncul; saat load pertama konten visual putih kosong di lingkungan ini, lalu muncul setelah scroll — tidak ada durasi fade/slide yang terukur.
- Hover (kartu Tidewater Goods Lab Supply, di-hover 2×): tidak ada pembesaran, perubahan label, atau gerakan terlihat di screenshot. Video kartu menampilkan "Unable to play media." di lingkungan ini, jadi gerakan hover-to-play video apa pun tidak bisa diverifikasi.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Orange diagonal line/arc moves across the page as scroll position changes (large orange arc near footer, then steep orange diagonal across the "Make commerce better for everyone." section) | Scroll, whole page | Terverifikasi | tidak tercatat |
| 2 | Top-right pill text marquee ("Open Studio NYC — Dec 2", seen clipped/moving as "… NYC · Open Studi…") | Automatic, top-right pill | Terverifikasi | 48s linear infinite |
| 3 | Hero and cards appear on load (first load rendered blank white in this environment, then appeared after scroll) | Load, hero and card grid | BELUM TERAMATI (no fade/slide duration measured) | tidak tercatat |
| 4 | Hover on work card (Tidewater Goods Lab Supply, hovered 2x) | Hover, work card | BELUM TERAMATI (no enlargement, label change, or motion visible; card videos showed "Unable to play media." so hover-to-play could not be verified) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header (logo + pil) → hero → grid masonry kartu karya → section pernyataan abu-abu → "Design in public" → lokasi "Remote by design." → penutup "Help shape what comes next". Klik "Our design philosophy" — dialog hitam layar penuh (tutup dengan Escape/tombol close). Klik kartu karya — tidak ada navigasi yang teramati selama observasi. Klik "View the studio" / "Join Tidewater Goods Lab Open Roles" — tautan, tidak dibuka selama observasi.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Load pertama ter-render sebagai screenshot putih kosong dan banyak video menampilkan "Unable to play media." di lingkungan ini — ini batasan rendering lingkungan, bukan konten situs yang hilang; gambar masonry dan teks baru terlihat setelah scroll. Build memuat konten secara normal (tanpa layar putih palsu) dan kartu video diganti placeholder statis.
- Marquee pil: browser hanya melihat teks terpotong/bergerak, bukan gerakan berkelanjutan yang terukur; durasi 48s berasal dari CSS terminal (pill-marquee), bukan pengukuran visual.
- Garis/busur oranye terikat scroll: tidak ada nilai CSS untuk elemen itu — build mengimplementasikannya sebagai garis oranye yang posisinya mengikuti scroll (aproksimasi visual, durasi tidak tercatat).
- Dialog "Our design philosophy": browser tidak mencatat gerakan saat dialog terbuka — build menampilkannya tanpa gerakan (tampil/sembunyi instan). Nilai buka modal dari CSS terminal (backdrop 0.576s, konten 0.612s) hanya ada di section INSPEKSI TERMINAL, tidak dipakai sebagai durasi §8A.
- Nilai terminal lain (hero-rise 1.9s, kartu slide-in 1.5–2.1s, header-in 0.8s, live-bar 1.6s, livePulse 2s, label fade-in 0.8s, scroll reveal opacity 1.8s / transform 1.2s, hover panah 0.8s) hanya ada di section INSPEKSI TERMINAL — browser tidak melihat fade terukur untuk elemen-elemen itu, jadi tidak ada baris §8A tambahan untuknya.
- Tidak ada cookie banner yang teramati; tidak ada banner yang direplika.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- H1 di HTML mentah adalah "Make the" (class `headline text-1 text-1--hero`); heading lengkap "Make the new normal" terpecah ke beberapa elemen di struktur halaman.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Video kartu menampilkan "Unable to play media." di lingkungan observasi — gerakan hover-to-play video apa pun tidak bisa diverifikasi.
- Teks dialog yang tampak motion-blur/berlapis saat scroll di dalam dialog adalah artefak tampilan, bukan konten terpisah.
