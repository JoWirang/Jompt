# Laporan Beda — Cairn Provisions North (gabungan No. 590)

Perbandingan antara situs asli (laporan inspeksi batch 78) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load counter | Angka abu-abu besar naik (41/93/29/59) di layar putih kosong, lalu hero muncul | Tidak dibangun sebagai counter live; hero tampil langsung dalam keadaan settled | Tidak — loading indicator (§8A BELUM); durasi loader 4 detik terminal-only, tidak diisi §8A |
| 2 | Homepage | Scroll — section slide in | Section slide in horizontal + scroll vertikal lompat antar panel horizontal | Reveal huruf teks saat masuk viewport: tiap huruf 0.4 detik, ease power2.out (padanan cubic-bezier di CSS), stagger 0.02 detik; section "Real World, Real Data" sebagai panel horizontal yang bisa di-scroll | Tidak — sesuai §8A; lompatan antar panel tidak terpetakan durasinya |
| 3 | Homepage | Hover "BOOK A DEMO" / "WATCH A VIDEO" | Tidak ada perubahan | Tidak ada perubahan hover | Tidak — sesuai observasi (§8A BELUM); konflik dengan CSS dicatat di §11 |
| 4 | Homepage | Load hero | Kata raksasa "DESIGN/ESTIMATE/SHOP" + blok kuning muncul setelah counter selesai | Kata raksasa + blok kuning tampil dalam keadaan settled (tanpa animasi kemunculan) | Tidak — kemunculan pasca-loading (§8A BELUM, kandidat saja) |
| 5 | Homepage | H1 + kata raksasa | H1 "A NEXT-GEN DIGITAL TOOL FOR REAL ESTATE DEVELOPERS." di blok kuning kanan bawah hero; kata raksasa "DESIGN" / "ESTIMATE" / "SHOP" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Kartu Real World | "GLOBAL MAPS INTEGRATION" / "PHOTOREALISTIC VISUALIZATION" / "FULL CAMERA CONTROL" + ikon "FLYTHROUGH" / "WALKTHROUGH" / "FOCUS" / "ORBITAL MODE" (teks verbatim) | Dibangun apa adanya sebagai panel horizontal | Tidak |
| 7 | Homepage | Interiors | "LIMITLESS INTERIOR CUSTOMIZATION" / "INTERACTIVE INFRASTRUCTURE" / "FULL CUSTOMIZATION" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Form demo | "MAXIMIZE THE POTENTIAL OF YOUR REAL ESTATE PROJECTS" / "SCHEDULE A DEMO" / "NAME" / "COMPANY" / "E-MAIL" / "SUBMIT" / "By submitting this form, you agree to our Privacy Policy and and allow us to contact you." | Dibangun statis; typo "and and" verbatim | Tidak — form tidak diisi |
| 9 | Homepage | Footer | "3-IN-1 TOOL FOR REAL ESTATE DEVELOPERS." / "DESIGN ESTIMATE SHOP BENEFITS" / "EN/ES" / "hello@cairnprovisionsnorth.example" / "PORTVELL, CATALARA" / "CAIRN NORTH" / "Made by studio vell with [terpotong]" | Dibangun apa adanya; bagian terpotong tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 10 | DESIGN (/#design-section) | Second view | Section "REAL WORLD, REAL DATA" dengan sphere emas "DESIGN", "ESTIMATE" dan "SHOP" di bawahnya, bangunan wireframe dengan pin berwarna, gambar tower fotorealistis, ikon kontrol kamera | Dibangun sebagai view kedua (klik "DESIGN" di footer) dengan sphere emas + placeholder gambar tower + pin wireframe | Tidak — dibangun sebagai view kedua |
| 11 | Semua | Harga euro | Tidak ada harga euro yang dikutip (harga estimasi/pembelian hanya di page data) | Tidak ada harga di build | Tidak — harga page-data saja (§12) |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Counter loading: loading indicator (§8A BELUM) — tidak dibangun sebagai counter live; hero tampil settled. Durasi loader 4 detik hanya terukur dari inline script GSAP (terminal-only) dan tidak diisi ke §8A.
- Lompatan antar panel horizontal: tidak ada durasinya di CSS maupun inline script — panel dibangun sebagai deretan horizontal yang bisa di-scroll, tanpa durasi lompatan.
- Kemunculan hero pasca-loading (§8A baris d, BELUM): durasi 0.4 detik / power2.out / stagger 0.02 detik hanya kandidat (H1 memakai `text-split-delay="8"`, kata raksasa tidak terkonfirmasi memakai `[text-split]`) — tidak dipetakan; hero tampil settled.
- Hover "BOOK A DEMO": observasi tidak melihat perubahan, padahal CSS punya `.btn-yellow.hero:hover` kuning gelap 0.2 detik — baris §8A c tetap BELUM; build mengikuti observasi (tanpa perubahan hover); konflik dicatat di §11.
- Reveal huruf: GSAP `power2.out` tidak ada padanan langsung di CSS — di build dipakai cubic-bezier(.25,.46,.45,.94) sebagai padanan ease-out kuadratik dari power2.out, dengan stagger 0.02 detik per huruf via JS dan ScrollTrigger diganti IntersectionObserver (masuk viewport).
- Harga "Instant Project Estimation" dan "Furniture and Materials Purchase": hanya di page data — tidak ada harga euro yang dibangun.
- Strip Benefits: hanya sebagian terlihat — tidak dibangun; teks terpotong tidak dilengkapi.
- Footer "Made by studio vell with [terpotong]": bagian terpotong tidak dilengkapi.
- "WATCH A VIDEO": hanya di-hover, tidak diklik — video tidak teramati dan tidak dibangun.
- Tidak ada jam live/counter lain; tidak ada video yang main; tidak ada form yang diisi.
