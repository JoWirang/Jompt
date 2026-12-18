# Spesifikasi — Velora 19 (Batch 199)

## Informasi situs
- Nomor: #992
- Situs: Velora 19 — velora19.example
- Sumber: OnePageLove
- Judul tab: homepage "Velora 19 — Halo OS screen recorder & screenshot editor"; kelima sub-halaman "Page not found — Velora 19".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada redirect di halaman mana pun; homepage menampilkan trailing slash.

## Struktur halaman
- index.html: homepage krem (logo + nav "Features"/"Pricing"/"FAQ"; H1; tombol download/beli; demo sticky scroll-driven Capture/Edit/Export; fitur; testimoni nama saja; pricing; Made for Halo; FAQ; CTA; footer hitam).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama (header sama, kartu putih bergrid, "404" besar + kursor besar, H1 "Out of frame.", tombol "Back home", footer minimal).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Atas: logo kecil Velora 19 kiri atas, nav "Features"/"Pricing"/"FAQ" kanan atas.
- H1 "Screen recordings that look designed."; sub-heading DIRINGKAS: app perekam/editor Halo OS yang membuat rekaman tampak didesain. Tombol "Download for Halo" dan "Buy license — $35". "Requires Halo OS 15.2 or later · Halo silicon". "Loved by 7,000+ makers & teams".
- Video hero: panel video berlabel (tidak bisa diputar — listing "Unable to play media."); area videonya menampilkan frame antarmuka app statis (timeline, "Screen Recording", "Export Settings", kursor besar).
- Demo sticky scroll-driven: H2 "Capture." / "Edit." / "Export." — frame berubah saat scroll (kursor, zoom slider, progress export 0% → 78%); durasi TIDAK diukur.
- H2 "Every little finishing touch." + 8 H3: "Zoom in, zoom out.", "Make it float.", "Your cursor, your call.", "Captions that keep up.", "Studio light, built in.", "A cleaner canvas.", "Blur what matters.", "A little film magic." Copy fitur DIRINGKAS (zoom, floating windows/backgrounds, cursor styling, captions, lighting, backgrounds, blur, film effects).
- H2 "Record once. Share everywhere." + 3 H3: "For busy creators.", "For busy professionals.", "For busy developers."
- Testimoni NAMA saja: Jacob, Emily, Alex, Sarah, Michael, David, Tom, Lisa (Tom + Lisa HANYA dari listing — kartu di tepi bawah view) + panel "quote text not verified". Kartu menampilkan rating bintang dan pujian singkat + baris job/role di bawah tiap nama; teks kutipan TIDAK dikutip.
- H2 "Pay once. Keep it." + H3 "One machine". Harga: "$35" (hero "Buy license — $35"; seksi pricing "$35 USD", "One machine", tombol "Buy license"). Literal "USD" di seksi pricing ditulis deskriptif "US dollar" di build; literal dicatat di §12 + laporan beda. Copy pricing DIRINGKAS: one-time purchase, 7-day free trial, no watermark.
- H2 "Made for Halo." + 3 H3: "Works on your machine.", "Built for the way machines work.", "Keyboard-first, by design." Copy DIRINGKAS (native machine, Halo silicon, keyboard-first).
- H2 "Questions, answered." + 5 H3 pertanyaan FAQ: "What is Velora 19?", "Does Velora 19 have a watermark?", "What happens after the free trial?", "Will it work on my machine?", "Is this really a one-time purchase?" Jawaban DIRINGKAS (bukan kutipan penuh).
- H2 "Ready to make it look designed?" + tombol download/beli yang sama.
- Footer hitam: wordmark "Velora 19" besar, link "FEATURES"/"PRICING"/"FAQ"/"CHANGELOG"/"CONTACT"/"X", "© 2026 Velora 19", "PRIVACY", "TERMS", "日本語". TANPA email/alamat/telepon.
- Carousel fitur/testimoni bergeser antar view (durasi TIDAK diukur). Scroll pertama 0,7 layar tidak mengubah tampilan (hero masih penuh terlihat). Reload mengembalikan posisi scroll ke area footer/FAQ, bukan ke atas.
- 1 video hero (listing; tidak bisa diputar), 0 iframe. 9 gambar sempat unavailable di satu view tengah lalu decoded — transien, BUKAN gagal permanen.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 yang sama — header sama, kartu putih bergrid, "404" besar + kursor besar, H1 "Out of frame.", tombol "Back home", footer minimal "© 2026 Velora 19"/"PRIVACY"/"TERMS"/"日本語". Copy 404 DIRINGKAS (mengajak kembali ke Velora 19).

## §8A — Durasi dan easing animasi (10 baris; filled 9/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | video hero tidak bisa diputar (terverifikasi); 16 `<video>` di HTML mentah | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (56 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Carousel fitur/testimoni | tidak tercatat (bergeser antar view, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Demo scroll-driven (Capture/Edit/Export) | terikat posisi scroll (teramati); animasi parallax linear (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi hero (CSS) | 0,8 detik (fadeUp / heroHeaderDrop) / 0,9 detik (titleFocusIn / demoRevealRise) / 1,2 detik (heroCardRise) (terukur di CSS) | ease-out (terukur di CSS; --ease-out-expo) | Terverifikasi |
| 8 | Transition (CSS) | 0,14 detik (transition-duration tersering, 7 kali) / 0,2 detik (--dur-fast) (terukur di CSS) | ease-out (terukur di CSS, tersering, 208 kali) | Terverifikasi |
| 9 | Banner cookie | tidak ada banner cookie (terverifikasi) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 9/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan reviewer): 16 `<video>`, 56 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 4 kali di HTML mentah (2× JSON-LD priceCurrency untuk $35 dan $89; 2× markup pricing "$35 USD" dan "$89 USD").
- H1 mentah "Anything on screen, ready to share." (dengan prefix visually-hidden "Velora 19 — ") vs H1 browser "Screen recordings that look designed." — teks H1 browser 0 kemunculan di HTML mentah; build mengikuti browser. Situs kemungkinan berubah antara observasi dan inspeksi terminal.
- Video hero mentah /assets/hero-demo-640.mp4 vs listing browser /videos/hero.mp4 (poster /images/app-screenshot.png) — 0 kemunculan di HTML mentah; build mengikuti browser.
- Harga mentah punya 2 tier: $35 "One machine" dan $89 "Up to 3 machines" (satu kode lisensi); browser hanya melihat $35 "One machine" — build mengikuti browser ($35 saja), tier $89 dicatat di sini.
- 9 gambar sempat unavailable di satu view tengah lalu decoded — transien, bukan gagal permanen.
- Terminal: OK — homepage 78.252 byte; 3 file CSS (styles 83.848 + demo 109.736 + mobile-menu 8.928 byte), total 202.515 karakter. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Testimoni: nama saja; Tom + Lisa HANYA dari listing.
- Reload mengembalikan posisi scroll ke area footer/FAQ, bukan ke atas.
