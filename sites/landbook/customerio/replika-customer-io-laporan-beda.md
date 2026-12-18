# Laporan Beda — tracelinetwo.example (replika vs situs asli)

- **URL:** https://tracelinetwo.example
- **JENIS SITUS:** Company profile / landing page (SaaS — Traceline Two engagement platform)
- **Tanggal observasi:** 26 Nov 2026, 04:19–04:23 +03
- **Sumber:** laporan inspeksi batch-02-landbook (laporan-inspeksi-batch-02.md) + replika-customer-io-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Data & integrations sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto kantor modern dengan "tracelinetwo.example dashboard screen" yang menumpuk | Blok placeholder berwarna deskriptif (foto kantor tiruan + panel dashboard tiruan) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Capabilities | Lima foto asli (pria coding, dua wanita dengan ponsel, dua orang dengan iPad, rekan kerja, wanita dengan laptop) | Lima blok placeholder berwarna deskriptif dengan deskripsi foto sebagai teks — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 3 | Homepage | Logo marquee | Logo merek asli (Cursor, Gamma, Notion, dst.) | Nama merek sebagai teks dalam strip bergulir (logo asli tidak disalin) | Ganti teks dengan logo asli bila tersedia | Low |
| 4 | Homepage | Enterprise ready | Grid ikon integrasi asli; ilustrasi geometris abstrak biru dan krem | Nama integrasi sebagai teks; ilustrasi diganti blok placeholder berwarna deskriptif | Ganti placeholder dengan ikon / ilustrasi asli bila tersedia | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau-teal gelap, putih pucat, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, Capabilities, AI Agent, section isi | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | AI Agent | Isi panel kanan tab "Build automations in a conversation" dan "Find a smarter path to better outcomes" | Penanda jujur "BELUM TERAMATI — panel kanan tab ini tidak tercatat" (isi tidak ditebak); hanya panel "Analyze performance instantly" yang menampilkan "How is my trial" | Buka tab di situs asli dan tambahkan isi panelnya | Medium |
| 8 | Homepage | Cookie banner | Perilaku tombol "Accept all" dan "Manage preferences" | "Accept all" menutup banner (perilaku standar sesuai teks banner); "Manage preferences" tidak berfungsi (perilaku BELUM TERAMATI — tidak diklik saat observasi) | Cek perilaku tombol di situs asli | Low |
| 9 | Semua | Semua | Homepage + Data & integrations sebagai halaman terpisah (URL berbeda) | Satu file index.html; Data & integrations sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Header | Isi dropdown "Platform", "Solutions", "Resources" | Dropdown tidak berfungsi di build (isi BELUM TERAMATI — tidak diklik) | Cek isi dropdown di situs asli | Low |
| 11 | Data & integrations | Header, Footer | Header dan footer halaman Data & integrations | Header dan footer homepage dipakai ulang (header/footer halaman kedua BELUM TERAMATI terpisah) | Cek header/footer halaman Data & integrations di situs asli | Low |
| 12 | Homepage | Header, Capabilities, AI Agent, Case studies | Tujuan tautan "Pricing", "Sign in", "Platform overview", "Meet your Agent", "More case studies", "Read case study" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "More impact from every email" (kata channel berputar), "Turn Traceline Two data into personalized experiences that drive better business outcomes.", "14-day free trial · No card required · Cancel anytime", dan teks banner cookie lengkap.
- Header: logo "tracelinetwo.example", nav Platform, Solutions, Resources, Pricing, "Sign in", pill gelap "Get started" dengan outline hijau pucat, pill outline "Book a demo".
- Logo marquee: "The Traceline Two engagement platform trusted by 11,000+ brands", dua baris logo (baris 1: Cursor, Gamma, Notion, Lovable, Angi, Affirm; baris 2: vibe.co, mixpanel, Midi Health, Monarch, Wispr Flow, Higgsfield), masing-masing diulang empat kali, bergulir sendiri.
- Capabilities: lima kartu dengan judul, deskripsi, dan deskripsi foto persis; tombol "+"; kartu pertama mengembang / terang setelah kembali dari halaman Data & integrations.
- Three value props: Intelligence that compounds / Orchestration that scales / Built for agents, not just humans — teks persis.
- AI Agent: "Meet your AI Agent", body persis, tiga tab dengan deskripsi persis; klik "Analyze performance instantly" mengganti panel kanan menjadi gambar bertekstur pucat dengan pill "How is my trial".
- Solutions: empat kartu dengan teks persis.
- Enterprise ready: headline dan tiga panel (Integrations / Security / Support) dengan teks persis.
- Case studies: Buffer (28% / 22%) dan Monarch Money (3.36% / 4.4%) dengan kutipan dan nama / peran persis.
- Final CTA: "Optimize your messaging" dengan "Get started" / "Book a demo" dan baris trial persis; badge GDPR, CCPA, ISO 27001, AICPA SOC, HIPAA.
- Footer: tujuh kolom link persis dan "©2026 Peaberry Software, Inc." + "All Systems Operational".
- Data & integrations: headline, body, tiga section dengan teks persis, CTA "Get started"; tidak ada harga.
- Animasi §8A: kata channel berputar, marquee bergulir, kartu melebar, panel AI Agent berganti, fade in saat scroll — diterapkan; gerakan transisi panel AI Agent — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi panel kanan tab AI Agent "Build automations in a conversation" dan "Find a smarter path to better outcomes".
- Gerakan transisi panel AI Agent saat berganti tab.
- Isi dropdown nav "Platform", "Solutions", "Resources".
- Tujuan tautan "Platform overview", "Meet your Agent", "More case studies", "Read case study", dan "Pricing".
- Perilaku tombol cookie banner ("Accept all" / "Manage preferences").
- Isi di balik "Sign in".
- Header dan footer halaman Data & integrations (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
