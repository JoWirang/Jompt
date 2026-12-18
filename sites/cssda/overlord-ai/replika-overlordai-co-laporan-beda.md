# Laporan Beda — NightRun 34 AI (gabungan No. 589)

Perbandingan antara situs asli (laporan inspeksi batch 78) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero spotlight | Spotlight oval biru-ungu ikuti kursor, ungkap gambar/teks di bawah overlay hitam | Spotlight oval biru-ungu mengikuti kursor (JS, tanpa durasi transisi), mengungkap placeholder [GAMBAR] + teks sudut hero di bawah overlay hitam | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 2 | Homepage | Hover "PREVIEW" | Kata digarisbawahi + menu samping slide in dari kiri | Underline 0.4 detik + drawer slide/fade 0.8 detik, cubic-bezier(0.19,1,0.22,1) | Tidak — sesuai §8A |
| 3 | Homepage | Hover "LIVE NOW" | Tidak ada perubahan | Tidak ada perubahan hover | Tidak — sesuai observasi (§8A BELUM); konflik dengan CSS dicatat di §11 |
| 4 | Homepage | Scroll — kartu + FAQ | Fade/slide in saat masuk view | Fade/slide in saat masuk view, opacity 1.1 detik, transform 1.3 detik, cubic-bezier(0.19,1,0.22,1), translateY 42px | Tidak — sesuai §8A |
| 5 | Homepage | Carousel Preview | Kartu kipas + panah, perpindahan slide tidak teramati | Kartu berkipas + panah statis + penanda "01 / 07"; panah tidak memindah slide | Tidak — perpindahan slide tidak teramati (§8A BELUM) |
| 6 | Homepage | H1 | Tidak terbaca (hanya fragmen "…rlor" dan "…e book for single pl…" lewat spotlight) | Tidak dibangun; tidak direkonstruksi | Tidak — H1 tidak teramati (§12) |
| 7 | Homepage | Kartu bernomor | 01 NPC CARD, 02 LOOT CARD, 04 GPS CARD (teks verbatim) | Dibangun apa adanya; kartu 03 tidak ada karena tidak teramati | Tidak — kartu 03 tidak teramati (§12) |
| 8 | Homepage | FAQ | Hanya pertanyaan yang dikutip; jawaban tidak teramati | Daftar pertanyaan saja, tanpa jawaban | Tidak — jawaban tidak teramati (§12) |
| 9 | PREVIEW (/#work) | Second view | Kartu video tengah "VIDEO" / "LIVE DEMO · CONTROL" / "1:32" + tombol play; kiri "DASHBOARD WALKTHROUGH" / "1:3[terpotong]"; kanan "ANIMATION" / "NPC INTERACTION" dan "LOOT CARD"; "01 / 07"; panah; menu samping terbuka | Dibangun sebagai view kedua (klik "PREVIEW"); kartu video sebagai kartu still + tombol play | Tidak — video tidak terlihat diputar (§11) |
| 10 | Homepage | Footer | Teks verbatim incl. alamat "411 W 1ST ST, STE 5073, SANFORD, FL 32771", "hello@nightrun34.example", Latin "Prōvidentia ducis viam ante pedēs illūminat.", "New games mapped daily (33) • Black Myth: Wukong • Elden Ring • Soulslikes Hub • Mortal Shell II • Phantom Blade Zero" | Dibangun apa adanya | Tidak |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada cookie modal; hanya tombol "COOKIE SETTINGS" di footer; tidak ada pop-up/newsletter atau chat widget yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- H1: tidak terbaca di screenshot — hanya fragmen lewat spotlight; tidak direkonstruksi dan tidak dibangun.
- Heading kartu Combo dan section "What NightRun 34 AI is.": hanya ada di page data — tidak dikutip dan tidak dibangun.
- Durasi video "1:37": hanya ada di page data — tidak dibangun (yang dibangun: "1:32" dan "1:3[terpotong]").
- Jawaban FAQ: tidak teramati — FAQ dibangun sebagai daftar pertanyaan saja.
- Kartu 03: tidak teramati — penomoran kartu melompat 01, 02, 04 apa adanya.
- Video Preview: tidak terlihat diputar di stills — kartu dibangun sebagai kartu still + tombol play, bukan video yang main.
- Carousel Preview: perpindahan slide tidak teramati — panah bersifat statis; gerakan ambient kartu (`card-bob` 6 detik dari CSS) bukan perpindahan slide dan tidak dipakai sebagai durasi §8A.
- Hover "LIVE NOW": observasi tidak melihat perubahan, padahal CSS punya aturan `.nav-live:hover` — baris §8A c tetap BELUM; build mengikuti observasi (tanpa perubahan hover); konflik dicatat di §11.
- Spotlight hero: digerakkan pointer via JS/canvas tanpa durasi di CSS — di build spotlight mengikuti kursor tanpa durasi transisi.
- Tidak ada jam live/counter; tidak ada video yang main; tidak ada form yang diisi.
