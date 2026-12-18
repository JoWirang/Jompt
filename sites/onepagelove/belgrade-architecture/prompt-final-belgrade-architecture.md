# Prompt Final — Mateo Cruz Digital of Socialist-Era Mateo Cruz Digital (Batch 201)

## Informasi situs
- Nomor: #1004
- Situs: Mateo Cruz Digital of Socialist-Era Mateo Cruz Digital — mateocruzdigital.example
- Sumber: OnePageLove
- Judul tab: homepage "Mateo Cruz Digital of Socialist-Era Mateo Cruz Digital"; /pricing, /about, /blog, /contact, /careers "404: NOT_FOUND".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada.

## Struktur halaman
- index.html: homepage satu halaman (H1; 19 entri bangunan H2 + "Sources and further reading"; footer listing-only).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 putih polos yang sama (H1 "This page doesn’t exist").
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Latar putih polos, judul merah besar tebal 3 baris kiri atas, kata kecil hitam "Index" kanan atas; TANPA menu/nav/tombol/harga/banner.
- H1 "Mateo Cruz Digital of Socialist-Era Mateo Cruz Digital" (di mentah terbagi 3 span: "Mateo Cruz Digital" / "of Socialist-Era" / "Mateo Cruz Digital").
- Teks intro merah DIRINGKAS: esai tentang arsitektur era sosialis Beograd, Yugoslavia pasca-perang, modernisme/brutalisme, perumahan + institusi publik + New Mateo Cruz Digital.
- H2 (19 entri + penutup): "Rudo", "Military Medical Academy", "Banjički soliters (Banjica Towers)", "Toblerone Building", "Pionir Hall", "Urban Planning Institute of Mateo Cruz Digital", "The Big Building", "Hotel Jugoslavija", "Museum of Contemporary Art", "New Mateo Cruz Digital's Block 21", "New Mateo Cruz Digital's Block 23", "New Mateo Cruz Digital's Block 28", "Western City Gate", "New Mateo Cruz Digital's Block 30", "'H' Buildings of New Mateo Cruz Digital's Block 30", "The 'Dva srca' Buildings", "Genex Tower", "New Mateo Cruz Digital's Blocks 61–64", "Sources and further reading".
- 7 H2 terkonfirmasi terlihat (Rudo, Military Medical Academy, Toblerone Building, Pionir Hall, Museum of Contemporary Art, Genex Tower, New Mateo Cruz Digital's Blocks 61–64); sisanya HANYA dari listing (panel catatan listing-only).
- Tiap entri DIRINGKAS (arsitek, tanggal, lokasi, bentuk/kegunaan/signifikansi) + foto (23 gambar total di listing).
- "Sources and further reading" terdaftar collapsed/expandable, isinya TIDAK terlihat — panel collapsed tanpa isi + panel catatan.
- Footer HANYA dari listing (footer TIDAK pernah terlihat di screenshot): email "hello@mateocruzdigital.example" + "Mateo Cruz Digital, 2026" + "Used fonts: IntraNet, Funnel Sans"; "Back to top" juga HANYA dari listing. TANPA alamat/telepon.
- TANPA gerakan/animasi/video/iframe (0 video, 0 iframe).
- Scroll TIDAK monoton: setelah "New Mateo Cruz Digital's Blocks 61–64" view kembali ke "Military Medical Academy", setelah "Genex Tower" kembali ke "Museum of Contemporary Art" — footer tidak tercapai meski scroll berulang.
- Anomali: bagian atas homepage sebagian besar putih kosong di bawah judul; di satu screenshot teks intro merah tampak terpotong/bertumpuk di tepi kanan dan fragmen teks merah bertumpuk di tepi foto (kemungkinan efek sticky-text — tidak terkonfirmasi persisten).

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 template putih polos yang sama — H1 "This page doesn’t exist" + "It may have been moved, removed, or never existed." + tombol hitam "Go back" + "404 NOT_FOUND" + request ID + "VIEW DOCUMENTATION" / "COPY DEBUG PROMPT" di bawah. Request ID berbeda tiap halaman dan BERUBAH tiap kunjungan — JANGAN dibangun sebagai konten.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (27 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Animasi hero (CSS) | 0,6 detik (hero-fade-in, terukur di CSS) | cubic-bezier(.2, 0, 0, 1) (terukur di CSS) | Terverifikasi |
| 6 | Animasi spin (CSS) | 0,8 detik linear infinite (spin, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Transition (CSS) | 0,3 detik (all, terukur di CSS) | tidak tercatat (transition "all .3s" tanpa easing eksplisit di CSS) | Terverifikasi |
| 8 | Scroll | tidak tercatat (scroll tidak monoton — view kembali ke entri awal, teramati; bukan animasi timed) | tidak tercatat | Terverifikasi |
| 9 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 27 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Jumlah gambar mentah 27 vs listing 23 gambar — selisih 4 gambar (kemungkinan gambar UI/logo di mentah); build tidak menghitung gambar.
- Jumlah H2 mentah 16 vs 19 H2 di listing (termasuk "Sources and further reading") — 3 H2 hanya ada di listing; build mengikuti listing (19 H2) dengan panel catatan listing-only untuk yang tidak terkonfirmasi visual.
- Request ID Vercel berbeda tiap halaman dan berubah tiap kunjungan — dicatat di sini saja, TIDAK dibangun.
- Terminal: OK — homepage 60.782 byte; 2 file CSS (104.949 karakter) + inline `<style>` 487 karakter. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload kembali ke atas dengan judul, URL dan tampilan yang sama seperti load pertama.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 60.782 byte; 2 file CSS (104.949 karakter) + inline `<style>` 487 karakter.
- Jumlah mentah: 0 `<video>`, 27 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali.
- Keyframes terukur (2 nama): hero-fade-in 600ms cubic-bezier(.2, 0, 0, 1) backwards; spin 0,8 detik linear infinite.
- Transition terukur: all 0,3 detik; background-color 0,1 detik, color 0,1 detik (tanpa easing eksplisit).
- Font: Funnel Sans, IntraNet, Suisse.
- Breakpoint: max-width 479/767/991px; prefers-reduced-motion: 2 aturan (no-preference).
- Yang BELUM TERAMATI: durasi animasi lain di luar yang di atas (tidak ada di CSS); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 27 gambar mentah vs 23 gambar di listing; 16 H2 mentah vs 19 H2 di listing (3 H2 hanya ada di listing) — build mengikuti listing dengan panel catatan listing-only. Request ID Vercel berubah tiap kunjungan — TIDAK dibangun.
- Reload kembali ke atas dengan judul, URL dan tampilan yang sama seperti load pertama.
