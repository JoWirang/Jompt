# Prompt Final — Clearway 22 iOS Clearway 22 (batch 269, #1344, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway22.example — dicek terminal 1 Des 2026, halaman Mobbin 542.113 byte, CSS 5 file, total 216.117 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Clearway 22 — tidak ada file CSS layar Clearway 22 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, daftar aktivitas, pesan dikutip, tab bar, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar putih; status bar "9:41"; header "Clearway 22" (H1) + tombol "…"; label "Recent Activity"; daftar 5 item dengan tombol "Send Message" pada item 1–4 + kutipan terpotong pada item 5; tab bar Home (lencana "1") / Clearway 22 (terpilih) / You; home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "Clearway 22" (H1) + tombol "…".
3. "Recent Activity".
4. Item 1 "Send a message to your new friend, kyia 🤍!" — "22h" — "Send Message".
5. Item 2 "kyia 🤍 accepted your friend request." — "1d" — "Send Message".
6. Item 3 "Techie Girl (Ui/Ux) accepted your friend request." — "2d" — "Send Message".
7. Item 4 "Alex accepted your friend request." — "2d" — "Send Message".
8. Item 5 "Grace Ling! mentioned you in Design Buddies 🐰 - 👀 announcements:" — "3d" + kutipan: "hey buddies! we've been cooking up some wonderful events and more for you! 🥳" / "@clearway22" / "-- **🌿 Events **__" / "• **[Online] dream jobs are a scam**" / "(Wed Sep 4, 3 pm PT (UTC-7)): https://" + "luma.com/…" (terpotong).
9. Tab bar: Home / Clearway 22 / You + home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Avatar dan ikon dibangun sebagai teks/bentuk CSS. Emoji 🤍/🐰/👀/🥳/🌿 dibangun sebagai entity numerik. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Clearway 22". URL "luma.com/…" dibangun TERPOTONG sebagaimana di sumber — akhir URL tidak ditebak. Bagian "For you / Following / Friend suggestions / Follow back" TIDAK dibangun (tidak terverifikasi). TIDAK ADA Dynamic Island (tengah atas putih kosong).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Clearway 22" + tombol "…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label "Recent Activity" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar 5 item aktivitas (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pesan dikutip item 5 (statis, terpotong di sumber) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Bottom tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Clearway 22 iOS Clearway 22 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Date & Time", "Stacked List", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 542.113 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. URL "luma.com/…" terpotong di file sumber; akhir URL tidak bisa dipulihkan. Bagian "For you / Following / Friend suggestions / Follow back" tidak terverifikasi dan tidak dibangun.
