# Laporan Beda — Commonplace East (gabungan No. 957)

Perbandingan antara situs asli (laporan inspeksi batch 152) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kata hero berputar | Kata bertukar website / application ("applica" mid-swap) / brand / "web" ("we" mid-swap) dalam satu load | Dibangun BERPUTAR dengan ketik 80 ms/karakter, hapus 64 ms/karakter, loop, tanpa kursor (nilai terukur terminal) + §11 | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Showreel video | Frame berubah terus di posisi scroll sama: kolase project → mata hitam-putih "connect wallet" / "1. launch of RFD" → "Understand" vulkano → rental sepeda "999+ 5 star reviews" / "2014 trusted since" | Dibangun sebagai video dengan 4 frame berganti, total loop 114 detik (terukur); tiap frame 28,5 detik = STAND-IN turunan (114 ÷ 4) + §11 | Tidak — §8A r2 Terverifikasi, 114 detik/loop |
| 3 | Homepage | Header sticky | Tetap terlihat saat scroll | Dibangun sticky + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Works" | Latar abu-abu muda muncul di belakangnya | Dibangun latar saat hover (instan) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Book a call" | Tidak ada efek terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Reveal + gap kosong Projects/process | Konten muncul saat masuk viewport; area kosong putih besar di atas gambar saat scroll | Dibangun TERISI + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Jam footer | "04:33 PM (Arabian Standard Time)", tidak berubah dalam satu load; berbeda di load berikutnya | Dibangun STATIS "04:33 PM (Arabian Standard Time)" seperti screenshot + §11 | Tidak — §8A r7 BELUM |
| 8 | Homepage | Logo "Commonplace East" | Kosong / tidak ter-render di 2 screenshot pertama (masih loading); ter-render dari scroll pertama dan langsung di load 2 | Dibangun TERISI + §11 | Tidak |
| 9 | Homepage | Baris "Strategies combining…" | Tertutup sebagian oleh nav pill, teks tidak tertangkap penuh | Dibangun hanya "Strategies combining…" — TIDAK dilengkapi + §11 | Tidak |
| 10 | Homepage | Layanan | "Web design", "App design", "Branding", "Development", "Designing intuitive, high-converting websites that drive business growth." | Dibangun apa adanya | Tidak |
| 11 | Homepage | Our Projects | 11 proyek + "All Works" + "Load more" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Kontak + footer | "Have a project? Let's discuss", "Anna Shestakova", "Account Manager", "hello@commonplaceeast.example", "51 REVIEWS", "Back to top", "Support Ukraine", "Commonplace East ©2026all rights reserved", "Terms and Conditions", "Sitemap", "Privacy Policy" | Dibangun apa adanya | Tidak |
| 13 | /works | Halaman kedua Works | Heading "Works", "We specialize in designing, developing, and delivering digital products that drive success for our valued clients. Our expertise lies in crafting engaging websites.", filter "All", "Web design", "App design", "Branding", "Development" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kata hero (§8A r1, Terverifikasi): bentuk mid-swap "applica" / "we" adalah keadaan transien saat mengetik, bukan kata ke-4 — build mengetik 3 string terukur (website/application/brand); jeda antar kata mengikuti default pustaka Typed.js (bukan nilai situs) + §11. backDelay TIDAK diisi di §8A.
- Showreel (§8A r2, Terverifikasi): durasi per frame 28,5 detik adalah STAND-IN turunan dari total loop terukur 114 detik (114 ÷ 4 frame) — durasi per frame tidak terukur terpisah + §11; §8A tetap 114 detik/loop. Frame dibangun sebagai placeholder berlabel (tanpa aset video eksternal).
- Logo "Commonplace East" (§11): load 1 kosong karena masih loading — dibangun terisi + §11.
- Area kosong putih Projects/process (§11): keadaan saat scroll — dibangun terisi + §11.
- Baris "Strategies combining…" (§12): tertutup nav pill, teks tidak tertangkap penuh — TIDAK dilengkapi (§11).
- Jam footer (§8A r7, BELUM): statis per load, tanpa `setInterval` (terminal) — dibangun statis seperti screenshot + §11.
- Tidak ada cookie banner, strip, atau modal di homepage maupun halaman Works.
