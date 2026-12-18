# SPESIFIKASI REPLIKA — Sightline Digital

- URL: https://sightlinedigital.example (tidak ada redirect yang teramati)
- JENIS SITUS: Homepage satu layar (canvas hitam full-screen, episode video) + lima sub-page the host platform 404
- Tanggal observasi: 27 Nov 2026 (18:46–18:47 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Sightline Digital
- URL: https://sightlinedigital.example
- Judul tab homepage: "Sightline Digital"
- Bahasa: Inggris.
- Jenis: homepage single-screen (tanpa H1, tanpa hero copy) + lima sub-page 404 (template the host platform).

## §2. PETA SITUS

- / (homepage) — LOADED: satu canvas hitam full-screen — header + portrait kata-kata + label "INFINITE" + nav episode bawah.
- /pricing — 404 the host platform (H1 "This page doesn’t exist", copy "It may have been moved, removed, or never existed.", kode "404 NOT_FOUND", "VIEW DOCUMENTATION / COPY DEBUG PROMPT").
- /about — 404 the host platform, template IDENTIK dengan /pricing.
- /blog — 404 the host platform, template IDENTIK dengan /pricing.
- /contact — 404 the host platform, template IDENTIK dengan /pricing.
- /careers — 404 the host platform, template IDENTIK dengan /pricing.

## §3. PALET WARNA

- Homepage: hitam pekat (#000000) di seluruh canvas; teks putih; label tengah putih (hitam di atas kotak putih).
- Sub-page 404: putih dengan teks hitam/abu.

## §4. HEADER

- Kiri atas: "Sightline Digital" (putih, kapital) + "SEASON 3" (abu redup di bawahnya).
- Kanan atas: "CLIPSTREAM · PHOTOGRAM · @sightlinedigital" + ikon speaker (simbol speaker di kanan).
- Tidak ada navigasi menu lain.

## §5. URUTAN SECTION HOMEPAGE

1. Canvas hitam full-screen — SATU-SATUNYA layar:
   - Header (kiri atas + kanan atas).
   - Tengah: portrait samar kepala-dan-bahu yang tersusun dari kata-kata (tidak legible) + label putih kecil "INFINITE" (teks hitam).
   - Bawah: nav episode E01, E02, E03, E04 LIVE, E04, E05, E06 (label terpilih = latar putih/teks hitam), dan "SIGNUP".
2. Tidak ada section lain — tidak ada hero copy, harga, footer, atau konten tambahan.

## §6. HARGA & STATISTIK

- Tidak ada harga di homepage maupun sub-page.
- Tidak ada statistik yang terlihat.

## §7. DETAIL HOMEPAGE

- Canvas: seluruh viewport berwarna hitam; di tengah terlihat samar portrait kepala-dan-bahu (word-portrait) yang tersusun dari kata-kata — kata-katanya TIDAK legibly readable dan TIDAK ditranskrip; label tengah "INFINITE" ditampilkan sebagai teks hitam pada label persegi panjang putih kecil.
- Setelah menunggu 5 detik, portrait tidak lagi legibly visible, sementara "INFINITE" tetap legible.
- Nav episode di bawah: label "E01", "E02", "E03", "E04 LIVE", "E04", "E05", "E06", dan "SIGNUP"; label terpilih tampil sebagai latar putih/teks hitam.
- Episode yang dipilih sebelum scroll pertama tidak terverifikasi (label yang dipilih tidak dapat dibedakan secara legible di screenshot pertama).
- Tidak ada hero copy, harga, footer, atau section tambahan di homepage.
- Setelah reload, pusat canvas langsung hitam seluruhnya; "INFINITE" legible lagi setelah menunggu 5 detik, portrait masih tidak legible.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Portrait kata-kata (word-portrait) samar di canvas awal | Load | Pada first view, canvas menampilkan portrait kepala-dan-bahu yang tersusun dari kata-kata — tetapi kata-katanya tidak legibly readable | portrait adalah <canvas id="stage"> fixed full-screen (digambar JS); 0 @sightlinedigital/animasi di CSS; tanpa nilai durasi | Terverifikasi |
| 2 | Label tengah "INFINITE" tetap legible setelah 5 detik | Load | Setelah menunggu 5 detik, label "INFINITE" masih legible di tengah canvas, sementara portrait tidak lagi legibly visible | label "INFINITE" 0 di HTML mentah (kata di dalam canvas, digambar JS); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Scroll mengubah URL menjadi fragment #E06 | Scroll | Saat scroll, URL berubah menjadi #E06; tidak ada section baru yang muncul | fragment #E06 diganti JS saat scroll; tanpa nilai durasi di CSS | Terverifikasi |
| 4 | "INFINITE" muncul lagi setelah reload | Load | Setelah reload, "INFINITE" legible lagi setelah menunggu 5 detik | label "INFINITE" 0 di HTML mentah (kata di dalam canvas, digambar JS); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | "Sound on" label / pengalih suara | Klik | Label "Sound on" (dan suara) page-text-only — tidak ada toggle audio yang terverifikasi pada tampilan yang dicapture | tombol #sound ada di HTML mentah (aria-label "Sound on", aria-pressed=true); tanpa aturan transition di CSS | BELUM terverifikasi |
| 6 | Klik canvas untuk reveal lebih banyak | Klik | Canvas tidak diklik — apakah klik/Enter menampilkan konten tambahan tidak terverifikasi | panel reveal #panel translateX(100%) → 0, transition transform 375ms cubic-bezier(0.33,1,0.68,1) | BELUM terverifikasi |
| 7 | Tautan CLIPSTREAM / PHOTOGRAM / @sightlinedigital | Klik | Tautan header tidak diklik — tujuan tidak terverifikasi | tautan CLIPSTREAM/PHOTOGRAM 0 di HTML mentah (#socials kosong, diisi JS); header position:fixed top:0; tanpa nilai durasi di CSS | BELUM terverifikasi |
| 8 | Episode nav (E01–E06) / SIGNUP | Klik | Episode dan SIGNUP tidak diklik — perilaku/tujuannya tidak terverifikasi | #eps a tanpa aturan transition di CSS (hanya box-shadow inset 1px) | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader yang terlihat di homepage — canvas hitam langsung tampil | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, announcement bar, atau pop-up yang terlihat di homepage maupun sub-page | 0 elemen cookie dialog di HTML mentah dan CSS (0 "cookie") | TIDAK ada |
| 11 | Tidak ada hero copy / section lain di homepage | Load | Homepage hanya satu canvas hitam full-screen pada semua view yang diobservasi — tidak ada hero copy, headline, paragraf, atau section lain yang legible | homepage hanya canvas #stage + panel; H1 #l-title KOSONG di HTML mentah (diisi JS); 0 @sightlinedigital/animasi di CSS | Terverifikasi |
| 12 | Tidak ada harga di homepage maupun sub-page | Load | Tidak ada harga yang terlihat di homepage maupun kelima sub-page yang diobservasi | 0 elemen harga di HTML mentah | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Scroll: mengubah URL menjadi fragment "#E06"; tidak ada section baru yang muncul.
- Klik canvas / tekan Enter: tidak diuji — apakah menampilkan konten tambahan tidak terverifikasi.
- Episode nav dan SIGNUP: tidak diklik — perilaku/tujuannya tidak terverifikasi.
- Tautan header "CLIPSTREAM", "PHOTOGRAM", "@sightlinedigital" dan ikon speaker: tidak diklik — tujuan tidak terverifikasi.
- Tidak ada form, loader, cookie dialog, announcement bar, atau pop-up yang terlihat.

## §9. SUBPAGE

- /pricing, /about, /blog, /contact, /careers: plain white the host platform error page — judul tab "404: NOT_FOUND"; H1 "This page doesn’t exist"; copy "It may have been moved, removed, or never existed."; kode "404 NOT_FOUND"; baris bawah "VIEW DOCUMENTATION / COPY DEBUG PROMPT" (chrome the host platform, dibangun apa adanya, bukan sebagai konten situs). Request ID di halaman 404 adalah artefak sesi — TIDAK dibangun.

## §10. FOOTER

- Tidak ada footer di homepage maupun sub-page.

## §11. ALUR (FLOW)

- Homepage: load → tunggu 5 detik (portrait tidak lagi legible, "INFINITE" tetap) → scroll (URL menjadi #E06, tidak ada section baru) → reload (URL #E06 tetap, pusat canvas langsung hitam, "INFINITE" legible lagi setelah 5 detik, portrait masih tidak legible).
- Sub-page: navigasi langsung via URL → 404 the host platform.

## §12. YANG BELUM PASTI

- Nama dan judul episode TIDAK dibangun (page-text-only).
- Deskripsi canvas ("The episode's portrait, made of the words of its interview. Click, or press Enter, to reveal more.") page-text-only — TIDAK dibangun.
- Label "Sound on" page-text-only — TIDAK dibangun.
- Deskripsi mailing list SIGNUP page-text-only — TIDAK dibangun.
- Episode yang dipilih sebelum scroll pertama tidak terverifikasi (label terpilih tidak dapat dibedakan secara legible di screenshot pertama) — tidak ada episode yang ditandai sebagai terpilih di replika.
- Kata-kata penyusun portrait TIDAK legibly readable — TIDAK ditranskrip; portrait dibangun sebagai panel berlabel.
- Request ID di halaman 404 adalah artefak sesi — TIDAK dibangun.
- "VIEW DOCUMENTATION / COPY DEBUG PROMPT" adalah chrome the host platform — dibangun apa adanya sebagai bagian tampilan error page, bukan sebagai konten situs.
- H1 counts: 0/1/1/1/1/1. §8A: 6V / 4B / 2X.
