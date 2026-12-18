# Final Replica Prompt 1:1 — Kestrel Works 23

- **URL:** https://kestrelworks23.example
- **SITE TYPE:** Event / conference site — "Kestrel Works 23", Kestrel Works 23's first conference, "On the Road, 2026" (four cities)
- **Observation date:** 28 Nov 2026, ~03:46–03:58 Makkah (00:46–00:58 UTC), Env 1, cloud browser, desktop 1919×998, homepage load 2×, full scroll, hover 2×, 1 second page
- **Source:** DPS batch 68 inspection report (laporan-inspeksi-batch-68-dps.md) + replika-cursor-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Kestrel Works 23 at https://kestrelworks23.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform. "An event by Kestrel Works 23" stays exactly as recorded.
2. DO NOT FIX ORIGINAL TYPOS OR CONTRADICTIONS. The fourth speaker's name stays truncated ("Fa[rhan") in the Speakers row record and full ("Farhan Thawar") in the session carousel record; Claire Vo's session title stays missing; the Amsterdam consent sentence stays cut off at "event oper".
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification ("Sept 16", "Nov 5", "Jan 27", "Feb 2027", "11:00 AM" … "3:30 PM", "2,000 PRs", "hello@kestrelworks23.example").
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, or any decoration not in the specification. The cookie notice is §12 only — do NOT add it to the build.
5. DO NOT CHANGE THE INTERACTION MODEL. The session carousel advances on click (Michael Truell / Sam Lambert → Claire Vo / Farhan Thawar). The "Sign up for updates" hover shows NO change (BELUM TERAMATI — do not invent a hover effect). Sections reveal on scroll. The hero email form and the Amsterdam registration form are static and non-functional. The hero scribble is static — no looping animation.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second page, Amsterdam (https://kestrelworks23.example), as a separate view in the same file. Do not replicate the destinations of "Watch the full playlist", "Contact Sales →", the city-card "Sold out" / "Apply" links (except Amsterdam, whose page is documented), or the Cookie Policy / Privacy Policy / Terms of Service links — they were never opened; keep those controls inert.
7. DO NOT MOVE ELEMENTS. The four city cards stay in order London / New York / Amsterdam / Sydney; the Amsterdam agenda stays in time order; the FAQs stay in their recorded order.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS. Sections must keep revealing on scroll; the carousel must keep sliding on click; do not show everything already visible with no motion.
10. DO NOT REPLACE IMAGES CARELESSLY. The build uses NO images at all — city photos, speaker portraits, session photos, gallery photos, and the Amsterdam building illustration are replaced by labelled placeholders; record that as a difference in the verification report. The build follows the LOAD-1 blank state (city and speaker images blank); the Sydney orange dotted pattern seen after reload is a load-2 variant and is NOT built as a different image.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name in descriptive text. Colours and fonts are word descriptions only; when not published, write "described, no hex published". Hex codes and font names are ONLY permitted inside the "INSPEKSI TERMINAL — NILAI CSS TERUKUR" section, copied from the site's own CSS.
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. The 1s gallery-marquee-item-slide-up, the .14s fade-in, and the .25s navItem animations belong to OTHER components (gallery marquee / nav / dropdown) — never map them to the session carousel or the scroll reveal.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The "Sign up for updates" hover effect stays unrecorded; Claire Vo's session title stays unrecorded; link destinations stay unrecorded.
15. THE CONTRADICTIONS stay as-is on both sides: "Fa[rhan" vs "Farhan Thawar"; blank images on load 1 vs Sydney's dotted pattern after reload.
16. NO AUDIO IN THE BUILD. The build must contain NO audio element and NO autoplay sound.
17. THE COOKIE NOTICE ("Essential cookies keep the site working…" / "Cookies Settings" / "Reject All" / "Accept All Cookies" / "×") is §12 only — it must NOT appear in the build.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Kestrel Works 23

- **URL:** https://kestrelworks23.example
- **JENIS SITUS:** Situs event / konferensi — "Kestrel Works 23", konferensi pertama Kestrel Works 23, "On the Road, 2026" (empat kota)
- **Tanggal observasi:** 28 Nov 2026, ~03:46–03:58 Makkah (00:46–00:58 UTC), Env 1, browser cloud, desktop 1919×998, homepage load 2×, scroll penuh, hover 2×, 1 halaman kedua
- **Sumber:** laporan inspeksi DPS batch 68 (laporan-inspeksi-batch-68-dps.md) — bagian No. 537
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **Harga:** tidak ada harga di homepage; halaman Amsterdam menyatakan event gratis (lihat §9).

## 1. IDENTITAS

- Nama situs: Kestrel Works 23
- URL: https://kestrelworks23.example
- Jenis situs: situs event/konferensi — "Kestrel Works 23 brings together people and ideas shaping the future of software."
- Tanggal observasi: 28 Nov 2026
- Judul/tab: tidak tercatat di laporan
- Tidak ada login wall. Cookie notice muncul sebagai panel kecil tetap di kanan bawah; TIDAK menutupi halaman, observasi berlanjut, tidak ada yang diklik di atasnya (lihat §12).
- Tidak ada form yang diisi saat observasi (form email "Sign up for updates" TIDAK diisi; form registrasi Amsterdam TIDAK diisi).

## 2. STRUKTUR

Urutan section homepage (dari atas ke bawah):

1. Hero — "Kestrel Works 23" (sangat besar, coretan tangan berwarna) + "An event by Kestrel Works 23" + "On the Road, 2026" + form email "Sign up for updates"
2. "Kestrel Works 23 on the Road" — empat kartu kota: London, New York, Amsterdam, Sydney
3. "Session recordings" — "Main Stage" + "Chalk Talks Stage"
4. "Speakers"
5. "From the day" — galeri foto panjang (sekitar 25 foto)
6. Footer — "Develop enduring software at scale." + tombol "Contact Sales →"
7. Cookie notice (panel kecil kanan bawah) — §12 SAJA, TIDAK dibangun

## 3. WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar hangat putih pudar / abu-abu pucat (pale warm off-white/grey), teks hitam, sans-serif polos di seluruh halaman.
- Wordmark "Kestrel Works 23" berupa coretan tangan (hand-drawn scribble) dalam banyak warna: oranye, hijau, olive, lavender, cokelat, biru, hitam.
- Tombol berupa pil hitam dengan teks putih ("Sign up for updates", "Contact Sales →"); kartu kota membawa tautan teks kecil "Sold out" atau "Apply".
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Sans-serif polos di seluruh halaman.
- "Kestrel Works 23" adalah wordmark coretan tangan, bukan teks biasa.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT

- Layout lebar: grid empat kolom untuk kartu kota, lalu area sesi dua kolom, baris pembicara, dan galeri foto panjang.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan (tidak diukur).

## 6. KOMPONEN

- Hero: wordmark "Kestrel Works 23" coretan tangan warna-warni, "An event by Kestrel Works 23", "On the Road, 2026", dua paragraf pengantar, form email (placeholder "Enter your email", tombol pil hitam "Sign up for updates").
- Kartu kota (4): "London" "Sept 16" "Sold out" — "New York" "Nov 5" "Sold out" — "Amsterdam" "Jan 27" "Apply" — "Sydney" "Feb 2027" "Apply".
- Session recordings: baris "Main Stage" (carousel, tombol "Next session"), label "Chalk Talks Stage".
- Speakers: baris pembicara dengan nama + afiliasi.
- Galeri "From the day": sekitar 25 foto.
- Footer: "Develop enduring software at scale." + tombol pil hitam "Contact Sales →". Tidak ada baris copyright yang terlihat di screenshot.
- Cookie notice: panel kecil kanan bawah (lihat §12 — TIDAK dibangun).

## 7. KONTEN / TEKS

Semua teks di bawah ini verbatim dari screenshot laporan. Teks yang terpotong tepi viewport ditandai [truncated] seperti di laporan.

### 7.1 Hero

- "Kestrel Works 23" (sangat besar, digambar coretan berwarna)
- "An event by Kestrel Works 23"
- "On the Road, 2026"
- "Kestrel Works 23 brings together people and ideas shaping the future of software."
- "Kestrel Works 23's first conference gathered engineers, researchers, and builders exploring the craft, culture, and future of software and now we're taking it on the road."
- "Sign up for updates on future events."
- Field placeholder "Enter your email" — tombol hitam "Sign up for updates" (form email TIDAK diisi).

### 7.2 "Kestrel Works 23 on the Road"

- "Kestrel Works 23 on the Road"
- "After a sold-out debut in New York, Kestrel Works 23 is coming to four more cities around the world."
- "Four stops. One day each. Built for the people shaping the future of software."
- Kartu kota: "London" "Sept 16" "Sold out" — "New York" "Nov 5" "Sold out" — "Amsterdam" "Jan 27" "Apply" — "Sydney" "Feb 2027" "Apply"

### 7.3 "Session recordings"

- "Session recordings"
- "Selected talks from Kestrel Works 23 in New York. Watch the full playlist"
- "Main Stage" — "Michael Truell" "2026 Keynote." — "Sam Lambert" "Agents and Infrastructure" — "Claire Vo" [name only, title cut off in this viewport — truncated] — "Chalk Talks Stage"

### 7.4 "Speakers"

- "Speakers"
- "Some of the people who took the stage at Kestrel Works 23 in New York."
- "Michael Truell" "Kestrel Works 23" — "Sam Lambert" "PlanetScale" — "Claire Vo" "ChatPRD" — "Fa[rhan — truncated at right edge]"

### 7.5 "From the day"

- "From the day"
- "A look inside Kestrel Works 23 in New York."

### 7.6 Footer

- "Develop enduring software at scale."
- "Contact Sales →" (tombol pil hitam)
- Tidak ada baris copyright yang terlihat di screenshot.

### 7.7 Gambar — kondisi load (dicatat apa adanya)

- Saat load pertama, keempat kartu kota hanya menampilkan persegi panjang pucat kosong — tidak ada gambar kota yang terlihat — dan potret pembicara juga berupa persegi panjang pucat kosong, bahkan setelah menunggu 4 detik.
- Foto sesi (panggung, papan tulis) dan galeri foto bawah MUNCUL dan menampilkan foto berwarna panggung, penonton, dan papan tulis.
- Setelah reload, kartu Sydney menampilkan gambar pola titik-titik oranye (orange dotted pattern).
- Jadi gambar kota dan pembicara berupa placeholder/kosong pada load pertama dan hanya sebagian muncul kemudian (lihat §11 — build mengikuti kondisi load 1).

## 8. ANIMASI

- Session carousel: klik "Next session" dua kali memajukan baris Main Stage dari Michael Truell / Sam Lambert ke Claire Vo / Farhan Thawar (kartu bergeser ke samping). Pemicu: klik. Efek: horizontal slide.
- Hover "Sign up for updates": di-hover dua kali; tidak ada perubahan terlihat yang dapat dilihat di frame yang ditangkap. Pemicu: hover. Efek: tidak ada yang dapat dibedakan di screenshot.
- Scroll reveal: section-section muncul saat di-scroll ke dalam tampilan; scroll naik-turun diulang tanpa gerakan lain yang diperhatikan. Pemicu: scrolling. Efek: muncul saat scroll (reveal).
- Tidak ada animasi looping atau auto-play yang teramati di halaman ini; hero scribble statis antar screenshot.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Session carousel — klik "Next session" dua kali, baris Main Stage maju dari Michael Truell / Sam Lambert ke Claire Vo / Farhan Thawar, kartu bergeser ke samping | Terverifikasi | tidak tercatat | Klik — Main Stage, "Session recordings". Tidak ada durasi/animasi carousel sesi yang teridentifikasi di CSS (terminal); gallery-marquee-item-slide-up 1s adalah animasi item galeri marquee, bukan carousel sesi — JANGAN dipetakan ke sini. |
| 2 | Hover "Sign up for updates" — di-hover dua kali, tidak ada perubahan terlihat di frame yang ditangkap | BELUM TERAMATI | tidak tercatat | Hover — tombol "Sign up for updates" di hero. Tidak ada perubahan hover yang terukur untuk tombol itu (terminal). |
| 3 | Scroll reveal — section-section muncul saat di-scroll ke dalam tampilan | Terverifikasi | tidak tercatat | Scrolling — semua section. Tidak ada durasi reveal yang terikat pada seksi halaman ini (terminal); fade-in .14s dan navItem .25s adalah animasi nav/dropdown, bukan reveal saat scroll — JANGAN dipetakan ke sini. |

Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan/elemen.

## 9. HALAMAN KEDUA

- Halaman kedua: https://kestrelworks23.example (halaman internal, "Kestrel Works 23 Amsterdam") — didokumentasikan di bawah ini dan dibangun sebagai view terpisah di file yang sama.
- Hero halaman Amsterdam: "Kestrel Works 23" (scribble) — "Amsterdam" — "Jan 27" — "Kestrel Works 23 is coming to Amsterdam — a day of talks, demos, and conversation with the people shaping the future of software." — "Kestrel Works 23 brings together engineers, researchers, designers, and builders of all kinds to explore the future of software." — tombol hitam "Apply to join".
- Agenda ("Time" / "Main Stage"): "11:00 AM" "Doors open" — "11:30 AM" "History and future of code review" "Tomas Reimers" — "12:00 PM" "Lunch" — "1:00 PM" "Chalk Talks" "Murali Suriar," "Luís Tavares" — "2:00 PM" "Coffee break" — "2:30 PM" "I Shipped 2,000 PRs Last Month" "Lauren Tan" — "3:00 PM" "Grok Bot Workshop" "Yanis Bousdira" — "3:30 PM" "Networking reception". Gambar kiri: ilustrasi coretan hijau gedung Amsterdam (ter-load).
- "Speakers" — "Tomas Reimers" "Head of Origin" — "Lauren Tan" "Principal Engineer" — "Murali Suriar" "Software Engineer, Reliability" — "Luís Tavares" "Software Engineer". Di halaman ini potret pembicara MUNCUL, sebagai potret gaya halftone/ASCII berwarna (pink, lavender, oranye, biru).
- "FAQs" — "Who is Kestrel Works 23 designed for?" "Engineers, researchers, and builders who want to think seriously about software: how it is made, how it changes, and what we can build next." — "How much does it cost to attend?" "Kestrel Works 23 on the Road events are free to attend, but space is limited." — "Will the event be accessible to my needs?" "The event will be accessible, with food options to accommodate all allergens. Please share any specific needs with our team when you register, or email hello@kestrelworks23.example." — "What is the schedule?" "You'll find the day's agenda on each event page. Speaker and session details will be announced as they're confirmed." — "I have more questions." "Reach out to our team at hello@kestrelworks23.example."
- "Apply to join" — "Join us in Amsterdam on Jan 27." — form registrasi (TIDAK diisi): "Personal information" / "Let us know a little about yourself." — "First name *" — "Last Name *" — "Email *" — "Company name" — "Kestrel Works 23 / Grok email" — "Let us know the email you use to sign in to Kestrel Works 23 or Grok, even if it's the same the email entered above." — "Practical information" / "Help us plan for your arrival." — "Any dietary restrictions or food allergens?" — "Any special accessibility needs?" — "Country of residence" "Select country…" — "Do you have a different legal name?" "Yes" / "No" — "Government ID will be required for entry." — "By registering, I consent to my personal information being shared with event partners for event oper[ations — truncated]" — tombol "Apply to join".
- Harga: event gratis ("Kestrel Works 23 on the Road events are free to attend, but space is limited."); tidak ada harga lain yang muncul.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (1919×998); tablet dan mobile: not verified.

## 11. CATATAN + KONTRADIKSI + STAND-IN

- Kontradiksi / perbedaan pencatatan (dicatat DUA ARAH, tidak direkonsiliasi):
  - Nama pembicara keempat: di baris "Speakers" (§7.4) nama terpotong di tepi kanan ("Fa[rhan — truncated at right edge]"), sedangkan di carousel sesi (§8) nama lengkapnya tercatat "Farhan Thawar". Keduanya dicatat apa adanya; di build baris Speakers memakai nama lengkap "Farhan Thawar" karena nama lengkap itu terverifikasi dari carousel sesi di laporan yang sama.
  - Judul sesi Claire Vo: di "Session recordings" hanya nama yang tercatat ("Claire Vo" [name only, title cut off in this viewport — truncated]); judul sesinya tidak dikutip di mana pun — TIDAK dikarang.
  - Gambar kota/pembicara: blank/kosong saat load 1, tetapi kartu Sydney menampilkan pola titik oranye setelah reload (varian load-2). Build mengikuti kondisi load 1 (placeholder kosong); varian load-2 Sydney TIDAK dibangun sebagai gambar berbeda.
- Stand-in / simulasi di build (di-disclose dengan nilai aktualnya; §8A tetap "tidak tercatat"):
  - Wordmark "Kestrel Works 23" coretan tangan warna-warni TIDAK dapat direplika sebagai gambar — di build berupa teks besar "Kestrel Works 23" polos; coretan warna-warni tidak ditiru.
  - Semua foto (kota, pembicara, sesi, galeri, ilustrasi Amsterdam) TIDAK dipakai — diganti placeholder berlabel "[Foto kota]", "[Foto pembicara]", "[Foto sesi]", "[Foto galeri]", "[Ilustrasi gedung Amsterdam]". Galeri "From the day" berisi sekitar 25 foto di situs asli; build menampilkan 25 tile placeholder (jumlah stand-in mengikuti "sekitar 25" dari laporan).
  - Scroll reveal: build memakai transisi fade placeholder 0,6 detik saat section masuk tampilan (nilai stand-in, BUKAN durasi asli).
  - Session carousel: build memakai transisi geser placeholder 0,5 detik saat klik Next/Previous (nilai stand-in, BUKAN durasi asli); urutan kartu mengikuti laporan (Michael Truell / Sam Lambert → Claire Vo / Farhan Thawar).
  - Hover "Sign up for updates" TIDAK diberi efek apa pun di build (status BELUM TERAMATI — tidak ada perubahan terlihat).
  - Kalimat persetujuan form Amsterdam terpotong di "event oper[ations — truncated]" — di build ditampilkan sampai "event oper…" (elipsis menandai potongan, kata TIDAK dilengkapi).
- Tidak ada harga di homepage; event Amsterdam gratis; tidak ada form yang diisi; tidak ada login yang dicoba.

## 12. YANG TIDAK DIREPLIKA / TIDAK TERAMATI

- Cookie notice (panel kecil kanan bawah, TIDAK menutupi halaman) — teks lengkap tercatat di bawah ini, tetapi TIDAK dibangun di build dan tidak ada yang diklik: "Essential cookies keep the site working and stay on. Optional cookies help with performance and advertising — accept, reject, or manage them. Learn more in our Cookie Policy, Privacy Policy, and Terms of Service." — tombol "Cookies Settings" — "Reject All" — "Accept All Cookies" — tombol tutup "×". Cookie notice muncul setelah scroll; tidak ada di frame pertama setelah reload, lalu muncul lagi saat scroll.
- Judul sesi Claire Vo di "Session recordings": hanya nama yang terlihat, judul terpotong — TIDAK dikarang; di build hanya nama "Claire Vo" tanpa judul.
- Nama pembicara keempat di baris Speakers terpotong di tepi ("Fa[rhan") — lihat §11.
- Tujuan tautan "Watch the full playlist", "Contact Sales →", "Sold out" / "Apply" pada kartu kota (kecuali Amsterdam yang halamannya didokumentasikan di §9), "Cookie Policy", "Privacy Policy", "Terms of Service": TIDAK dibuka saat observasi — tujuannya tidak tercatat; di build inert.
- Form email hero dan form registrasi Amsterdam dibangun statis (tidak fungsional); tidak ada data yang dikirim.
- Durasi / easing semua animasi: tidak tercatat (lihat §8A).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Tablet dan mobile: not verified.
- Tidak ada animasi looping atau auto-play yang teramati; hero scribble statis antar screenshot — JANGAN dinyatakan situs asli tanpa animasi lain di luar yang teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://kestrelworks23.example — dicek terminal 28 Nov 2026 (laporan terminal-inspeksi-batch-68.md, §537). Nilai di bawah ini HANYA dari CSS/HTML situs; tidak ada yang dipaksakan ke baris §8A. Perhatian: CSS ini dipakai bersama seluruh situs Kestrel Works 23 (Next.js, bukan khusus halaman Kestrel Works 23) — nilai generik di bawah bisa berasal dari komponen lain.

- Status: TERINSPEKSI (homepage HTTP 200, 491.608 byte).
- File CSS diunduh: 2 dari 2 — `2_d2e8nlv8w-h.css` (20.669 byte) dan `3guo1dk28agyc.css` (332.848 byte), keduanya dari `kestrelworks23.example`.
- H1 (HTML mentah): `<h1 class="contents">` berisi SVG inline (wordmark "Kestrel Works 23" coretan tangan, `viewBox="0 0 977 200"`, `aria-label="Kestrel Works 23"`) — bukan teks H1. Teks hero lain ("An event by Kestrel Works 23", dst.) ada di HTML.
- Font: @font-face `CursorGothic` (+ Fallback), `EB Garamond`, `cursorMono`, `berkeleyMono`, KaTeX family. `--font-sans: "CursorGothic", "CursorGothic Fallback", system-ui, Helvetica Neue, Helvetica, Arial, sans-serif`; `--font-system: system-ui, -apple-system, …`. `EB Garamond` muncul 70× (kemungkinan dari komponen lain di bundle yang sama, bukan halaman Kestrel Works 23).
- Warna (hex terbanyak): `#26251e` dan turunannya (`#26251ebf`, `#26251e99`, `#26251e66`, `#26251e33`) — teks gelap hangat; `#1d1b15`, `#201e18`; aksen `#1f8a65` (hijau) ×5, `#cf2d56` (merah muda gelap) ×4; `#fff` ×6.
- Breakpoint (@media): `min-width: 360/420/630/640/660/768/900/1024/1140/1380/1470px`, `max-width: 640px`, plus `prefers-reduced-motion`, `hover: hover/none`, `pointer: coarse/fine`.
- Radius: token `--radius-xs` ×16, `--radius-lg` ×3, `--radius-md` ×2; literal `2px` ×13, `2147483647px` ×11 (pill penuh), `20px`/`12px`/`22px` ×2, `50%` ×2, `9999px` ×1, `99em` ×1.
- Ukuran teks: token `--text-sm: .875rem`, `--text-base: 1rem`, `--text-xs: .75rem`, `--text-lg: 2.25rem`, `--text-2xl: 4.5rem`, `--text-md: 1.375rem`; `--container-md: 28rem`, `--container-lg: 32rem`, `--container-xl: 36rem` (token kontainer Tailwind, bukan lebar halaman).
- Container/grid: tidak ditemukan satu `max-width` kontainer halaman yang tegas; yang ada hanya token `--container-*` dan `--max-width-container`. Grid memakai utilitas Tailwind dari bundle yang sama.
- Inline style: tidak ditemukan atribut `style="…"` berisi `transition`/`animation` pada elemen yang diperiksa (H1 SVG memakai `style="overflow:visible"` dan `transform-origin` pada grup scribble, tanpa durasi).
- Keyframes yang terikat durasi dan teridentifikasi: `fade-in` = `animation: .14s cubic-bezier(.25,1,.5,1) forwards fade-in` (0% opacity 0); `navItemFade`/`navItemSlideIn` = `.25s var(--ease-out-spring)`; `gallery-marquee-item-slide-up` = `1s var(--ease-out-spring) both` (0% opacity 0, translateY 25%). Keyframes lain di bundle (tanpa pemetaan ke halaman ini): `backdrop-fade-in`, `mobile-chat-enter`, `mobile-interaction-glow`, `mobile-interaction-pulse`, `mobile-workingCenterOpacity`, `mobileWorkingHorizontalOpacity`, `mobileWorkingVerticalOpacity`, `mobileRecordingWaveform`, `navItemSlideOut`, `newsletter-submit-pulse`, `pulse`, `shake`, `sheet-slide-up`, `shimmer`, `shimmer-slide`, `spin`, `streaming-word-fade`.
- Easing: `ease-out`, `ease`, `linear`, `ease-in-out`, `cubic-bezier(.22,1,.36,1)`, `cubic-bezier(.4, 0, .2, 1)`, `cubic-bezier(0, 0, .2, 1)`, `cubic-bezier(.4, 0, .6, 1)`, `cubic-bezier(.25, 1, .5, 1)`. Variabel: `--duration-slow: .25s`, `--ease-out-spring: cubic-bezier(.25, 1, .5, 1)`.
- CATATAN PEMETAAN §8A (tidak ada pemetaan §8A yang pasti):
  - Session carousel klik slide (§8A-1): tidak ada durasi/animasi carousel sesi yang teridentifikasi di CSS; `gallery-marquee-item-slide-up 1s` adalah animasi item galeri marquee (bagian "From the day"), bukan carousel sesi Main Stage — JANGAN dipetakan ke carousel sesi.
  - Scroll reveal (§8A-3): tidak ada durasi reveal yang terikat pada seksi halaman ini; `fade-in .14s` dan `navItemFade/SlideIn .25s` adalah animasi nav/dropdown, bukan reveal saat scroll.
  - Hover "Sign up" (§8A BELUM): tidak ada perubahan hover yang terukur untuk tombol itu di CSS yang diperiksa.
