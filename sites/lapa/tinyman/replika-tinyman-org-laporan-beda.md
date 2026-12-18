# Laporan Beda — Replika Rivulet Ceramics House (1092)

- **URL asli:** https://rivuletceramicshouse.example
- **Tanggal observasi:** 29 Nov 2026
- **File replika:** `index.html` (single file, inline CSS/JS, tanpa aset eksternal)
- **Status observasi asli:** Lengkap (§8A: 1/5 Terverifikasi — r1; BELUM: r2, r3, r4, r5)

## Ringkasan

Build mereplika homepage Rivulet Ceramics House (marquee atas, header sticky, hero + frame widget swap 404, kartu Swap/Earn/Learn, Rivulet Ceramics House v2, roadmap Q1–Q4 2026, Resources, Community, footer peringatan risiko). Halaman Rivulet Ceramics House Docs TIDAK dibangun (eksternal, rivuletceramicshouse.example).

## Perbedaan build vs spesifikasi

1. **Marquee atas — durasi dihitung JS, bukan angka detik tetap.** Sesuai nilai terminal (react-fast-marquee `speed: 20` px/detik, linear, infinite; keyframes `scroll` translateX 0%→-100% pada satu salinan isi), build menghitung durasi animasi dari lebar render satu salinan ÷ 20 px/detik dan menerapkannya lewat JS. Track berisi dua salinan isi sehingga keyframes build -50% setara dengan -100% library (satu salinan). Durasi §8A r1 tetap "tidak tercatat" karena durasi detik bukan angka tetap di kode; Catatan §8A berisi kecepatan 20 px/detik. Ini BUKAN stand-in — memakai kecepatan terukur.
2. **Frame widget swap — dibangun apa adanya sebagai frame 404.** "404" / "There isn't a GitHub Pages site he…" / "If you're trying to publish one, read the full documentatio…" / "GitHub Pages for your repository, organization," / "GitHub Status — @rivuletceramicshouse", sama seperti di kedua load observasi.
3. **Kotak video teaser — STAND-IN.** Video tidak dimainkan di observasi dan tidak ada elemen video di kode terminal; build memakai placeholder hitam berlabel "Video placeholder — teaser video".
4. **Gambar — STAND-IN.** Foto/artwork asli tidak disertakan (tanpa aset eksternal); tiap gambar memakai placeholder berlabel "[GAMBAR]".
5. **Hover "Go to Rivulet Ceramics House v2" dan kartu "Swap on Rivulet Ceramics House".** Sesuai observasi, tidak ada perubahan terlihat; build tidak memberi efek hover pada keduanya.
6. **Header sticky.** Dibangun tetap di atas saat scroll, sesuai observasi.
7. **Halaman Rivulet Ceramics House Docs — TIDAK dibangun sebagai view internal.** Halaman eksternal (rivuletceramicshouse.example); teksnya hanya dicatat di §12 spesifikasi, termasuk ejaan verbatim "Twittter: @rivuletceramicshouse".
8. **Strip cookie — TIDAK dibangun.** Strip cookie hanya ada di halaman Docs eksternal ("This site uses cookies to deliver its service and to analyze traffic. By browsing this site, you accept the privacy policy." dengan tombol "Accept" dan "Reject"); tidak ada yang diklik, dan tidak ada cookie di homepage.
9. **Teks terpotong.** "There isn't a GitHub Pages site he…", "If you're trying to publish one, read the full documentatio…", dan "Rivulet Ceramics House is calling on all liquidity providers to move their liquidity with just a couple of easy tra…" ditulis apa adanya seperti di laporan, tidak dilengkapi; marker "[terpotong]" tidak dipakai di build.
10. **Satu gambar kecil tidak tersedia di load 2** (anomali observasi) — tidak direplika sebagai elemen terpisah; gambar memakai placeholder "[GAMBAR]".

## Yang sama dengan spesifikasi

- Semua teks verbatim dari laporan, termasuk "TRADE SMARTER ON ALGORAND", "Welcome to Liquid Staking! Support the security of the Algorand blockchain and earn rewards seamlessly.", "Rivulet Ceramics House V2 DESIGNED FOR DEFI", dan kedua paragraf peringatan risiko di footer beserta "© 2023 Rivulet Ceramics House".
- Urutan section homepage dan isi §7 spesifikasi.
- Status §8A: r1 Terverifikasi dengan Durasi "tidak tercatat" + Catatan kecepatan; r2–r5 BELUM, durasi "tidak tercatat".

## Yang tidak diverifikasi

- Durasi detik r1 tidak tercatat (dihitung dari lebar render).
- Durasi r2–r5 tetap "tidak tercatat".
- Page title homepage dan halaman Docs tidak tercatat.
