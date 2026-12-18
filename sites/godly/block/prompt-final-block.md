# PROMPT FINAL — BLOCK

Buat replika 1:1 situs BLOCK (https://arcadeninewest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader kata "block" di layar putih saat first load, lalu homepage tampil | Load | Saat first load, screenshot pertama hanya layar putih polos dengan satu kata kecil "block" di tengah; setelah menunggu sebentar, homepage penuh tampil menggantikannya | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 2 | Loader kata "block" muncul lagi saat reload | Load | Setelah reload, loader kata "block" yang sama muncul dulu, lalu homepage yang sama kembali | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 3 | Loader kata "block" sebagai tampilan pertama di tiap tab sub-page | Load | Layar loader "block" yang sama juga menjadi tampilan pertama di tiap tab sub-page | loader cover tanpa aturan transition di CSS (hilangnya digerakkan JS) | Terverifikasi |
| 4 | Dropdown "NEWS" / "IMPACT" / "CAREERS" di header halaman 404 | Klik | Dropdown header tidak diklik — isinya tidak terverifikasi | transition all 0s (var --dropdown-duration: 0s di inline style); ikon dropdown transform 150ms var(--twist-ease-out-1) | BELUM terverifikasi |
| 5 | Ikon search di header halaman 404 | Klik | Kontrol search tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Tombol pill "183 OPEN JOBS" di /careers | Klik | Tombol "183 OPEN JOBS" tidak diklik — perilakunya tidak terverifikasi | background-color .1s ease-in-out (.button) | BELUM terverifikasi |
| 7 | Tombol "LOAD MORE" di /careers | Klik | Tombol "LOAD MORE" tidak diklik — perilakunya tidak terverifikasi | background-color .1s ease-in-out (.button) | BELUM terverifikasi |
| 8 | Filter daftar pekerjaan (Team, Location, Remote, Type) | Klik | Filter tidak diubah — perilakunya tidak terverifikasi | transform .3s ease (.controls__pill) | BELUM terverifikasi |
| 9 | Tautan footer di sub-page | Klik | Tautan footer tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Konten region brand (Square, Cash App, Afterpay, TIDAL, Bitkey, Proto) di homepage | Klik | Region brand tidak diklik/di-hover — apakah ada konten yang hanya muncul saat interaksi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah dan CSS | TIDAK ada |
| 12 | Video / animasi bergerak di homepage | Load | Tidak ada gerakan, pemutaran video, perubahan gambar, atau animasi lain yang terlihat di screenshot | 6 <video> muted+loop+playsinline, tanpa atribut autoplay di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://arcadeninewest.example — dicek terminal 27 Nov 2026, homepage 124.606 byte, CSS 13 file, total 76.517 karakter (+ 19.433 karakter <style> inline).
- Font: Cash Sans, Cash Sans Mono, Cash Sans Wide, Pilat (Compressed/Condensed/Extended/Narrow/Wide), PPNeueMachina, Diphtong Pixel OT (woff2 di HTML: CashSans, PilatWide, PPNeueMachina).
- Warna token: #000, #fff, #666, #ececec, #efefef, #fbfbfb.
- Prompt box / elemen utama: tidak ada prompt box; H1 ada di HTML mentah ("block builds technology for economic empowerment"); nav position:absolute, .navigation--sticky position:fixed; 6 <video> muted+loop+playsinline preload="auto" tanpa atribut autoplay (region brand); 0 'cookie' di HTML mentah dan CSS; elemen loader cover ada di HTML mentah (.cover[data-testid="loader-cover"]).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Dropdown menu | all 0s | var(--twist-ease-out-1) | inline style --dropdown-duration: 0s |
| Ikon dropdown | transform 150ms | var(--twist-ease-out-1) (--twist-duration-150: 150ms) | inline style |
| Tombol (.button) | background-color .1s | ease-in-out | CSS BlockButton |
| Ikon tombol | transform .2s | linear | CSS |
| Pill kontrol (.controls__pill) | transform .3s | ease | CSS |
| Tab search (.search-tab) | opacity .2s | ease | CSS |
| Spinner (.spinner) | 1s linear infinite | linear | CSS |
| Loading indicator | .8s linear infinite | linear | CSS |
| Fade-in (skeleton) | .3s | ease | CSS (svelte-1oi6uur-fadeIn) |
| Pulse (skeleton) | 2s infinite | — | CSS |
| Transisi umum | .1s/.2s/.3s/.4s | ease / ease-in-out | CSS |

- Layout & mobile: breakpoint min-width 480/960/1440/1920 px; radius tersering 50% (5×), 1000px (4×), 8px (4×); prefers-reduced-motion 4 aturan.
- Yang BELUM TERAMATI: durasi hilangnya loader cover kata "block" (elemen .cover ada di HTML mentah tetapi tanpa aturan transition di CSS — hilangnya digerakkan JS); durasi ikon search (tidak ada aturan transisi pada ikonnya; hanya tab search opacity .2s); perilaku tautan footer dan konten region brand saat interaksi (tidak diklik/di-hover saat observasi; tidak ada nilai durasi di CSS untuk reveal-nya).
