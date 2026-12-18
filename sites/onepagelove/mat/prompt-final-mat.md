# Prompt Final — Kestrel Works 97 (#1015, batch 203)

Replika website Kestrel Works 97 (https://kestrelworks97.example) — aplikasi widget foto iOS ("Photo Widget Maker | Cutout collage widgets for iPhone"). Latar krem pucat, teks hijau gelap; kolase besar "Kestrel Works 97" berisi foto + mock-up iPhone; tombol hijau gelap "Download for iOS"; tanpa nav menu. HERO DUA VARIAN ANTAR LOAD — build mengikuti KUNJUNGAN PERTAMA; varian kedua dicatat di §12 menunggu Moy. Semua 5 sub-halaman adalah 404 Framer yang sama.

## Struktur
- index.html: hero varian A (H1 "My photos, front and center." + "A photo widget app that turns your photos into stylish cutout collages for your home screen. It's free." + "Free to download · No account needed · No ads" + "Download for iOS" + panel kolase "Kestrel Works 97" berlabel), fitur (H2 "Cut out anything, instantly" + "Add a photo" / "Make it yours" / "Better together"), "What makes Kestrel Works 97 different" (kartu topik "Kestrel Works 97 Pro", "Privacy", "Offline use" — tanpa teks body), catatan maker (diringkas, ditandatangani "rahul singh bhadoriya") + "Download for iOS", footer ("Kestrel Works 97 - your little corner for the moments you don't want to forget.", "Made by Rahul Bhadoriya", "Privacy Policy", "Terms of Service") + panel catatan varian hero.
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 Framer yang sama — H1 "Page not found" + "This page could not be found." + "This is a Framer 404 page." + "Go back home" + "Create a free site with Framer".

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 203. Jangan mengarang teks kartu atau testimoni: tidak ada testimoni di situs ini.
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, label).
- Jangan membangun varian hero B sebagai konten utama; varian B hanya dicatat di §12 + panel catatan.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa email/alamat/telepon. Tanpa cookie banner. Tanpa harga/statistik.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Link colour transition | 0,2 detik | cubic-bezier(.44, 0, .56, 1) | Terverifikasi |
| 2 | Tidak ada @kestrelworks97 di CSS | tidak ada @kestrelworks97 di CSS (Framer; inline style saja) | tidak ada easing | Terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati (semua screenshot statis) | tidak ada easing | Terverifikasi |
| 4 | Framer JS-driven | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | Terverifikasi |
| 5 | Perubahan varian hero antar load | tidak tercatat (varian berubah antar load; bukan animasi terukur) | tidak tercatat | BELUM TERAMATI |
| 6 | Image loading (7 pending → 0) | tidak tercatat (transien; durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 7 | Scroll ke footer | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 8 | Reload memulihkan posisi scroll | tidak tercatat (posisi dipulihkan browser, bukan animasi situs) | tidak tercatat | BELUM TERAMATI |
| 9 | Kartu "What makes Kestrel Works 97 different" | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Interaksi tombol Download | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 214.128 byte, HTTP 200. CSS eksternal 0 file; inline `<style>` 4 blok, 76.244 karakter (Framer).
- 0 keyframes, 0 animation shorthand. 1 transition shorthand: color 0.2s cubic-bezier(.44,0,.56,1), text-decoration-color 0.2s cubic-bezier(.44,0,.56,1), text-decoration-thickness 0.2s cubic-bezier(.44,0,.56,1).
- Easing: cubic-bezier(.44,0,.56,1) (4×), ease (1×).
- Font: Nunito, "Momo Signature", "Writer", Inter (+ fallback). Border-radius: 2px / 11px / 12px / 16px / 17px / 2000px. Breakpoint: max-width 809.98px; min-width 810px–1439.98px; min-width 1440px. prefers-reduced-motion: 0 aturan.
- Raw HTML: 4 `<h1>` (semuanya "Live camera cutouts, collage widgets." — varian B), 0 `<video>`, 70 `<img>`, 0 `<iframe>`, literal "USD" 0×.
