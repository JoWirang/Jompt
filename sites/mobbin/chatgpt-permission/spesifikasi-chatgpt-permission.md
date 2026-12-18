# Spesifikasi — Bramble Labs 57 iOS Bramble Labs 57 (batch 274, #1368, Mobbin)

- Mobbin: https://bramblelabs57.example
- Judul halaman Mobbin: "Bramble Labs 57 iOS Bramble Labs 57 Screen". Breadcrumb: "Explore › Mobile › Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar putih di seluruhnya; header translusen di atas; body chat satu kolom rata kiri; kartu Bramble Labs 57 putih membulat mengambang di paruh bawah layar; strip putih kosong pendek di bawah kartu. Sudut atas dan bawah membulat. Tidak ada home indicator.

## §2 Header & footer
- Status bar (tepi atas, latar putih): kiri "9:41" hitam tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal (terisi hitam), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Header / navigation bar, di bawah status bar: bar putih translusen. Kiri: tombol lingkaran putih dengan chevron hitam menunjuk ke kiri "‹". Tengah, hitam tebal, terpotong: "@bramblelabs57 Create a full…" (terpotong, ditandai dengan "…" di gambar). Kanan: pill putih membulat yang berisi ikon persegi-dengan-pensil / compose di kiri dan "•••" (tiga titik) di kanan.
- Teks redup di balik header: dua atau tiga baris teks chat sebelumnya terlihat menembus navigation bar putih yang translusen dan hanya sebagian terbaca. Fragmen yang terbaca adalah "… code into the macOS …", "… blocked by the sandbox.", "… is the workspace." dan "MacBook-Pro.local". Sisa baris-baris itu tidak terbaca / tertutup oleh blur header. Fragmen ini TIDAK dibangun (hanya dicatat di sini).
- Tidak ada home indicator, tab bar / navigation bawah, keyboard, tombol kirim, sidebar Bramble Labs 57, model picker, tombol suara/dikte, avatar pengguna, dialog Bramble Labs 57 sistem iOS apa pun, harga, persentase, tanggal, atau heading lain selain judul terpotong "@bramblelabs57 Create a full…" di layar ponsel.

## §3 Bagian layar
- Body, atas ke bawah, dalam urutan baca — semua teks rata kiri, hitam di atas putih, dengan baris sekunder abu-abu:
  - Baris abu-abu: "Ran 2 commands ›"
  - Paragraf hitam (paragraf 1): isi laporan — struktur paket DOCX dan XML terurai dengan bersih; langkah render yang diperlukan sedang dijalankan; jika LibreOffice tidak tersedia di lingkungan ini, hasil QA visual akan dilaporkan tidak bisa diselesaikan, bukan diklaim lolos. Di build, paragraf ini DIRINGKAS menjadi paragraf ringkasan Indonesia (bukan dibangun verbatim).
  - Baris abu-abu: "Ran 4 commands ›"
  - Paragraf hitam (paragraf 2): isi laporan — renderer plugin tidak bisa dimulai karena dependensi imaging Python hilang; renderer Quick Look macOS dicoba sebagai pemeriksaan visual alternatif, memakai file .docx final yang sama (".docx" ditampilkan dalam huruf gaya kode abu-abu). Di build, paragraf ini DIRINGKAS menjadi paragraf ringkasan Indonesia (bukan dibangun verbatim).
  - Baris abu-abu, terpotong: "Running qlmanage -t -s 1200 -o render_cal… ›"
- Kartu / dialog Bramble Labs 57, paruh bawah layar: kartu persegi panjang membulat putih dengan bayangan lembut dan border abu-abu sangat muda, inset dari tepi kiri dan kanan layar dan mengambang di atas chat. Di dalamnya, atas ke bawah:
  - Pertanyaan tebal, tiga baris: "Do you want to allow Quick Look to render the DOCX preview for visual verification outside the sandbox?"
  - Pill kode abu-abu pucat, teks monospace abu-abu, terpotong di tepi kanan pill tanpa ellipsis yang ditampilkan: "/bin/zsh -lc 'qlmanage -t -s 1200 -o rend" — [terpotong di gambar sumber; sisanya tidak terlihat]
  - Baris teks hitam polos: "Approve"
  - Baris teks hitam polos di bawahnya: "Always approve"
  - Baris bawah kartu: di kiri, ikon outline paperclip / lampiran abu-abu diikuti teks abu-abu pucat "Tell Codex what to do"; di kanan, "Deny" dalam tombol pill abu-abu sangat pucat, dengan teks abu-abu.
- Di bawah kartu: strip pendek layar kosong putih / abu-abu sangat muda polos, lalu sudut bawah membulat gambar ponsel. Tidak ada teks, ikon, atau kontrol lain yang muncul di sana.
- Prompt yang terlihat adalah persetujuan dalam aplikasi Bramble Labs 57/Codex untuk Quick Look, bukan sheet Bramble Labs 57 sistem iOS native (tidak ada dialog sistem iOS "Allow … to …?" yang ditampilkan).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "‹", "@bramblelabs57 Create a full…" (terpotong), "•••".
- "Ran 2 commands ›".
- Ringkasan paragraf 1 (lihat §3).
- "Ran 4 commands ›".
- Ringkasan paragraf 2 (lihat §3).
- "Running qlmanage -t -s 1200 -o render_cal… ›" (terpotong).
- H1: "Do you want to allow Quick Look to render the DOCX preview for visual verification outside the sandbox?" (satu H1 — pertanyaan tebal di kartu Bramble Labs 57).
- "/bin/zsh -lc 'qlmanage -t -s 1200 -o rend" (terpotong, tanpa ellipsis).
- "Approve", "Always approve".
- "Tell Codex what to do", "Deny".

## §5 Formulir
- Tidak ada kolom input. Baris "Approve" / "Always approve" / "Deny" dan kolom "Tell Codex what to do" adalah interaksi layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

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

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (tidak ada foto/ilustrasi di layar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 57 iOS Bramble Labs 57 Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", tag "Bramble Labs 57", "Uploading & Downloading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (541.093 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 57, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Dua paragraf body chat DIRINGKAS menjadi paragraf ringkasan Indonesia di build (bukan dibangun verbatim), sesuai catatan laporan observasi.
- String yang terpotong di sumber dibangun persis sebagaimana terpotong: judul header "@bramblelabs57 Create a full…", baris "Running qlmanage -t -s 1200 -o render_cal…", perintah di pill kode yang berakhir "… -o rend" (terpotong tanpa ellipsis). Perintah lengkap tidak bisa diverifikasi dan tidak ditebak.
- Fragmen teks redup di balik header translusen ("… code into the macOS …", "… blocked by the sandbox.", "… is the workspace.", "MacBook-Pro.local") TIDAK dibangun; teks penuh baris-baris itu tidak bisa diverifikasi.
- "Ran 2 commands ›" / "Ran 4 commands ›" adalah label, BUKAN durasi; "1200" di perintah adalah parameter, BUKAN durasi.
- Tidak ada home indicator di layar ini; ini persetujuan dalam aplikasi (Codex/Quick Look), BUKAN sheet Bramble Labs 57 sistem iOS native.
