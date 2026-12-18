# Laporan Beda — Metrik Prime (replika vs situs asli)

- **URL:** https://metrikprime.example
- **JENIS SITUS:** Landing page SaaS AI (workplace knowledge / collective wisdom)
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-dala-craftedbygc-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage: header + hero + particle field; loading screen dan section bawah hero tidak dibangun)
- **Status:** PARTIAL (2/8 §8A Terverifikasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, oranye-emas, abu-abu muda, ungu terang, kuning, teal, pink — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Di bawah hero | Section Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", footer | Tidak dibangun sama sekali — section-section itu TIDAK PERNAH terlihat di screenshot mana pun | Amati ulang situs asli sampai section bawah hero tertangkap, lalu bangun | High |
| 3 | Homepage | Loading screen | Layar loading "Your workplace has the answer. Ask Metrik Prime to find it." / "LOADING..." counter 93 → 100 / "COMPLETED" | Tidak dibangun (sesuai instruksi drafting) | Tidak ada — loading screen memang tidak dibangun | — |
| 4 | Homepage | Hero sub-heading | Sub-heading reveal clipping/sliding (splitTextRotateIn) | Dibangun dengan timing terukur: 1 detik, delay 1 detik, rotate 7°, ease expo.out (§8A r3) | Tidak ada — sudah sesuai nilai terukur | — |
| 5 | Homepage | Particle field | Awan segitiga kecil berwarna yang morph/rotasi kontinu (sphere, D-shape, scattered cloud) | Dibangun sebagai canvas partikel JavaScript: morph 3 detik + rotasi kontinu per-frame (§8A r4) | Tidak ada — sudah sesuai nilai terukur; bentuk persis awan asli (kerapatan, distribusi warna) hanya didekati | Low |
| 6 | Homepage | Tombol "REQUEST ACCESS" | Hover ada animasi fill menyapu di CSS (clip-path 1,1 detik — nilai terminal) | Tidak ada efek hover (r6 BELUM — tidak ada perubahan terlihat di screenshot) | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 7 | Homepage | Header | Header fixed di CSS (position fixed, z-index 1000 — nilai terminal) | Header dibangun fixed sebagai layout; sticky sebagai animasi tidak diklaim terverifikasi (r8 BELUM) | Tidak ada — layout fixed sesuai struktur teramati | — |
| 8 | Homepage | Cookie strip | Strip kecil kanan bawah: "This website uses cookies. Learn more ACCEPT" | Tidak dibangun (teksnya hanya di §12) | Tidak ada — cookie tidak pernah dibangun | — |
| 9 | Blog | Halaman kedua | Medium https://metrikprime.example (terhenti Cloudflare check, konten tidak teramati) | Tidak dibangun sebagai view; link "BLOG" tampil sebagai teks tanpa tujuan | Buka Medium setelah Cloudflare check lolos bila diperlukan | Low |
| 10 | Semua | Semua | Homepage sebagai satu halaman | Satu file index.html (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: header "Metrik Prime", "MANIFESTO", "TEAM", "BLOG", "REQUEST ACCESS"; hero "Unlock collective wisdom.", "STOP MANAGING KNOWLEDGE. START USING IT.", body copy "Plug into your team's shared brainpower. Ask Metrik Prime to instantly find anything or anyone from any workplace system. Focus on doing your best work with context, conviction and clarity.", tombol "REQUEST ACCESS".
- Sub-heading hero tertangkap mid-reveal "STOP MANAGING KNOWL..." di satu capture — baris lengkapnya dikutip di spec, tidak dilengkapi dari tebakan.
- Animasi §8A r3 dan r4 dibangun dengan timing terukur: reveal 1 detik, delay 1 detik, rotate 7°, ease expo.out; morph 3 detik (Power0.easeNone) + rotasi kontinu per-frame (0,0005–0,0015 rad/frame/sumbu).
- Animasi §8A r1, r2, r5, r6, r7, r8: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi section di bawah hero (Manifesto, "Make decisions with confidence", "Spark lightbulb moments", "Build a better world of work", "Our team", "Build with us.", "Our investors", footer).
- Perilaku klik tombol "REQUEST ACCESS".
- Konten Blog di Medium (https://metrikprime.example).
- Durasi / easing baris §8A r1, r2, r5, r6, r7, r8 (tidak tercatat).
- Tablet dan mobile: not verified.
