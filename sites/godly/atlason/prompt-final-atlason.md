# PROMPT FINAL — Cinder Works Works (#693, Godly, batch 139)

Replika 1:1 situs Cinder Works Works (https://cinderworksworks.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-atlason.md`; jangan mengarang teks apa pun.

## STRUKTUR
- TIDAK ada header, announcement bar, cookie dialog, atau footer terpisah.
- Homepage = SATU viewport, kolase tiga panel di atas foto latar (panel berlabel; alt text foto latar "Pastille Upholstery Collection by Cinder Works Works for DWR, Crop" — lantai kayu, kursi kuning mustard, kursi biru-putih di tepi). Halaman TIDAK scroll (100vh, overflow hidden).
- Panel kiri "Cinder Works Works": H1 persis "Cinder Works Works" (raksasa, rata tengah); foto hitam-putih pria berturtleneck hitam (panel berlabel; alt text "Hlynur Cinder Works Works on Radiator"); blok kontak di kaki panel — versi kedua: "Visit" — "594 Broadway, Floor 2" — "New York City 10012" — "(+1) 212 9664040"; "Connect" — "New business:" "hello@cinderworksworks.example" — "Press:" "hello@cinderworksworks.example"; "Follow" — "Instagram", "Linkedin", "Newsletter"; plus panel anotasi jujur: pada load pertama terlihat versi lain ("70 Greenpoint Ave, Brooklyn, NY 11222"; "hello@cinderworksworks.example", "+1 917 909 0770"; "Instagram", "LinkedIn", "Substack") — tidak ada versi yang terverifikasi sebagai yang terkini.
- Panel tengah "Works": H2 "Works"; 7 item berurutan dengan nama, jenis, tahun (load pertama): AKUR — Table — 2024; Sofa — Sofa — 2024; Atli — Acoustic Wall Panels — 2025; KIOSK — Kiosk — 2025; Vicon — Camera — 2025; Bluff — Chair — 2024; Pastille — Upholstery Collection — 2024. Caption lengkap kunjungan kedua dicantumkan di mana terverifikasi: "Akur Table Collection for Glas Italia", "Cinder Works Works Composed Modular Sofa for DWR", "Acoustic Panels for Wolf Gordon", "Atli Lounge Chair for Wendelbo", "Modular Security Camera System for Vicon", "Bluff Outdoor Lounge for Heller". Kartu Vicon dibangun sebagai panel berlabel video (bukan elemen video). Label "Featured" dan "Archive" ada di teks halaman kunjungan kedua.
- Panel kanan "More": H2 "More"; gambar kursi putih di latar hitam (panel berlabel); link "On Furniture Design", "On Product Design", "On Packaging Design"; tagline "Everything we imagine can be made."
- Tahap load pertama (kata raksasa "Cinder Works Works" saja di viewport): dibangun sebagai overlay intro yang memudar saat load (transisi opacity 1s dari CSS terukur) — pilihan build, dicatat di laporan beda.
- TIDAK ada harga di mana pun; TIDAK ada copyright; TIDAK ada link legal.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: kelimanya halaman 404 polos yang IDENTIK — teks besar kiri atas "404", di bawahnya "Page not found.", di kiri bawah link "Go home". Tanpa H1, tanpa H2, tanpa header, nav, footer, gambar, form, atau konten lain.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Foto dan gambar karya dibangun sebagai panel berlabel.
- JANGAN membangun <h1> di sub-page (tidak ada H1 live).
- JANGAN mengarang caption karya KIOSK dan Pastille di luar data load pertama.
- JANGAN memilih satu versi kontak sebagai "yang benar" — bangun versi kedua + panel anotasi versi pertama.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro kata raksasa (to-load) | class "to-load" 19× di HTML mentah; transition opacity 1s ada di CSS | tidak tercatat | terverifikasi |
| 2 | Transisi panel (hover) | all .2s; all .3s ada di CSS | tidak tercatat | terverifikasi |
| 3 | Transisi gambar Works | opacity .3s; transform .3s ada di CSS | tidak tercatat | terverifikasi |
| 4 | Video kartu Vicon | 1 <video> di HTML mentah; muted, playsinline, loop, autoplay | tidak tercatat | terverifikasi |
| 5 | Loader/spinner | 0 loader/spinner di CSS | tidak tercatat | terverifikasi |
| 6 | Header sticky | tidak ada header bar di halaman (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 8 | Font/ukuran H1 | H1 "Cinder Works Works" font-disp (haas-grotesk-ds-pro), medium, 23vw HP / 20vw lg | tidak tercatat | terverifikasi |
| 9 | Animasi pemutar video (plyr) | plyr-popup .2s; plyr-fade-in .3s; plyr-progress 1s infinite | linear (plyr-progress) | terverifikasi |
| 10 | Breakpoint layout | 48/64/80/96/120rem di CSS | tidak tercatat | terverifikasi |
| 11 | Scroll halaman | tidak ada scroll — viewport tetap (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 12 | Transisi link panel More | tidak tercatat | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 78,480 byte (curl); 1 file CSS 55,601 karakter; 1 tag <style> inline.
- **1 elemen <video> di HTML mentah** — kartu karya Vicon: `<video muted playsinline loop autoplay>` sumber `vicon-lo.mp4` (media_optimised, 1440). Observasi browser TIDAK melihat pemutar video apa pun; temuan ini dicatat untuk verifikasi Moy.
- Font: haas-grotesk-ds-pro (display, --font-disp) dan haas-grotesk-tx-pro (teks), file woff2 di /dist/.
- H1 di HTML mentah: `<h1 class="font-disp font-medium m-auto text-[23vw] lg:text-[20vw] menu-logo">Cinder Works Works</h1>` — 23vw mobile, 20vw ≥1024px, font-medium, rata tengah.
- Class "to-load" 19× di HTML mentah (termasuk `<html class=" to-load group/doc">`).
- Transisi: all .2s; all .3s; box-shadow .3s; height .35s cubic-bezier(.4,0,.2,1) + width .35s cubic-bezier(.4,0,.2,1); opacity .2s; opacity .3s; opacity .4s ease-in-out + transform .4s ease-in-out; opacity 1s; opacity 1s + visibility 1ms 1s; transform .2s .1s + opacity .2s .1s; transform .3s; transform .3s + opacity .3s; width .2s. Duration class: duration-500 (1×). transition-duration: .5s (5×), .15s (1×).
- Animasi (hanya pustaka pemutar plyr): .2s plyr-popup, .3s plyr-fade-in, 1s linear infinite plyr-progress. Keyframes: plyr-fade-in, plyr-popup, plyr-progress saja.
- Easing: cubic-bezier(.4,0,.2,1) 3×; ease 3×; ease-in-out 3×; ease-in 1×; cubic-bezier(.54,.15,.15,1) 1×; ease-out 1×; cubic-bezier(.85,0,.45,.85) 1×.
- Breakpoint: 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px), 120rem (1920px), 40rem, 480px, 1024px, 768px; media aspect-ratio 2/1.1 dan 3/2.
- Radius: 2.5px (6×), 100% (5×), 100px (4×), 2px (3×), 8px (2×).
- Ukuran font di CSS: 13px (5×), 7.33vw (2×), 15px (2×), 21px (2×), 7vw, 23vw (H1), 60px, 90px, 16vw, 20vw (H1 lg), 9px, 18px, 11px.
- Warna (sebagian besar gaya pemutar plyr): #00b2ff (17×), #4a5464 (6×), #728197 (4×), #dcdfe5 (2×), #212121, #e3e3e3, #b0b0b0, #23282f, #c1c8d1.
- Loader/spinner: 0 di CSS. Cookie: 0 "cookie" di HTML mentah.
- Kontak di HTML mentah = versi kedua (Broadway / inquiry@ / press@ / (+1) 212 9664040 / Newsletter): 2× "Broadway", 2× "inquiry@cinderworksworks", 1× "press@cinderworksworks", 1× "212 966", 1× "Newsletter"; 0× "Greenpoint", 0× "studio@cinderworksworks", 0× "917 909", 0× "Substack".
- Folder /tmp/atlason-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
