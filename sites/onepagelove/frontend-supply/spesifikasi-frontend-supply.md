# Spesifikasi — Velora 148 (#1019, batch 204)

## §1 Identitas
- Nama: Velora 148
- URL: https://velora148.example
- Sumber: OnePageLove
- Nomor: #1019
- Batch: 204
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Velora 148 adalah layanan desain + pengembangan produk bulanan untuk startup cepat — satu engineer senior yang mendesain dan membangun dalam kode, tanpa merekrut. Situs ini MODAL-BLOCKED: modal penutupan "Big news. I’ve joined ovenworks.example!" menutupi homepage + /about + /contact + /careers dengan halaman belakang blur; copy di balik modal hanya listing-only. /pricing redirect ke homepage; /contact + /careers 404; /blog LIVE tanpa modal (7 postingan).

## §3 Struktur halaman
- index.html — modal penutupan (fixed, tengah) + halaman blur: header ("velora148.example" + nav "Home" / "Process" / "About" / "X") + hero (H1 "Monthly product design & development for fast startups" + H2 "Ship like a team. Pay for one dev." + layanan + "Book a call" / "Or send an email") + testimoni (nama saja) + harga (H2 "I charge $5,000 a month." + trial + referral + tabel perbandingan) + H2 "Is one engineer enough?" + FAQ (label + 14 H3 pertanyaan, tanpa jawaban) + "Send email" + footer ("©2026 Velora 148" + "CodeHub" + nav).
- pricing.html — replika homepage + panel catatan redirect (live: /pricing redirect ke homepage).
- about.html — modal + H1 "Why Velora 148 exists" + H2 "Who's behind it" + "Deniz" + ringkasan pendiri.
- blog.html — TANPA modal: H1 "Blog" + intro + 7 postingan (judul + tanggal).
- contact.html / careers.html — modal + 404: H1 "Page not found" + "This page doesn’t exist, or it has moved." + "Go to the homepage" + panel catatan selisih listing.

## §4 Warna & tipografi
- Latar: putih; teks hitam; garis #e5e5e5; tombol hitam.
- Font (terukur di CSS mentah): system stack (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", sans-serif); mono ui-monospace.
- H1 40px (48px at width >= 40rem); H2 28px.

## §5 Komponen
- Modal: "Big news. I’ve joined ovenworks.example!" + "I couldn’t be happier about this one. Velora 148 is closing its doors, but the shipping doesn’t stop. I’ll keep building products at ovenworks.example, now with an amazing team." + "Got something you want designed and built? Let’s bake it together." + tombol "Go to ovenworks" + tautan "Close" (di listing).
- Layanan: "Velora 148", "Fullstack", "Mobile app", "Design systems", "Product design", "Animations".
- Harga: "$5,000 a month.", "One plan, billed every four weeks. You can cancel before any new cycle.", "Not ready for a full month? Start with a 1-week trial for $1,250.", "Referrals: 10% off every month, for you and a friend, as long as they stay."
- Tabel perbandingan vs full-time hire: mulai dalam 24 jam vs 2–3 bulan hiring; $5,000 flat/bulan vs $10k–$15k/bulan; ~12 jam/hari vs 8 jam minus meeting; desain termasuk dalam kode; komitmen month-to-month.
- FAQ 14 pertanyaan (hanya judul, jawaban tidak dibaca + modal menutupi halaman).

## §6 Konten & copy
- Copy panjang DIRINGKAS: hero (layanan desain + pengembangan produk untuk founder yang ingin engineer senior mendesain dan membangun dalam kode tanpa merekrut); harga (satu paket flat bulanan, siklus empat minggu, batal sebelum siklus baru, trial satu minggu, diskon referral, tabel perbandingan); "Is one engineer enough?" (satu operator senior bisa mencakup desain dan build untuk startup); tentang (pendiri memulai layanan karena founder seharusnya tidak butuh satu tim penuh untuk mendapatkan desain yang diinginkan; lead design di Gridform dan kerja kontrak di Northlab AI).
- Testimoni NAMA SAJA: Ravi Kade, Research at Northlab AI (quote text not verified).
- TANPA statistik. Footer TANPA email/alamat/telepon.
- Blog: "We shipped our work to Northlab AI, twice." — Oct 31, 2026; "Stop building AI-powered, start building AI-first" — Oct 23, 2026; "We should stop designing in Framewise" — Oct 23, 2026; "How to design and code a better form" — Oct 21, 2026; "How to design a bolder hero section" — Oct 21, 2026; "What is a design engineer?" — Oct 21, 2026; "Why your startup doesn't need a design team" — Oct 21, 2026.

## §7 Media
- 0 video, 0 iframe di semua listing halaman. Gambar ter-decode: 2 di atas + 1 di footer (homepage), 0 pending, 0 unavailable.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Tidak ada gerakan teramati di screenshot diam; durasi tidak diukur dari browser.
- Modal statis di semua screenshot; halaman di belakangnya bergerak saat scroll tetapi tetap blur.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Menu item entrance | 0,26 detik | ease | Terverifikasi |
| 2 | Transisi default | 0,15 detik | cubic-bezier(.4, 0, .2, 1) | Terverifikasi |
| 3 | Kelas durasi Tailwind | 150–300ms | cubic-bezier(.4, 0, .2, 1) | Terverifikasi |
| 4 | Modal penutupan (fixed, statis) | tidak ada gerakan teramati (modal statis di semua screenshot) | tidak ada easing | Terverifikasi |
| 5 | Hover/focus | tidak tercatat (durasi tidak diukur dari browser) | tidak tercatat | BELUM TERAMATI |
| 6 | Daftar blog (7 postingan) | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 7 | Halaman 404 | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 8 | Scroll ke footer (di belakang modal) | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 9 | Reload | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | FAQ (14 pertanyaan, jawaban tidak dibaca) | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: width >= 40rem (640px); width >= 48rem (768px); hover:hover; prefers-reduced-motion: 1 aturan.
- Build memakai breakpoint 40rem / 48rem.

## §10 Aksesibilitas / SEO
- Judul tab: "Velora 148 | Monthly product design & development for fast startups" (homepage + /pricing); "About | Velora 148"; "Blog | Velora 148"; "Page not found | Velora 148" (/contact, /careers).
- Modal diberi role="dialog" + aria-label; testimoni diberi panel catatan nama-saja.
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b204-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=4, B=6, X=0; filled 6/20.
- MODAL-BLOCKED (kandidat ganti total): modal penutupan menutupi homepage + /about + /contact + /careers di semua screenshot; copy di balik modal hanya listing-only (tidak terbaca visual). Kalau observasi berikutnya berhasil tanpa modal, situs ini perlu dibangun ulang penuh.
- /pricing redirect ke homepage (bukan halaman distinct). /contact + /careers 404 "Page not found".
- Selisih listing (menunggu Moy): modal TERLIHAT di screenshot /contact dan /careers tetapi TIDAK ADA di listing halaman itu (10 refs) — build tetap menampilkan modal sesuai screenshot, dicatat di panel catatan.
- Raw vs browser (menunggu Moy): 1 `<h1>` mentah (teks sama dengan browser); 0 `<video>` mentah vs 0 listing; 3 `<img>` mentah; 0 `<iframe>`; literal "USD" 0×.
- FAQ: hanya judul pertanyaan yang tercatat; jawaban tidak dibaca dan tidak dibangun.
