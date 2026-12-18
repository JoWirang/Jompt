# Laporan Beda — OrbitDesk 37 (replika vs situs asli)

- **URL:** orbitdesk37.example (orbitdesk37.example)
- **JENIS SITUS:** AI work assistant (SaaS, B2B)
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md) + terminal-inspeksi-batch-134.md + replika-town-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Pricing; rotasi Orbie JS tiap 5 detik; video hero placeholder berlabel)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, pink, oranye pucat — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Video asli (ilustrasi animasi tangan raksasa + rumah mungil, player "0:04 / 0:30") | Blok placeholder berlabel "Video placeholder — animated illustration of a giant hand placing a tiny house over a pastel OrbitDesk 37 (player shows 0:04 / 0:30)" | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Hero | Rotasi Orbie (Sunny → Cliff → Flip → Bud) dengan warna highlight berubah per Orbie | Nama Orbie + ask box berputar tiap 5 detik via JS (nilai terukur 5000 ms, kode `5e3`); warna highlight berubah pink/oranye pucat mengikuti Orbie | Tidak ada — sesuai nilai terukur | — |
| 4 | Homepage | Load | Homepage putih polos di load 1 + reload; konten baru melukis setelah scroll (slow paint) | Halaman langsung tampil — slow paint tidak disimulasikan | Tidak ada — slow paint bukan konten | — |
| 5 | Homepage | Pricing (navigasi) | Klik Pricing tampak tidak bereaksi (3× klik), lalu navigasi ke /pricing setelah jeda | Klik "Pricing" langsung membuka view Pricing | Tidak ada — perilaku jeda bukan konten | Low |
| 6 | Homepage | Integrations, Routines | Section Integrations dan Routines ada di situs (dilewati saat scroll, tidak tertangkap terbaca) | Tidak dibangun sebagai section; tautan navigasinya tetap tampil di header tanpa view | Amati ulang isi kedua section bila diperlukan | Low |
| 7 | Homepage | Security | Band hitam Security (hanya sebagian terbaca: "No model training", "Encrypted in transit and at rest", "SOC 2 Type 2") | Band hitam dengan tiga teks yang terbaca saja | Amati ulang isi lengkap band Security bila diperlukan | Low |
| 8 | Semua | Semua | Homepage + halaman Pricing terpisah | Satu file index.html; Pricing sebagai view internal | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk banner "OrbitDesk 37 raises $108M to help your team operate at the speed of AI.", headline "Learns how you work, then gets to work.", "The unusually helpful AI work assistant.", keempat ask box Orbie ("Ask Sunny anything" / "Renegotiate Driftcloud contract renewal", "Ask Cliff anything" / "Summarize the Q3 board deck for Friday", "Ask Flip anything" / "Draft follow-ups from yesterday's demos", "Ask Bud anything" / "Prepare analytics review for 2pm meeting"), "Helpful from hello", panel "OrbitDesk 37 Teams" ("Rivex Corp.", "11 members", "Team routines" "6", "Team integrations" "8", "Wisp"), "Meet your [Orbie] today.", "hello@orbitdesk37.example", footer dan band kredit "And a thank you to the Orbies who make it possible.", serta seluruh paket Pricing (Free $0, Starter $15, Pro $49, Power $99, Power Plus $199).
- Halaman kedua Pricing lengkap sebagai view internal.
- Animasi §8A r1 (video hero) tidak dianimasikan di build — video diganti placeholder berlabel, status Terverifikasi dengan durasi "tidak tercatat" sesuai keputusan parent; r2 (rotasi Orbie) dibangun dengan JS asli tiap 5 detik sesuai fill terminal; r3–r4 tidak dibangun — keduanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi section Integrations dan Routines.
- Isi lengkap band Security (selain tiga teks yang terbaca).
- Perilaku hover "Sign up" dan "Meet your Orbie" (tidak ada perubahan yang terlihat).
- Perilaku klik "Sign in", "Sign up", "Features", "Solutions" (tidak diklik).
- Durasi video hero (hanya panjang tertera di player "0:30", bukan hasil ukur).
- Tablet dan mobile: not verified.
