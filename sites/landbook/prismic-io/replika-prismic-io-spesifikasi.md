# Spesifikasi Replika 1:1 — LatticeCore Nine — https://latticecorenine.example

Gabungan No. 1031 (DPS batch 167, Gelombang 34; Landbook 200-Tambahan-2 #31). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll + hover 2x + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). PARTIAL cookie grup #41: modal "Privacy Settings" (ConsentHub) menutupi halaman di semua load setelah screenshot pertama, tidak diklik; yang tertangkap hanya top bar, hero, logo, dan "Built for your brand."; halaman kedua Pricing juga tertutup modal (hanya judul + nama paket terlihat). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: LatticeCore Nine
- URL: https://latticecorenine.example
- Jenis: situs produk SaaS CMS — homepage pemasaran + halaman Pricing internal.
- Bahasa: Inggris.
- Tidak ada login gate; modal cookie menutupi halaman setelah screenshot pertama.

## 2. Struktur

- Top bar pengumuman webinar di atas navigasi.
- Navigasi: logo "LatticeCore Nine" + menu + "Login" + "Get started" + "Request a demo".
- Hero: tab "For Marketers" / "For Developers", judul besar "Prompt new pages.", "No credit card required".
- Baris logo: "Rovelo" | "MARZENA" | "Mindwell".
- Heading berikutnya, terpotong di tepi bawah screenshot: "Built for your brand."
- Urutan halaman: homepage — Pricing (halaman kedua).

## 3. Warna

- Latar abu-abu pucat keputihan, teks gelap hampir hitam.
- Pill "Webinar" ungu; tombol gelap dengan teks terang; modal putih di atas halaman yang meredup.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul besar tebal huruf tegak polos membulat; teks kecil biasa huruf tegak polos untuk isi dan navigasi.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Top bar tipis di atas; navigasi horizontal di bawahnya.
- Hero di tengah atas dengan judul besar; baris logo di bawah hero; heading "Built for your brand." di bawahnya.
- Isi di bawah "Built for your brand." tidak teramati (modal menutupi halaman) → tidak dibangun.

## 6. Komponen

- Top bar: pill "Webinar", teks pengumuman, tautan "Save your spot".
- Navigasi: "LatticeCore Nine", "Platform", "Solutions", "Developers", "Case studies", "Resources", "Pricing", "Login", "Get started", "Request a demo".
- Hero: tab "For Marketers" / "For Developers", judul "Prompt new pages.", "No credit card required".
- Baris logo: "Rovelo", "MARZENA", "Mindwell".
- Heading: "Built for your brand."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top: "Webinar" | "Can AI improve your website without breaking it? See how we built an AI brain for latticecorenine.example, live 3 Dec." | "Save your spot"
- Navigation: "LatticeCore Nine" | "Platform" | "Solutions" | "Developers" | "Case studies" | "Resources" | "Pricing" | "Login" | "Get started" | "Request a demo"
- Hero: "For Marketers" | "For Developers" | "Prompt new pages." | "No credit card required"
- Logos visible: "Rovelo" | "MARZENA" | "Mindwell"
- Next heading, cut at the bottom edge of the screenshot: "Built for your brand."
- Second page — Pricing, https://latticecorenine.example — visible above the modal: "LatticeCore Nine PRICING" | "Simple plans from free to enterprise" | "Monthly" | "Annually" | "Free" | "Medium" | "Platinum" | "Enterprise" | logos "PARCELO" | "Arcadeon" | "MARZENA" | "Rovelo"

## 8. Animasi

- Modal "Privacy Settings" muncul menutupi homepage yang meredup — kemunculan saja, tidak ada gerak tertangkap antar screenshot dalam satu load; konten berbeda antar load.
- Hover pada elemen interaktif utama tidak teruji — modal menutupi halaman.
- Hero / konten halaman: tidak ada perubahan tertangkap antar screenshot dalam satu load.
- Tidak ada durasi animasi yang terukur dari observasi browser; tidak ada fill dari inspeksi terminal (§8A 0/3).

### 8A. Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load / scroll | Privacy Settings modal | Modal appears over the dimmed homepage | BELUM | tidak tercatat | No motion captured between screenshots in a single load; content differed between loads; modal cookie TIDAK dibangun |
| 2 | Hover | Main interactive elements | Not tested — modal covered the page | BELUM | tidak tercatat | Not observed; modal covered the page |
| 3 | Load | Hero / page content | No change captured between screenshots in a single load | BELUM | tidak tercatat | No motion captured |

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Pricing, https://latticecorenine.example — dibuka dari navigasi; yang terlihat di atas modal: "LatticeCore Nine PRICING" | "Simple plans from free to enterprise" | "Monthly" | "Annually" | "Free" | "Medium" | "Platinum" | "Enterprise" | logo "PARCELO" | "Arcadeon" | "MARZENA" | "Rovelo". Detail paket tertutup modal → tidak dibangun. Dibangun sebagai view terpisah di file yang sama; item navigasi lain data-dead.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL cookie grup #41: modal "Privacy Settings" (ConsentHub) menutupi halaman di semua load setelah screenshot pertama; modal TIDAK diklik dan TIDAK dibangun (teksnya di §12). Konten yang dibangun hanya yang tertangkap.
- Isi di bawah heading "Built for your brand." tidak teramati (modal menutupi) → tidak dibangun.
- Detail paket Pricing tertutup modal → tidak dibangun; hanya judul, subjudul, sakelar Monthly/Annually, nama paket, dan logo yang dibangun.
- Tidak ada stand-in di build situs ini.
- Tidak ada form yang diisi; kontrol modal cookie TIDAK diklik.

## 12. Yang TIDAK direplika / tidak teramati

- Teks modal cookie "Privacy Settings" (ConsentHub) — dicatat di sini saja, TIDAK dibangun: "Privacy Settings" | "We use cookies to provide website functionality, to analyze traffic on our websites, personalize content, serve targeted advertisements, and to enable social media functionality." | "Read more..." | "Privacy policy" | "More Information" | "Decline All" | "Accept and close" | "Powered by ConsentHub Consent Management"
- Isi homepage di bawah "Built for your brand." — tidak teramati (modal menutupi) → tidak dibangun.
- Detail paket Pricing — tertutup modal → tidak dibangun.
- Efek hover apa pun — tidak teruji (modal menutupi) → tidak dibangun.
- Footer — tidak teramati → tidak dibangun.
