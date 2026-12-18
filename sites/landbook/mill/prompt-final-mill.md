# PROMPT FINAL — Kanso Objects West

Buat replika 1:1 situs Kanso Objects West (https://kansoobjectswest.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero berubah dari blank putih menjadi hero ungu "Black Friday Sale" | Load | Saat load pertama hero sempat blank putih dengan satu gambar pending, lalu muncul hero ungu | 0 <video> di HTML mentah; video hero di-render JS (Mux); tidak ada animasi entrance hero di CSS | Terverifikasi |
| 2 | Pop-up sale muncul setelah scroll dan memblokir scroll | Scroll | Pop-up "Save $200 during our biggest sale of the year" muncul setelah scroll pertama (dan lagi setelah reload + scroll), menggelapkan halaman dan menghentikan scroll | dialog masuk 0.3 detik atau 0.4 detik cubic-bezier(.215,.61,.355,1) — dua sistem dialog di CSS (svelte-qhw4kk .3s, svelte-lio1zw .4s); dialog di-render JS, atribusi pasti tidak terukur di HTML mentah | Terverifikasi |
| 3 | Cookie banner hitam di kanan bawah di semua halaman | Load | Banner cookie hitam hadir di kanan bawah setiap halaman Kanso Objects West dan tidak ditutup | cookie banner diinjeksikan JS (Osano); tidak ada elemen banner di HTML mentah; tidak ada aturan transisi banner di CSS situs | Terverifikasi |
| 4 | Kontrol "Pause video" di hero | Load | Kontrol pause terlihat di tepi kanan hero dan browser mendaftar kontrol "Pause video" — hero tampak berupa video | 0 <video> di HTML mentah; video hero Mux di-render JS (kontrol Pause ada di DOM observasi) | Terverifikasi |
| 5 | Gambar blog pending lalu ter-decode | Load | Gambar-gambar blog awalnya dilaporkan pending lalu ter-decode | tidak ada aturan transisi fade gambar di CSS homepage (aturan img .8s hanya untuk section .svelte-3lbnba yang 0 pemakaian di HTML) | Terverifikasi |
| 6 | Form kontak: panel loading lalu pertanyaan 1 | Load | Form kontak awalnya panel pucat dengan logo Kanso Objects West dan loading bar, lalu menampilkan Question 1 of 6 | form Typeform di-embed JS; tidak ada nilai transisi form di CSS | Terverifikasi |
| 7 | Header tetap sticky di bawah 1,4 layar | Scroll | Header tampak sticky sampai sekitar 1,4 layar; perilaku lebih jauh tidak terverifikasi karena scroll terblokir pop-up | header/nav di-render JS (Svelte); tidak ada aturan position sticky/fixed pada nav di CSS (hanya utilitas Tailwind .sticky/.fixed generik) | BELUM terverifikasi |
| 8 | Identitas H1 homepage | Load | Daftar heading tertutup pop-up — tidak dapat dipastikan apakah "Black Friday Sale" atau "Treat yourself to a cleaner kitchen this holiday season." yang menjadi H1 | H1 tidak ada di HTML mentah (0 <h1>; di-render JS) | BELUM terverifikasi |
| 9 | Isi langkah "4" di homepage | Scroll | Angka "4" tercantum di page text tanpa heading atau copy — judul dan isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Kutipan testimoni "Fernando Verified buyer" | Load | Nama "Fernando Verified buyer" tercantum tanpa kutipan di page text — isi kutipannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Teks loader | Load | Tidak ada teks loader yang terlihat | 0 'loader' di HTML mentah; navigation-progress 10 detik ada di CSS tapi 0 kemunculan di HTML | TIDAK ada |
| 12 | Gerakan video autoplay / animasi lain | Load | Tidak ada gerakan video autoplay atau animasi lain yang terverifikasi berubah antar screenshot selain perubahan di atas | marquee 20 detik linear infinite ada di CSS (var --duration: 20s di HTML) tapi kelas .animate-marquee 0 pemakaian di elemen homepage; ping/scale 2.2 detik ada di CSS tapi 0 pemakaian elemen | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kansoobjectswest.example (redirect dari kansoobjectswest.example) — dicek terminal 27 Nov 2026, homepage 263.567 byte, CSS 91 file, total 347.446 karakter (SvelteKit; 19 file kecil sempat terlewat filter ukuran lalu diunduh ulang — semuanya CSS valid).
- Font: Rhymes (display) / Catalogue / Catalogue LL (body) / Jane / Caveat / MNKYJane — file woff2 via /fonts/caveat.css, /fonts/mnky-jane.css, /fonts/rhymes-text.css.
- Warna token: #240d02 (coklat gelap, 36× — overlay video hero), #f8f4eb (krem), #fffef9 / #fefcf5 (putih hangat), #000000.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero adalah video (Mux, di-render JS) dengan overlay gradien gelap; skeleton placeholder ulasan 284px (animate-pulse, bg #FAF9F9).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Announcement bar (.mill-banner banner-in/out) | 0,2 detik | ease-out | CSS |
  | Dialog masuk/keluar (dua sistem: svelte-qhw4kk / svelte-lio1zw) | 0,3 detik / 0,4 detik | cubic-bezier(.215,.61,.355,1) | CSS |
  | Accordion (accordion-down/up) | 0,2 detik | ease-out | CSS (Tailwind) |
  | Marquee (svelte-jsk6s9-marquee, var --duration: 20s di HTML) | 20 detik | linear infinite | CSS (0 pemakaian di elemen homepage) |
  | Ping / scale (svelte-124wfmm) | 2,2 detik | ease-in-out / cubic-bezier(0,0,.2,1) | CSS (0 pemakaian elemen) |
  | Spinner (spin) | 3 detik | linear infinite | CSS |
  | Bounce | 1 detik (delay 0,1/0,2 detik) | — (infinite) | CSS |
  | Navigation progress bar | 10 detik | cubic-bezier(.15,.8,.25,1) forwards | CSS (0 kemunculan di HTML) |
  | Nav underline hover | 0,34 detik | cubic-bezier(.16,1,.3,1) | CSS |
  | Default transition | 0,15 detik | (--default-transition-duration:.15s) | CSS |
- Layout & mobile: breakpoint width>=640 / 768 / 1024 / 1536 px; radius tersering 44px; H1 tidak ada di HTML mentah (0 <h1>, di-render JS); container memakai var(--container-xl) / var(--container-md) (nilai tidak terurai di CSS yang didownload).
- Yang BELUM TERAMATI: durasi video hero (Mux, di-render JS — 0 <video> di HTML mentah); atribusi pasti dialog sale pop-up (.3s atau .4s — dua sistem dialog di CSS, dialog di-render JS); mekanisme sticky header (nav di-render JS/Svelte, tidak ada aturan position sticky/fixed pada nav di CSS); transisi form kontak Typeform (di-embed JS, tidak ada nilai transisi di CSS); isi langkah "4" dan kutipan Fernando (konten, bukan animasi).
