# Laporan Beda — MetricFlow East (replika vs asli)

- **URL asli:** https://metricfloweast.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 36. Semua teks yang tercatat di laporan disalin verbatim ke build, termasuk body hero yang terpotong di "enters the ord…" dan kelima paragraf fitur yang terpotong. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang, animasi hanya didekati) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Cutaway 3D isometrik diganti placeholder CSS.** Cutaway plant / server room (dinding dan peralatan abu pucat, peralatan hijau, oranye dan kuning, lampu kecil menyala, alat pemadam kebakaran di dekat pintu) diganti panel placeholder dengan blok peralatan berwarna berlabel dan catatan "[fire extinguisher by the door]". Gambar asli tidak bisa dipakai ulang.
2. **Animasi count-up total didekati, bukan diukur.** Total schedule count-up / count-down antara $84,000 dan $224,100 direplikasi dengan JS; pada load baru total mulai dari $84,000 lalu count up ke $224,100 (sesuai yang teramati: total pertama tertangkap "$84,000" lalu berubah jadi "$224,100"). Durasi count tidak tercatat di laporan ("tidak tercatat"), jadi nilai yang dipakai di build adalah pendekatan, bukan pengukuran asli. Nilai sementara "$84,485" yang tertangkap sesaat setelah klik "BY HAND" adalah momen di tengah animasi count — di build, count-up melewati nilai-nilai antara secara alami, bukan angka settled.
3. **Ilustrasi ruangan berubah mengikuti switch.** Dengan MetricFlow East: berwarna dengan peralatan menyala; BY HAND: abu pucat / monokrom (filter grayscale) dengan satu label "$84,000" di satu unit dan baris lain meredup — sesuai laporan.
4. **Accordion "WHO IT'S FOR" dimulai tertutup semua.** Laporan tidak mencatat heading mana yang terbuka saat pertama load, jadi di build ketiga accordion dimulai tertutup; mengklik satu heading membukanya dan menutup yang lain (sesuai yang teramati).
5. **Tab schedule dan switch audiens data-dead.** Tab "Mechanical", "Electrical", "Plumbing", "Lighting" dan switch audiens "Manufacturers" tampil di layar tapi efek kliknya BELUM TERAMATI, jadi di build dibuat data-dead.
6. **"nottheSKU" tidak ditiru.** Ekstraksi browser merender heading hero "Sell the system, nottheSKU."; screenshot menunjukkan spasi normal ("Sell the system, not" / "the SKU."), jadi di build dipakai spasi normal.
7. **"one line.MetricFlow East" tidak ditiru.** Ekstraksi merender body "ONE JOB" tanpa spasi setelah titik; secara visual ada spasi, jadi di build dipakai spasi normal.
8. **Duplikasi "P-1" tidak ditiru.** Di ekstraksi, "P-1" sempat disebut dua kali dengan kode yang sama; daftar lengkap 9 baris hanya mencantumkannya sekali, dan di build hanya ada satu baris "P-1" — "Pump skid & motor".
9. **Efek hover tidak tercatat.** Efek hover pada tombol/nav di laporan tidak tercatat, jadi di build tidak ada efek hover khusus.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada harga selain jumlah demo schedule.
- Tidak ada form, keranjang, atau checkout.
- Tidak ada banner cookie.
- Tidak ada popup.
- Tidak ada newsletter.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link (lihat spek §8A baris 3–18).
- Isi halaman nav yang tidak dibuka ("Rep agencies", "Manufacturers", "Blog", "Careers").
- Efek klik tab schedule selain "All" dan isi tampilan switch audiens "Manufacturers".
- Durasi animasi count-up / count-down total schedule.
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Teks yang terpotong di laporan (body hero, paragraf fitur, excerpt artikel) — ditulis sampai titik terpotong, tidak dilengkapi.
