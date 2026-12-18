# Prompt Replika 1:1 — Solstice Works East (solsticeworkseast.example)

Rebuild the website below as a single self-contained HTML file (inline CSS/JS, no external assets, no real images — labelled placeholders only). Follow the specification EXACTLY as written. Do not add, remove, or improve anything.

## Ground rules

1. COPY ALL TEXT VERBATIM, exactly as quoted in the specification — including typos, missing spaces, and odd capitalisation. Do not correct, complete, or invent cut-off text.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "CRAFTED WITH ♥ BY TUBIK STUDIO" (visual) vs "CRAFTED WITH 🤍 BYTUBIK STUDIO" (page data) stay as recorded in §12.
3. NEVER invent colour hex codes or font names. Colours are described in words only; use plain colour names in CSS. Fonts are generic families only (sans-serif / serif / monospace).
4. NEVER invent animation durations. Every duration cell in §8A reads "tidak tercatat" unless the specification measured one.
5. Write capitalised text LITERALLY in capitals in the HTML. Never use CSS text-transform to fake capitals.
6. No <audio> element anywhere in the build.
7. Cookie/consent banners, email pop-ups and overlay chrome are NEVER replicated in the build. Their text lives in §12 of the specification only.
8. The footer sits INSIDE the last (red) folder, not as a separate block below the page.
9. The four folders stack and slide over each other on scroll; clicking a folder expands it to fill the viewport. Only the Wright and Kahn case pages have observed content — other architect tabs stay inert.
10. The specification below is the complete source of truth. Build from it and nothing else.

---

# Spesifikasi Replika — Solstice Works East (solsticeworkseast.example)

- **Nomor gabungan:** 251
- **Batch:** 11 DPS (Awwwards)
- **URL:** https://solsticeworkseast.example
- **Judul browser:** "Solstice Works East—American Modernist Architecture"
- **Diobservasi:** Jumat 27 November 2026, 15:16–16:05 +03 (Asia/Riyadh), viewport 1919 × 998
- **Sumber laporan:** `laporan-inspeksi-batch-11-dps.md` (SITE 1)

## 1. Identitas

Situs "Solstice Works East" — proyek tentang arsitek modernis Amerika awal abad ke-20. Homepage dimuat dua kali (load awal + satu reload). Load pertama menampilkan layar hitam, lalu konten muncul; setelah reload konten langsung terlihat. Tidak ada cookie banner, tidak ada login gate, tidak ada form. Semua teks di bawah ini disalin verbatim dari laporan observasi, termasuk typo dan spasi yang hilang.

## 2. Peta situs

- **Homepage:** https://solsticeworkseast.example — top bar, hero, empat folder bertumpuk, footer di dalam folder terakhir.
- **Halaman kasus Frank Lloyd Wright:** https://solsticeworkseast.example — dicapai dengan mengklik sebuah folder (klik juga mengembangkan folder itu sebelum navigasi).
- **Halaman kasus Louis Kahn:** https://solsticeworkseast.example — hanya sekilas terlihat saat scroll dari halaman Wright (scroll ke bawah berlanjut ke halaman arsitek berikutnya).
- **Halaman kasus lain** (Irving Gill, Frank Gehry, I. M. Pei, Paul Rudolph, Mary Colter, Louis Sullivan) hanya muncul sebagai nama tab — isinya tidak teramati dan tidak dibuat.

## 3. Palet warna

Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan di halaman.

- Latar: hampir hitam (near-black).
- Heading dan teks: putih pudar / krem (off-white/cream).
- Folder 1: biru terang (bright blue).
- Folder 2: hijau teal (teal green).
- Folder 3: ungu (purple).
- Folder 4: merah (red).
- Tab arsitek: biru, merah, ungu, kuning, hitam.
- Kartu kertas: putih pudar (off-white) dengan teks hitam, klip kertas, dan titik lubang biru (blue hole-punch dots).

## 4. Tipografi

Nama font tidak dipublikasikan di halaman.

- Heading sangat besar, tebal, sans-serif padat (condensed), huruf kapital.
- Teks tubuh di kartu kertas: serif, dengan huruf kapital awal (drop capital) yang besar.
- Label folder dan baris Born/Died: gaya mesin ketik / mono.
- Nama arsitek di tab: serif.

## 5. Layout

- Top bar: "Solstice Works East" di tengah, "About" di kanan.
- Hero: judul sangat besar di atas latar hampir hitam.
- Empat folder bertumpuk secara vertikal; folder menumpuk dan bergeser satu di atas yang lain saat scroll.
- Footer berada DI DALAM folder terakhir (folder merah), bukan di bawah halaman sebagai blok terpisah.
- Halaman kasus: kartu kertas putih pudar dengan foto potret yang dijepit klip kertas, teks Born/Died, paragraf, daftar karya.

## 6. Urutan section (homepage)

1. Top bar: "Solstice Works East" (tengah), "About" (kanan).
2. Hero: "AMERICAN MODERNISM" + subtitle.
3. Folder 1 — biru terang: "Organic & Early Modernism".
4. Folder 2 — hijau teal: "Expressive".
5. Folder 3 — ungu: "Monumental Modernism".
6. Folder 4 — merah: "Contextual & Transitional Architecture" (terbuka secara default).
7. Footer — di dalam folder merah.

## 7. Per-section

### 7.1 Top bar

- "Solstice Works East" (tengah), "About" (kanan).

### 7.2 Hero

- Heading (sangat besar, putih pudar di atas latar hampir hitam): "AMERICAN MODERNISM"
- Subtitle: "A project exploring early 20th-century American architects, contrasting them with European Modernism and revealing a distinct American path of functionalism that shaped contemporary architecture"

### 7.3 Folder 1 — biru terang

- Label: "Organic & Early Modernism <"
- Tab: "Frank Lloyd Wright" (biru), "Irving Gill" (merah).
- Teks lengkap: "The movement that broke from European convention before Europe finished writing its manifesto. Buildings designed around human life, natural landscape, and open space — where structure followed environment, not the other way around. The root system beneath everything American Modernism would later become."

### 7.4 Folder 2 — hijau teal

- Label: "Expressive <"
- Tab: "Frank Gehry".
- Teks lengkap: "Where function alone was never enough. These architects pushed form, material, and structure into territory that was confrontational, sculptural, and deeply personal. Every surface carried an argument, every material choice a point of view. Buildings that refused to stand quietly in the background and never apologized for it."

### 7.5 Folder 3 — ungu

- Label: "Monumental Modernism <"
- Tab: "Louis Kahn" (ungu), "I. M. Pei" (kuning), "Paul Rudolph" (hitam).
- Teks lengkap: "Architecture at the scale of civilization — civic, institutional, and built to outlast the moment. These buildings draw on mass, geometry, and the precise control of light to create spaces that feel both inevitable and timeless. Modernism stripped of sentimentality, left with only what matters."

### 7.6 Folder 4 — merah (terbuka secara default)

- Label: "Contextual & Transitional Architecture v"
- Tab: "Mary Colter" (merah), "Louis Sullivan" (biru).
- Teks lengkap: "Architecture shaped by place, culture, and continuity rather than formal invention alone. Mix of tradition and modernity through local materials, historical reference, and environmental logic that resist the impulse to impose and choose instead to belong. A quiet but foundational thread in the fabric of American architectural identity."

### 7.7 Footer (di dalam folder merah)

- Scale bar: "0 4 8 16 32"
- Tujuh ikon panah utara / kompas kecil berwarna putih dalam satu baris.
- "© 2026"
- "CRAFTED WITH ♥ BY TUBIK STUDIO" (TUBIK STUDIO adalah link, dengan logo Tubik putih mirip burung).
- Tidak ada teks footer lain.

### 7.8 Halaman kedua — Frank Lloyd Wright

URL: https://solsticeworkseast.example

- Heading: "FRANK LLOYD WRIGHT"
- Foto potret, dijepit klip kertas ke kartu putih pudar.
- "Born: June 8, 1867, Richland Center, Wisconsin, United States"
- "Died: April 9, 1959 (age 91 years), St Joseph Hospital, Phoenix, Arizona, United States" (baris terakhir di tepi viewport dalam tangkapan).
- Paragraf 1: "Frank Lloyd Wright redefined architecture from the inside out. To him, walls and roofs were secondary—the real essence was space: shaped for life, movement, and use. Form, he argued, must follow the rhythm of living."
- Paragraf 2: "He pioneered organic architecture: not in metaphor, but in method. The building emerged from its site, rooted in it, inseparable from its ground. His Usonian houses, born of economic crisis, made simplicity a civic virtue—standardized, yet never anonymous."
- Paragraf 3: "He broke the tyranny of the box: dissolving corners, layering sightlines, letting rooms unfold like thought. And he didn't stop at walls—light fixtures, furniture, vents, even screws were part of the same vision. Architecture, for Wright, was total."
- Karya, dalam urutan: "JOHNSON WAX HEADQUARTERS (1936)", "FALLINGWATER (1935)", "SOLOMON R. GUGGENHEIM MUSEUM (1959)", "ROBIE HOUSE (1910)", "TALIESIN WEST (1937)", "UNITY TEMPLE (1908)".
- Juga terlihat: "The Wright House", "An Interview with Frank Lloyd Wright 1958", video times "00:00", "Keep scrolling for the next page", "Next", kasus berikutnya "Irving Gill".
- Scroll ke bawah berlanjut ke halaman arsitek berikutnya.

### 7.9 Halaman Louis Kahn (sekilas)

URL: https://solsticeworkseast.example

- "Born: February 20, 1901, Kuressaare, Estonia"
- "Died: March 17, 1974 (age 73), Pennsylvania Station, New York City, US"
- Paragraf awal: "Louis Kahn treated architecture as a problem of order. A building, for him, had a moral anatomy: served spaces (the places we gather, think, learn) and servant spaces (the ducts, stairs, pipes that make it all possible). Out of that split came structure."
- Paragraf awal: "Kahn spoke of materials with ethical clarity: if a brick wanted an arch, it was the architect's job to listen. And under his hand, it usually became a question: What does space want to be?"
- Paragraf awal: "Where Wright made space flow, Kahn made it pause. Geometry, light, and void became instruments of focus. His architecture was deliberate, almost liturgical."
- Karya: "SALK INSTITUTE (1965)", "KIMBELL ART MUSEUM (1972)", "NATIONAL ASSEMBLY BUILDING, DHAKA (1982)"
- "The Salk Institute — Part 1. Founding and Forming", "Part 2. Conservation for the Future"
- Potret Kahn masih loading / kosong dalam satu tangkapan (1 pending image), sementara potret Wright sudah termuat.

## 8. Komponen & interaksi

- **Klik folder:** folder yang diklik mengembang memenuhi viewport, deskripsinya menjadi terbaca penuh, lalu halaman bernavigasi ke arsitek pertama folder itu.
- **Scroll:** folder menumpuk dan bergeser satu di atas yang lain saat scroll; folder merah terbuka di bawah.
- **Hover "About" (2×):** tidak ada perubahan terlihat. Hover teks hero: tidak ada perubahan terlihat.
- **Hover tab "Frank Gehry" (2×):** tidak ada perubahan warna pada tab itu sendiri, tetapi penanda panah folder berubah state: "Expressive <" menjadi "Expressive v" setelah hover pertama, dan "Contextual & Transitional Architecture v" menjadi "… <" setelah hover kedua. Pemicu pasti perubahan panah tidak dapat dipastikan dari observasi visual.
- **Video halaman kasus:** tidak diputar (menampilkan "00:00"), tidak autoplay.
- **Ikon kompas:** statis.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Intro load — hero heading muncul setengah terlihat / terpotong panel hitam, seolah naik dari bawahnya (heading reveal / panel lift) | Load pertama / hero | Terverifikasi | tidak tercatat |
| 2 | Folder yang diklik mengembang memenuhi viewport, deskripsi menjadi terbaca penuh, lalu navigasi ke halaman arsitek pertama folder itu | Klik / folder | Terverifikasi | tidak tercatat |
| 3 | Folder menumpuk dan bergeser satu di atas yang lain saat scroll; folder merah terbuka di bawah | Scroll / tumpukan folder | Terverifikasi | tidak tercatat |
| 4 | Hover "About" (2×) dan hover teks hero | Hover / top bar dan hero | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 5 | Hover tab "Frank Gehry" (2×) — penanda panah folder berubah state ("Expressive <" menjadi "Expressive v"; "Contextual & Transitional Architecture v" menjadi "… <"), pemicu tidak dapat dipastikan | Hover / tab arsitek | BELUM TERAMATI (perubahan state tanpa gerakan teramati; pemicu tidak jelas) | tidak tercatat |
| 6 | Autoplay / looping motion; carousel; video halaman kasus diputar | Homepage dan halaman kasus | BELUM TERAMATI (tidak ada autoplay atau looping yang teramati; video menampilkan "00:00" dan tidak diputar) | tidak tercatat |

Terdokumentasi: 3 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage → klik folder → folder mengembang memenuhi viewport → navigasi ke halaman kasus arsitek pertama folder itu → scroll ke bawah berlanjut ke halaman arsitek berikutnya. Top bar "Solstice Works East" (tengah) dan "About" (kanan) selalu ada di homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek (viewport 1919 × 998). Tampilan lain: not verified.

## 11. Yang tidak ada

- Tidak ada cookie banner.
- Tidak ada login gate atau form.
- Tidak ada carousel.
- Tidak ada autoplay atau looping motion di homepage.
- Tidak ada teks footer lain selain yang tercantum di §7.7.
- Isi halaman kasus selain Wright dan Kahn (sekilas) tidak teramati.

## 12. Yang belum pasti / hanya page data

- Judul browser "Solstice Works East—American Modernist Architecture" vs hero "AMERICAN MODERNISM" (Modernist vs Modernism) — keduanya dicatat apa adanya.
- Folder "Expressive" tidak mengandung kata "Modernism" dalam namanya, berbeda dengan ketiga folder lain.
- Teks footer di page data: "CRAFTED WITH 🤍 BYTUBIK STUDIO" (tanpa spasi antara BY dan TUBIK), sementara secara visual terbaca "CRAFTED WITH ♥ BY TUBIK STUDIO" — keduanya dicatat; build memakai versi visual.
- Pemicu pasti perubahan penanda panah folder saat hover tab "Frank Gehry" tidak dapat dipastikan dari observasi visual (§8A No. 5).
- Potret Louis Kahn masih loading / kosong dalam satu tangkapan (1 pending image) — kondisi lingkungan observasi, bukan cacat situs.
- Baris "Died" Frank Lloyd Wright berada di tepi viewport dalam tangkapan; teks dikutip sampai titik itu.
- Tidak ada nilai durasi animasi yang terlihat di teks halaman; browser observasi tidak memiliki panel DevTools — semua durasi "tidak tercatat".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://solsticeworkseast.example — dicek terminal 27 Nov 2026, homepage 283.999 byte, CSS 3 file, total 41.665 karakter.
- Font: `IBM Plex Mono, sans-serif` (4×), `Signifier, serif` (3×), `Founders Grotesk, sans-serif` (2×); file .woff2: founders-grotesk-x-condensed-bold, signifier-light.
- Warna token: `--color-light: #fdfaf7`, `--color-gray: #787a7f`, `--color-dark: #191919`, `--color-primary: var(--color-dark)`. Hex tersering: #00b2ff (8×), #fff (7×), #1e4bd7 (3×).
- Elemen utama / inline style: inline `style="...transition..."` 0. H1 class `section-hero__title heading-1`. Tidak ada form.
- Durasi & easing: transition shorthand `.3s` (12×), `.2s` (12×), `.65s` (4×), `.325s` (3×), `.7s` (1×), `.15s` (1×); easing `ease` (23×), `cubic-bezier(.33,1,.68,1)` (7×); `@keyframes plyr-progress` (1s), `plyr-popup`, `plyr-fade-in` (video player Plyr, bukan animasi §8A).
- Layout & mobile: breakpoint 320/480/768/900/1024/1025/1440/1920 px; radius 4px (18×), 100px, 100%; font-size tersering 1rem, 14px, 13px; prefix `sm:` (76×), `lg:` (19×).
- Yang BELUM TERAMATI: durasi reveal heading, expand folder, stack scroll — nilai generik tanpa pemetaan jelas → §8A tetap "tidak tercatat" semua.
