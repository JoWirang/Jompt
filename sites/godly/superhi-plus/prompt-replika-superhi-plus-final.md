# Prompt Replika 1:1 — Kestrel Works Two Plus — https://kestrelworkstwo.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Kestrel Works Two Plus — https://kestrelworkstwo.example

Gabungan No. 358 (DPS #158, batch 32, Godly). Diobservasi live 27 Nov 2026 (17:01–17:08 UTC / 20:01–20:08 WIB, Env 1, 6 menit). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Syllabus). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup, tidak ada tombol yang diklik.

## 1. Identitas

- Nama situs: Kestrel Works Two
- URL: https://kestrelworkstwo.example
- Jenis: startup / program kreator (kooperatif) — model baru membuat konten dan dibayar.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Biru royal terang dan abu-abu biru pucat/putih, dengan pola tanda plus biru dan tanda seru vertikal besar biru dan putih.
- Huruf polos tegak bergaya sans, besar dan tebal untuk heading, biasa untuk teks isi; logo biru dengan mark wajah tersenyum.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tombol kecil "Load Chat" kiri atas (tidak diklik).
- Header dengan logo "Kestrel Works Two⊕☺" kanan atas.
- Tidak ada menu navigasi atas konvensional.
- Tautan navigasi yang terlihat: "What is Kestrel Works Two Plus?", "Find out more", "Calculator", "Syllabus".

## 4. Hero

- Hero layar terbelah: panel kiri abu-abu biru pucat dengan pola tanda plus biru besar dan heading, panel kanan biru terang dengan teks heading.
- Teks hero, verbatim: "A new cooperative way to create content + get paid." / "A new cooperative way" / "to create content + get paid".

## 5. Isi homepage

- "What is Kestrel Works Two Plus?" / "Find out more" / "Calculator" / "Syllabus".
- "Kestrel Works Two Plus is a brand new model for creating content that pays creators fairly and gives them the power to decide what happens next" (tampil terpotong di tampilan browser, berakhir "…").
- "Kestrel Works Two Plus is a cooperative" / "Here's how it works..." / "How is Kestrel Works Two Plus different?" / "There are tonnes of ways to make content online, but none of them give creators what they need to succeed" (tampil terpotong di tampilan browser, berakhir "…").
- Section "Explore" dengan tiga tombol pil "Funding", "Support", "Tools" dan panel kanan berjudul "Funding" dengan baris "We take 0% of the revenue your content makes" dan grafis tanda seru vertikal.
- "View calculator" (muncul dua kali di tampilan: di area Explore dan di bawahnya).
- Section "Meet the team" dengan "Kestrel Works Two Plus is founded and run by the Kestrel Works Two team." dan strip foto sembilan orang.
- Section "Applications open" dengan "Apply".
- Angka/harga persis seperti tampil di homepage: "$40k funding + $10k budget", "$40k", "$10k", "0%", "10 hours a week", "12-week cohort", "5:30pm–7pm".
- Tombol/tautan/interaktif: "Load Chat" (tidak diklik), "What is Kestrel Works Two Plus?", "Find out more", "Calculator", "Syllabus", "Funding", "Support", "Tools", "View calculator", "Meet the team", "Apply", tautan footer "FAQs", "Interview", "Syllabus", "Calculator", "Diversity & Inclusion", "Accessibility", "Terms & Conditions", "Privacy policy", "Instagram", "Twitter", "LinkedIn". Pil Funding/Support/Tools adalah tombol tab, tapi hanya hover yang dipakai (tidak diklik), jadi tidak ada pergantian panel yang teramati.

## 6. Footer

- "Kestrel Works Two + you, makes" / "Kestrel Works Two ©2026".
- Tautan: "FAQs", "Interview", "Syllabus", "Calculator", "Diversity & Inclusion", "Accessibility", "Terms & Conditions", "Privacy policy", "Instagram", "Twitter", "LinkedIn".

## 7. Halaman kedua — Syllabus (https://kestrelworkstwo.example)

- Judul halaman: "Cohort Syllabus". Panel kiri pucat dengan bentuk pola plus biru; panel kanan biru terang.
- Verbatim: "Load Chat" / "Back" / "Cohort Syllabus" / "Find out more about what we’ve got planned for the first cohort of Kestrel Works Two Plus" / "We’ve spent time researching and perfecting this syllabus to support creators in the best way we can — and although we’ve already got an exciting mix of sessions in place — these may evolve as we move through the program to suit the needs of creators." / "Creators will need to spend around 10 hours a week on content creation, plus attendance at events, workshops and check-ins detailed below." / "Most sessions are currently scheduled to be held between:" / "5:30pm–7pm in your current timezone (7:30am–9am PST, 10:30am–12pm EST, 3:30pm–5pm GMT)" / "Run on Mondays, Wednesdays and the occasional Thursday" / "Each creator’s experience throughout Kestrel Works Two Plus will be unique to them and their skill set. Below is an example syllabus aimed at a" (terpotong di lipatan screenshot, berakhir "…") / "Weekly overview" / "Week 1" sampai "Week 12" / "Afterwards" / "Example of the sessions scheduled:" (berulang untuk setiap minggu).
- Daftar sesi, verbatim, berurutan seperti tampil: "Welcome to Kestrel Works Two Plus event" / "90 mins" / "Check-in with your learning experience designer" / "60 mins" dan "30 mins" / "Creating your learning experience workshop" / "90 mins" / "Drop-in co-working session" / "60 mins" / "Focus session, where you’ll work alongside other cohort members to focus on a task" / "60 mins" / "Get to know your audience workshop" / "90 mins" / "Feedback session, where you’ll work alongside other cohort members to get feedback on a task" / "60 mins" / "Teaser Launch workshop" / "90 mins" / "Teaser Launch event" / "120 mins" / "Group retro for month one" / "60 mins" / "Storytelling workshop" / "90 mins" / "Learning resource design workshop" / "90 mins" / "Creator + community progress check" / "30 mins" / "Production workshop" / "90 mins" / "Launching your learning experience workshop" / "90 mins" / "Learning Experience Launch event" / "120 mins" / "Group retro for month two" / "60 mins" / "Student Support workshop" / "90 mins" / "Marketing strategy workshop" / "90 mins" / "Check-ins with your learning experience designer" / "30 mins" / "Kestrel Works Two Plus Reunions" / "60 mins".
- Penutup: "Applications open" / "Would you like to join the Kestrel Works Two Plus program? Applications are now open to join our 12-week cohor" (tampil terpotong, berakhir di tengah kata) / "Apply" / "Kestrel Works Two + you, makes" / "Kestrel Works Two ©2026" / tautan footer sama seperti homepage.
- Kalimat pembuka tiap minggu tampil terpotong di tampilan browser, jadi tidak dikutip di sini.

## 8. Animasi

- Load (kedua load): instan, tanpa fade/slide. Reload mempertahankan posisi scroll (halaman muncul kembali di section "Explore", bukan di atas).
- Scroll: lompatan instan antar section; tidak ada fade-in atau slide-in.
- Hover (Funding dan Support, masing-masing 2x): tidak ada gerakan — "Funding" tetap terpilih putih dan "Support"/"Tools" tetap tidak berubah di screenshot.
- Pola plus, grafis tanda seru, dan semua teks statis di setiap screenshot.
- Pil Funding/Support/Tools adalah tombol tab, tapi hanya hover yang dipakai (tidak diklik), jadi tidak ada pergantian panel yang teramati.
- Durasi dari inspeksi terminal: tidak ada nilai terminal yang jelas milik animasi §8A mana pun (lihat section INSPEKSI TERMINAL pada prompt.md) — semua durasi §8A tetap "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Page content appears on load | Load, homepage | BELUM TERAMATI (instant; no fade or slide observed) | tidak tercatat |
| 2 | Content moves between sections on scroll | Scroll, homepage | BELUM TERAMATI (instant jumps; no fade-in or slide-in observed) | tidak tercatat |
| 3 | Pills "Funding" / "Support" change state on hover | Hover, "Explore" pills | BELUM TERAMATI (no movement and no visible change in screenshots) | tidak tercatat |
| 4 | Tab panel switches when a pill is clicked | Click, "Explore" pills | BELUM TERAMATI (pills were only hovered, never clicked; no panel switch observed) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: klik "Syllabus" — halaman Syllabus; klik "View calculator" — kalkulator (tidak diklik saat observasi); klik "Apply" — aplikasi (tidak diklik saat observasi); klik "Load Chat" — chat (tidak diklik saat observasi). Halaman Syllabus: klik "Back" — kembali ke homepage. Pil "Funding"/"Support"/"Tools" tidak diklik saat observasi — di build tampil sebagai pil statis, tidak mengganti panel.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Paragraf panjang tampil terpotong di tampilan browser (berakhir "…") — di build tetap terpotong, tidak dilengkapi.
- Kalimat pembuka tiap minggu di Syllabus tampil terpotong — tidak dikutip dan tidak dikarang.
- Pil Funding/Support/Tools adalah tab tapi hanya hover yang dipakai (tidak diklik) — di build sebagai pil statis, jangan klaim pergantian panel.
- Foto sembilan anggota tim adalah foto asli situs; build memakai placeholder abu-abu dengan label, tanpa gambar eksternal.
- "Load Chat", "View calculator", dan "Apply" tidak diklik saat observasi — di build tidak berfungsi (data-dead).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS terukur dari inspeksi terminal (spinner `k-cXmMwf` 2s, fade-in `k-eyOShd` 1s dengan delay 1s, keyframes `k-DdUJr` tanpa durasi pemakaian tercatat, transisi `all 1s ease-out` dan lainnya) tidak teramati sebagai gerakan di browser — hanya dicatat di section INSPEKSI TERMINAL pada prompt.md, tidak direplika di build.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://kestrelworkstwo.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 222.033 byte, HTTP 200. **TIDAK ADA file CSS eksternal** — tidak ada satu pun href `.css` di homepage (Next.js, CSS di-inline). Yang ada: **3 tag `<style>` inline, total 41.640 karakter** (208 + 35.284 + 6.148) — seluruh bedah di bawah dari inline CSS ini.
- Font: **`Haas Grot Disp Web`** — `--fonts-sans: "Haas Grot Disp Web", Helvetica Neue, Helvetica, Arial, system-ui, sans-serif`. File: `/fonts/neue-haas-grot/neue-haas.woff2` (+ `.woff`).
- Warna token: `--colors-blue: hsl(216, 100%, 97%)` = `#F0F6FF`; `--colors-blueMid: hsl(238, 100%, 76%)` = `#BDBFFF`; `--colors-blueLight: hsl(240, 79%, 53%)` ≈ `#2727e6` (juga `theme-color #2727e6` di meta + `#2727e6` di CSS); `--colors-blueAlmost: hsla(240, 79%, 63%, 1)`.
- Ukuran teks (token): `--fontSizes-14: 0.875rem`, `16: 1rem`, `18: 1.125rem`, `20: 1.25rem`, `24: 1.5rem`, `32: 2rem`, `42: 2.625rem`, `56: 3.5rem`, `85: 5.305rem`; line-height token 16/22/24/28/32/40/48/56/64/96 (px). H1: `<h1 class="c-cqPUuM ...-size-body ...">Kestrel Works Two Plus</h1>` — `size-body { font-size: var(--fontSizes-18); line-height: var(--lineHeights-24) }` = **18px / 24px**; `size-body_sm` = 16px; `size-h3` = 42px / 48px.
- Durasi & easing (dari inline CSS):

| Nilai | Sumber |
|---|---|
| Spinner/loader: `animation: k-cXmMwf 2s linear infinite` (stroke-dashoffset 0→12, 2 detik) | inline `<style>` |
| Fade-in: `animation: k-eyOShd 1s 1s both` (opacity 0→1, durasi 1s, delay 1s) | inline `<style>` |
| Keyframes `k-DdUJr` (rotate 0→360°) — durasi pemakaiannya **tidak tercatat** di inline CSS | inline `<style>` |
| `transition: all 1s ease-out` | inline `<style>` |
| `transition: height 0.75s 1s cubic-bezier(0.17,0.84,0.44,1)` | inline `<style>` |
| `transition: opacity 0.5s` (juga `opacity 0.5s 2s` dan `opacity 0.5s 2.25s cubic-bezier(0.17,0.84,0.44,1)`) | inline `<style>` |
| `transition: transform 0.4s 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s 0.25s cubic-bezier(0.22, 1, 0.36, 1)` | inline `<style>` |
| `transition: transform 200ms cubic-bezier(0.75, 0, 0.25, 1)`; `transition: transform 0.2s`; `transition: width 0.4s` | inline `<style>` |
| `transition-duration: 0.01ms` (1×, reset) | inline `<style>` |
| Easing tersering: `cubic-bezier(0.17,0.84,0.44,1)` (3×), `cubic-bezier(0.22, 1, 0.36, 1)` (2×), `ease-out` (2×), `cubic-bezier(0.75, 0, 0.25, 1)` (1×) | inline `<style>` |
| Inline style (widget HelpScout): `transition: box-shadow 250ms ease 0s, opacity 0.4s ease 0s, transform 0.2s ease-in-out 0s` (250ms / 0,4s / 0,2s) | HTML mentah |

- Keyframes: `k-cXmMwf`, `k-eyOShd`, `k-DdUJr`.
- Layout & mobile: container `max-width` tidak tercatat (hanya `max-width: 100%`, `15rem`, `20rem`, `12em`, `25em` di inline CSS); tidak ada class `max-w-*` / `grid-cols-*`; spacing `p-16/24/48`, `gap-8/16`. Breakpoint: `@media (min-width: 50em)` = 800px (73×), `(min-width: 73em)` = 1168px (18×), `(min-width: 37em)` = 592px (2×), `(min-width: 90em)` = 1440px, `(min-width: 419px)`, `screen and (min-width: 1280px)`, `screen and (min-width: 1660px)`, `(hover: hover)` (3×). Radius tersering: `4.5rem` (6×), `4px` (3×), `16px` (3×), `50%` (2×), `500px` / `5000px` (2×, pill), `0.25rem`, `1rem`, `3.125rem`.
- Yang BELUM TERAMATI: tidak ada file CSS eksternal (semua nilai dari inline `<style>` saja); durasi pemakaian keyframes `k-DdUJr`; `prefers-reduced-motion: reduce` **ada** (1 aturan) + `prefers-reduced-motion: no-preference` (1 aturan).
