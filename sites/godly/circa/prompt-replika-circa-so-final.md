# Spesifikasi Replika 1:1 — Harbor Craft 42 — https://harborcraft42.example

Gabungan No. 1051 (DPS batch 171, Godly; 200-Tambahan-2 #51). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x, scroll penuh (homepage muat satu viewport — scroll tidak mengubah apa pun), hover 2x (tombol "Join", field email), reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada teks cookie yang terlihat di screenshot mana pun. Tidak ada halaman kedua: footer "harborcraft42.example" mengarah ke homepage yang sama.

## 1. Identitas

- Nama situs: Harbor Craft 42
- URL: https://harborcraft42.example
- Jenis: situs landing / waitlist produk — halaman personal untuk karya (projects, experience, writing, links) di alamat sendiri; early access.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada teks cookie terlihat.

## 2. Struktur

- Header: logo kotak hitam + "Harbor Craft 42" + pill "In the works" (dot hijau).
- Heading: "A home for your work".
- Section "About" + satu paragraf.
- Section early access: paragraf "We're building it now. Leave your email and we'll write once, when it opens.", label "Early access", field email + tombol "Join", catatan "One email when it opens. Nothing else."
- Section "What's inside": 4 item — "Work", "Experience", "Writing", "Address".
- Footer: "© 2026 Harbor Craft 42" + "harborcraft42.example".
- Urutan halaman: header — heading — About — early access — What's inside — footer.
- Homepage muat satu viewport.

## 3. Warna

- Latar putih; teks hitam; teks pendukung kecil abu-abu.
- Logo kotak hitam dengan tanda silang/bintang putih.
- Pill pucat di samping "Harbor Craft 42" berisi dot hijau dan teks "In the works".
- Field email abu-abu muda; tombol "Join" hitam dengan teks putih.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final (bukan di spec ini).

## 4. Tipografi

- Sans-serif polos yang bersih di seluruh halaman.
- Heading "A home for your work" berukuran modest (tidak besar).
- Teks tubuh kecil; label section kecil.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final.

## 5. Layout

- Kolom tengah sempit (narrow centred column).
- Satu viewport; header satu baris; section-section bertumpuk vertikal; footer di bawah.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: logo kotak hitam bertanda silang/bintang putih, "Harbor Craft 42", pill "In the works" dengan dot hijau.
- Heading: "A home for your work".
- Section "About": "Harbor Craft 42 puts your work online as one calm, readable page. Projects, experience, writing and links sit together at your own address, and the page looks considered without you having to design it."
- Section early access: "We're building it now. Leave your email and we'll write once, when it opens." / "Early access" / field email "you@harborcraft42.com" / tombol "Join" / "One email when it opens. Nothing else."
- Section "What's inside":
  - "Work" — "Projects with images, links and the story behind them"
  - "Experience" — "Roles and years, laid out like a CV people actually finish"
  - "Writing" — "Notes and essays next to the work they explain"
  - "Address" — "harborcraft42.example, or a domain you already own"
- Footer: "© 2026 Harbor Craft 42" / "harborcraft42.example".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot, dalam urutan screenshot:

- "Harbor Craft 42" / "In the works" / "A home for your work" / "About" / "Harbor Craft 42 puts your work online as one calm, readable page. Projects, experience, writing and links sit together at your own address, and the page looks considered without you having to design it." / "We're building it now. Leave your email and we'll write once, when it opens." / "Early access" / "you@harborcraft42.com" / "Join" / "One email when it opens. Nothing else." / "What's inside" / "Work" / "Projects with images, links and the story behind them" / "Experience" / "Roles and years, laid out like a CV people actually finish" / "Writing" / "Notes and essays next to the work they explain" / "Address" / "harborcraft42.example, or a domain you already own" / "© 2026 Harbor Craft 42" / "harborcraft42.example"

## 8. Animasi

- Load halaman: seluruh halaman, staggered per section — teks blur menajam / fade in, section demi section (Terverifikasi — di load kedua heading blur di satu screenshot lalu tajam di berikutnya; di reload akhir bagian atas sudah tajam sementara "What's inside" dan footer masih blur dalam screenshot yang sama).
- Hover tombol "Join": perubahan warna/state (BELUM — tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover).
- Hover field email: perubahan focus/outline (BELUM — tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Seluruh halaman, staggered per section | Teks blur menajam / fade in, section demi section | Terverifikasi | 0,7 detik | cubic-bezier(0.2,0.7,0.2,1), stagger 70 ms/indeks, blur(2px)→none, translateY(6px)→0 |
| 2 | Hover | Tombol "Join" | Perubahan warna/state | BELUM | tidak tercatat | Tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover |
| 3 | Hover | Field email | Perubahan focus/outline | BELUM | tidak tercatat | Tidak ada perubahan terlihat di screenshot sebelum dan sesudah hover |

Terverifikasi: 1 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Tidak ada. Footer "harborcraft42.example" mengarah ke homepage yang sama; tidak ada halaman kedua yang dibuka dari homepage.
- Build tidak membangun halaman kedua.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage muat satu viewport; scroll tidak mengubah apa pun.
- Load-in blur→tajam (§8A r1) Terverifikasi dan TERUKUR terminal: 0,7 detik + stagger 70 ms — build memakai nilai terukur ini (bukan stand-in).
- Hover "Join" dan field email (§8A r2–r3) BELUM: dibangun tanpa efek hover gerak; tombol dan field tampil sebagai state statis.
- Tidak ada halaman kedua: footer "harborcraft42.example" mengarah ke homepage yang sama — build menampilkan "harborcraft42.example" sebagai teks footer tanpa view kedua.
- Tidak ada stand-in berangka di build ini: satu-satunya animasi berdurasi memakai nilai terukur terminal; §8A r2–r3 tetap "tidak tercatat".
- Tidak ada teks cookie di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman kedua — tidak ada; tidak dibangun.
- Banner/panel cookie — tidak ada di situs ini; tidak dibangun.
- Efek hover tombol "Join" / field email — tidak teramati; tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~20:30 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 11.966 B. CSS: inline `<style>` di homepage (5.409 B, 1 blok).

- Font: Inter (Google Fonts `family=Inter:opsz,wght@14..32,400;14..32,500`), body `400 14px/1.6 Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`, `letter-spacing: -0.006em`; h1 15px/500.
- Token warna (`:root`, light): `--bg #ffffff`, `--text #111111`, `--muted #6f6f6f`, `--faint #a3a3a3`, `--line #ededed`, `--field #f4f4f4`, `--field-hover #efefef`, `--btn #111111`, `--btn-text #ffffff`, `--live #2fb344` (dot hijau), `--error #d93f2f`. Dark mode (`prefers-color-scheme: dark`): bg `#111111`, teks `#ededed`, live `#3ccf55`.
- Layout: `.page` max-width 640px, margin auto, padding `clamp(56px, 13vh, 128px) 24px 48px`, min-height 100svh, flex column.
- Radius: pill status 999px, field/button 8px, dot live 50%.
- Breakpoint: `@media (max-width: 560px)` (padding page 16px).
- Entrance (load-in): `.in { animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i, 0) * 70ms); }`; `@keyframes rise { from { opacity: 0; transform: translateY(6px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }`; elemen ber-class `.in` + inline `--i`: `.mark.in` --i:0, `.name-row.in` --i:1, `.tagline.in` --i:2, 3× `section.row.in` --i:3/4/5, `footer.in` --i:6. Total stagger 0–420 ms. `prefers-reduced-motion: reduce` → `.in, .status i::after { animation: none; }`
- Lainnya (terminal-only, bukan §8A): dot live `.status i::after`: `animation: ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite`; `@keyframes ping` 70%/100% `transform: scale(2.6); opacity: 0`. `.field input`: `transition: background-color 0.15s ease, box-shadow 0.15s ease`. `.field button` (Join): `transition: opacity 0.15s ease, transform 0.1s ease`; `:hover opacity: 0.86`; `:active transform: scale(0.97)`; `[disabled] opacity: 0.5`.
- CATATAN PEMETAAN §8A: §8A parent 1/3 — hanya r1 Terverifikasi. **r1 TERPETAKAN**: nama elemen/class sama persis (class `.in` pada `.mark` / `.name-row` / `.tagline` / `section.row` / `footer`, `@keyframes rise`); durasi **0,7 detik**, easing `cubic-bezier(0.2, 0.7, 0.2, 1)`, stagger **70 ms per indeks** (`--i:0–6`, total 0–420 ms), `blur(2px)` → none, `translateY(6px)` → 0, opacity 0 → 1. Cocok dengan observasi: heading blur di satu screenshot lalu tajam di berikutnya; dalam satu screenshot bagian atas sudah tajam sementara "What's inside" + footer masih blur (stagger per section). r2 (hover Join) dan r3 (hover field email) BELUM — tidak ada fill; nilai transisi terminal di atas (0.15s/0.1s, hover opacity 0.86) terminal-only dan TIDAK dipetakan ke r2/r3 karena statusnya BELUM.
