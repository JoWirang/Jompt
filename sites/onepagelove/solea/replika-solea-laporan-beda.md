# Laporan Beda — KinetixOps 47 (Free DJ KinetixOps 47 for Mac)

- **URL:** https://kinetixops47.example (tidak ada redirect)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh; anchor #engine dibuka sebagai halaman kedua)
- **Hasil:** Build meniru homepage satu halaman (semua link nav adalah anchor) dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Foto / waveform asli** — gambar asli tidak tersedia; diganti panel placeholder deskriptif berlabel (pita waveform biru bertitik dibuat dari pola titik CSS berlabel "[photo: large dotted blue waveform band]") karena aset gambar asli tidak tersedia.
2. **String scramble tengah animasi** — "Live, free, on yous 2nx'" adalah artefak animasi letter-scramble yang tertangkap di tengah load, BUKAN copy situs. Di build, heading hero di-scramble saat load lalu berakhir menjadi teks normal yang bisa dibaca ("DJing, reinvented. Live, free, on your Mac."), sesuai keadaan akhir di situs asli. String acak itu tidak dijadikan teks final di mana pun.
3. **Label langkah seksi 03 "How it works"** — laporan mencatat tiga label langkah ("Analysis", "KinetixOps 47", "USB stick") tanpa memetakan label mana ke langkah mana. Di build ketiga label ditulis sekali sebagai baris "Analysis · KinetixOps 47 · USB stick" di atas 4 langkah, tanpa pemetaan ke langkah tertentu (tidak diinvent).
4. **Countdown Automix restart** — laporan hanya mencatat countdown turun "0:32" → "0:24". Di build countdown turun dari "0:32" lalu restart di "0:32" setelah mencapai "0:00" (pilihan implementasi agar demo tetap "live"; perilaku restart bukan data observasi).
5. **Countdown deck** — waktu tersisa deck A ("-3:42") dan deck B ("-5:01") menghitung mundur (JS) dari nilai awal yang teramati; berhenti di "0:00" (perilaku setelah habis bukan data observasi).
6. **Counter Engine** — di build count up dari 0 ke angka settled (120 fps, 5.3 ms, sekitar 1 s, 0 dropouts, 0 accounts) saat seksi terlihat, dan kembali 0 saat tidak terlihat; nilai tengah yang tertangkap saat observasi ("36 fps"/"1.6 ms", "106 fps"/"4.7 ms"/"1 s") dicatat di spesifikasi §7.10 dan §8A, bukan dirender sebagai nilai tetap.
7. **Daftar hasil Command palette** — laporan mencatat dua state: 6 opsi ("Commands Sync deck A S" terpilih, dst.) lalu menyusut jadi 2 opsi di tampilan berikutnya ("Sync deck A", "Sync deck B"). Di build dirender state awal 6 opsi; state 2 opsi dicatat di spesifikasi §7.9, bukan dirender.
8. **Tab "Prepare ⌘2" / "Export ⌘3"** — isi kedua tab TIDAK teramati; di build hanya tombol tab yang dirender (data-dead), tanpa panel konten.
9. **Daftar controller "N more"** — tombol "2 more" / "51 more" / "7 more" TIDAK diklik saat observasi; di build tombol dirender data-dead, daftar tambahan tidak ada.
10. **Jawaban FAQ Q2–Q9** — tertutup dan tidak dibaca saat observasi; di build hanya pertanyaan yang dirender (data-dead), tanpa jawaban yang diinvent.
11. **Footer "© 2026 yungfrish."** — ditampilkan dengan spasi normal seperti terlihat di layar; bentuk tanpa spasi di ekstraksi ("©2026yungfrish.macOS 15 or later · Apple Silicon.") hanya artefak ekstraksi, dicatat di spesifikasi §7.13 dan §12.
12. **Pernyataan "Why KinetixOps 47"** — lanjutannya tidak terbaca saat observasi; di build ditulis sampai "…for everything that is…" lalu panel berlabel "[panel: warm paper white — statement continues, not readable in observation]".
13. **Judul tab** — judul tab homepage ("Free DJ KinetixOps 47 for Mac with live KinetixOps 47 · KinetixOps 47") dipakai sebagai `<title>` build; tidak ada judul tab halaman kedua karena anchor Engine bukan halaman terpisah.
14. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build dipakai nama warna CSS saja. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
15. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead ("Download", "Download for Mac", "See it play", "Sound off", tab Prepare/Export, tombol "N more", "Record reel", "Stop automix", tombol key, tombol stem/FX, pertanyaan FAQ Q2–Q9, "Release notes", "Feedback", "Changelog", "Imprint", "Privacy", "Terms of use"). Nav anchor (Perform / Workflow / Modes / Controllers / Features / Engine / FAQ) dan link footer yang merujuk seksi yang sama berfungsi sebagai anchor.
16. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
17. **Teks yang terpotong** — semua teks yang terpotong di laporan (body hero "pla…", body Perform "…a mixer between t…", "Mirr…", langkah 01/03/04, body panel Perform "Automix take…", body Controllers "…with four c…", catatan controller "…published specificatio…", body tile "Drop the…"/"Less fixing, m…", jawaban Q1 "dow…", teks footer "key…", trademark "…Pioneer DJ is a trademark of…") ditulis di build sampai titik terpotong, tidak dilengkapi.

## Catatan verifikasi (self-check)

- §8A spek ↔ prompt-final byte-identik: 20 baris (6 Terverifikasi / 14 BELUM TERAMATI); semua durasi "tidak tercatat".
- Verbatim spot-check (normalisasi entitas/tag/apostrof): spek 211/211, build 211/211.
- `node --check` JS inline build: lolos.
- Nol kode hex, nol rgb()/rgba(), font generik saja (sans-serif/serif/monospace), nol CSS text-transform di keempat file.
