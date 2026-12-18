# PROMPT FINAL — SyncHarbor 68

Buat replika 1:1 situs SyncHarbor 68 (https://syncharbor68.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky saat scroll | Scroll | Header tetap terlihat di atas di setiap screenshot scroll | header position:sticky top-0 (terverifikasi di HTML mentah) | Terverifikasi |
| 2 | Testimonial CLARAS.AI pinned (tetap di tengah saat konten bergerak) | Scroll | Kutipan CLARAS.AI tetap di tengah sementara konten sekitarnya bergerak; section testimonial tinggi dan terasa pinned | scroll-linked (animation-timeline:scroll), 1ms ease-in-out — tanpa durasi waktu | Terverifikasi |
| 3 | Atribusi testimonial berubah (jelas lalu blur/samar) | Scroll | Atribusi berubah antar screenshot dari jelas "—CLARAS.AI" menjadi blur/samar, dengan tautan "Read case study" muncul di tampilan berikutnya | scroll-linked (animation-timeline:scroll), 1ms ease-in-out — tanpa durasi waktu | Terverifikasi |
| 4 | Mock-up hero / tabel dataset / estimator termuat tanpa loading state | Load | Mock-up query hero, tabel dataset, dan estimator pricing sudah ter-render saat masuk tampilan; tidak ada loading state yang terlihat | 0 elemen loader di HTML mentah; tw-shimmer 2 detik linear infinite hanya definisi di CSS (tidak dipakai di HTML mentah) | Terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada loader, spinner, atau fade yang terukur | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 6 | Cookie dialog / banner | Load | Tidak ada cookie banner, dialog, atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 7 | Announcement bar | Load | Tidak ada announcement bar di atas header | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 8 | Video hero | Load | Tidak ada video atau kontrol play yang terlihat di hero; hero berupa mock-up antarmuka produk | 0 <video> di HTML mentah | TIDAK ada |
| 9 | Pop-up / dialog | Load | Tidak ada pop-up atau dialog yang muncul di halaman mana pun | 0 elemen <dialog>/modal di HTML mentah | TIDAK ada |
| 10 | Jawaban FAQ pricing | Klik | Semua item FAQ pricing tertutup (collapsed) dan tidak dibuka — jawabannya tidak terverifikasi | accordion-down/up 0,2 detik ease-out | BELUM terverifikasi |
| 11 | Wording baris perbandingan estimator ("95%") | Load | Wording baris perbandingan pendek di bawah "$25" / "1.0 TB/mo" (mengandung angka "95%") hanya sebagian terbaca antara screenshot dan ekstraksi teks — tidak dikutip | Tidak ditiming | BELUM terverifikasi |
| 12 | Playground query dijalankan | Klik | Tidak ada query playground yang dijalankan — perilaku playground tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://syncharbor68.example — dicek terminal 27 Nov 2026, homepage 1.500.205 byte, CSS 2 file, total 277.775 karakter (CSS yang sama juga tertanam inline di `<style data-precedence="next">`).
- Font: Geist (sans).
- Warna token: #fafafa, #737373, #121212, #262626, #f5e147, #28c840.
- Prompt box / elemen utama: tidak ada prompt box. H1 text-[40px] HP / md:text-[64px] desktop ("The modern machine data platform."); header sticky top-0 z-50 border-b.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header | position:sticky top-0 | — | `<header class="... sticky top-0 z-50 ...">` di HTML mentah |
| Testimonial pinned / fade | scroll-linked, 1ms | ease-in-out | animation:1ms ease-in-out scroll-fade-reveal-t/b; animation-timeline:scroll(self y) — tanpa durasi waktu |
| Accordion (FAQ pricing) | 0,2 detik | ease-out | animation:accordion-down/up var(--tw-duration,.2s) var(--tw-ease,ease-out) |
| Enter/exit | 0,15 detik | ease | animation:enter/exit var(--tw-duration,.15s) ease |
| Marquee (logo strip) | 40 detik | linear infinite | animation:marquee var(--marquee-duration,40s) linear infinite — definisi di CSS, tidak dipakai di HTML mentah (logo strip di-render JS) |
| Shimmer | 2 detik | linear infinite | animation:tw-shimmer var(--shimmer-duration,2s) linear infinite — definisi di CSS, tidak dipakai di HTML mentah (0 kemunculan di body) |
| Default transition | 150ms | — | --default-transition-duration:.15s di CSS |
| Transisi umum | duration classes 0/50/75/100/150/200/300/500 | — | .duration-* di CSS |

- Layout & mobile: breakpoint min-width 40/48/64/80/96rem; radius tersering .25rem; prefers-reduced-motion:reduce ada (3 aturan).
- Yang BELUM TERAMATI: wording baris perbandingan estimator ("95%") dan perilaku playground (tidak diklik/dijalankan saat observasi); tidak ada loader (0 'loader' di HTML dan CSS); tidak ada cookie (0 'cookie' di HTML dan CSS); tidak ada announcement bar di HTML mentah; 0 `<video>` di HTML mentah; 0 elemen `<dialog>`/modal di HTML mentah.
