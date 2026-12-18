# PROMPT FINAL — EchoShift Collective

Buat replika 1:1 situs EchoShift Collective () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Panel season berubah per langkah scroll (pinned) | Scroll | Panel season berubah musim demi musim sesuai scroll (Hushfrost sampai Countdown berurutan), warna latar dan ilustrasi phone berubah, label bulan di kaki berubah | teks opacity .7s + transform .9s var(--ease) (stagger .06/.14/.2s); frame opacity .8s + transform 1.1s (delay .08s); visibility 0s .9s | Terverifikasi |
| 2 | Pill header naik 0/10 menjadi 10/10 | Scroll | Pill di header menunjukkan "0/10" saat first load dan naik menjadi "10/10" di akhir section season | angka diganti instan via JS (textContent #trayN); tombol .trayb hanya transisi hover transform .35s var(--ease) | Terverifikasi |
| 3 | Toast "[season] lit · n of 10" muncul per season | Scroll | Toast kecil di tengah bawah muncul saat tiap season dilewati, berakhir dengan "All ten skies lit. Open your sky for the reward." | toast opacity .4s + transform .5s var(--ease) | Terverifikasi |
| 4 | Countdown Winter Lights berdetak turun | Load | Countdown "3 days, 7 hours, 15 minutes" lalu 14 menit, lalu 13 menit setelah reload — berbasis waktu dan tidak stabil | teks countdown tidak ada di HTML mentah (di-render JS); tidak ada nilai durasi countdown di CSS | Terverifikasi |
| 5 | Carousel Together berubah per scroll (pinned) | Scroll | Section Together berubah fitur yang ditampilkan (Friends, Cards, Rival Cup, Live Duels, Recorded Runs) beserta ilustrasi phone di sampingnya | teks opacity .7s + transform .9s var(--ease) (stagger .06/.14/.2s); frame opacity .8s + transform 1.1s (delay .08s) — sama seperti panel season | Terverifikasi |
| 6 | Reload mempertahankan posisi scroll dan pill tetap 10/10 | Load | Reload dari footer mengembalikan posisi scroll ke bawah (bukan ke atas); pill header tetap "10/10" dan tidak reset ke "0/10" | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS; state pill dipertahankan JS | Terverifikasi |
| 7 | Tautan navigasi (The game, Season modes, Calendar, Together, Plus, Press, Support) | Klik | Tidak ada tautan navigasi yang diklik — tujuannya tidak terverifikasi | tautan nav .links a color .2s | BELUM terverifikasi |
| 8 | Tombol "Jump to a season" | Klik | Tombol lompat season tidak diklik — perilakunya tidak terverifikasi | tombol dot season transform .35s var(--ease) + background .35s (aktif scale 1.6) | BELUM terverifikasi |
| 9 | Tombol Like / Duel di kartu contoh | Klik | Tombol Like dan Duel tidak diklik — perilakunya tidak terverifikasi | tombol Like/Duel tidak ada di HTML mentah (kartu contoh di-render JS); tidak ada aturan transition untuk tombol Like/Duel di CSS | BELUM terverifikasi |
| 10 | Semua tautan footer | Klik | Tidak ada tautan footer yang diklik — tujuannya tidak terverifikasi | footer a tanpa aturan transition di CSS (hanya perubahan warna hover) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau gambar kosong yang terlihat; semua screenshot menampilkan konten dan gambar di tempatnya | 0 'loader'/'spinner' di HTML mentah; tidak ada elemen loader | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, sign-in prompt, atau pop-up yang muncul | 0 'cookie' di HTML mentah; 0 <dialog> | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://echoshiftcollective.example (redirect ke https://echoshiftcollective.example) — dicek terminal 27 Nov 2026, homepage 108.937 byte, CSS 0 file eksternal, 3 blok <style> inline, total 66.173 karakter. CATATAN: nilai di bawah ini adalah CSS EchoShift Collective (tujuan redirect), BUKAN EchoShift Collective — EchoShift Collective sendiri tidak teramati sebagai situs.
- Font: Fraunces (serif) + Inter (sans). File: fraunces.woff2, fraunces-italic.woff2, inter.woff2.
- Warna token: --night #07061a, --ink #f4f0ff, emas #ffd98a/#e8963a/#f0b65a, #4ecdc4, #fff7df.
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero: H1 .rv (delay --d:.08s), panel game .jar, tombol .pill.gold (hover translateY(-2px), shine .9s var(--ease)).
- Durasi & easing: --ease cubic-bezier(.2,.7,.1,1); reveal .rv opacity 1s + transform 1.1s (delay var(--d,0s)); panel pinned .ch teks opacity .7s + transform .9s (stagger .06/.14/.2s), frame opacity .8s + transform 1.1s (delay .08s), visibility 0s .9s; toast opacity .4s + transform .5s; nav background/border .4s; progress .prog scroll-driven (animation-timeline:scroll(root block), tanpa durasi waktu); keyframe game: beam 9s ease-in-out infinite alternate, nova/novab 2.6s, ping 1.8s infinite, livep 1.4s ease-in-out infinite, nowp 2.4s ease-in-out infinite, bump .45s, tapb/tapj .42s, combo 1.5s, glass 1.6s .45s.
- Layout & mobile: container --max 1240px, gutter clamp(16px,4.4vw,56px); nav position:fixed top:0; H1 clamp(58px,7.6vw,138px) (mobile clamp(44px,13.6vw,96px)); section pinned .stage position:sticky top:0, tinggi 100svh; breakpoint max-width 860px / 420px.
- Yang BELUM TERAMATI: teks countdown tidak ada di HTML mentah (di-render JS via site.min.js); 0 'cookie', 0 'loader'/'spinner', 0 <dialog>, 0 <video> di HTML mentah; tombol Like/Duel tidak ada di HTML mentah (kartu contoh di-render JS).
