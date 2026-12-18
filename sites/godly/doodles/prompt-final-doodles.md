# PROMPT FINAL — Commonplace Lab

Buat replika 1:1 situs Commonplace Lab (https://commonplacelab.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero tampil (Toy Factory) | Load | Hero "TOY FACTORY" huruf bubble kuning + karakter Commonplace Lab tampil | tidak tercatat | Terverifikasi |
| 2 | Load pertama blank putih lalu render | Load | View pertama sempat blank putih (5 gambar pending) sebelum homepage render | tidak tercatat | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll ke Shop / footer | Load | Setelah reload, viewport tetap di section Shop Commonplace Lab dan footer, tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 4 | Dropdown "Ecosystem" | Klik | Dropdown tidak dibuka — isinya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |
| 6 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di homepage maupun sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://commonplacelab.example — dicek terminal 27 Nov 2026, homepage DIBLOKIR: curl mengembalikan halaman "Vercel Security Checkpoint" (25.128 byte; percobaan ulang 25.127 byte — hasil sama). CSS 0 file, total 0 karakter.
- Font: BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil.
- Warna token: BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil.
- Prompt box / elemen utama: BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil.
- Durasi & easing: BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil. Semua durasi §8A "tidak tercatat".
- Layout & mobile: BELUM TERAMATI — terminal diblokir (Vercel Security Checkpoint), nilai CSS tidak bisa diambil.
- Yang BELUM TERAMATI: seluruh nilai CSS — homepage tidak bisa didownload (Vercel Security Checkpoint, 2x percobaan, tanpa bypass).

## GENERATION PROMPT

Bangun replika Commonplace Lab dari spesifikasi di atas. Inspeksi terminal DIBLOKIR (Vercel Security Checkpoint) — semua durasi/easing §8A "tidak tercatat", jangan karang milidetik. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
