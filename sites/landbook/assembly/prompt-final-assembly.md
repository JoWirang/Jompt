# PROMPT FINAL — VergeCloud 55

Buat replika 1:1 situs VergeCloud 55 (https://vergecloud55.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header putih tetap terlihat di atas viewport di setiap langkah scroll, termasuk setelah reload | 450ms cubic-bezier(0.22,1,0.36,1) (transition-colors header; lebar bar dalam 620ms cubic-bezier(0.65,0,0.35,1), tinggi 450ms) | Terverifikasi |
| 2 | Reload mempertahankan posisi scroll di bawah | Reload | Setelah reload dari bawah halaman, browser mengembalikan posisi scroll ke bawah (area footer/CTA) | Tidak ditiming | Terverifikasi |
| 3 | Carousel Industries "Next" mengganti kartu | Klik | Kontrol "Next" TIDAK diklik — pergantian kartu tidak terverifikasi (hanya "Previous" yang terlihat disabled di awal) | Tidak ditiming | BELUM terverifikasi |
| 4 | Tab "What ships with every app" berganti konten | Klik | Hanya tab "FOUNDATION" yang terverifikasi terpilih; tab READY-MADE APPS / APP BUILDER / SECURITY TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 5 | Langkah app builder Plan / Publish / Iterate | Klik | Hanya langkah "Describe [1]" yang terverifikasi; langkah 2–4 TIDAK diklik | 0,6 detik ease-out (chat-turn-in, konten mock app builder; kursor prompt 1,1 detik step-end infinite) | BELUM terverifikasi |
| 6 | Sembilan tombol "THE PLATFORM" membuka dialog | Klik | Tombol-tombol TIDAK diklik — isi dialog tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | FAQ accordion membuka jawaban | Klik | Sepuluh pertanyaan FAQ homepage TIDAK dibuka — jawaban tidak terverifikasi (dua jawaban pertama hanya sebagian + terpotong di page text) | Ikon panah 300ms cubic-bezier(0.22,1,0.36,1) (transition transform/color); ekspansi jawaban tidak ada durasi di CSS | BELUM terverifikasi |
| 8 | Toggle Pay Monthly / Pay Yearly mengganti harga | Klik | Toggle TIDAK diklik — harga bulanan (Pay Monthly) tidak terverifikasi; hanya harga tahunan yang terlihat | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat di homepage, reload, maupun kelima sub-path | Tidak ada | TIDAK ada |
| 10 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie banner atau dialog consent yang muncul di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** https://vergecloud55.example 27 Nov 2026. Homepage 362.777 byte. CSS 2 file, total 429.528 karakter (25pfpw_6h3y9o.css 428.466 karakter; 2ay_ysygq67gl.css 1.062 karakter). Diunduh dengan curl, 1 percobaan per file, semua HTTP 200.

**Font:** ABC Diatype Mono, La Belle Aurore, PP Mori (woff2, mis. ABCDiatypeMono). font-family utama memakai var(--font-diatype-mono) untuk angka/label kecil.

**Warna token:** #101114 (36x), #262626, #383838, #F2F2F2, #D9ED92 lime, #7DA4FF biru.

**Prompt box / elemen utama:** Tidak ada prompt box. Header berupa elemen header class "sticky top-0 transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]..." dengan div dalam ber-inline-style "transition:max-width 620ms cubic-bezier(0.65,0,0.35,1), height 450ms cubic-bezier(0.22,1,0.36,1)". H1 class "type-display-xl max-w-[60rem] text-balance [font-size:clamp(2.5rem,calc(1.36rem + 4.86vw),4rem)]". Mock app builder ada di HTML: prompt "Add a project tracker for each client." dengan kursor span class "motion-safe:animate-caret"; 'chat-turn-in' muncul 3x di HTML.

**Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header (transition-colors) | 450ms | cubic-bezier(0.22,1,0.36,1) | class inline elemen header |
| Bar dalam header, max-width | 620ms | cubic-bezier(0.65,0,0.35,1) | inline style div dalam header |
| Bar dalam header, height | 450ms | cubic-bezier(0.22,1,0.36,1) | inline style div dalam header |
| Chat turn mock app builder (chat-turn-in) | 0,6 detik, delay 0,9/1,6 detik | ease-out | keyframes chat-turn-in, 3 pemakaian di HTML |
| Kursor prompt mock (composerCaret) | 1,1 detik, step-end, infinite | step-end | class animate-caret di HTML |
| Ikon panah FAQ (transition transform/color) | 300ms | cubic-bezier(0.22,1,0.36,1) | class inline svg pertanyaan FAQ |
| Transisi default | 150ms | default | --default-transition-duration:.15s |
| fade-in | 0,4 detik, both | ease | --animate-fade-in |
| menu-in | 0,16 detik, both | cubic-bezier(0.22,1,0.36,1) | --animate-menu-in |
| caret | 1,1 detik, step-end, infinite | step-end | --animate-caret |
| marquee (customer-result strip) | 32 detik, linear, infinite | linear | --animate-marquee |
| v69DigitRoll | 1,5 detik, both | cubic-bezier(0.16,1,0.3,1) | keyframes |
| v69GrowX / v69GrowY | 1,4 / 0,6 detik | ease | keyframes |
| skeletonSweep | 1,5 detik | ease | keyframes |
| shimmer-sweep | 2,6 detik, linear, infinite | linear | keyframes |
| asmGlowRot | 9 detik | linear | keyframes |
| gb-spin | 6 detik | linear | keyframes |
| planRingBreathe | 4,5 detik | ease | keyframes |
| builderGlowRise | 1,9 detik | ease | keyframes |
| v69ChatSend | 0,7 detik | cubic-bezier(0.16,1,0.3,1) | keyframes |
| logRowIn | 0,55 detik | cubic-bezier(0.22,1,0.36,1) | keyframes |
| v69StatusSpin | 0,85 detik, linear, infinite | linear | keyframes |
| v69StatusLoadFade | 1,1 detik | ease-out | keyframes |
| mockBuildSpin | 0,85 detik | linear | keyframes |
| mockBuildFade | 1,5 detik | ease | keyframes |
| v69Blink | 1 detik, step-end | step-end | keyframes |
| v69PaperPeek | 1,6 detik | ease | keyframes |
| v69RingMain / v69RingSecond / v69Draw | 1 detik | ease | keyframes |
| cardRowIn | 0,4–0,45 detik | ease-out | keyframes |
| Kelas durasi yang ada | 150/200/250/300/500/700 | — | duration classes di CSS |
| Easing paling sering | — | ease 62x, ease-out 45x, cubic-bezier(0.22,1,0.36,1) 8x | hitungan kemunculan di CSS |

**Layout & mobile:** Container max-w-7xl / max-w-[1600px]. H1 clamp(2.5rem, calc(1.36rem + 4.86vw), 4rem). Breakpoint min-width 40rem, 48rem, 64rem, 80rem, 768px, 72rem, 90rem, 820px, 1199px. Border-radius paling sering .5rem (7x), 9999px (6x), 1rem. prefers-reduced-motion: 17 aturan.

**Yang BELUM TERAMATI:** Durasi carousel Industries (class snap-x snap-proximity scroll-smooth, tanpa nilai ms). Durasi tab "What ships with every app" (konten tab di-render JS; 'FOUNDATION' 0 di HTML; transisi v76-fade .26s ease-out ada di CSS tapi class v76 0 pemakaian di HTML — tidak dipetakan). Durasi dialog "THE PLATFORM" ('dialog' 0 di CSS; hanya ikon svg tombol yang punya transition-colors duration-200). Durasi toggle Pay Monthly / Pay Yearly (konten /pricing di-render JS; 'Pay Yearly' 0 di HTML). Durasi reload scroll restore (tidak ada aturan CSS). Loader (0 kemunculan 'loader' di HTML), cookie (0 kemunculan 'cookie' di HTML), video (0 tag video di HTML).
