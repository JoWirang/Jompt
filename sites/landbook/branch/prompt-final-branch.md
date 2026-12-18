# PROMPT FINAL — Bramble Labs 39

Buat replika 1:1 situs Bramble Labs 39 (https://bramblelabs39.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Tombol header "Get started" hanya muncul di tampilan scroll | Scroll | Di tampilan atas pertama tidak ada tombol oranye "Get started" di header; di tampilan scroll header juga menampilkan tombol oranye "Get started" di samping "Sign In" | header .jss6 position:fixed muncul saat scroll; transition all 0.3s ease (.jss5) | Terverifikasi |
| 2 | Header sticky tetap terlihat saat scroll | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll | header .jss5 position:absolute, transition all 0.3s ease; saat scroll jadi .jss6 position:fixed | Terverifikasi |
| 3 | Cookie banner "Your privacy choices" tetap ada sepanjang scroll dan setelah reload | Load / Scroll | Banner cookie ada di tampilan pertama, tetap ada sepanjang scroll, dan tetap ada setelah reload; tidak ditutup | tidak ada elemen cookie banner di HTML mentah (banner di-render JS; flag cookie_banner_enabled: on di config JSON) | Terverifikasi |
| 4 | Tombol "need help?" muncul di beberapa tampilan scroll | Scroll | Tombol bundar kecil "need help?" dengan ikon chat terlihat di kanan bawah pada beberapa tampilan scroll | tombol chat .jss190 position:fixed bottom-right, transition visibility 0.3s ease, opacity 0.3s ease (dimuat script indemn.ai; teks 'need help?' tidak ada di HTML mentah) | Terverifikasi |
| 5 | Gambar artikel blog tampak kosong / pending saat capture | Load | Satu gambar artikel di baris atas blog tampak kosong/putih di screenshot; browser melaporkan satu gambar pending dan satu gambar unavailable pada halaman itu saat capture | Tidak ditiming | Terverifikasi |
| 6 | Dropdown header (About / Agents / Claims / Community Programs) | Klik | Menu dropdown TIDAK dibuka — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Pemilih perusahaan di perbandingan hemat ("Select a company") | Klik | Pemilih TIDAK dipakai — perilaku interaksinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tautan "See how" di seksi "Simplicity is our superpower" | Klik | Tautan TIDAK diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Submit form hero (First name / Last name / Address / Apt/Unit) | Klik | Form TIDAK diisi/dikirim — alur dan hasilnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Nama logo partner investasi di "Backed by strength" | Load | Nama logo partner investasi tidak terbaca di screenshot maupun page text — tidak dicantumkan | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / splash screen | Load | Tidak ada loader bernama, spinner, atau pesan loading yang terlihat | tidak ada elemen loader di HTML mentah (hanya flag JSON quote-*-loader dan scriptLoader) | TIDAK ada |
| 12 | Pop-up / modal / overlay newsletter | Load / Scroll | Tidak ada pop-up, chat window, atau overlay newsletter yang terlihat di homepage | tidak ada elemen dialog/modal di HTML mentah (0 role=dialog, 0 MuiModal) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://bramblelabs39.example (redirect dari bramblelabs39.example) — dicek terminal 27 Nov 2026. Homepage 184.212 byte. 0 file CSS eksternal; 34 blok <style> inline (63.916 karakter, JSS/MUI).

Font: Cabin (sans-serif). H1 .jss32 36px (mobile) / 44px (desktop, min-width:768px).

Warna token: #0B1F15 (teks hijau gelap), #EF4E10 (oranye CTA), #F8F6F2, #F3F0ED (latar), #7A0000, #C93800.

Prompt box / elemen utama: header .jss5 (absolute) → .jss6 (fixed saat scroll); tombol chat .jss190 (fixed bottom-right, dimuat script indemn.ai); 0 <video> di HTML mentah; tidak ada elemen cookie banner / loader / dialog di HTML mentah.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Header (.jss5 → .jss6, all) | 0.3s | ease | CSS inline |
| Tombol chat (.jss190, visibility + opacity) | 0.3s | ease | CSS inline |

Layout & mobile: container 1184px (padding-left/right calc((100% - 1184px)/2) di min-width:1280px); breakpoint min-width 768/1024/1280px; H1 36px mobile / 44px desktop.

Yang BELUM TERAMATI: semua gerakan hero (muncul/fill kartu, tab, testimoni) digerakkan JS — tidak ada nilai durasi di CSS inline; cookie banner tidak ada di HTML mentah (banner di-render JS; flag cookie_banner_enabled: on di config JSON); tidak ada elemen loader di HTML mentah (hanya flag JSON quote-*-loader dan scriptLoader); tidak ada elemen dialog/modal di HTML mentah (0 role=dialog, 0 MuiModal); teks "need help?" tombol chat tidak ada di HTML mentah.
