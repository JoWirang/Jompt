# Prompt Final — Bramble Labs 57 iOS Bramble Labs 57 (batch 274, #1368, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs57.example — dicek terminal 1 Des 2026, halaman Mobbin 541.093 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Bramble Labs 57 — tidak ada file CSS layar Bramble Labs 57 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, header, baris perintah, kartu Bramble Labs 57, pill kode, baris Approve/Deny, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: status bar putih "9:41" + ikon sinyal/Wi-Fi/baterai; header translusen "‹" + "@bramblelabs57 Create a full…" (terpotong) + pill compose "•••"; body chat: "Ran 2 commands ›" + ringkasan paragraf 1, "Ran 4 commands ›" + ringkasan paragraf 2, "Running qlmanage -t -s 1200 -o render_cal… ›" (terpotong); kartu Bramble Labs 57 putih: H1 "Do you want to allow Quick Look to render the DOCX preview for visual verification outside the sandbox?", pill kode "/bin/zsh -lc 'qlmanage -t -s 1200 -o rend" (terpotong, tanpa ellipsis), "Approve", "Always approve", "Tell Codex what to do" + "Deny"; strip putih kosong di bawah kartu; tidak ada home indicator.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Header "‹" / "@bramblelabs57 Create a full…" / "•••".
3. "Ran 2 commands ›" + ringkasan paragraf 1.
4. "Ran 4 commands ›" + ringkasan paragraf 2.
5. "Running qlmanage -t -s 1200 -o render_cal… ›".
6. H1 kartu Bramble Labs 57 + pill kode + "Approve" / "Always approve" / "Tell Codex what to do" / "Deny".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Do you want to allow Quick Look to render the DOCX preview for visual verification outside the sandbox?". Dua paragraf body chat DIRINGKAS menjadi paragraf ringkasan Indonesia "Ringkasan laporan:..." (bukan dibangun verbatim). String yang terpotong dibangun persis sebagaimana terpotong ("@bramblelabs57 Create a full…", "Running qlmanage -t -s 1200 -o render_cal…", pill kode yang berakhir "… -o rend" tanpa ellipsis). Fragmen redup di balik header TIDAK dibangun. "Ran 2 commands ›" / "Ran 4 commands ›" adalah label, BUKAN durasi; "1200" adalah parameter, BUKAN durasi. Ini persetujuan dalam aplikasi (Codex/Quick Look), BUKAN sheet Bramble Labs 57 sistem iOS native. TIDAK ADA home indicator.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "@bramblelabs57 Create a full…" + tombol "‹" / "•••" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris "Ran 2 commands ›" + ringkasan paragraf 1 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris "Ran 4 commands ›" + ringkasan paragraf 2 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris "Running qlmanage -t -s 1200 -o render_cal… ›" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu Bramble Labs 57 — pertanyaan H1 + pill kode (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris "Approve" / "Always approve" / "Tell Codex what to do" / "Deny" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 57 iOS Bramble Labs 57 Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", tag "Bramble Labs 57", "Uploading & Downloading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 541.093 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Paragraf chat diringkas; string terpotong dibangun apa adanya; fragmen redup tidak dibangun.
