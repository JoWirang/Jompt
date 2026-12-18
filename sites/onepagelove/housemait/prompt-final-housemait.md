# Prompt Final — Clearway 350 (Batch 201)

## Informasi situs
- Nomor: #1001
- Situs: Clearway 350 — clearway350.example
- Sumber: OnePageLove
- Judul tab: homepage "AI Family Organizer App - Calendar, Meals, Lists & Chores | Clearway 350"; /pricing "Pricing - One subscription, the whole family | Clearway 350"; /about, /blog, /contact, /careers "Page not found · Clearway 350".
- Lingkungan observasi: Environment 1.
- Redirect: clearway350.example → clearway350.example

## Struktur halaman
- index.html: homepage (H1; fitur; harga; testimoni nama saja; FAQ pertanyaan saja; footer; banner cookie).
- pricing.html: halaman harga LIVE (H1 "One subscription, the whole family."; paket Free, $9.99/month, $89.99/year, $149.99).
- about.html / blog.html / contact.html / careers.html: 404 yang sama TANPA header/nav/footer (H1 "This page wandered off.").
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Latar krem pucat; nav logo "Clearway 350" + "Features"/"Pricing"/"FAQ" + kanan "Get the app"/"Log in".
- H1 "Your family, finally in sync."
- Copy DIRINGKAS: AI family organiser yang menggabungkan kalender, meals, lists, chores dan chat, dengan free trial dan tanpa kartu untuk trial.
- Badge "Download on the App Store" / "Get it on Google Play"; mock-up ponsel (family calendar / meal view); "7-day free trial"; "4.9/5".
- Strip press "As featured in": "The Times", "The Guardian", "BBC", "Daily Mail", "Good Housekeeping", "Metro".
- H2: "Stop juggling. Start living.", "One app. Every part of family life.", "See everything, at a glance.", "A plan for every family.", "Loved by busy families.", "The calm home, without the chaos.", "Questions, answered.", "Bring your family together today."
- H3 fitur: "Smart calendar", "AI meal planning", "Lists & shopping", "Chores & routines", "Family chat", "AI assistant" — deskripsi DIRINGKAS (kalender bersama + pengingat; AI meal plan + shopping list; shared lists; chores/routines dengan poin; family chat; AI assistant).
- H3 footer: "Download", "Learn more", "Legal".
- Harga langganan apa adanya: "Free", "$9.99 /mo", "$89.99 /yr", "$149.99 once" + "Most popular"; tombol "Start free", "See pricing", "Get the app".
- FAQ hanya pertanyaan (jawaban TIDAK dibuka — panel "Answer not recorded"): "How does the 7-day free trial work?", "Can I cancel anytime?", "Does Clearway 350 work for single parents or blended families?", "Is my family's data private?", "Which devices does Clearway 350 work on?"
- Testimoni NAMA saja: Sarah M., James T., Priya K., Emma R., David L., Sophie W. + panel "quote text not verified"; carousel testimonial bergerak horizontal sendiri (interval tidak diukur).
- Footer TANPA email/alamat/telepon (hanya link "Contact us"/"Privacy Policy"/"Terms of Service"/"Cookie Policy" + "© 2026 Clearway 350 Ltd" + "Registered in England and Wales" + "Company number 17285381" + "Made in UK" — baris terakhir HANYA dari listing karena tertutup banner).
- Banner cookie di SEMUA halaman, bawah, TIDAK memblokir scroll (tapi menutupi sebagian baris copyright): teks panjang DIRINGKAS di build + tombol "Decline"/"Accept" + link "Privacy Policy".
- 0 video, 0 iframe (observasi visual/listing, bukan hitungan kode).

## Isi sub-halaman
- /pricing: LIVE — H1 "One subscription, the whole family."; "$0", "$9.99/month", "$89.99/year", "$149.99" + "Most popular" + "Start free"; copy DIRINGKAS (satu langganan untuk seluruh keluarga; paket gratis; opsi bulanan/tahunan/lifetime + free trial).
- /about, /blog, /contact, /careers: 404 yang sama, TANPA header/nav/footer — "404" besar, H1 "This page wandered off.", teks "The page you're after doesn't exist - it may have moved, or the link was mistyped.", tombol "Clearway 350 home"; area krem kosong di atas/bawah adalah desain halaman, bukan gagal muat; banner cookie tetap ada.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (6 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Carousel testimoni | tidak tercatat (kartu bergerak horizontal sendiri, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Marquee press strip (CSS) | 64 detik linear infinite (hm-marquee, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | Animasi hero (CSS) | 0,45 detik (hm-land) / 0,35 detik (hm-cellhit) / 0,5 detik (hm-mark) (terukur di CSS) | cubic-bezier(.2,.7,.2,1) / ease-out (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,15 detik (default, --default-transition-duration) / 0,2 detik (tersering, terukur di CSS) | cubic-bezier(.4, 0, .2, 1) (default, terukur di CSS) | Terverifikasi |
| 9 | Banner cookie | tidak tercatat (panel fixed bawah, scroll tidak diblokir, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>`, 6 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 1 kali di HTML mentah (JSON-LD Offer, harga $7.99).
- H1 mentah "The family organizer that does the typing" vs H1 browser "Your family, finally in sync." — build mengikuti browser. H2 browser "School dates, dinner and the chores. Handled." ada di HTML mentah sebagai `<h2 class="mk-h1">`.
- Harga mentah berbeda dari browser: mentah $0 / $7.99 per bulan / $79.99 per tahun (JSON-LD Offer $7.99); browser $9.99 /mo, $89.99 /yr, $149.99 once. Build mengikuti browser. Kemungkinan penyebab: homepage mentah diunduh dari clearway350.example (root) sedangkan browser di-redirect ke /us — varian locale.
- FAQ ("How does the 7-day free trial work?" dkk), teks banner cookie, dan strip press ("The Times" dkk) 0 kemunculan di HTML mentah (dirender JS) — dibangun dari observasi browser.
- Label harga "$9.99", "$89.99", "$149.99" 0 kemunculan di HTML mentah; hanya "Free" yang ada di mentah.
- Terminal: OK — homepage 49.927 byte; 1 file CSS (164.166 karakter), tanpa inline `<style>`. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload mempertahankan URL https://clearway350.example judul dan konten atas yang sama; banner cookie tetap ada.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 49.927 byte; 1 file CSS (164.166 karakter), tanpa inline `<style>`.
- Jumlah mentah: 0 `<video>`, 6 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 1 kali (JSON-LD Offer, harga $7.99).
- Keyframes terukur (59 nama), di antaranya: hm-marquee 64 detik linear infinite; hm-land 0,45 detik cubic-bezier(.2,.7,.2,1) forwards; hm-cellhit 0,35 detik ease-out; hm-mark 0,5 detik ease-out; hm-drop 0,45 detik cubic-bezier(.2,.9,.3,1.2) delay 1,4/2,3/3,2 detik; hm-tick-pop 0,3 detik cubic-bezier(.34,1.56,.64,1); shimmer 1,4 detik ease-in-out infinite; page-enter 0,2 detik ease-out; dialog-fade 0,2 detik ease-out; dialog-grow 0,26 detik cubic-bezier(.2,.8,.2,1); wa-card-in 0,34 detik cubic-bezier(.32,.72,0,1).
- Transition terukur: default --default-transition-duration 0,15 detik cubic-bezier(.4, 0, .2, 1); tersering 0,2 detik; easing tersering ease-out (21 kali).
- Font: Recoleta + Instrument Serif / Inter / Fredoka / Caveat (Google Fonts).
- Breakpoint: min-width 640/768px; max-width 767/880/899px; radius tersering 999px (20 kali); prefers-reduced-motion: reduce (14 aturan).
- Yang BELUM TERAMATI: durasi carousel testimonial (tidak ada animasi carousel di CSS — JS-driven); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): H1 mentah "The family organizer that does the typing" vs H1 browser "Your family, finally in sync."; harga mentah $7.99/bulan dan $79.99/tahun vs browser $9.99/mo, $89.99/yr, $149.99 once; FAQ, teks banner cookie dan strip press 0 kemunculan di HTML mentah (dirender JS). Build mengikuti browser.
- Reload mempertahankan URL https://clearway350.example judul dan konten atas yang sama; banner cookie tetap ada.
