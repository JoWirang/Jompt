# SPESIFIKASI REPLIKA — Vespera 26 (#839, Lapa, batch 168)

## 1. IDENTITAS
- Situs: Vespera 26 — https://vespera26.example
- Nomor: #839 (fase 2 Lapa)
- Folder: `lapa/le-off-paris/`
- Judul tab homepage: "Vespera 26"

## 2. RINGKASAN
Vespera 26 adalah guide berbahasa Prancis untuk bar, restoran, dan wine cellar di Vespera 26 — 140 alamat terkurasi, guide 2026, peta interaktif, komite seleksi. Ciri utama: dialog cookie TENGAH yang muncul di SEMUA halaman dan TIDAK ditutup — /pricing, /about, /blog, /careers tidak menampilkan konten apa pun di baliknya (title kosong, tanpa H1 konten). /contact hidup (H1 "Contact", email hello@vespera26.example, tanpa form). TANPA harga, video, iframe, atau testimoni. Ejaan footer "L’abus d’alccol est dangeureux pour la santé" dipertahankan apa adanya [sic].

## 3. STRUKTUR NAVIGASI
- Header: logo "Vespera 26", link "Contact" dan "Presse" (nama link dari footer; header/navigation lengkap tidak tercatat detailnya).
- Footer (pink): "Le OFF est une initiative portée par Vinexposium, l'organisateur de Wine Vespera 26."; link "Contact", "Presse", "Mentions légales", "Politique de confidentialité", "Gestion des cookies", "Vinexposium", ikon Instagram dan Mapstr; "L’abus d’alccol est dangeureux pour la santé, à consommer avec modération" [sic]; "© 2026 Vespera 26".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #7c80f6 (119×), #ff2e1e (100×), #fbed4f (96×), #fc87f6 (81×), #5eccad (79×), #4aa5ff (77×), #fcfaf5 (66×).
- Font (terminal): "Neulis Neue" (teks) + "Retail Display" (display). H1: font-title, warna --c-yellow (#fbed4f), fw-900, SplitText, --landscape-text-110 --portrait-text-60 --lh-100.
- Ukuran teks (terminal): 4rem (29×), 14px, 1.4rem, 1rem, 2.4rem, 1.6rem, 1.2rem, 12px, 16px, 6rem, 10px, 40px, 20px, 18px, 2rem, 2.8rem.
- Breakpoint (terminal): orientation-based (landscape/portrait); min-width 768–1024 portrait, 1920 landscape.
- Radius (terminal): 4rem, 50%, 100%, 1rem, 40rem, 12px, 8px, 30px, 14px, 22rem, 3rem, 4px.
- Easing tersering (terminal): cubic-bezier(.165,.84,.44,1) (192×); cubic-bezier(.455,.03,.515,.955) (21×).
- prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: pola "Vespera 26"/"off" kuning-biru besar berulang; H1 "Le meilleur des vins & des spi’ à Vespera 26"; "Le guide officiel du Vespera 26 officieux"; "140 bars, restaurants & plus sélectionnés avec ♡". Note panel: tidak ada pergerakan yang terlihat di still screenshot.
2. Seleksi: H2 "Découvrez la sélection 2026 !" — 140 bar, restoran, dan cave dikunjungi, dicicipi, diseleksi (ringkasan).
3. Alamat: H2 "Toutes les meilleures adresses sont dans Le OFF".
4. Guide: H2 "Le Guide du OFF 2026"; tombol "Télécharger le guide".
5. Komite: H2 "Les coups de ♡ du comité de sélection 2026"; nama-nama (di antaranya) Laurent Chabrol, Julie Dupouy, Thomas Dufour.
6. Peta: H2 "Découvrez la carte du OFF 2026"; alamat terpilih di peta Vespera 26 interaktif biru muda; tombol "Explorer la carte du OFF" dan "Le Guide du OFF 2026".
7. Footer pink (lihat §3).
- Dialog cookie TENGAH di semua halaman (lihat §7) — dibangun apa adanya di semua 6 halaman.

## 6. HARGA & STATISTIK
- Harga: TIDAK ADA harga di halaman mana pun.
- Statistik: "140 bars, restaurants & plus sélectionnés avec ♡" (140 alamat: bar, restoran, cave dikunjungi, dicicipi, diseleksi).

## 7. DETAIL HOMEPAGE
- H1 (1 konten): "Le meilleur des vins & des spi’ à Vespera 26". H2 (4): "Découvrez la sélection 2026 !", "Toutes les meilleures adresses sont dans Le OFF", "Les coups de ♡ du comité de sélection 2026", "Découvrez la carte du OFF 2026".
- H1 dialog cookie (di SEMUA halaman): "Les cookies sur vespera26.example" — dialog berkepala level 1; jadi total H1 di build: index 2, pricing 1, about 1, blog 1, contact 2, careers 1. Pernyataan "tanpa H1" di laporan untuk /pricing /about /blog /careers merujuk ke konten halaman di balik dialog.
- Dialog cookie (semua halaman, tidak ditutup): judul "Bienvenue chez Le Off Gestion du consentement"; logo "Off" merah; teks "Nous conservons votre choix pendant 13 mois"; tombol "Continuer sans accepter", "En savoir plus →", "Accepter"; link "politique de confidentialité" dan "nos 1 partenaires". Dialog tetap di tengah saat scroll; halaman di baliknya terlihat di tepi dan scroll normal. Setelah reload dialog muncul lagi (posisi footer scroll tetap).
- Gambar: semua gambar ter-render (0 pending / 0 unavailable; 4–11 decoded per viewport); ilustrasi, potret komite, peta Vespera 26 biru muda tampil. Semua gambar diganti panel berlabel.
- Animasi: TIDAK ADA pergerakan yang terlihat di still screenshot.
- Testimoni: TIDAK ADA.
- Video/iframe: TIDAK ADA.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Pola hero berulang | tidak ada pergerakan yang terlihat di still screenshot; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Dialog cookie saat scroll | dialog tetap di tengah saat scroll; tidak ada durasi teramati; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Rotate 15s (CSS) | animation rotate-85049b98 15s cubic-bezier(.455,.03,.515,.955) infinite ada di CSS | cubic-bezier(.455,.03,.515,.955) | terverifikasi |
| 4 | Rotation 1s (CSS) | animation rotation 1s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Mapbox spin/pulse 2s (CSS) | animation mapboxgl-spin 2s linear infinite; mapboxgl-user-location-dot-pulse 2s infinite ada di CSS | linear | terverifikasi |
| 6 | Transitions .3s (CSS) | transition all .3s cubic-bezier(.165,.84,.44,1) ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 7 | Transitions .5s (CSS) | transition background/color .5s ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 8 | Clip-path/transform (CSS) | transition clip-path .5s/.8s + transform 1s/1.2s/1.4s ada di CSS | cubic-bezier(.165,.84,.44,1) | terverifikasi |
| 9 | Opacity .1s (CSS) | transition opacity .1s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 10 | Keyframes (CSS) | keyframes drift-535278c7, floating-e0c9372a, rotate-85049b98, rotate-f8980287, rotateSpec-f8980287, rotation-328cfe73, rotation-768bb057 ada di CSS; tidak ada gerakan lain yang teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol: "Télécharger le guide", "Explorer la carte du OFF", "Le Guide du OFF 2026", tombol dialog cookie ("Continuer sans accepter", "En savoir plus →", "Accepter").
- Peta: panel berlabel (bukan peta interaktif).
- Semua gambar sebagai panel berlabel kosong (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — TANPA konten: title kosong, tanpa H1/H2, tanpa harga. Hanya dialog cookie di latar putih polos. Tanpa teks 404/error. Dibangun sebagai kosong + dialog + panel catatan.
- /about — TANPA konten: identik dengan /pricing (title kosong, tanpa H1/H2, tanpa harga; hanya dialog cookie di latar putih polos).
- /blog — TANPA konten: identik dengan /pricing (title kosong, tanpa H1/H2, tanpa harga; hanya dialog cookie di latar putih polos).
- /contact — hidup, tanpa redirect. Title "Contact". H1 "Contact". Tanpa H2. Teks: "Une question ? Une suggestion ? Envie de parler du OFF ?" dan "Contactez-nous : hello@vespera26.example". TANPA form; hanya link email. Di balik dialog, halaman pink menampilkan ilustrasi wanita memegang guide dan gelas koktail (panel berlabel). Tanpa harga/video/iframe.
- /careers — TANPA konten: identik dengan /pricing (title kosong, tanpa H1/H2, tanpa harga, tanpa daftar lowongan; hanya dialog cookie di latar putih polos).

## 10. FOOTER
- Lihat §3. Ejaan "L’abus d’alccol est dangeureux pour la santé" dipertahankan apa adanya [sic] — ejaan yang sama tertulis di footer situs live.

## 11. ALUR PENGGUNA
- /contact hidup (redirect ke /contact/ di live). /pricing /about /blog /careers tanpa konten di balik dialog cookie — tidak ada redirect tercatat.

## 12. YANG BELUM PASTI
- Apakah /pricing /about /blog /careers memang tidak punya konten atau kontennya ter-gated oleh dialog cookie tidak bisa dipastikan tanpa menutup dialog — dialog tidak ditutup selama observasi, sesuai laporan.
- Detail header/navigation lengkap tidak tercatat dalam laporan (hanya link "Contact"/"Presse" dari footer) — header dibangun minimal dengan logo dan dua link tersebut.
- Ejaan footer "alccol" / "dangeureux" dipertahankan apa adanya [sic].
