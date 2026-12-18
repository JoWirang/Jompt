# Prompt Final — Beacon Labs 60 iOS Beacon Labs 60 & Success (batch 283, #1411, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs60.example — dicek terminal 1 Des 2026, halaman Mobbin 481.652 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Beacon Labs 60 — tidak ada file CSS layar Beacon Labs 60 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, header, H1, kartu badge, kartu aktivitas) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; header "Your Signals" (chevron "‹" di kiri atas); kartu tengah gradien lavender sangat pucat (hati plum di dalam lingkaran, H1 "Your badge is active", teks badge, "Your recent activity", penjelasan badge dengan "4 of these" tebal); dua kartu aktivitas bawah berdampingan yang terpotong di bawah (kiri: header mauve "You’re verified", "Selfie Verification", "Get verified to help show that you look like your photos"; kanan: ikon dua orang, "Move forward", "A match confirmed as ‘We Met’, or the chat moved off Beacon Labs 60"); TIDAK ADA home indicator, TIDAK ADA tab bar, TIDAK ADA tombol CTA.

## Layar (urutan baca)
1. Status bar "9:41".
2. Header: "Your Signals".
3. H1: "Your badge is active".
4. "You’ve engaged with thoughtfulness and followed things through on Beacon Labs 60. It’s now on your profile."
5. "Your recent activity".
6. "Your badge reflects your activity over the past 30 days. When 4 of these are met, it becomes active. Most are met by doing them regularly, not just once."
7. "You’re verified" / "Selfie Verification" / "Get verified to help show that you look like your photos".
8. "Move forward" / "A match confirmed as ‘We Met’, or the chat moved off Beacon Labs 60".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan hati dibangun sebagai karakter/bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Apostrof keriting (’) di "You’ve"/"You’re" dan tanda kutip keriting (‘ ’) di "‘We Met’" dibangun persis sebagaimana di laporan. Kartu aktivitas bawah dibangun terpotong di titik yang sama seperti file sumber (tanpa sudut bawah membulat); strip "Beacon Labs 60 / curated by Mobbin" TIDAK dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "Your Signals" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | H1 "Your badge is active" + hati plum (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Teks badge "You’ve engaged..." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | "Your recent activity" + penjelasan badge (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Dua kartu aktivitas bawah terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tidak ada home indicator / tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 60 iOS Beacon Labs 60 & Success Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Beacon Labs 60 & Success".
- Terminal: halaman Mobbin 481.652 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Bagian bawah dua kartu aktivitas terpotong di file sumber (strip "Beacon Labs 60 / curated by Mobbin" TIDAK dibangun); logo Beacon Labs 60 di samping H1 Mobbin tidak terverifikasi.
