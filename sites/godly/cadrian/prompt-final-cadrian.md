# PROMPT FINAL — Vespera Lab

Buat replika 1:1 situs Vespera Lab () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Tombol header "Request a demo" pucat lalu hijau gelap solid | Load | Tombol header "Request a demo" tampak pucat / faded saat first load dan segera setelah reload, lalu hijau gelap solid di tampilan berikutnya; setelah reload pucat lagi lalu hijau gelap setelah scroll ke atas | tombol .button background .2s + transform .2s; perubahan pucat→solid saat load tidak ada aturannya di CSS (kemungkinan JS) | Terverifikasi |
| 2 | Section "How Vespera Lab Works" pinned dan berubah saat scroll | Scroll | Section pinned: viewport tetap di section ini selama beberapa langkah scroll sementara scrollbar bergerak ke bawah; speech bubbles muncul lalu hilang, panel tengah "A clear view of the work" muncul, dan tiga kartu kanan ("Decide where to focus" / "See how work happens" / "Prepare for change") muncul | scroll-driven (animation-timeline:scroll); interview-ring 5 detik var(--ease) infinite (paused sampai JS jalan); resolve 450ms var(--ease) both | Terverifikasi |
| 3 | Scroll kembali ke "How Vespera Lab Works" di tengah scroll-through | Scroll | Selama scroll-through pertama, satu langkah setelah section bawah ditampilkan mengembalikan tampilan ke "How Vespera Lab Works"; lanjut scroll ke bawah lalu melewati section pinned dan section bawah lagi menuju footer | scroll-linked, tanpa durasi waktu (animation-timeline:scroll) | Terverifikasi |
| 4 | Kartu Datamaran pucat lalu opaque | Scroll | Di tampilan customer stories, kartu ketiga (Datamaran) tampak pucat / faded di satu screenshot dan fully opaque di screenshot berikutnya | tanpa aturan transition opacity di .customer-story di CSS; perubahan pucat→opaque digerakkan JS | Terverifikasi |
| 5 | Reload kembali ke posisi scroll yang sama (bukan ke atas) | Load | Reload dari dekat footer mengembalikan halaman ke posisi scroll yang sama — form "Let's Talk" dan footer — bukan ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Angka dashboard sama sebelum dan sesudah reload | Load | Angka dashboard 39.5 h/wk, $172k/qtr, 6, 7, 16 sama sebelum dan sesudah reload; tidak ada counter atau angka live yang terlihat berubah | angka statis di HTML mentah; 0 aturan animasi counter di CSS | Terverifikasi |
| 7 | Jawaban FAQ | Klik | Enam pertanyaan FAQ tidak diklik — jawabannya tidak terlihat dan tidak terverifikasi | tanpa aturan transition di CSS untuk .practical-question/.question-symbol | BELUM terverifikasi |
| 8 | Accordion "Understand" dan "Improve" | Klik | Panel accordion "Understand" dan "Improve" tidak dibuka — isinya tidak terverifikasi | tanpa aturan transition di CSS untuk .investigation-choice | BELUM terverifikasi |
| 9 | Tombol "Take the assessment" | Klik | Tombol "Take the assessment" tidak diklik — tujuannya tidak terverifikasi | tombol .button background .2s + transform .2s | BELUM terverifikasi |
| 10 | Tombol "Send inquiry", tautan "Or book a time directly", semua tautan header/footer | Klik | Tombol "Send inquiry", tautan "Or book a time directly", dan semua tautan header/footer tidak diklik — tujuannya tidak terverifikasi | tombol .button background .2s + transform .2s; tautan nav header tanpa aturan transition di CSS | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader screen, spinner, cookie banner, dialog, consent notice, atau pop-up yang muncul | 0 'loader'/'spinner' di HTML mentah; tidak ada elemen loader | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul | 0 'cookie' di HTML mentah; tidak ada dialog cookie (satu-satunya <dialog> adalah booking-dialog, buka .2s ease-out) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vesperalab.example — dicek terminal 27 Nov 2026, homepage 28.842 byte, CSS 1 file, total 84.747 karakter.
- Font: 'Vespera Lab Inter Tight' (sans) + Georgia (serif). File: InterTight-Variable.woff2.
- Warna token: --paper #fafbf9, --ink #181e1c, --muted #58655f, --line #dce2dd, --teal #155f54, --pale #edf4ef.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama: tombol .button (background .2s + transform .2s, hover translateY(-2px), hover #0c473e), dialog booking .booking-dialog (buka booking-in .2s ease-out, radius 12px, lebar min(1000px, calc(100% - 32px))).
- Durasi & easing: --ease cubic-bezier(.4,0,.2,1); header-settle scroll-driven (animation-timeline:scroll(root), range 0–64px, tanpa durasi waktu); interview-ring 5 detik var(--ease) infinite (paused sampai JS jalan); resolve 450ms var(--ease) both; booking-in .2s ease-out; transisi umum 250ms/350ms/400ms var(--ease); opacity .22s ease.
- Layout & mobile: hero width min(1520px,79.5%), grid 1.2fr/1fr, gap 9%; header position:sticky top:0, z-50, tinggi 96px; H1 Georgia clamp(50px,4.9vw,100px) (mobile clamp(44px,7.2vw,64px)); gutter clamp(24px,3.3vw,64px); breakpoint max-width 1100/900/760/600px, min-width 1700/1800px.
- Yang BELUM TERAMATI: 0 <video>, 0 'cookie', 0 'loader'/'spinner' di HTML mentah; tanpa aturan transition untuk FAQ (.practical-question/.question-symbol), accordion (.investigation-choice), dan kartu customer-story (.customer-story) di CSS.
