# Laporan Beda — Folio Essays Studio (gabungan No. 905)

Perbandingan antara situs asli (laporan inspeksi batch 141) dan build replika di `index.html`. Situs FULL, §8A 0/3.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header navy | Pola dot oranye + garis oranye; "Folio Essays Studio" + tagline + nav small-caps | Dibangun apa adanya; header normal (bukan fixed) | Tidak — §8A r3 BELUM |
| 2 | Homepage | Kotak intro | Kotak miring ber-shadow oranye offset: "Folio Essays Studio is a weekly series…" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Paragraf pengantar | Teks verbatim §6; "browse all the interviews" dan "Participate" bergaris bawah oranye-cokelat | Dibangun apa adanya | Tidak |
| 4 | Homepage | Kartu interview | Enam kartu dua kolom (Mike, Juhis, Rusty, Christian, Eetu, Andy) + tanggal | Dibangun apa adanya; kartu Mike membuka view interview | Tidak |
| 5 | Homepage | Hover kartu | Shadow oranye solid offset muncul di kanan-bawah | Shadow oranye offset muncul saat hover (swap instan, tanpa transition) | Tidak — §8A r1 BELUM; nilai terminal 0,15 detik DITOLAK sebagai fill |
| 6 | Homepage | Hover nav "Interviews" | Garis bawah oranye muncul | Garis bawah oranye muncul saat hover, tanpa transition | Tidak — §8A r2 BELUM |
| 7 | Homepage | Footer | "Started by Manuel Moreale, maintained by Zachary Kai." / "RSS \| Sitemap \| Privacy \| Accessibility \| Credits" | Dibangun apa adanya; "Privacy" tidak dibuka | Tidak — dicatat di §11 |
| 8 | Interview Mike | Breadcrumb + byline | "Home / Interviews / Mike"; "By Zachary Kai · Published 27 Nov 2026 · Updated 27 Nov 2026" | Dibangun sebagai view | Tidak |
| 9 | Interview Mike | Kotak intro + Contents | Kotak intro verbatim; "▶ Contents" collapsed | Dibangun apa adanya; Contents tetap collapsed | Tidak |
| 10 | Interview Mike | Q1 + Q2 | Q1 "Can You Introduce Yourself?" + jawaban verbatim; Q2 "What's The Story Behind Your Blog?" + jawaban terpotong "The…" | Dibangun apa adanya; jawaban Q2 dibiarkan terpotong | Tidak — dicatat di §11 |
| 11 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 12 | — | Durasi | Semua Durasi §8A "tidak tercatat" | Tidak ada animasi berdurasi di build | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Hover kartu (§8A baris 1, BELUM): kode memakai transisi 0,15 detik + geser 2 px — nilai durasi DITOLAK sebagai fill; build memakai swap instan tanpa transition.
- Header (§8A baris 3, BELUM): static, scrolls away — dibangun normal, bukan fixed.
- Jawaban Q2 interview Mike terpotong ("The…") — dibiarkan terpotong apa adanya, tidak dilengkapi.
- Kotak "▶ Contents" collapsed — dibangun apa adanya, tidak dibuka.
- Pola dot/halftone header dan body: dibangun sebagai pola radial sederhana warna bernama (aproksimasi).
- Footer link "Privacy" tidak dibuka di observasi — tidak dibangun.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Nilai terminal lain (mode gelap, breakpoint 600 px, ukuran teks terukur) — terminal-only; tidak dibangun sebagai perilaku.
