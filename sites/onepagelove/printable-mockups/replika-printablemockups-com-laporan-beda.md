# Laporan Beda — Traceline 70 (gabungan No. 531)

Perbandingan antara situs asli (laporan inspeksi batch 67) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll fade/slide seksi | Seksi fade/slide masuk saat memasuki viewport | Reveal via IntersectionObserver, 0.8s cubic-bezier(.2,.7,.2,1), dari translateY(12px) + opacity 0 | Tidak — 0.8s adalah nilai kandidat `.reveal`/`rise` dari CSS situs, di-disclose di §11 spec; pemicu scroll tidak terkonfirmasi dari kode; §8A tetap "tidak tercatat" |
| 2 | Homepage | Sticky header | Header tetap menempel di atas saat scroll | Header `position: sticky`, tetap terlihat saat scroll | Tidak — state posisi, bukan animasi gerak |
| 3 | Homepage | Hover tombol hero | Tidak ada perubahan terlihat (dites 2×) | Tidak ada perubahan saat hover | Tidak — konsisten dengan observasi |
| 4 | Homepage | Builder overlay (panah dashed + pill) | Statis di screenshot; tidak ada gerak tertangkap | Panah dashed + pill label statis di atas preview builder | Tidak — konsisten dengan observasi |
| 5 | Homepage | Thumbnail lembar template (5) | Lembar kertas putih dengan gambar garis device-frame | Placeholder berlabel "[GAMBAR] Traceline 70 mockup sheet" | Tidak — gambar asli tidak tersedia |
| 6 | Homepage | Kartu "03" starting-points | Tidak pernah terlihat di screenshot mana pun | Tidak dibangun | Tidak — kartu tidak teramati (§12) |
| 7 | Homepage | Kartu "06" Sketchpad | Kata "Sketchpad" dan "dot · grid · lined" saling bertumpuk di screenshot | Keduanya ditampilkan berurutan tanpa tumpukan | Tidak — rendering build, di-disclose di §11 spec |
| 8 | Homepage | Teks terpotong | Beberapa kalimat terpotong di tepi kartu/viewport | Ditampilkan apa adanya sampai bagian yang terlihat, tanpa dilengkapi | Tidak — sesuai aturan verbatim |
| 9 | Homepage | Jawaban 5 FAQ tertutup | Jawaban tidak pernah terlihat di screenshot | Hanya pertanyaannya yang dibangun, tanpa jawaban | Tidak — jawaban tidak teramati (§12) |
| 10 | Builder (#builder) | Panel builder tertanam | Panel "Traceline 70", "Save as PDF", tab DESKTOP/MOBILE/WEARABLE & XR/LARGE SCREENS, pill "Drag device frames"/"Arrange layouts"/"Export PDF", kanvas outline ponsel + jam di lembar bertitik | Dibangun sebagai seksi anchor #builder dengan elemen yang sama; kanvas digambar ulang dengan outline sederhana | Tidak — tab tidak diklik saat observasi, dibangun statis sebagai label |
| 11 | Builder | Teks terminal | "git clonehttps://traceline70.example" (tanpa spasi), "✓ready onhttps://traceline70.example" | Disalin verbatim persis, termasuk tanpa spasi | Tidak |
| 12 | Semua | Harga | Tidak ada harga di homepage | Tidak ada harga di build | Tidak |
| 13 | Semua | Cookie / pop-up / chat | Tidak ada modal cookie, pop-up, atau chat widget yang terlihat | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu "03" starting-points: tidak pernah terlihat di screenshot; tidak dikutip dan tidak dibangun.
- Jawaban 5 FAQ tertutup: tidak pernah terlihat; hanya pertanyaan yang dibangun.
- Gambar lembar template dan sketsa device di builder: diganti placeholder berlabel "[GAMBAR]"; kanvas builder digambar ulang dengan outline sederhana.
- Teks terpotong: ditampilkan apa adanya, tidak dilengkapi.
- Durasi fade/slide scroll: §8A "tidak tercatat"; build memakai nilai kandidat 0.8s `.reveal`/`rise` dari CSS situs dengan disclosure di §11 spec.
- Harga: tidak ada yang teramati; tidak ada harga di build.
