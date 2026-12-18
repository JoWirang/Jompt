# Prompt Final — Bramble Labs 666 iOS Settings & Bramble Labs 666 (batch 281, #1402, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs666.example — dicek terminal 1 Des 2026, halaman Mobbin 521.480 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Bramble Labs 666 — tidak ada file CSS layar Bramble Labs 666 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, blok profil, pill "Get Bramble Labs 666+", kartu Help/Security, baris "Invite friends"/"Personal info", tab bar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41" + panah lokasi; lonceng + ikon QR; blok profil (nama ter-blur, saldo "$" + bar blur, avatar panel); "Member since 2026"; pill "Get Bramble Labs 666+"; kartu "Help Center" / "Security Center"; "Refer a friend" + "Invite friends" / "Get $150 when they join"; "Account" + "Personal info" / "Update details, $ChimeSign & photo"; "Direct deposit setup" terpotong; tab bar Home / "Mov…" / "…eals" / Profile (aktif); TIDAK ADA H1; TIDAK ADA home indicator.

## Layar (urutan baca)
1. Status bar "9:41".
2. (Nama — bar blur; saldo "$" + bar blur.)
3. "Member since 2026".
4. "Get Bramble Labs 666+".
5. "Help Center" / "FAQs or chat with us".
6. "Security Center" / "Protect your account".
7. "Refer a friend" / "Invite friends" / "Get $150 when they join".
8. "Account" / "Personal info" / "Update details, $ChimeSign & photo".
9. "Direct deposit setup" (terpotong).
10. Tab bar: Home / "Mov…" / "…eals" / Profile.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Foto avatar, ilustrasi headset, dan perisai dibangun sebagai panel/karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Nama/saldo dibangun sebagai bar blur (tidak ditebak). Label tab kedua/ketiga dibangun sebagai fragmen persis ("Mov…", "…eals"). "Direct deposit setup" dibangun terpotong. TIDAK ADA `<h1>` yang dibangun (H1 = 0).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Blok profil (nama/saldo ter-blur, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill "Get Bramble Labs 666+" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "Help Center" / "Security Center" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Invite friends" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Personal info" + "Direct deposit setup" terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 666 iOS Settings & Bramble Labs 666 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Settings & Bramble Labs 666", "Avatar".
- Terminal: halaman Mobbin 521.480 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. H1 = 0 (tidak ada judul layar); nama/saldo ter-blur (tidak ditebak); label tab "Mov…"/"…eals" (fragmen, tidak dikonfirmasi); "Direct deposit setup" terpotong.
