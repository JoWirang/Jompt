# PROMPT FINAL — Kestrel Works 93

Buat replika 1:1 situs Kestrel Works 93 (https://kestrelworks93.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tetap terlihat saat scroll (sticky) | Scroll | Header tetap terlihat di atas saat scroll; wordmark "Kestrel Works 93" muncul setelah scroll | header position:fixed top-0 (terverifikasi di HTML mentah) | Terverifikasi |
| 2 | Featured tab berpindah (Messi ke India) | Load | Tab terpilih berpindah dari "02 Lionel Messi" ke "05 India" antar tampilan | featured-progress 7 detik linear (default --auto-ms) | Terverifikasi |
| 3 | Buku hero depan lalu tampak samping | Load | Buku 3D tampak sampul depan hijau gelap di tampilan pertama, lalu tampak samping (spine biru gelap) setelah reload | cover-swing/book-hop 0,78 detik cubic-bezier(.22,1,.36,1) (--ease-spring) | Terverifikasi |
| 4 | Contoh teks search/suggest berubah | Load | Contoh di kotak search berubah ("Nobel Prize in Literature" lalu "Transformer"); contoh di kotak suggest berubah ("Room-temperature superconductors" lalu "The Antikythera mechanism") | random-reel/random-spin 1,15 detik cubic-bezier(.18,.82,.22,1) | Terverifikasi |
| 5 | Ticker live-edit berubah | Load | Ticker berubah ("Huazhong University of Science and Technology · edited 25m ago" lalu "Anna Philipp · edited 10m ago"; approved edits 1,287,819 lalu 1,287,839) | live-pulse 2,2 detik var(--ease-standard) | Terverifikasi |
| 6 | Jumlah artikel footer berubah antar capture | Load | Jumlah artikel terlihat berbeda di tiap capture (6,092,181 / 6,092,140 / 6,013,204 / 0) | counter-appear 0,5 detik ease-in-out | Terverifikasi |
| 7 | Loader / spinner | Load | Tidak ada loader, spinner, atau pesan loading yang terlihat | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 8 | Cookie dialog / banner | Load | Tidak ada cookie dialog, banner, atau pop-up yang terlihat | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 9 | Video hero | Load | Tidak ada video di hero; hero berupa ilustrasi buku 3D | 0 <video> di HTML mentah | TIDAK ada |
| 10 | Pop-up / dialog | Load | Tidak ada pop-up atau dialog yang muncul di halaman mana pun | elemen dialog (contribute modal) ADA di HTML mentah (role="dialog", tersembunyi sampai dipicu) | TIDAK ada |
| 11 | Interaksi bookshelf (pilih buku / panah) | Klik | Bookshelf tidak diklik — apakah memilih buku menampilkan sampul/bacaan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Tujuan tautan "Search" / "Suggest article" / "Sign in" / "Watch live" | Klik | Tautan tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks93.example — dicek terminal 27 Nov 2026, homepage 196.001 byte, CSS 4 file, total 123.385 karakter.
- Font: Newsreader (serif), X-VF (sans).
- Warna token: #141414, #454545, #9ca3af, #e5e7eb.
- Prompt box / elemen utama: tidak ada prompt box. H1 wordmark SVG (height 100px desktop / 64px mobile); header `#site-header` fixed top-0 z-50 h-14 w-full.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | position:fixed (bukan sticky) | — | `<header class="site-header fixed top-0 ...">` di HTML mentah; `.site-header` transition border-color .2s var(--ease-standard) |
| Featured tab auto-advance | 7 detik | linear | animation:featured-progress var(--auto-ms, 7s) linear both |
| Buku hero (cover-swing/book-hop) | 0,78 detik | cubic-bezier(.22,1,.36,1) (--ease-spring) | animation:cover-swing .78s / book-hop .78s var(--ease-spring) both |
| Buku hero mengambang | 8 detik | ease-in-out infinite | animation:book-float 8s ease-in-out infinite |
| Contoh teks search/suggest (random-reel) | 1,15 detik | cubic-bezier(.18,.82,.22,1) | animation:random-reel/random-spin var(--reel-ms, 1.15s) cubic-bezier(.18,.82,.22,1) both |
| Ticker live-edit (live-pulse) | 2,2 detik | var(--ease-standard) infinite | animation:live-pulse 2.2s var(--ease-standard) infinite |
| Counter angka (counter-appear) | 0,5 detik | ease-in-out | animation:counter-appear .5s ease-in-out forwards |
| CTA ripple / sheen | 8–9 detik | linear / ease-in-out infinite | animation:cta-ripple 8s linear infinite; sheen-drift 9s ease-in-out infinite |
| Transisi umum | 0,12–0,4 detik | var(--ease-standard) cubic-bezier(.2,0,0,1) | transition:background-color .12s/.16s/.18s/.2s var(--ease-standard) |
| Easing lain | — | --ease-spring cubic-bezier(.22,1,.36,1); --ease-decelerate cubic-bezier(0,0,0,1); --ease-accelerate cubic-bezier(.3,0,1,1) | definisi var di CSS |

- Layout & mobile: container max-w-[1440px]; wordmark H1 100px desktop / 64px mobile (max-sm); breakpoint min-width 640/768/1024/1280/1536; radius tersering 12px; prefers-reduced-motion:reduce ada (13 aturan).
- Yang BELUM TERAMATI: durasi interaksi bookshelf dan tujuan tautan (tidak diklik saat observasi); tidak ada loader (0 'loader' di HTML dan CSS); tidak ada cookie (0 'cookie' di HTML dan CSS); 0 `<video>` di HTML mentah.
- Catatan: elemen dialog (contribute modal) ADA di HTML mentah (role="dialog", tersembunyi sampai dipicu) — observasi tidak melihat pop-up muncul; §8A baris 10 Durasi/Easing diisi dari temuan ini, Status TIDAK diubah.
