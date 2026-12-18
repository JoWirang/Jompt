# SPESIFIKASI REPLIKA — Alder Systems 104 (#887, SiteInspire, batch 178)

## 1. IDENTITAS
- Situs: Alder Systems 104 — https://aldersystems104.example
- Nomor: #887 (fase 2 SiteInspire)
- Folder: `siteinspire/Alder Systems 104/`
- Judul tab: homepage "Alder Systems 104 Design Studio"; 404 "404 — Alder Systems 104 Design Studio"; /about → /studio "Studio — Alder Systems 104 Design Studio"; /contact "Contact — Alder Systems 104 Design Studio".

## 2. RINGKASAN
Homepage TIDAK PERNAH render melewati layar intro hitam — konten hanya H1 "Alder Systems 104 Design Studio" + pill "Hello →" (hanya di load pertama) + bottom bar "Alder Systems 104." / "OSL,NO" / "CET" + jam live. /pricing, /blog, /careers 404 — halaman putih KOSONG tanpa pesan "404" yang terlihat (hanya judul tab). /about redirect ke /studio (H1 "Alder Systems 104 Design Studio" di struktur, "329 Design Awards"); /contact render hitam dengan detail kontak lengkap. 1 elemen video per halaman, status "Unable to play media." disabled — panel. 0 HTML image di semua view. TANPA cookie banner, TANPA harga, TANPA testimoni. Terminal-partial: TIDAK ADA file CSS yang direferensikan di HTML mentah (hanya 7 blok &lt;style&gt; inline) → 3 baris §8A BELUM.

## 3. STRUKTUR NAVIGASI
- Header: "Alder Systems 104 Design Studio" (atas, putih di hitam).
- Bottom bar (persisten di semua halaman): "Alder Systems 104." (kiri bawah), "OSL,NO" (tengah bawah), "CET" + jam live + ikon matahari kecil (kanan bawah). Footer penuh tidak pernah tercapai di homepage (halaman tidak bisa di-scroll).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, inline &lt;style&gt;): #000 (×28), #fff (×11), #f4f5f2, #404040, #0d0d0d, #ebebeb, #2b2b2b, #09f.
- Font (terminal, inline &lt;style&gt;): "ABC Monument Grotesk" (Medium/Regular/Mono Trial Regular), "Inter" (Display/Variable), "Suisse BP Int'l" (Regular/Regular Italic).
- Durasi/easing (terminal): TIDAK ADA file CSS eksternal yang direferensikan di HTML mentah — 7 blok &lt;style&gt; inline (157.520 karakter) tanpa aturan animation, tanpa @aldersystems104, tanpa transition shorthand (hanya "ease" ×1). Inline style video: transition opacity 0.4s ease (×15). Breakpoint 810/1100/1200/1600px; radius 100px (×1); font-size 22/12/16/13/18px.
- H1 mentah: 6 (3× "Tap to enter" + 3× "Alder Systems 104 Design Studio"); 15 &lt;video&gt; (muted loop playsinline, opacity:0, transition opacity 0.4s ease); 0 &lt;iframe&gt;; 0 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header: "Alder Systems 104 Design Studio".
2. Layar intro hitam: pill putih "Hello →" (hanya load pertama).
3. Bottom bar: "Alder Systems 104." / "OSL,NO" / "CET" + jam live + ikon matahari.
4. (Tidak ada section lain yang terlihat — halaman tidak bisa di-scroll; konten di luar intro hanya ada di struktur halaman.)

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun.
- Tidak ada statistik harga.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Alder Systems 104 Design Studio" (level 1 dibedakan di view, terlihat di atas layar, putih di hitam). H2: TIDAK ADA — tidak ada H2 atau heading lain di struktur homepage atau di layar.
- Copy: hampir tidak ada copy homepage yang terlihat. Seluruh viewport hitam, hanya: atas "Alder Systems 104 Design Studio"; tengah (load pertama saja) pill putih "Hello →"; kiri bawah "Alder Systems 104."; tengah bawah "OSL,NO"; kanan bawah "CET" + jam live (mis. 16:18:54) + ikon matahari kecil. Tidak ada tagline, intro, layanan, work, harga, testimoni atau body copy lain yang terlihat; tidak ada konten footer selain bottom bar yang tercapai — scroll dan PageDown tidak menghasilkan gerakan yang terlihat, jadi halaman tampak tertahan di layar intro hitam sampai kontrol "Hello" dipakai (tidak diklik sesuai aturan). Struktur saat dicek hanya berisi lima elemen (video, H1, lokasi/waktu, kontrol dark-mode).
- Work: tidak ada yang ditampilkan. Tidak ada nama proyek, tanggal, kategori atau tagline yang terlihat di homepage maupun di top sub-halaman. Di /studio label "Selected work →" terlihat di atas, tapi tidak ada nama proyek di top view.
- Video/iframe: homepage 1 video di struktur, berlabel "Unable to play media." dan disabled; 0 iframe. Tidak playing — tidak ada yang dimainkan. Tidak ada konten video yang terlihat; viewport hitam. (HTML mentah: 15 &lt;video&gt; muted loop playsinline, opacity:0, transition opacity 0.4s ease.)
- Loading: HTML image di semua view: 0 decoded / 0 pending / 0 unavailable — tidak ada HTML image di halaman mana pun. Homepage: seluruh viewport di bawah header dan di atas bottom bar hitam dan kosong di semua load, termasuk setelah reload. /pricing, /blog, /careers: seluruh viewport antara header dan bottom bar putih kosong, tanpa ilustrasi 404, pesan atau konten lain, walau judul tab "404 — Alder Systems 104 Design Studio". /studio dan /contact: persegi bulat peach/tan di kanan bawah adalah blok solid yang tampak belum render — tidak ada gambar, frame video atau teks di dalamnya.
- Animasi/gerakan: jam "CET" di bottom bar berdetik — detik berubah antar view (mis. 16:17 ke 16:18). Interval tick tidak dinyatakan. Tidak ada gerakan lain: tidak ada gerakan scroll (homepage tidak bergerak), tidak ada gerakan video, carousel, hover atau transisi. Pill "Hello →" ada di load pertama homepage dan hilang setelah reload; tidak ada durasi yang diukur untuk perubahan itu.
- Scrolling: TIDAK BEKERJA di homepage — scroll dan PageDown tidak menghasilkan gerakan yang terlihat.
- Cookie banner: TIDAK ADA di halaman mana pun. Tidak ada yang ditutup.
- Testimoni: tidak ada di homepage maupun di top sub-halaman. Tidak ada nama penulis testimoni; teks testimoni tidak dikutip.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity video (inline style) | 0.4s ease (terukur di HTML mentah, inline style video) | ease (terukur di HTML mentah) | terverifikasi |
| 2 | Transisi CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 3 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah; tidak ada @aldersystems104 di inline &lt;style&gt;) | tidak tercatat | BELUM terverifikasi |
| 4 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Jam CET live (bottom bar) | tidak tercatat (jam berjalan, interval tick tidak terverifikasi) | tidak tercatat | terverifikasi |
| 6 | Pill "Hello →" hilang setelah reload | tidak tercatat (durasi perubahan tidak terverifikasi) | tidak tercatat | terverifikasi |
| 7 | Layar intro hitam persisten (homepage tidak pernah render) | layar hitam persisten di semua view browser, konten tidak pernah render (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | 15 &lt;video&gt; di HTML mentah | 15 &lt;video&gt; di HTML mentah (terukur terminal; 1 di struktur browser, "Unable to play media." disabled) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Video dibangun sebagai panel berlabel "Unable to play media." (disabled), bukan video.
- Persegi peach/tan di /studio dan /contact dibangun sebagai blok solid berlabel.
- Halaman 404 dibangun sebagai halaman putih kosong + header + bottom bar + panel catatan (tidak ada pesan "404" yang terlihat; klasifikasi 404 dari judul tab).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://aldersystems104.example 404 (judul tab "404 — Alder Systems 104 Design Studio"). Halaman putih kosong: hanya "Alder Systems 104 Design Studio" di atas dan bottom bar "Alder Systems 104." / "OSL,NO" / "CET" + jam. Tidak ada harga, heading atau body copy yang terlihat. H1 di struktur "Alder Systems 104 Design Studio".
- /about — redirect ke https://aldersystems104.example title "Studio — Alder Systems 104 Design Studio". Render, latar abu-abu terang. Top: "Alder Systems 104 DESIGN STUDIO;" di kolom kiri, lalu "/ FOLLOW US" dengan "Instagram (at)aldersystems104.example" dan "Linkedin Alder Systems 104 Design Studio", dan "/ RECOGNITIONS" dengan "329 Design Awards" dan badan award "D&AD / FWA / Awwwards / The Webby Awards / Cannes Lions / ADC*E". Dua paragraf intro pendek (diringkas): studio menyebut dirinya studio desain Oslo, didirikan 2009, bekerja di brand, digital dan motion, dan merujuk orang-orang serta pendekatannya. Label "Selected work →" di bawahnya. Persegi bulat peach/tan solid di kanan bawah top view, tanpa gambar atau konten video yang terlihat. H1 di struktur "Alder Systems 104 Design Studio"; label top lain levelnya tidak dibedakan.
- /blog — final URL https://aldersystems104.example 404. Halaman putih kosong, identik dengan /pricing. Hanya "Alder Systems 104 Design Studio" di atas dan bottom bar. Tidak ada copy blog yang terlihat.
- /contact — final URL https://aldersystems104.example Render, latar hitam. Top tiga kolom. Pertama, "Alder Systems 104 DESIGN STUDIO;" dengan "Alder Systems 104(at)aldersystems104.example", "+47 993 06 000", "Thorvald Meyers gate 9, 0555 Oslo, Norway", dan "Applications & Internships" dengan "workoslo(at)aldersystems104.example" (dieja "workoslo" seperti tampil). Kedua, "CONTACT;" dengan "Christoffer Nøkleby" — "CEO / Partner" — "christoffer(at)aldersystems104.example", dan "Svein Haakon Lia" — "Creative Director / Founding Partner" — "svein(at)aldersystems104.example". Ketiga, "FOLLOW US;" dengan "Instagram (at)aldersystems104.example" dan "Linkedin Alder Systems 104 Design Studio". Persegi peach/tan yang sama di kanan bawah. H1 di struktur "Alder Systems 104 Design Studio"; label kolom levelnya tidak dibedakan.
- /careers — final URL https://aldersystems104.example 404. Halaman putih kosong, identik dengan /pricing dan /blog. Hanya "Alder Systems 104 Design Studio" di atas dan bottom bar. Tidak ada copy careers yang terlihat.

## 10. FOOTER
- Bottom bar persisten di semua halaman: "Alder Systems 104." (kiri bawah), "OSL,NO" (tengah bawah), "CET" + jam + ikon matahari (kanan bawah). Tidak ada email, alamat atau telepon di bottom bar.
- Detail kontak (dari top /contact): email "Alder Systems 104(at)aldersystems104.example"; alamat "Thorvald Meyers gate 9, 0555 Oslo, Norway"; telepon "+47 993 06 000"; "workoslo(at)aldersystems104.example" untuk aplikasi dan magang; "christoffer(at)aldersystems104.example" dan "svein(at)aldersystems104.example".

## 11. CATATAN TERMINAL
- Homepage 222.300 byte (curl 28 Nov 2026, HTTP 200). CSS eksternal: TIDAK ADA file CSS yang direferensikan di HTML mentah — hanya 7 blok &lt;style&gt; inline (157.520 karakter).
- 15 &lt;video&gt;, 0 &lt;iframe&gt;, 0 &lt;img&gt;, 6 &lt;h1&gt; mentah (3× "Tap to enter" + 3× "Alder Systems 104 Design Studio"), 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- Raw vs browser: 15 &lt;video&gt; di HTML mentah vs 1 di struktur browser ("Unable to play media." disabled) — dibangun sebagai panel, bukan video. 6 &lt;h1&gt; mentah (duplikat "Tap to enter" ×3 + "Alder Systems 104 Design Studio" ×3) vs 1 H1 "Alder Systems 104 Design Studio" yang teramati di browser per halaman — dibangun 1 H1 per halaman sesuai observasi browser.
- Homepage tidak pernah render melewati layar intro hitam — semua copy homepage di luar H1, pill "Hello →" dan bottom bar tidak teramati; TIDAK dibangun.
- 404 (/pricing, /blog, /careers) tidak menampilkan pesan "404" di viewport — klasifikasi 404 dari judul tab; dibangun sebagai halaman putih kosong + panel catatan.
- Terminal-partial: tidak ada file CSS eksternal yang direferensikan di HTML mentah → 3 baris §8A BELUM (R2–R4).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 4.
