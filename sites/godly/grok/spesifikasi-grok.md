# SPESIFIKASI REPLIKA — KinetixOps Group

- URL: https://kinetixopsgroup.example (www di-strip ke kinetixopsgroup.example)
- JENIS SITUS: AI chat app — HOMEPAGE TIDAK BISA DIOBSERVASI (diblokir di dua environment browser). Build ini adalah HALAMAN CATATAN verified-facts saja, bukan replika homepage.
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah token CSS mentah (diambil via curl, bukan dari observasi visual).

## §1. IDENTITAS

- Nama situs: KinetixOps Group
- URL: https://kinetixopsgroup.example (final https://kinetixopsgroup.example)
- Judul tab homepage: (kosong) — halaman blok tanpa judul.
- Bahasa: Inggris (teks blok dan template 404 berbahasa Inggris).
- Jenis: halaman catatan — homepage dan /pricing terblokir ("Your request was blocked."); /about, /blog, /contact, /careers mengembalikan template 404 yang sama.

## §2. PETA SITUS

- / (homepage) — TERBLOKIR: halaman polos "Your request was blocked." (teks monospace kiri atas, halaman putih kosong). Tidak ada konten, link, tombol, nomor referensi, branding vendor, atau dialog cookie.
- /pricing — TERBLOKIR: redirect ke URL homepage, lalu terblokir dengan halaman yang sama.
- /about — 404 template (tab "Page not found - KinetixOps Group", H1 "Page not found").
- /blog — 404 template, identik dengan /about.
- /contact — 404 template, identik dengan /about.
- /careers — 404 template, identik dengan /about.

## §3. PALET WARNA

- Halaman blok: putih kosong, teks monospace hitam.
- Template 404: putih, teks gelap, wordmark "KinetixOps Group" di tengah atas.
- Token CSS (dari HTML mentah via curl, BUKAN observasi visual): --accent-blue #299fff, --fg-accent #0890ff / #299fff, --accent-foreground #171717 / #fafafa, --border-composer #e6e5e3.
- Font (dari CSS mentah): "universalSans" / "universalSansDisplay" (var --font-inter), "Geist Mono" / IBM Plex Mono; fallback -apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, system-ui, sans-serif.

## §4. HEADER

- Homepage: tidak bisa diverifikasi — halaman blok tanpa header/nav.
- Template 404: hanya kata "KinetixOps Group" di tengah atas. Tanpa menu navigasi, tanpa link, tanpa announcement bar.
- Sticky: tidak bisa diverifikasi — halaman 404 tanpa konten scrollable.

## §5. URUTAN SECTION HOMEPAGE

- TIDAK ADA — homepage tidak pernah termuat. Tidak ada hero, H1, section, H2, harga, footer, atau video yang bisa diobservasi.
- Yang teramati: halaman blok (lihat §2) dan template 404 di 4 sub-halaman (lihat §9).

## §6. HARGA & STATISTIK

- Tidak ada harga di mana pun. Tidak ada konten pricing, nama paket, atau jumlah mata uang di halaman mana pun yang termuat; /pricing sendiri terblokir.
- Tidak ada statistik.

## §7. DETAIL HOMEPAGE

- Halaman blok (homepage dan /pricing), teks persis: "Your request was blocked." — teks monospace polos di kiri atas halaman putih kosong; tanpa konten, link, tombol, nomor referensi, branding vendor, atau dialog cookie lain.
- Upaya yang dilakukan: load awal; dua bot-challenge specialist (reload + tunggu 30 detik; reload lagi); tab baru untuk /pricing; navigasi ulang langsung ke https://kinetixopsgroup.example — semua identik terblokir. Tidak ada checkbox, puzzle, atau challenge lain untuk diselesaikan.
- Retry environment kedua (28 Nov 2026, 02:55–02:56 +03): hasil identik — homepage dan /pricing tetap terblokir; keempat sub-halaman tetap template 404 yang sama.
- Cookie dialog: TIDAK ada di halaman blok / homepage. Di keempat halaman 404 muncul dialog "Cookie notice" kanan-bawah setelah jeda singkat (lihat §8).
- Video: tidak ada video player di halaman mana pun; autoplay, muted, dan loop tidak bisa dinilai.
- Tidak ada announcement bar di halaman mana pun.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Halaman blok homepage | Load | Halaman polos "Your request was blocked." (teks monospace kiri atas, halaman putih kosong), di dua environment | halaman blok tidak memakai CSS situs (teks polos monospace); tanpa nilai durasi di CSS | Terverifikasi |
| 2 | Template 404 muncul | Load | Halaman 404 muncul setelah blank putih sebentar (hanya "Skip to main content" di struktur dulu), tanpa spinner | 0 elemen loader/spinner di HTML mentah; animasi fadeIn 0,3s ease-in-out ada di CSS (pemakaian oleh 404 tidak terkonfirmasi) | Terverifikasi |
| 3 | Cookie notice muncul | Load | Dialog "Cookie notice" kanan-bawah muncul setelah jeda singkat di keempat halaman 404 | teks cookie ada di HTML mentah (3×); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Loader / spinner | Load | Tidak ada loader/spinner yang terlihat di halaman mana pun | 0 "loader"/"spinner" di HTML mentah; keyframe dot-spinner-frame 0,532s step-end infinite + loading-dots ada di CSS | BELUM terverifikasi |
| 5 | Video | Load | Tidak ada video player di halaman mana pun | 0 <video> di HTML mentah | Terverifikasi |
| 6 | Header / nav homepage | Load | Header/nav homepage tidak terverifikasi — halaman blok tanpa header/nav; di 404 hanya wordmark "KinetixOps Group" tanpa nav | tanpa nilai durasi di CSS | BELUM terverifikasi |
| 7 | Reload / retry | Load | Reload + tunggu 30 detik + tab baru + environment kedua: hasil identik (tetap diblokir) | tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Scroll halaman 404 | Scroll | Halaman 404 tanpa konten scrollable; stickiness tidak terverifikasi | tidak ada scroll — viewport tetap (terverifikasi observasi) | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 2 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Cookie notice (di 4 halaman 404): teks persis — "We use essential cookies that keep kinetixopsgroup.example and your account sign-in page working and stay on. Optional cookies help with performance and advertising — accept, reject, or manage them. Learn more in our Cookie Policy, Privacy Policy, and Terms of Service." Tombol/link: "Cookie Settings", "Reject All", "Accept All Cookies", tombol "Close" / "Dismiss cookie notice" (×), dan link "Cookie Policy", "Privacy Policy", "Terms of Service". Tidak di-dismiss / tidak diklik.
- Template 404: tombol/link "Return to home"; elemen lain hanya link "Skip to main content" dan region "Notifications alt+T". Tidak diklik.
- Tidak ada form, field isian, atau tombol aksi lain yang terlihat.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: redirect ke URL homepage (https://kinetixopsgroup.example), lalu terblokir dengan halaman polos "Your request was blocked." yang sama. Tidak ada konten pricing yang bisa diverifikasi; tidak bisa dipastikan apakah redirect ini routing situs sendiri atau blok yang mencegatnya.
- /about: 404 template. Tab "Page not found - KinetixOps Group". Header: hanya kata "KinetixOps Group" di tengah atas. H1 "Page not found". Copy: "There was an error loading this page. Please verify that you are using a correct URL or contact one of the admins if the issue persists." Tombol/link "Return to home". Elemen lain: link "Skip to main content", region "Notifications alt+T". Tidak ada footer. Dialog "Cookie notice" kanan-bawah (lihat §8).
- /blog: 404 template, IDENTIK dengan /about.
- /contact: 404 template, IDENTIK dengan /about.
- /careers: 404 template, IDENTIK dengan /about.
- Catatan: apakah keempat sub-halaman itu benar-benar tidak ada di kinetixopsgroup.example, atau template 404 itu yang disajikan sesi browser ini karena alasan lain, TIDAK bisa dipastikan — yang bisa dilaporkan hanya bahwa keempatnya mengembalikan template identik itu di dua environment.

## §10. FOOTER

- Tidak ada footer di halaman mana pun. Halaman blok dan halaman 404 tidak menampilkan footer.

## §11. ALUR (FLOW)

- Homepage: load → halaman polos "Your request was blocked." → reload + tunggu 30 detik → tetap diblokir → tab baru /pricing → redirect ke homepage → tetap diblokir → environment kedua → hasil identik.
- Sub-page: navigasi langsung via URL; /about, /blog, /contact, /careers → template 404 identik + dialog "Cookie notice" setelah jeda singkat.

## §12. YANG BELUM PASTI

- Segala hal tentang homepage asli: hero H1 dan copy, tombol, semua section dan H2, harga, announcement bar, header/nav dan stickiness, footer, video, animasi, dan keadaan setelah reload.
- Apakah /pricing punya konten pricing asli (redirect ke homepage yang terblokir; tidak bisa dipastikan apakah redirect itu routing situs atau blok).
- Apakah /about, /blog, /contact, /careers benar-benar tidak ada, atau 404 itu hasil sesi browser ini.
- Konten di bawah top sub-page — hanya top yang diobservasi, meski halaman 404 tidak menunjukkan konten/footer lebih lanjut di viewport.
- Perilaku cookie di homepage — tidak ada dialog cookie di halaman blok.
- Langkah berikutnya agar lengkap: retry dari rute browser/jaringan lain, atau di lain waktu saat homepage tidak diblokir; sub-page perlu dicek ulang saat homepage sudah termuat.
- H1 counts: 0/0/1/1/1/1 (homepage dan /pricing tanpa H1; keempat sub-halaman H1 "Page not found"). §8A: 6V / 2B / 0X.
