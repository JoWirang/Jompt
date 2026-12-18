# PROMPT FINAL — SyncHarbor North

Buat replika 1:1 situs SyncHarbor North (https://syncharbornorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky — tetap terlihat saat scroll | Scroll | Header putih (logo + menu + tombol "Book a Demo →") tetap terlihat di atas saat scroll di homepage dan subpage | Tidak ditiming | Terverifikasi |
| 2 | Hero fade-in kata per kata | Load | Hero memudar kata per kata saat load — H1 muncul bertahap, kata-kata awalnya sangat pucat/abu-abu sebelum mencapai warna gelap penuh, lalu sub-copy, tombol dan gambar dashboard muncul | reveal kata .3s cubic-bezier(.16,1,.3,1) (opacity + transform translateY) | Terverifikasi |
| 3 | Statistik count-up dari "0+"/"0" | Load / Scroll | Angka di "The numbers behind the platform" pertama terlihat "0+"/"0" lalu berubah ke nilai akhir "20+", "250+", "1,000+", "6" | Tidak ditiming | Terverifikasi |
| 4 | FAQ 9 pertanyaan tampil collapsed | Load | Sembilan pertanyaan FAQ tampil sebagai daftar collapsed — tidak ada jawaban yang terbuka | Tidak ditiming | Terverifikasi |
| 5 | Dropdown header (Platform / Solutions / Resources / Company) | Klik | Menu dropdown tampil tertutup — TIDAK diklik, isi dropdown tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | FAQ: membuka jawaban per pertanyaan | Klik | Pertanyaan FAQ TIDAK diklik — jawaban tidak terverifikasi, tidak dibangun | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Book a Demo →" / "See How It Works" | Klik | Tombol tampil di hero dan header — TIDAK diklik, perilaku navigasi/form tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Submit form "Book a demo" di /contact | Klik | Form lengkap dengan 14 opsi produk dan 5 opsi lokasi toko — TIDAK diisi/dikirim | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terlihat | Tidak ada | TIDAK ada |
| 10 | Cookie banner | Load / Scroll | Tidak ada cookie banner di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** homepage syncharbornorth.example, **135.480 byte**. CSS **1 file, 22.076 karakter** (Next.js `398_3w7av3i3e.css`).

**Font:** **Nunito Sans** (fallback Arial, Helvetica, sans-serif); mono: ui-monospace/SFMono-Regular/Menlo/Monaco/Consolas. H1 `.heading-display`: font-size **clamp(2.75rem,6vw,5rem)** (44–80px), weight 800, letter-spacing -2.5px, line-height 1.1.

**Warna token:** #282290 (primer, 11×), #fff, #1d1875, #3d36a8.

**Prompt box / elemen utama:** tidak ada prompt box; elemen utama adalah H1 hero. Kata-kata hero memakai span inline `opacity:0;transform:translateY(16px)` yang di-reveal via kelas `.reveal.visible`. Header sticky/fixed memakai kelas utilitas `.sticky` / `.fixed` (tidak ada tag `<header>` di HTML mentah).

**Durasi & easing (terukur):**
| Elemen | Durasi / Easing |
|---|---|
| Token durasi | `--duration-micro` **.1s**, `--duration-fast` **.15s**, `--duration-base` **.2s**, `--duration-standard` **.3s**, `--duration-complex` **.45s**, `--duration-ambient` **12s** |
| Token easing | `--ease-spring` **cubic-bezier(.16,1,.3,1)**, `--ease-smooth` **cubic-bezier(.4,0,.2,1)**, `--ease-accelerate` **cubic-bezier(.4,0,1,1)**, `--ease-decelerate` **cubic-bezier(0,0,.2,1)** |
| Hero reveal kata per kata (`.reveal.visible`) | opacity + transform **.3s cubic-bezier(.16,1,.3,1)** |
| Logo strip (`.marquee-track`) | `animation: 40s linear infinite marquee` (**40 detik**) |
| Blob hero | blob-float-1 **12s**, blob-float-2 **15s**, blob-float-3 **18s** ease-in-out infinite; float-card **6s** ease-in-out infinite |
| Inline di HTML | chevron rotate **200ms** ease; transisi **0.25s** ease |

**Layout & mobile:** container `.container-site` max-width **1200px**. Breakpoint 640/768/1024/1280/1440/1536px. Radius 8/16/20px. `prefers-reduced-motion: reduce` ada (2 aturan: durasi dipaksa .01ms, animasi blob/marquee/float dimatikan, `.reveal` langsung terlihat).

**TEMUAN PENTING (dicatat, bukan diubah sepihak):** **0 `<video>`** di HTML mentah. Tidak ada aturan accordion / `grid-template-rows` di CSS — buka-tutup FAQ digerakkan JS (durasi tidak ada di CSS). Tidak ada aturan `:hover` spesifik untuk tombol/dropdown di CSS.

**Yang BELUM TERAMATI:** durasi count-up statistik ("0+"/"0" — JS, tanpa nilai di CSS; kata 'count' hanya muncul di blok reduced-motion); transisi buka/tutup FAQ; transisi dropdown header dan tombol; transisi header sticky.
