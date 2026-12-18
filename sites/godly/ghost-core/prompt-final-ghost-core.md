# PROMPT FINAL — ghost-core

Buat replika 1:1 situs ghost-core (https://signalopshouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar oranye + tombol Dismiss × | Load | Bar pengumuman oranye "SignalOps House LAUNCHES CORE: WATCH VIDEO NOW" tampil di atas homepage dengan tombol Dismiss × di kanan (statis, tidak diklik) | bar masuk paint-in .6s ease-out both; tombol Dismiss transition-opacity 300ms (hover opacity 60%) | Terverifikasi |
| 2 | Hero: H1 "CORE", harga $3,499, "Batch 1 Sold Out", "REGISTER INTEREST" | Load | H1 "CORE" huruf berjarak sebagian tertutup gambar device; "The personal AI computer"; empat label benefit dalam kotak bergaris biru; harga $3,499 di kanan bawah; "Batch 1 Sold Out" dan "REGISTER INTEREST" dalam kotak di atas tombol biru | H1 112px desktop (text-[112px]); scanline hero 1.5s + 10s linear infinite | Terverifikasi |
| 3 | Reload: posisi scroll dipertahankan di footer; section sama setelah reload | Load | Setelah reload, browser mempertahankan posisi scroll di footer; setelah scroll kembali ke atas, section tampil dalam urutan dan wording yang sama: "Own your intelligence." / "REGISTER INTEREST", "SignalOps House across your world", "Intelligence you own." beserta copy lengkapnya, dan hero dengan announcement bar, "The personal AI computer", $3,499, "Batch 1 Sold Out", "REGISTER INTEREST" — semua tidak berubah | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | /about: blur saat load pertama, lalu tajam setelah 5 detik | Load | Saat load pertama halaman /about BURAM/blur dan 3 gambar pending; setelah menunggu 5 detik teks menjadi tajam dan 12 gambar decoded, 0 pending | tidak ada aturan transition filter di CSS yang diunduh; perubahan blur di /about digerakkan JS (halaman /about tidak diinspeksi terminal) | Terverifikasi |
| 5 | /pricing, /blog, /contact: H1 "404" besar berjarak + "GO HOME", tanpa header | Load | Ketiga halaman menampilkan H1 "404" berupa angka besar berjarak di atas gradien biru-ke-oranye, tanpa header, announcement bar, atau konten lain; satu-satunya tombol "GO HOME" di tengah bawah viewport | Tidak ditiming | Terverifikasi |
| 6 | Announcement bar: tautan "WATCH VIDEO NOW" dan tombol Dismiss × | Klik | Tautan video dan tombol Dismiss tidak diklik — tujuan dan perilakunya tidak terverifikasi | tombol Dismiss transition-opacity 300ms (hover opacity 60%); perilaku klik tidak terukur di CSS | BELUM terverifikasi |
| 7 | Homepage: tombol "REGISTER INTEREST" dan "VIEW CORE" | Klik | Tombol-tombol ini tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Homepage: kontrol product view ("Show Core view 1–4", "Previous / Next Core view") | Klik | Kontrol view produk tidak diklik — view 2, 3, 4 tidak terverifikasi secara visual; hanya view yang tampil di frame yang terlihat | Tidak ditiming | BELUM terverifikasi |
| 9 | Homepage: "Show the GPU / CPU / Memory / Storage" dan "Show: Apple / Coffee machine / Keys" | Klik | Tombol-tombol ini tidak diklik — efeknya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Homepage: tab HOME / HEALTH di "SignalOps House across your world" | Klik | Tab HOME dan HEALTH tidak dibuka — isinya tidak terverifikasi | teks tab HOME/HEALTH tidak ada di HTML mentah (di-render JS) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader yang terlihat di titik mana pun | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 12 | Cookie dialog / consent banner | Load | Tidak ada cookie-consent dialog yang terlihat di titik mana pun (footer memiliki tombol "Analytics preferences", tetapi tidak ada dialog consent yang muncul) | 0 'cookie' di HTML mentah dan CSS; tombol 'Analytics preferences' ada di footer (dialog tidak ada di HTML mentah) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://signalopshouse.example — dicek terminal 27 Nov 2026, homepage 156.201 byte, CSS 3 file, total 120.635 karakter.
- Font: Archivo + Archivo Narrow (woff2 di /_next/static/immutable/media/); H1 font-display.
- Warna token: biru #006ddf / #007dff, oranye #ff4000, biru muda #d6eaff, hitam #00050a, latar #f2f5f8.
- Prompt box / elemen utama: header `<header class="absolute top-0 left-0 hidden w-full ... md:grid">` (position:absolute, hidden di HP); H1 hero font-display text-[112px] leading-[122px] (desktop), H1 pertama font-size calc(min(100vw,480px)*45.68/402); bar pengumuman height 34px, animasi paint-in .6s ease-out both; tombol Dismiss transition-opacity 300ms.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | paint-in (bar pengumuman) | .6s | ease-out both | inline HTML (animate-[paint-in_0.6s_ease-out_both]) |
  | tombol Dismiss (hover) | 300ms | transition-opacity (hover opacity 60%) | HTML |
  | hero-scanline-drift | 1.5s | linear infinite | CSS |
  | hero-scanline-sweep | 10s | linear -2.5s infinite | CSS |
  | scan-drift | 2s | linear infinite | CSS |
  | transisi umum | .15s | background .15s; opacity .1s ease-out; width .12s ease-out | CSS |
  | default transition | 150ms | cubic-bezier(.4,0,.2,1) | CSS (--default-transition-duration:.15s) |
- Layout & mobile: container max-width 1512px; breakpoint 640/768/1024/1160 (72.5rem)/1280/1536; grid-cols-2; radius kecil (2px-38.889px).
- Yang BELUM TERAMATI: 0 'cookie' dan 0 'loader' di HTML mentah dan CSS; 0 animation-timeline/view-timeline di CSS (semua gerakan scroll-driven digerakkan JS); teks tab HOME/HEALTH tidak ada di HTML mentah (di-render JS); 1 <video> timelapse.mp4 muted+playsInline tanpa autoplay (preload=none); halaman /about, /pricing, /blog, /contact, /careers tidak diinspeksi terminal (hanya homepage).
