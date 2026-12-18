# PROMPT FINAL — noble-machines

Buat replika 1:1 situs noble-machines () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Nav pill terpusat muncul di sticky header hanya setelah scroll | Scroll | Nav pill "Robot / Industries / Solutions / Partners" tidak terlihat di atas halaman dan muncul di sticky header setelah scroll ke bawah | header position:sticky top-0 z-50 (terverifikasi di CSS); pill nav muncul digerakkan JS | Terverifikasi |
| 2 | Section muncul saat scroll membawanya ke viewport | Scroll | Section tampil seiring scroll berlanjut; contoh: tiga heading "Automation without the overhaul" terlihat di satu tampilan dan copy-nya di tampilan berikutnya | 0 aturan animasi reveal yang dipakai di HTML mentah (enter/accordion hanya definisi library di CSS) | Terverifikasi |
| 3 | Gambar termuat progresif (pending lalu decoded) | Load | Saat load pertama browser melaporkan 0 decoded / 4 pending gambar HTML; tampilan berikutnya melaporkan 1–3 decoded dan 0 pending | tanpa nilai durasi di CSS (loading gambar digerakkan browser) | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll di area Blog/footer | Load | Setelah reload, tampilan tetap menunjukkan area Blog/footer, bukan atas halaman; konten di area yang terlihat tidak berubah | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Area video hero tetap persegi pucat kosong (pending) | Load | Area video/thumbnail hero tetap berupa persegi pucat kosong di screenshot; 4 gambar HTML pending saat load pertama dan pending lagi setelah reload | hero <video autoplay+loop+muted+playsInline> terverifikasi di HTML mentah (area tampak kosong di observasi — video tidak ter-render di screenshot) | Terverifikasi |
| 6 | Kontrol "WATCH THE REEL" / Play | Klik | Kontrol "WATCH THE REEL" / Play tidak diklik — perilakunya tidak terverifikasi; label "Play" hanya page-text-only | video hero autoplay terverifikasi di HTML mentah (src mp4 Sanity CDN); tombol Play tidak diuji | BELUM terverifikasi |
| 7 | Tombol industri selain Construction | Klik | Tombol industri "Manufacturing", "Semiconductor", "Energy", "Mining", "Logistics" tidak diklik — panel industrinya tidak ditampilkan dan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol "Prev." / "Next" carousel testimoni | Klik | Tombol carousel testimoni tidak diklik — perilakunya tidak terverifikasi | 0 aturan animasi carousel di CSS; keyframe marquee ada tapi 0 pemakaian di HTML mentah | BELUM terverifikasi |
| 9 | Tombol filter /blog ("Events", "Case Studies", "News", "Press") | Klik | Tombol filter blog tidak diklik — hasil filternya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Form /contact dan tombol "Contact" | Klik | Form kontak tidak diisi atau disubmit — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat legible | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworksprime.example — dicek terminal 27 Nov 2026, homepage 195.341 byte, CSS 1 file, 95.654 karakter (3004e6a81fe14444.css).
- Font: TT Hoves (primary — H1), NB Architekt (secondary), Inter, IBM Plex Mono. File woff2 di /_next/static/media/.
- Warna token: #fafafa, #171717, #101828, #0a0a0a, #f5f5f5.
- Prompt box / elemen utama: tidak ada prompt box. Header `<header class="sticky inset-x-0 top-0 z-50 py-2 lg:py-3.5 flex items-center bg-gray-50 h-[58px] lg:h-[70px]">` — position:sticky TERVERIFIKASI di HTML mentah. H1 font-primary (TT Hoves) 45px HP / 64px desktop, leading 0.95, tracking -0.05em. Hero `<video autoPlay loop muted playsInline class="absolute inset-0 w-full h-full object-cover">` + source mp4 Sanity CDN.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi default | 250ms | — | --default-transition-duration:.25s |
| Enter/exit (library) | 0,15 detik | ease | enter/exit .15s ease — hanya definisi, 0 pemakaian di HTML mentah |
| Accordion (library) | 0,2 detik | ease-out | accordion-down/up .2s ease-out — hanya definisi, 0 pemakaian di HTML mentah |
| Spinner (library) | 1 detik | linear infinite | --animate-spin: spin 1s linear infinite |
| Transisi umum | 0,2 / 0,25 / 0,3 / 0,4 / 0,5 detik | ease / ease-in-out / cubic-bezier(.4,0,.2,1) | duration classes 200/300/400/500 |
| Marquee (library) | var(--duration) | linear infinite | .animate-marquee — keyframe marquee ada, 0 pemakaian di HTML mentah |
- Layout & mobile: container max-width 120rem; grid 1 / md:4 / lg:2 kolom; H1 45px HP / 64px desktop.
- Yang BELUM TERAMATI: hero video autoplay+loop+muted+playsInline TERVERIFIKASI di HTML mentah — bertentangan dengan observasi browser (area hero tampak persegi pucat kosong, video tidak ter-render di screenshot); carousel testimoni ada di HTML mentah (role="region", aria-roledescription="carousel", tombol Prev/Next) tapi 0 aturan animasi carousel di CSS dan tidak ada interval autoplay di CSS/HTML; keyframe marquee/marquee-vertical + accordion-down/up + enter/exit ada di CSS tapi 0 pemakaian di HTML mentah (definisi library Tailwind); 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah; 0 <form> di HTML mentah homepage (form hanya di /contact, tidak diinspeksi terminal).
