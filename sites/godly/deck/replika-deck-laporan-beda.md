# Laporan Perbedaan — Driftless Press

- **URL:** https://driftlesspress.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Dinding logo "Trusted by AI-driven teams at" | Logo perusahaan hanya gambar (Ramp, Mercury, Brex, Mesh, Spendesk, FinQuery, HighRadius + logo terakhir terpotong) | Nama logo ditampilkan sebagai label teks ber-border; logo terakhir ditulis "[logo terakhir terpotong — BELUM TERAMATI]" | Tidak bisa diperbaiki — logo asli berupa gambar | Low |
| 2 | Homepage | Hero | Preview dashboard produk gelap (grafik/tabel) | Panel dashboard dibuat sebagai blok teks dengan tab, tile metrik verbatim, dan tabel Task Type/Tasks/Success; nilai kolom Tasks dan Success per baris tidak tercatat di laporan, jadi selnya dibiarkan kosong dengan catatan | Tidak bisa diperbaiki tanpa observasi ulang | Medium |
| 3 | Homepage | Dinding logo / dashboard | Disajikan sebagai strip scrolling / preview statis; tidak ada gerakan yang terverifikasi frame-to-frame | Ditampilkan statis — tidak ada animasi gerakan yang diklaim | Tidak perlu diperbaiki — sesuai observasi (tidak ada gerakan yang diklaim) | Low |
| 4 | Homepage | "Your portal problem, solved" | Body ketiga kartu terpotong di tampilan teks live | Body ditulis persis sampai titik terpotong, dengan penanda "[terpotong di sini — sisanya BELUM TERAMATI]" | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 5 | Homepage | How it works | Body keempat langkah terpotong di tampilan teks live | Body ditulis persis sampai titik terpotong, dengan penanda BELUM TERAMATI | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 6 | Homepage | Customer stories | Kartu ke-2 dan ke-3 terpotong; teks dua kartu selanjutnya tidak terbaca | Kartu 1 lengkap dengan atribusi; kartu 2–3 ditulis sampai titik terpotong; dua kartu selanjutnya ditulis "[teks tidak terbaca — BELUM TERAMATI]" | Tidak bisa diperbaiki tanpa observasi ulang | Medium |
| 7 | Homepage | "Build your product's agent workforce" | Tab produk; hanya konten "Agents" yang tampil di laporan | Konten "Agents" lengkap; tab lain ditampilkan sebagai label dengan konten "[konten tab BELUM TERAMATI — tab tidak diklik]" | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 8 | Homepage + Pricing | Banner cookie | Kartu gelap kiri bawah "We value your privacy" (muncul di reload); di Pricing sebagian menutupi tombol "Get Started" plan Free | Banner yang sama tampil di kedua view (fixed kiri bawah, menutupi sebagian tombol Free di Pricing); tombol Customise/Reject All/Accept All data-dead | Tidak perlu diperbaiki | Low |
| 9 | Pricing | Empat kartu plan | Empat kartu plan dengan harga dan fitur | Sama, lengkap verbatim | Tidak perlu diperbaiki | Low |
| 10 | Pricing | Tabel "Compare plans" | Tabel lengkap 4 kolom plan | Sama, lengkap verbatim; sel yang "kosong" di laporan dibiarkan kosong | Tidak perlu diperbaiki | Low |
| 11 | Pricing | FAQ | 14 pertanyaan, jawaban tertutup (accordion, tidak dibuka) | 14 pertanyaan ditampilkan sebagai daftar tertutup; klik tidak membuka apa pun (jawaban tidak dikarang) | Tidak perlu diperbaiki — sesuai observasi | Low |
| 12 | Homepage + Pricing | Header | Dropdown "Product", "Use Cases", "Resources" — isi BELUM TERAMATI | Hanya label dropdown di nav; klik data-dead, isi tidak dikarang | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 13 | Homepage + Pricing | Tombol & link | Efek klik Get Started, Book a Demo, Contact Sales, Sign In, tab produk, Learn more, Talk to Sales, Get Started plan, Contact Sales Enterprise, FAQ, Copy prompt, Claude/ChatGPT, link footer: BELUM TERAMATI | Semua dibuat data-dead (klik tidak melakukan apa pun) | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 14 | Homepage + Pricing | Navigasi antar-view | Klik nav "Pricing" membuka halaman Pricing (teramati) | Nav "Pricing" (header + footer) mengganti view ke Pricing; klik logo kembali ke homepage | Tidak perlu diperbaiki | Low |
| 15 | Semua | Warna & tipografi | Warna dideskripsikan dengan kata-kata saja; nama font tidak dipublikasikan | Warna memakai nama warna CSS generik (black, white, grey, darkgrey, green, limegreen); font generik sans-serif | Tidak perlu diperbaiki — tidak ada hex atau nama font yang dikarang | Low |
| 16 | Semua | Responsif | Observasi hanya di satu ukuran desktop (1919 × 998) | Build dibuat untuk lebar desktop; perilaku tablet/mobile tidak ditiru | Tidak bisa diperbaiki tanpa observasi ulang | Low |

## Yang tidak direplika (sesuai laporan observasi)

- Kelanjutan body kartu "portal problem" dan langkah How it works yang terpotong — hanya ditulis sampai titik terpotong.
- Teks kartu customer stories ke-2, ke-3 (terpotong) dan dua kartu selanjutnya (tidak terbaca).
- Nama logo terakhir di dinding logo — terpotong di tepi kanan, tidak diidentifikasi.
- Konten tab produk selain "Agents" — tab tidak diklik.
- Isi dropdown "Product", "Use Cases", "Resources" — tidak dibuka saat observasi.
- Jawaban FAQ (tertutup, tidak dibuka) — hanya 14 pertanyaan yang direplika.
- Nilai kolom Tasks dan Success per baris tabel dashboard hero — tidak tercatat di laporan.
- Gerakan dinding logo / dashboard — tidak ada gerakan yang terverifikasi, jadi tidak ada animasi yang diklaim.
- Harga di homepage — tidak ada di situs ini; harga hanya di halaman Pricing.
