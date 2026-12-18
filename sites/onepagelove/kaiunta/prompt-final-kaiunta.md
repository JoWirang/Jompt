# Prompt Final — Cinder Works 657 (batch 216, #1076)

Replika website https://cinderworks657.example (Cinder Works 657 — anonymous voice feedback). Semua copy ditulis dari laporan inspeksi visual batch 216 bagian #1076; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero, How It Works, Why Cinder Works 657? (listing-only), Pricing, judul artikel, testimoni (nama saja), FAQ, CTA, footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman Apache 404 yang sama (H1 "Not Found", tanpa navigasi/branding Cinder Works 657).

## Struktur homepage
- Header fixed: logo "Cinder Works 657"; navigasi anchor "How It Works", "Why Cinder Works 657?", "Pricing", "FAQ", "Contact" + tombol "Start Free".
- H1 "Feedback, without the friction."; label "Anonymous Voice Feedback"; "Cinder Works 657 turns customer conversations into clear, honest feedback — no forms, no logins, no awkward surveys."; tombol "Talk. Share. Improve." + "See How It Works"; kartu voice (waveform, play control, "0:45", label "Anonymous" / "Voice Feedback" / "Feedback Summary").
- H2 "How It Works"; "Getting honest feedback should be as easy as talking. Here's how it works in three simple steps."; H2 "The Cinder Works 657 process" ("Step 1" H3 "Share a Link" / "Step 2" H3 "Record with your voice" / "Step 3" H3 "Get Clear Insights").
- Seksi "Why Cinder Works 657?" listing-only — teks biasa, BUKAN heading ("Anonymous by default" / "Voice-first feedback" / "Made for teams" + panel catatan).
- H2 "Pricing"; H2 "Fair, flexible pricing."; "Choose a plan that fits your feedback goals. Start free, upgrade anytime."; "Every plan includes anonymous voice feedback, secure storage, and real-time insights."; plan Free "$0" + "forever" / Starter "$12" + "/month" / Pro "$29" + "/month" / Enterprise "Let's talk"; tombol "Start Free" / "Choose Starter" / "Choose Pro" / "Contact Sales"; "No credit card required."
- H2 "How Much Does It Cost to Hire a Developer in 2026?" — hanya judul + panel catatan.
- H2 "What People Say About Cinder Works 657"; nama testimoni H3: Rithik, Manu, Shambhavi, Yash, Yashika, Aniket, Nikita — teks kutipan TIDAK dibangun ("quote text not verified").
- H2 "Got Questions? We've Got Answers."; 5 pertanyaan H3 (jawaban "Answer not recorded").
- H2 "Start Collecting Real Feedback Today"; "Hear what your customers really think — in their own words."; "Start free — no credit card, no setup, no awkward surveys."; tombol "Get Started Free".
- Footer: "Cinder Works 657", "LEGAL" / "PRIVACY" / "CONTACT", "built by the team behind just.voice.it". Tanpa email, alamat, telepon.

## Gaya
- Latar paper #f7f4ee; teks #1a1a1a; aksen merah #c0392b; garis #e0ddd6.
- Font: "Courier Prime", monospace.
- H1 italic, clamp(2.8rem, 8vw, 6rem). Grid 3 kolom (steps/testimoni), 4 kolom (plan); 1 kolom ≤900px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b216-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks657.example — dicek terminal 29 Nov 2026, homepage 39.458 byte, CSS hanya inline `<style>` 13.612 karakter (tidak ada file CSS eksternal).
- Font: "Courier Prime", monospace.
- Durasi & easing: fadeUp .8s ease (delay .2/.4/.6/.8/1s, forwards); blink 1.1s infinite; transisi tersering background/border-color/color .15s; transform .38s cubic-bezier(.4,0,.2,1); easing tersering ease (5×).
- Layout & mobile: header position:fixed (.hdr); breakpoint max-width 900px / 500px / 600px / 1100px; tidak ada `prefers-reduced-motion`.
- Yang BELUM TERAMATI: durasi gerakan kartu voice; durasi reload/scroll.
- Raw: 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD". H1 mentah "give your people a real voice." ≠ H1 browser — build mengikuti browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | fadeUp (.8s ease, delay .2–1s, forwards) | 0,8 detik | ease | Terverifikasi |
| 2 | blink (1.1s infinite) | 1,1 detik | tidak dinyatakan | Terverifikasi |
| 3 | Transisi tersering (background / border-color / color .15s) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Transform .38s cubic-bezier(.4,0,.2,1) | 0,38 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 5 | Header fixed (position:fixed .hdr, terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | Tidak ada gerakan teramati di browser (halaman statis di still) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Kartu voice (waveform, play control "0:45") — gerakan tidak teramati | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Reload mempertahankan posisi scroll (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 13/20.
