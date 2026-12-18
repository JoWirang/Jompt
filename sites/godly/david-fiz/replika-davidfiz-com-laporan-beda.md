# Laporan Beda — Kestrel Studio Craft (replika vs situs asli)

- **URL:** https://kestrelstudiocraft.example
- **JENIS SITUS:** Portofolio desainer / mosaik tile
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-davidfiz-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage mosaik grid; tab "About" tetap menampilkan grid Design, sesuai observasi)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Grid mosaik | Karya asli (foto tato, cityscape, identitas Kunsthalle Basel, still fashion, antarmuka Arrival) | Blok placeholder berlabel dengan teks di dalam tile yang dikutip apa adanya — karya asli tidak disalin | Ganti placeholder dengan karya asli bila tersedia | Medium |
| 3 | Homepage | Video tile | Tile berupa video (autoplay muted+loop by design, menurut kode situs); di browser observasi gagal putar ("Unable to play media"), hanya still frame terlihat | Still frame berlabel "Video placeholder — video tidak dapat diputar di browser observasi" (tidak ada elemen video) | Tidak ada — pemutaran video tidak teramati; kegagalan putar adalah soal browser observasi, dicatat di §11 | — |
| 4 | Homepage | Grid mosaik | Grid tampil setelah sekitar 4 detik (intro overlay); tile muncul saat masuk viewport dengan celah hitam saat dimuat (loading) | Grid langsung menampilkan placeholder berlabel (loading/intro tidak dibangun) | Amati ulang mekanisme load bila diperlukan; loading adalah loading, bukan animasi terverifikasi (r1/r2 BELUM) | Low |
| 5 | Homepage | Pil mengambang | Pil fixed; geser indikator segmen 0,42 detik + fade panel 200 ms (nilai terminal) saat ganti tab | Pil fixed di atas grid; klik "About" tetap menampilkan grid Design (sesuai observasi); tidak ada animasi geser/fade (r4/r5/r6 BELUM) | Nilai terminal dicatat di section INSPEKSI TERMINAL; jangan bangun animasi dari nilai itu selama baris §8A BELUM | Low |
| 6 | Homepage | Pil mengambang | Tombol "Available for contract work" (klik menyalin alamat email — tidak diklik) dan tab "Photography" (tidak diklik) | Tampil sebagai teks; tidak berfungsi di build (klik BELUM TERAMATI) | Cek perilaku klik di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk semua teks di dalam tile: "O-SEXY ★★★", "lle Basel", "Kunst...", "Architekturmuseum" / "SAM", "Steinenberg 7 / 4001 Basel, Switzerland", "KUNSTHALLE BASEL", "©kunsthallebasel / kunsthallebasel.ch", "Menu" / "Visit", "Host For Artists. / Art For All", "Current Exhibitions", "Neïl Beloufa / Humanities / 04. Oct 2024 – 19. Jan 2025", "Marie Matusz / Canons & Continents / 20. Sep 2024 – 17. Aug 2025", "Sandra Mujinga / Time as a Shield / 30. Aug 2024 –", "Program 2025", "Werkstatt Sessions", "Basler Kunstverein", "Lala Nasser / Xioma. / CCLXXXVII", "2021", "PRODUCTS" / "TECHNOLOGIES" / "COMPANY" / "POWERED BY ARRIVAL" / "INVESTORS", "The New Method / This is the next transport revolution", "Balenciaga x Arrival / A collaboration made in the future", "EXPLORE →", "Vehicle Voice Commands / A deep-dive into why", "Decline", "ARRIVAL" / "⚡99% 224 mi 12:30" / "Good morning" / "Next 8 St Georges Cottages, Glasshill St, SE1 0SH", "Temperature" / "18°" / "A/C" / "Direction" / "Circulation Close cycle" / "Fan speed Auto", "Charging completes at: (...)" / "Hold to pause charging", "40%" / "Trip A 456 mi" / "Energy consumed: 3456 kWh / Average: 456 kW/mi" — termasuk yang terpotong di tepi tile, tidak dilengkapi.
- Pil mengambang: "Design" (terpilih) / "Photography" / "About" kiri atas, "Available for contract work" kanan atas.
- Tidak ada headline hero, body copy, atau footer — grid berakhir setelah tile Arrival, sesuai aslinya.
- Klik tab "About" tetap menampilkan grid Design yang sama — sesuai observasi.
- Animasi §8A r1–r7: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.
- Tidak ada banner cookie / modal — sesuai aslinya (tidak ada yang terlihat).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi tab "Photography" (hanya di-hover, tidak diklik).
- Perilaku klik tombol "Available for contract work" (menyalin alamat email — tidak diklik).
- Teks lengkap di dalam tile selain yang dikutip (termasuk yang terpotong di tepi tile).
- Durasi / easing baris §8A r1, r2, r3, r4, r5, r6, r7 (tidak tercatat).
- Tablet dan mobile: not verified.
