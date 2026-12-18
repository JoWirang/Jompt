# PROMPT FINAL — Driftless West

Buat replika 1:1 situs Driftless West (https://driftlesswest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage termuat (load) | Load | Situs tidak pernah termuat — hanya halaman error Cloudflare 522 yang tampil di kedua environment | Tidak ada | TIDAK ada |
| 2 | Header situs tampil | Load | Tidak ada header Driftless West yang pernah terlihat; sifat sticky tidak dapat dinilai | Tidak ada | TIDAK ada |
| 3 | Hero / H1 situs tampil | Load | Tidak ada hero Driftless West yang pernah terlihat; satu-satunya H1 adalah H1 halaman error "Connection timed out" | Tidak ada | TIDAK ada |
| 4 | Section homepage berurutan | Scroll | Tidak ada section Driftless West yang dapat dicatat; halaman error muat dalam satu viewport | Tidak ada | TIDAK ada |
| 5 | Harga / statistik tampil | Load | Tidak ada harga atau statistik Driftless West yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |
| 6 | Footer situs tampil | Load | Tidak ada footer Driftless West yang terlihat; hanya baris footer halaman error Cloudflare | Tidak ada | TIDAK ada |
| 7 | Cookie dialog / pop-up / loader | Load | Tidak ada loader, cookie dialog, atau pop-up Driftless West yang terlihat — halaman error adalah keseluruhan halaman | Tidak ada | TIDAK ada |
| 8 | Animasi antar screenshot | Load / Scroll | Halaman error statis dan identik di setiap load; hanya timestamp dan Ray ID yang berubah | Tidak ada | TIDAK ada |
| 9 | Sub-page /pricing, /about, /blog, /contact, /careers termuat | Load | Kelima path mengembalikan halaman error Cloudflare 522 yang sama di kedua environment; 404, redirect, atau konten asli tidak dapat dibedakan | Tidak ada | TIDAK ada |
| 10 | Host www (driftlesswest.example) termuat | Load | Host www mengembalikan error Cloudflare 525 "SSL handshake failed", bukan konten Driftless West | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 0 gerakan. Belum teramati: 0 gerakan. Tidak ada: 10 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://driftlesswest.example — dicek terminal 27 Nov 2026, homepage 16 byte (HTTP 522, 2 percobaan termasuk 1 retry yang diizinkan). BELUM TERAMATI — terminal diblokir (Cloudflare Error 522, origin timeout), nilai CSS tidak bisa diambil. Tanpa bypass.
- Font: BELUM TERAMATI
- Warna token: BELUM TERAMATI
- Prompt box / elemen utama: BELUM TERAMATI
- Durasi & easing: BELUM TERAMATI — tidak ada nilai yang bisa diukur.
- Layout & mobile: BELUM TERAMATI
- Yang BELUM TERAMATI: seluruh nilai CSS — homepage mengembalikan Cloudflare Error 522 di kedua percobaan curl (konsisten dengan observasi browser: Error 522 di kedua environment, Error 525 di host www). Situs Driftless West sendiri tidak pernah termuat; replika tetap note page "WAJIB diganti seluruhnya".
