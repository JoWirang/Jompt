# PROMPT FINAL — Margin Journal Press

Buat replika 1:1 situs Margin Journal Press (https://marginjournalpress.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header TIDAK sticky — hilang saat scroll, kembali di atas | Scroll | Header "WORK / STUDIO / CONTACT" hanya terlihat di atas; hilang saat scroll, muncul lagi di atas (setelah Home / kembali ke atas) | Tidak ditiming | Terverifikasi |
| 2 | Layar awal blank putih saat load pertama | Load | Screenshot pertama setelah load menampilkan halaman putih kosong; hero ter-render di observasi berikutnya | Tidak ditiming | Terverifikasi |
| 3 | Header /about dan /contact berbeda (logo "K." + bracket) | Load | Di /about dan /contact header berubah: "K." kiri + "[STUDIO]"/"[CONTACT]" bracket + 2 item lain abu-abu | Tidak ditiming | Terverifikasi |
| 4 | "STUDIO" di header tampak abu-abu pudar setelah reload | Reload | Setelah reload, kata "STUDIO" di header tampak grey/faded — statusnya tidak terverifikasi sebagai hover/active state | Tidak ditiming | BELUM terverifikasi |
| 5 | Animasi/hover pada hero dan proyek | Scroll / Hover | Tidak ada gerakan yang teramati/dicatat pada hero atau proyek saat observasi; hero dan panel biru tampak statis di screenshot setelah load | preview follower opacity 0.1s ease + transform 0.6s cubic-bezier(0.65,0.1,0,1); image-cycle opacity 0.1s ease; kursor .28s cubic-bezier(.625,.05,0,1) | BELUM terverifikasi |
| 6 | Tautan proyek / "[VIEW PROJECT]" | Klik | Tautan proyek tidak diklik — perilaku navigasi tidak terverifikasi | preview follower opacity 0.1s ease + transform 0.6s cubic-bezier(0.65,0.1,0,1) (muncul saat hover proyek) | BELUM terverifikasi |
| 7 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau layar loading yang terverifikasi — hanya frame putih kosong di load pertama | Tidak ada | TIDAK ada |
| 8 | Cookie banner | Load / Scroll | Tidak ada cookie banner di halaman mana pun | Tidak ada | TIDAK ada |
| 9 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** homepage marginjournalpress.example (redirect ke marginjournalpress.example), **106.171 byte**. CSS **1 file, 175.026 karakter** (Webflow shared) + **7 blok `<style>` inline, 8.716 karakter**.

**Font:** **PP Neue Montreal** (woff2 Regular/Bold/Medium). `--size-font` 14.222px (base fluid Webflow). `.heading-style-h4`: font-size 2em (desktop), 1.6875em (≤991px), 1.5em (≤767px).

**Prompt box / elemen utama:** tidak ada prompt box. H1 di HTML mentah adalah **SATU** `<h1 data-fade-in class="heading-style-h4">` berisi copy intro "We partner with ambitious brands, businesses, and people to deliver impactful design, advertising and digital that drive results and elevate brand experiences."

**Durasi & easing (terukur):**
| Elemen | Durasi / Easing |
|---|---|
| Kursor kustom (`.cursor`) | background-color/height/width **.28s cubic-bezier(.625,.05,0,1)** |
| Image cycle (hero/proyek) | aktif opacity **0.1s ease**; sebelumnya opacity **0.1s ease delay 0.4s** |
| Preview follower (hover proyek) | opacity **0.1s ease**, transform **0.6s cubic-bezier(0.65,0.1,0,1)** |
| Spinner lightbox Webflow (`.w-lightbox-spinner`) | **.8s linear infinite** — generik Webflow, BUKAN loader halaman situs |
| Easing tersering | cubic-bezier(.625,.05,0,1) (3×) |

**Layout & mobile:** breakpoint max-width **991/767/479px** (Webflow). `data-fade-in` TIDAK punya aturan CSS apa pun — fade-in digerakkan JS (durasi tidak ada di CSS).

**TEMUAN PENTING (dicatat, bukan diubah sepihak):** teks **"marginjournalpress.example" TIDAK muncul di mana pun di HTML mentah** — wordmark hero di-render via SVG/JS; berbeda dari observasi browser (H1 "marginjournalpress.example" terverifikasi lewat inspeksi elemen). **0 `<video>`** di HTML mentah.

**Yang BELUM TERAMATI:** durasi fade-in (`data-fade-in`, JS-driven); durasi header hilang/muncul saat scroll; transisi "STUDIO" abu-abu pudar setelah reload; durasi blank putih saat load pertama (tidak ada elemen loader di HTML mentah).
