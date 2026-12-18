# PROMPT FINAL — Lumen Craft Systems

Buat replika 1:1 situs Lumen Craft Systems (https://lumencraftsystems.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan TIDAK sticky — hilang setelah scroll | Scroll | Header putih transparan hanya terlihat di atas halaman; di semua screenshot tengah/bawah halaman tidak ada bar header yang terlihat | Tidak ditiming | Terverifikasi |
| 2 | Cookie banner tetap di bawah saat scroll | Scroll | Banner krem "This website uses cookies" tetap di bawah viewport sepanjang scroll, di homepage dan semua tab 404 | Tidak ditiming | Terverifikasi |
| 3 | Hero fade/load lambat dari blank putih | Load | Screenshot pertama blank putih (0 gambar ter-decode); hero aerial baru render penuh setelah reload dan scroll kembali ke atas | 4 <video> autoplay+loop+muted+playsInline di HTML mentah (Cloudflare Stream); durasi fade tidak ada di CSS | Terverifikasi |
| 4 | Gambar section muncul sebagai placeholder abu-abu lalu ter-load sebagian | Scroll | Gambar kartu dan section tampil sebagai placeholder gradien abu-abu "pending" sebelum sebagian ter-load | Tidak ditiming | Terverifikasi |
| 5 | Carousel "Latest news and articles" (Previous/Next) | Klik | Tombol previous disabled dan next ada — TIDAK diklik, pergantian kartu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Selector "Available spaces" (Office / Commercial / Industrial / Residential) | Klik | Kontrol collapsed dengan pill "Residential" — TIDAK dibuka, isi/pilihannya tidak terverifikasi | transition-colors 500ms (pill selector) | BELUM terverifikasi |
| 7 | Tombol "Menu" (☰) | Klik | Tombol "Menu" collapsed — TIDAK dibuka, isi menu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Submit newsletter "Join our mailing list" | Klik | Field email tampil disabled di page structure — submit TIDAK diuji | Tidak ditiming | BELUM terverifikasi |
| 9 | Hero: foto atau video | Load | Hero tampil sebagai still foto udara di screenshot; apakah video dalam pemakaian normal TIDAK terverifikasi dari still | 4 <video> autoplay+loop+muted+playsInline (Cloudflare Stream mp4) — hero adalah video | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terlihat — hanya blank putih awal dan placeholder gambar | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal selain cookie banner | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** homepage lumencraftsystems.example (redirect ke /en), **129.258 byte**. CSS **17 file, total 84.406 karakter** (SvelteKit, `_app/immutable/assets/`). CATATAN: base path yang benar adalah root `/_app/...` — percobaan pertama memakai base `/en/_app/...` dan mengembalikan halaman fallback HTML, lalu di-download ulang dari base yang benar.

**Font:** fkroman (display/serif) + studiopro (sans) — file woff2: `fkromanstandard`, `fkromandisplay`, `fkromanitalic`, `studiopro-regular/bold/italic`, `studiotext-regular`. Root font-size fluid: 56,25% (<360px), `var(--viewport-ratio)` (360–1600px), 62,5% (≥1600px); body `max(9px,2.4rem)`.

**Warna token:** #0d0d0d, #efeee1 (cream), #fff, #81907a, #F04646.

**Prompt box / elemen utama:** H1 adalah `<h1 class="sr-only">Lumen Craft Systems - Home</h1>` (tersembunyi visual). Kata raksasa "Lumen Craft Systems" memakai kelas `.text-[12rem]` (~120px) / `.bp:text-[16rem]` (≥800px, ~160px). Link underline: transition `clip-path .7s cubic-bezier(.19,1,.22,1)`.

**Durasi & easing (terukur):**
| Elemen | Durasi / Easing |
|---|---|
| Marquee (`._marquee-ctn`) | `animation: svelte-9zvq9v-marquee var(--speed) linear infinite both` (+ varian vertical) — nilai `--speed-d` / `--speed-m` TIDAK ditemukan di CSS maupun HTML (di-set via JS) → durasi marquee **tidak tercatat** |
| Marquee scroll-driven (`._marquee`, Marquee.26f58032.css) | transform translate via `--scrollProgress`, tanpa durasi waktu |
| Underline link hover | clip-path **0.7s cubic-bezier(.19,1,.22,1)** |
| Pill selector "Available spaces" | `transition-colors duration-500` (**500ms**) |
| Spinner admin (`._spinner-anim`) | **0.6s linear infinite** — spinner CraftAdminPanel, BUKAN loader halaman |
| Utility duration | kelas duration 100/200/300/500/700/1000ms (default Tailwind); transition-duration .15s (5×), .2s, .5s, .1s, 1s, .3s, .7s; easing tersering linear (17×), cubic-bezier(.4,0,.2,1) (7×) |

**Layout & mobile:** breakpoint utama min-width **800px** (30×, varian `bp:`); lainnya 360/430/620/760/890/1120/1360/1560/1600/1920/2048/3840px. Radius tersering .8rem, 1.2rem, 1.6rem, 2.4rem.

**TEMUAN PENTING (dicatat, bukan diubah sepihak):** **4 `<video>` autoplay+loop+muted+playsinline (Cloudflare Stream mp4) terverifikasi di HTML mentah — hero ADALAH video**, berbeda dari observasi browser ("hero tampil sebagai still foto udara"). Cookie banner adalah dialog **Cookiebot** (pihak ketiga, tanpa nilai transisi di CSS situs).

**Yang BELUM TERAMATI:** nilai `--speed` marquee (di-set JS); transisi header yang hilang saat scroll (tidak ada transition header di CSS); transisi carousel "Latest news" (Slider CSS tanpa durasi apa pun); durasi fade hero; transisi tombol Menu dan submit newsletter.
