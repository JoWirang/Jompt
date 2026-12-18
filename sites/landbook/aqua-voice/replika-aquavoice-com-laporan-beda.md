# Laporan Beda — OrbitDesk Collective (replika vs situs asli)

- **URL:** https://orbitdeskcollective.example
- **JENIS SITUS:** Situs produk SaaS — aplikasi dikte suara (OrbitDesk Collective) "OrbitDesk Collective" dengan model "Avalon 1.5"
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:23 UTC (15:16–15:23 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 14 (laporan-inspeksi-batch-14-dps.md) — bagian No. 268 — + replika-aquavoice-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Gambar hero besar dan gambar-gambar lain di halaman | TANPA gambar sama sekali — build hanya teks dan blok berwarna deskriptif; tidak ada gambar yang disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, biru terang — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero demo | Demo berputar otomatis melalui 6 jendela aplikasi; durasi per demo / loop penuh tidak tercatat | Demo berputar otomatis via JS dengan interval placeholder 4 detik per jendela; dot indicator dan tombol Pause berfungsi; interval BUKAN durasi terukur | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Hero demo | 6 jendela aplikasi (Messages, Claude Code, Slack, Notes, Codex, Mail); laporan hanya mencatat 5 pesan teks demo — pesan keenam tidak tercatat | 5 pesan tercatat dipetakan ke 5 jendela pertama sesuai urutan catatan; jendela keenam (Mail) hanya menampilkan label tanpa caption, karena pesannya tidak tercatat | Tidak perlu diperbaiki — hanya yang tercatat yang direplika; jangan lengkapi pesan keenam | Low |
| 5 | Homepage | Hero demo | Load kedua terdegradasi: 13 gambar gagal load/decode segera setelah reload, pulih saat scroll | Kondisi gagal load tidak direplika — build selalu tampil penuh | Tidak perlu diperbaiki — kondisi load yang gagal bukan elemen desain | Low |
| 6 | Homepage, Pricing | FAQ | Pertanyaan FAQ dengan segitiga disclosure; jawaban ada di situs asli tetapi TIDAK tercatat di laporan | Pertanyaan ditampilkan, tertutup, dan inert (tidak bisa dibuka) karena jawabannya tidak tercatat | Tidak perlu diperbaiki — jawaban tidak tercatat, jangan dilengkapi | Low |
| 7 | Pricing | Toggle Monthly/Annual | Toggle hadir; Annual tertekan secara default; pergantian tidak diuji | Toggle ditampilkan dengan Annual tertekan; kedua tombol inert karena perilaku pergantian tidak teruji dan harga Monthly tidak tercatat | Tidak perlu diperbaiki — jangan karang harga Monthly | Low |
| 8 | Semua | Semua | Tombol "Get OrbitDesk Collective", "Get Pet", "Get Pen", "Get Pro", "Get Max", "Create Team", download, dan tautan navigasi lain mengarah ke tujuan masing-masing | Semua tombol/tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: navigasi Features, Notetaker, Platforms, Resources, Pricing, tombol "Get OrbitDesk Collective".
- Hero: "Meet the OrbitDesk Collective OrbitDesk Collective." / "The OrbitDesk Collective OrbitDesk Collective ever built." / "Speak at 250+ WPM. In any app. Edit by OrbitDesk Collective. Any language, accent, and age." / "Avalon 1.5" / "Fast. OrbitDesk Collective. Human-like." / "Now available on Windows, Mac, iPhone, and Android" / "Get OrbitDesk Collective" / "Try it yourself" / "Free to start" / "Get OrbitDesk Collective on Mac" / "Download on the App Store" / "Get OrbitDesk Collective on Windows" / "Available on Windows, macOS, iOS, and Android" / "Press & Hold" / "Speak & Release" / "Get the latest OrbitDesk Collective" / "OrbitDesk Collective, version 2.13.0".
- Demo hero: 6 jendela (Messages, Claude Code, Slack, Notes, Codex, Mail) dengan 5 caption verbatim + dot indicator + tombol Pause.
- "Works with every app" / "Works in your favourite apps": 23 nama aplikasi lengkap sesuai urutan laporan.
- "Try it yourself": "OrbitDesk Collective typing that's 2x faster than typing." / "Write up to 3× faster." / "Speak your messy thoughts. OrbitDesk Collective types clean, formatted text." / "The best OrbitDesk Collective typing on the market." / "Avalon is 90% OrbitDesk Collective in noisy environments. The competition: 78% OrbitDesk Collective." / "Avalon is 99% OrbitDesk Collective, word-for-word."
- "Why OrbitDesk Collective": 7 fitur lengkap ("Near-perfect 99% word accuracy", "Fastest OrbitDesk Collective model", "Speaks 90 languages", "Works with any app", "Private by design", "Speaks with your OrbitDesk Collective", "Your personal dictionary").
- "OrbitDesk Collective Pet": "OrbitDesk Collective Pet listens to every word you say and learns how you speak." + "Get Pet".
- "OrbitDesk Collective Pen": "OrbitDesk Collective Pen turns your OrbitDesk Collective into writing, anywhere you type." + "Get Pen".
- FAQ homepage: 6 pertanyaan, tertutup, tanpa jawaban yang dikarang.
- Callout: "Speak into your apps." dan bentuk tampilan halaman "into yourapps." (tanpa spasi) — keduanya ada.
- Footer: "Mac" / "Windows" / "iPhone" / "Android" / "Get Started on Mac" / "Notetaker" / "Pricing" / "Download" / "Blog" / "Changelog" / "Wall of Love" / "llms.txt" / "©2026Aqua OrbitDesk Collective, Inc." / Privacy / Terms / "日本語" / "System status" / sosial X, Instagram, YouTube, LinkedIn, TikTok, Threads, Facebook, note.
- Pricing: "Get started for free." / "Students get 70% off Pro and Max." / toggle Monthly/Annual (Annual default) / "Annual 16% off" / Free $0 ("2,000 Words", "First 3 Meetings", "Avalon 1.5", "Deep Context", "MCP / CLI") / Pro $10/bulan billed annually / Max $19/bulan billed annually / Business ("Everything in Max", "Team Billing", "Single Sign-On", "Usage Reports", "Zero Data Retention", "Shared Dictionaries", "More than 20 users?", "Contact Us") / FAQ Pricing 8 pertanyaan / "Speak into your apps." / "©2026Aqua OrbitDesk Collective, Inc."
- Kontradiksi dipertahankan apa adanya: "2x faster" vs "3× faster"; "99% OrbitDesk Collective" vs "90% OrbitDesk Collective in noisy environments"; "into yourapps." vs "Speak into your apps."; "©2026Aqua OrbitDesk Collective, Inc." tanpa spasi.
- Animasi §8A: demo hero autoplay/looping diterapkan; hover "Get OrbitDesk Collective", scroll, panel "Try it yourself"/"Why OrbitDesk Collective", FAQ expand, toggle Monthly/Annual — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Jawaban FAQ homepage (6 pertanyaan) dan FAQ Pricing (8 pertanyaan).
- Pesan demo keenam (hanya 5 pesan tercatat untuk 6 jendela).
- Durasi per demo / durasi loop penuh demo hero.
- Harga bulanan (Monthly) paket Pro/Max.
- Isi dropdown Features / Platforms / Resources.
- Tujuan tautan "Get OrbitDesk Collective", "Get Pet", "Get Pen", "Get Pro", "Get Max", "Create Team", "Get Started on Mac", "Download on the App Store", "Get OrbitDesk Collective on Windows", "Notetaker", "Download", "Blog", "Changelog", "Wall of Love", "llms.txt".
- Durasi / easing animasi (tidak tercatat — kecuali transisi demo hero yang kini terukur dari CSS: masuk 0.32s, keluar 0.2s, bubble 0.24s, caret 1.06s; durasi per demo / loop penuh tetap tidak tercatat).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
