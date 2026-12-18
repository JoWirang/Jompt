# Spesifikasi — Cinder Works 657 (batch 216, #1076)

Situs: https://cinderworks657.example — anonymous voice feedback (SaaS landing). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: H1 "Feedback, without the friction."; hero "Cinder Works 657 turns customer conversations into clear, honest feedback — no forms, no logins, no awkward surveys."; kartu voice (waveform, play control, "0:45", label "Anonymous" / "Voice Feedback" / "Feedback Summary"); H2 "How It Works", "The Cinder Works 657 process", "Pricing", "Fair, flexible pricing.", "How Much Does It Cost to Hire a Developer in 2026?", "What People Say About Cinder Works 657", "Got Questions? We've Got Answers.", "Start Collecting Real Feedback Today"; plan Free $0 forever, Starter $12/month, Pro $29/month, Enterprise "Let's talk"; 7 nama testimoni (teks kutipan tidak terverifikasi); 5 pertanyaan FAQ (jawaban "Answer not recorded"); footer "built by the team behind just.voice.it".
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) Apache 404: H1 "Not Found" + "The requested URL was not found on this server." + "Apache/2.4.66 (Debian) Server at cinderworks657.example Port 80".
- Tanpa email, alamat, telepon. Video: 0 di listing. Iframe: 0 di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman Apache 404 yang sama (tanpa navigasi/branding Cinder Works 657).
- `style.css`, `script.js` — gaya + toggle tombol play kartu voice.

## §3 Homepage
- Header (fixed): logo "Cinder Works 657"; navigasi anchor "How It Works", "Why Cinder Works 657?", "Pricing", "FAQ", "Contact" + tombol "Start Free".
- Hero: label "Anonymous Voice Feedback"; H1 "Feedback, without the friction."; "Cinder Works 657 turns customer conversations into clear, honest feedback — no forms, no logins, no awkward surveys."; tombol "Talk. Share. Improve." + "See How It Works"; kartu voice: waveform, play control, "0:45", label "Anonymous" / "Voice Feedback" / "Feedback Summary".
- H2 "How It Works"; "Getting honest feedback should be as easy as talking. Here's how it works in three simple steps."; H2 "The Cinder Works 657 process"; "Step 1" H3 "Share a Link", "Step 2" H3 "Record with your voice", "Step 3" H3 "Get Clear Insights" (isi langkah diringkas dari laporan, bukan kutipan).
- Seksi "Why Cinder Works 657?" listing-only — teks biasa, BUKAN heading: "Anonymous by default", "Voice-first feedback", "Made for teams" + panel catatan.
- H2 "Pricing"; H2 "Fair, flexible pricing."; "Choose a plan that fits your feedback goals. Start free, upgrade anytime."; "Every plan includes anonymous voice feedback, secure storage, and real-time insights."; plan Free "$0" + "forever", Starter "$12" + "/month", Pro "$29" + "/month", Enterprise "Let's talk"; tombol "Start Free" / "Choose Starter" / "Choose Pro" / "Contact Sales"; "No credit card required."
- H2 "How Much Does It Cost to Hire a Developer in 2026?" — hanya judul + panel catatan (copy sekitarnya tidak terlihat).
- H2 "What People Say About Cinder Works 657"; nama testimoni H3: Rithik, Manu, Shambhavi, Yash, Yashika, Aniket, Nikita — teks kutipan TIDAK dibangun ("quote text not verified"); peran listing-only TIDAK dibangun.
- H2 "Got Questions? We've Got Answers."; 5 pertanyaan H3 (jawaban "Answer not recorded").
- H2 "Start Collecting Real Feedback Today"; "Hear what your customers really think — in their own words."; "Start free — no credit card, no setup, no awkward surveys."; tombol "Get Started Free".
- Footer: "Cinder Works 657", "LEGAL" / "PRIVACY" / "CONTACT", "built by the team behind just.voice.it". Tanpa email/alamat/telepon.

## §4 Sub-halaman
- Semua 5 sub-halaman Apache 404 yang sama: H1 "Not Found", "The requested URL was not found on this server.", "Apache/2.4.66 (Debian) Server at cinderworks657.example Port 80". Tanpa H2, tanpa navigasi/branding Cinder Works 657. Nav homepage memakai anchor dalam halaman (#pricing, #faq, #contact), bukan path — konsisten dengan path yang tidak ada.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 0 `<img>` (visual hero berupa ilustrasi/grafis, dibangun sebagai panel).
- Tidak ada gerakan yang teramati di still browser; tidak ada carousel, video autoplay, atau elemen animasi yang berubah antar tampilan.
- Reload mempertahankan posisi scroll dekat area pricing/footer (tanpa durasi).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Courier Prime", monospace (inline `<style>`).
- Warna: paper #f7f4ee, ink #1a1a1a, muted #888, garis #e0ddd6, panel #e8e4dc, aksen merah #c0392b.
- H1: clamp(2.8rem, 8vw, 6rem), italic, letter-spacing -.03em, line-height 1.0.
- Breakpoint: max-width 900px / 500px / 600px / 1100px; min-width 1600px / 2400px. Tidak ada `prefers-reduced-motion`.

## §7 Animasi — ringkasan
- Keyframes: blink (1.1s infinite), fadeUp (.8s ease, delay .2/.4/.6/.8/1s, forwards).
- Transisi tersering: background/border-color/color .15s; transform .38s cubic-bezier(.4,0,.2,1); opacity .15s, transform .12s.
- Easing tersering: ease (5×), cubic-bezier(.4,0,.2,1) (1×).
- Header position:fixed (terverifikasi di CSS).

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Responsif
- Breakpoint max-width 900px / 500px / 600px / 1100px di CSS inline. Grid 3 kolom (steps/testimoni) dan 4 kolom (plan) desktop, 1 kolom ≤900px, plan 2 kolom ≤900px / 1 kolom ≤500px.

## §11 Catatan teknis
- Terminal OK: homepage 39.458 byte; CSS hanya inline `<style>` 13.612 karakter (tidak ada file CSS eksternal). 0 literal "USD" di HTML mentah.
- H1 mentah BERBEDA dari browser: "give your people a real voice." (huruf kecil, terbelah `<br><span>`) vs H1 browser "Feedback, without the friction." — build mengikuti browser.
- H2 mentah juga berbeda: "get started.", "legal.", "privacy.", "get in touch." — build mengikuti browser.

## §12 Perbedaan dan yang menunggu Moy
- **H1 mentah vs browser:** raw "give your people a real voice." vs browser "Feedback, without the friction." — build mengikuti browser; menunggu verifikasi Moy.
- **Seksi "Why Cinder Works 657?" listing-only** — dibangun sebagai teks biasa + panel catatan, BUKAN heading.
- **H2 "How Much Does It Cost to Hire a Developer in 2026?"** — hanya judul yang dibangun; copy sekitarnya tidak terlihat.
- **Nama testimoni saja** — teks kutipan tidak dibangun; peran listing-only tidak dibangun.
- **Sub-halaman Apache 404** — dibangun sebagai halaman error Apache, bukan halaman Cinder Works 657.
- Tanpa email, alamat, telepon — tidak dibangun.
