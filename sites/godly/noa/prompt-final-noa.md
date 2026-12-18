# PROMPT FINAL — Broadsheet House

Buat replika 1:1 situs Broadsheet House (https://broadsheethouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Scroll | Floating pill header tetap menempel di atas viewport sementara halaman scroll di bawahnya, di homepage dan sub-page | header position:sticky (terverifikasi di CSS) | Terverifikasi |
| 2 | Scroll reveal | Scroll | Saat scroll ~0,7 layar bertahap, tiap section baru dan kartu-kartunya muncul ke view; di screenshot diam tidak dapat dibedakan apakah itu fade/slide-in atau sekadar reveal saat scroll, dan tidak ada timing yang diukur | 0,15 detik (transition-duration tersering di CSS; pemakaian pada scroll-reveal tidak terverifikasi) | BELUM terverifikasi |
| 3 | Video demo | Load | Tidak ada gerakan yang terlihat: timestamp tetap "0:04 / 1:35" dan tombol play tetap terlihat di semua view, termasuk setelah reload | 1 <video> di HTML mentah (video tidak diputar saat observasi) | Terverifikasi |
| 4 | Gerakan kontinu lain | Load | Tidak ada gerakan kontinu lain yang terlihat: tidak ada animasi looping, carousel, marquee, teks berputar, latar bergerak, atau ilustrasi bergerak di screenshot mana pun; latar dotted hero, grafik pin, dan screenshot produk tampak statis | animasi cursor-float 4,4–5,5 detik dan marquee 28 detik ada di CSS tapi tidak terlihat saat observasi (lihat INSPEKSI TERMINAL) | TIDAK ada |
| 5 | Loader / spinner | Load | Tidak ada loader/spinner yang terlihat di homepage saat load pertama, reload, atau load sub-page mana pun; halaman render langsung | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 6 | Cookie dialog | Load | Tidak ada cookie banner, consent dialog, pop-up, atau newsletter modal di homepage (sebelum/sesudah reload) atau sub-page mana pun; tidak ada dialog yang di-dismiss karena tidak ada yang muncul | 0 "cookie" di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://broadsheethouse.example — dicek terminal 28 Nov 2026, homepage 68.340 byte, CSS 2 file (Astro), total 31.901 karakter.
- Font: Geist (body; Inter sebagai fallback), Geist Mono, Lato. File woff2: /fonts/Geist-Latin-Variable.woff2, /fonts/GeistMono-Latin-Variable.woff2.
- Warna token: #fff, #fbfbf8cc (latar krem pucat), #e5e7eb, #e8efe4, #efefef, #5684ff2e, #10b98129 (hijau emerald).
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Header: position sticky 1× dan fixed 1× di CSS. H1 tidak ada di HTML mentah. Container: max-w-[1280px]; grid 1 kolom HP / sm:2–3 / lg:3–5.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Cursor float (hero + card) | 4,4s / 4,6s / 5,1s / 5,5s (delay .35s / .7s / 1,1s) | ease-in-out infinite | CSS |
  | Trusted marquee | 28s | linear infinite | CSS |
  | Hero rotate-in | 0,45s (.45s) | ease | CSS |
  | Logo slide up | 0,45s (.45s) | ease | CSS |
  | Transisi | 0,15s (4×) / 0,2s / 0,5s; opacity .2s ease, transform .2s ease | ease-in-out (9×), cubic-bezier(.4,0,.2,1) (5×) | CSS |
  | Duration classes | 200ms / 500ms | tidak tercatat | CSS |
- Layout & mobile: container max-width 1280px; breakpoint 640 / 768 / 1024px; prefers-reduced-motion:reduce 4 aturan; radius tersering 9999px (pill), lalu 1rem, .5rem, .375rem, .75rem; ukuran teks di CSS 12px–3.75rem.
- Yang BELUM TERAMATI: ukuran H1 HP/desktop (H1 tidak ada di HTML mentah); durasi scroll-reveal (tidak ada nilai reveal bernama di CSS — hanya transition-duration umum .15s); easing transisi default.
- TEMUAN YANG BERBEDA DARI OBSERVASI BROWSER (untuk Moy): CSS memuat keyframes cursor-float (hero-cursor-float-alex/jordan/maya/sarah dan card-cursor-float-alex/jordan/maya/sarah, 4,4–5,5 detik ease-in-out infinite) dan noaTrustedMarquee (28 detik linear infinite) — tetapi observasi browser tidak melihat gerakan looping, carousel, marquee, atau kursor bergerak di screenshot mana pun. Temuan ini dicatat apa adanya; build mengikuti observasi browser (statis) dan tidak mengubahnya sepihak. Video demo: 1 tag <video> ada di HTML mentah — konsisten dengan player yang terlihat (tidak diputar saat observasi).

## GENERATION PROMPT

Bangun replika Broadsheet House dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
