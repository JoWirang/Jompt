# Laporan Beda — Ridgeline Works (gabungan No. 709)

Perbandingan antara situs asli (laporan inspeksi batch 102) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam live Jepang | "JAPAN, 11:58:36" berubah per detik (11:58:36 → 12:02:35 → 12:06:05 → 12:07:36) | Jam JS asli zona Asia/Tokyo (JST), update tiap 1 detik (FILL terminal, §8A r1 Terverifikasi) | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal (1 detik) |
| 2 | Homepage | Indikator "Loading..." | "Loading..." terlihat di hero bersama copy hero yang sudah ter-render | Dibangun apa adanya di hero + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Section Founder | "FOUNDER" merah besar; tidak ada slide atau fade yang tertangkap saat scroll | Dibangun apa adanya sebagai section merah; tanpa animasi reveal | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "PHILOSOPHY" / "SAKE" | Tidak ada perubahan yang terlihat (masing-masing 2×) | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Marquee nama member | Tidak ada perubahan posisi yang tercatat; nama member tidak terbaca penuh | Marquee tidak dibangun dengan nama karangan; nama member → §12 | Tidak — §8A r5 BELUM; nama tidak terbaca |
| 6 | Homepage | Hero | "Guided by Suntory group" / "Unlocking Japan's Hidden Gems" / "Ridgeline Works is a private membership connecting people, culture, and experience." | Dibangun apa adanya; emblem merah diganti lingkaran merah CSS; foto diganti label placeholder [GAMBAR — foto orang, sake, dan seni] | Tidak |
| 7 | Homepage | Philosophy | "THE HEART OF Ridgeline Works" / "Connection, beyond access." / "Access opens the door. What matters is the connection that follows." / "Philosophy" / "The people behind each work — across craft, art, and culture — are not simply makers, but express a way of thinking and living." / "Ridgeline Works exists not to present products, but to share the philosophy behind them." / "We act as a catalyst — connecting people and culture, and carrying those connections forward digitally." / "( people )" / "01" / "Ridgeline Works brings people closer." / "Not as spectators, but through shared time." / "Through direct encounters with those who shape their work with intention." / "JAPANESE NFT ART COLLECTION" [terpotong] | Dibangun apa adanya, termasuk [terpotong] | Tidak |
| 8 | Homepage | Collective | "Artist Collaborations" / "Ridgeline Works collaborates with artists who embody its philosophy, honoring tradition while evolving craft" / "SAKA" / "ZUKI" / "The Ridgeline Works Collective" / "The philosophy comes to life through the Ridgeline Works Collective(NFT) — an invitation-only digital emblem" [terpotong] / "COLLE" / "CTIVE" [terpotong] | Dibangun apa adanya, termasuk [terpotong] | Tidak |
| 9 | Homepage | Founder | "FOUNDER" / "HIGHBALL" [terpotong] / "JAPAN, 12:02:35" / "MINT ▶▶▶▶▶" | Dibangun apa adanya; jam kedua memakai jam live JST yang sama; klik "MINT ▶▶▶▶▶" membuka view Mint | Tidak |
| 10 | Homepage | Family | "FAMILY" / "TONY" + bio / "HARRY" + bio / "STEVE" [terpotong] | Dibangun apa adanya, termasuk [terpotong] | Tidak |
| 11 | Homepage | TABI / SAKE | "TABI" / "SAKE" / "NOT A TOUR. / AN ENCOUNTER." / "NOT PRODUCTS. / EXPRESSIONS." | Dibangun apa adanya | Tidak |
| 12 | Homepage | FAQ | "FAQ" / "QUESTION 01" + jawaban / "QUESTION 02" + jawaban / "QUESTION 03" + jawaban [terpotong] / "QUESTION 08" + jawaban / "QUESTION 09" + jawaban | Dibangun apa adanya, termasuk [terpotong] | Tidak |
| 13 | Homepage | Footer | "Ridgeline Works" / "X (Twitter)" / "Instagram" / "OpenSea" / "PHILOSOPHY COLLECTIVE BENEFITS FOUNDER TABI SAKE FAQ" / "Privacy Policy" / "Terms of Use" / "©2025 Ridgeline Works, all rights reserved." | Dibangun apa adanya; klik "Privacy Policy" scroll ke section Founder/Family (sesuai perilaku asli: tidak navigasi, tetap di /#founder) | Tidak |
| 14 | /mint/asitflows/ | Halaman kedua | "Ridgeline Works Collective 001" / "AS IT FLOWS" / "A-Mashiro" / teks Kyokusui no Utage / "This work takes that event as its theme, embodying a special piece reflecting both the Mashiro's technique and the Ridgeline Works concept. The piece consists of 5" [terpotong] / "MINT ▶▶▶▶▶" / "JAPAN, 12:07:36"; tidak ada wallet yang diklik | Dibangun sebagai view kedua di file yang sama (klik "MINT ▶▶▶▶▶"); jam memakai jam live JST yang sama; tombol "MINT ▶▶▶▶▶" di view kedua tidak mengklik wallet | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Jam live Jepang (§8A baris 1, Terverifikasi, durasi terisi dari terminal): update tiap 1 detik adalah FILL dari terminal (`setInterval` 1e3 ms, zona Asia/Tokyo), BUKAN stand-in. Jam dibangun sebagai jam JS asli zona JST.
- Marquee nama member (§8A baris 5, BELUM): nilai terminal `memberScrollLeft` 22 detik linear infinite tetap terminal-only dan BUKAN fill (r5 BELUM); nama member tidak terbaca penuh di screenshot, jadi marquee tidak dibangun dengan nama karangan — nama member hanya dicatat di §12 spec.
- Copy Benefits 01–03 — tidak terbaca penuh di screenshot, tidak dikutip, tidak dibangun.
- Klik "Privacy Policy" di footer tidak navigasi (tetap di https://ridgelineworks.example scroll ke section Family) — tidak ada halaman Privacy Policy yang dibangun; di build klik tersebut scroll ke section Founder/Family.
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
