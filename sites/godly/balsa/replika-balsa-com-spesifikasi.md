# Spesifikasi Replika 1:1 — Clearway Nine (clearwaynine.example)

- Nomor gabungan: 379 (DPS-500 #179)
- Sumber: Godly
- Jenis: Situs pemasaran produk perangkat lunak (alat dokumentasi untuk membangun perangkat lunak).
- URL: https://clearwaynine.example
- Diobservasi live: 27 November 2026 (Environment 1, batch 36). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada "Try for free" dan "Log in", satu halaman kedua dibuka (Security).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Clearway Nine
- Deskripsi: situs pemasaran produk dokumentasi untuk tim modern — halaman panjang dengan hero, cara kerja, kartu fitur, enterprise, pricing, dan footer.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://clearwaynine.example
- Halaman kedua yang dibuka: Security / Responsible Disclosure — https://clearwaynine.example (lihat §10).
- Navigasi header: "Product", "Pricing", "Customers", "Changelog", "Resources" (tengah); "Log in" dan "Try for free" (kanan).

## 3. Header & Navigasi

- Banner akuisisi berbentuk pil di paling atas halaman: "We just got acquired by Glean! Learn more".
- Header: logo "Clearway Nine" di kiri; "Product", "Pricing", "Customers", "Changelog", "Resources" di tengah; "Log in" dan "Try for free" di kanan.
- Saat scrolling, header menjadi bar frosted/blur di atas konten halaman — perubahan instan, tanpa gerakan bertahap yang teramati (lihat §8).
- Hover ("Try for free" dan "Log in", masing-masing 2×): tidak ada perubahan terlihat — tidak ada perubahan warna, garis bawah, atau gerakan.

## 4. Hero

- Judul, verbatim: "The docs your team will actually love".
- Subjudul, verbatim: "Clearway Nine is a delightfully simple tool for crafting, organizing, and sharing knowledge—designed for the way modern teams work."
- Tombol: "Try for free".
- Di bawah tombol: "No credit card required".
- Screenshot produk: sebuah dokumen berjudul "Moss and Friends, Issue 8" dengan deretan avatar pengguna.
- Di bawah hero: "Companies like yours use Clearway Nine" (baris logo).

## 5. Bagian Homepage

- "How it works" — tiga langkah:
  - "Write": "Start with a blank page, or paste existing content. Clearway Nine transforms it into polished, beautifully formatted docs in seconds." (dengan screenshot editor).
  - "Organize": "Structure your content into intuitive collections and folders so your team can always find what they're looking for." (dengan screenshot sidebar).
  - "Publish": "Share polished, interactive docs with your team or the world in just one click." (dengan screenshot dokumen).
  - Tombol: "Explore Clearway Nine AI" (teks terlihat di screenshot; ekstraksi alat menulis "Explore our AI-powered features" — dipakai teks terlihat di screenshot, lihat §12).
- "Build anything, effortlessly" — dua kartu kolom:
  - "Write and edit together": "Real-time collaboration built in. Invite teammates, comment, and edit side by side in the same doc."
  - "Keep everyone in sync": "Stay aligned with mentions, notifications, and team-wide updates."
- "Your new content hub" — empat kartu: "Docs", "Wikis", "Guides", "Blogs".
  - "Whether you're documenting a process or sharing updates, Clearway Nine is your team's single source of truth."
- "Beautiful docs with 0 effort":
  - "Turn text into rich media": "Your first AI draft. Watch it create a summary, a chart, and a video in seconds." (dengan demo yang tampak interaktif).
  - "Use AI to write and edit faster": "Draft emails, summarize, create visuals, and more. Just ask Clearway Nine AI."
- "Enterprise ready" — daftar fitur keamanan dengan badge "SOC 2":
  - "SSO/SAML", "Granular Permissions", "SOC 2", "Security controls your team will love", "AI your IT team will love", "Your company's data stays yours", "Your content is never used to train AI models", "Flexible data retention policies", "Granular access controls", "Learn about enterprise".

## 6. Pricing

- Judul bagian: "Pricing".
- Tiga paket, verbatim:
  - "Free" — "$0" — "For small teams getting started" — "Unlimited docs", "3 guest seats", "3 team spaces", "1-day version history" — tombol "Get started".
  - "Growth" — "$12" — "/user /mo" — "For growing teams shipping more" — "Unlimited docs", "Unlimited guest seats", "Unlimited team spaces", "30-day version history", "AI writing assistant", "Unlimited AI" — tombol "Start trial".
  - "Scale" — "$49" — "/user /mo" — "For teams that need enterprise features" — "Everything in Growth", "SSO / SAML", "Audit logs", "Granular permissions", "Advanced security" — tombol "Start trial".
- Di bawah pricing: "Try Clearway Nine free for 14 days" dan "No credit card required".

## 7. Footer

- Logo "Clearway Nine" dan tagline: "Docs for building software".
- Tautan: "Log in", "Try for free".
- Kolom "Product": "Overview", "Pricing", "Security", "Changelog".
- Kolom "Resources": "Customers", "Blog", "Help Center".
- Kolom "Company": "About", "Careers", "Contact".
- Baris bawah: "Security", "Privacy Policy", "Terms of Service", "© 2023 Clearway Nine, Inc."

## 8. Animasi & Interaksi

- Tidak ada animasi yang terverifikasi di situs ini — halaman berperilaku sebagai dokumen statis.
- Scroll: header menjadi bar frosted/blur di atas konten — perubahan instan dalam tangkapan layar, tanpa gerakan bertahap yang teramati.
- Hover ("Try for free" dan "Log in", masing-masing 2×): tidak ada perubahan terlihat.
- Load/scroll/otomatis: tidak ada animasi entrance, animasi loop, grafis bergerak, atau video yang teramati pada kedua load maupun selama scrolling naik-turun seluruh halaman.
- Banner akuisisi yang terlihat blur sekali saat reload adalah pengamatan satu frame dan sebabnya tidak diketahui — bukan animasi (lihat §12).
- Tidak ada durasi animasi yang terukur di mana pun pada homepage ini.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Header menjadi bar frosted/blur di atas konten saat scroll | Scroll, header atas | BELUM TERAMATI (perubahan instan, tanpa gerakan bertahap) | tidak tercatat |
| 2 | Hover "Try for free" / "Log in" | Hover 2× masing-masing, header | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 3 | Animasi load/scroll/otomatis (entrance, loop, grafis bergerak) | Load/scroll/otomatis, homepage | BELUM TERAMATI (halaman statis) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 3.

## 9. Warna & Tipografi

- Latar abu-abu hangat sangat pucat / off-white, dengan teks hitam. Judul besar, tebal, hitam, dengan gaya sans-serif yang bersih; teks isi lebih kecil, abu-abu gelap.
- Banner akuisisi adalah pil hitam dengan teks putih. Tombol "Try for free" adalah pil hitam dengan teks putih.
- Screenshot produk memakai kartu dokumen putih dengan teks gelap dan aksen berwarna kecil. Badge "SOC 2" adalah kotak gelap kecil. Kartu pricing berwarna putih dengan teks hitam di atas latar pucat.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Security / Responsible Disclosure

- URL: https://clearwaynine.example
- Header: "Clearway Nine", "Log in". Tautan samping: "Security", "Privacy Policy", "Terms of Service", "© 2023 Clearway Nine, Inc."
- Judul: "Clearway Nine RESPONSIBLE DISCLOSURE POLICY".
- Isi, verbatim: "Data security is a top priority for Clearway Nine, and Clearway Nine believes that working with skilled security researchers can identify weaknesses in any technology."; "If you believe you've found a security vulnerability in Clearway Nine's service, please notify us; we will work with you to resolve the issue promptly."
- "Disclosure Policy": "If you believe you've discovered a potential vulnerability, please let us know by emailing us at hello@clearwaynine.example. We will acknowledge your email within five business days."; "Provide us with a reasonable amount of time to resolve the issue before disclosing it to the public or a third party. We aim to resolve critical issues within ten business days of disclosure."; "Make a good faith effort to avoid violating privacy, destroying data, or interrupting or degrading the Clearway Nine service. Please only interact with accounts you own or for which you have explicit permission from the account holder."
- "Exclusions": "While researching, we'd like you to refrain from:" — "Distributed Denial of Service (DDoS)", "Spamming", "Social engineering or phishing of Clearway Nine employees or contractors", "Any attacks against Clearway Nine's physical property or data centers"; "Thank you for helping to keep Clearway Nine and our users safe!"
- "Changes": "We may revise these guidelines from time to time. The most current version of the guidelines will be available at https://clearwaynine.example"
- Animasi di halaman ini: tidak ada yang teramati — halaman ini adalah dokumen teks statis. Durasi: tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tujuh avatar kecil di hero dilaporkan gagal load pada tampilan pertama dan setelah reload, meskipun avatar terlihat di tangkapan layar — di build, avatar dibangun sebagai lingkaran placeholder netral, tanpa gambar.
- Screenshot produk (editor, sidebar, dokumen, demo "Turn text into rich media") dibangun sebagai kartu placeholder netral + teks yang tercatat, tanpa gambar.
- Semua tautan dan tombol di build tidak berfungsi (data-dead); halaman kedua Security didokumentasikan di §10, tidak dibangun sebagai halaman terpisah di build.
- Header frosted saat scroll dibangun sebagai perubahan keadaan instan (tanpa transisi berwaktu), sesuai observasi — efek blur-nya tercatat dari CSS situs di section INSPEKSI TERMINAL pada prompt final.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie atau pop-up yang muncul selama observasi.
- Banner akuisisi terlihat blur sekali pada tampilan reload, sementara sisa halaman tajam — pengamatan satu frame, sebab tidak diketahui — bukan animasi; banner dibangun tajam seperti tampilan normal.
- Tombol di bagian "How it works": ekstraksi alat menulis "Explore our AI-powered features", tetapi teks yang terlihat di screenshot adalah "Explore Clearway Nine AI" — dipakai teks terlihat di screenshot; kedua versi dicatat di sini, tidak direkonsiliasi.
- Beberapa kalimat dalam ekstraksi alat terpotong di tengah kalimat dan ditandai [cut off] di sumber; versi di atas adalah yang terlihat penuh di tangkapan layar, dan tidak ada kalimat terpotong yang dilengkapi.
- Inspeksi terminal menemukan NOL token durasi di seluruh CSS situs (0 transition, 0 animation, 0 keyframes, 0 easing) — animasi Framer digerakkan JS; semua durasi §8A tetap "tidak tercatat".
- Tidak ada nama perusahaan di baris logo "Companies like yours use Clearway Nine" yang tercatat dalam laporan — tidak dikarang.
