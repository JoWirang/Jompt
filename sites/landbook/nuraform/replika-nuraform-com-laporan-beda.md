# Laporan Beda — OrbitDesk Prime (replika vs situs asli)

- **URL:** https://orbitdeskprime.example
- **JENIS SITUS:** Company profile / landing page (SaaS — AI form builder)
- **Tanggal observasi:** 25 Nov 2026, 18:36–18:51 WIB
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md) + replika-nuraform-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing + demo app sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto bundar besar wanita tersenyum menghias kue (baker), lingkaran kecil ungu dan pink di tepinya | Blok placeholder berwarna deskriptif (lingkaran gradient coral / peach + aksen ungu / pink) — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Audiences | Foto portrait bundar tiap audience | Blok placeholder bundar berwarna deskriptif | Ganti placeholder dengan foto asli bila tersedia | Low |
| 3 | Homepage | Testimonials | Foto avatar bundar kecil melayang | Blok placeholder bundar kecil | Ganti placeholder dengan foto asli bila tersedia | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (coral / oranye-peach / ungu / lavender — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Comparison, Audiences, Testimonials, Final CTA | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Homepage | AI features | Perilaku accordion (expand / collapse) | Semua item tampil sebagai list; item pertama tampil dengan teksnya (state default teramati), item lain judul saja tanpa fungsi klik — perilaku expand / collapse BELUM TERAMATI, jadi tidak ditebak | Amati perilaku accordion di live browser; aktifkan hanya bila terkonfirmasi | Medium |
| 7 | Homepage | Hero | Placeholder text prompt bar | Prompt bar kosong (placeholder BELUM TERAMATI — tampak kosong di capture) | Cek placeholder persis di situs asli | Low |
| 8 | Semua | Semua | Homepage + Pricing + demo app sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing dan demo app sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | Pricing | FAQ | Jawaban FAQ (5 pertanyaan) | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI — tidak dibuka) | Buka jawaban di situs asli dan tambahkan | Medium |
| 10 | Homepage | Hero | Tujuan tautan "See example →" dan "Get in touch →" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 11 | Homepage | Header | Isi di balik "Sign In" | Tidak ada (tanpa sign-in) | Jangan tambahkan sampai teramati dari luar | Low |
| 12 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Create forms worth answering.", "OrbitDesk Prime is an AI-powered form builder that turns your ideas into beautiful, on-brand forms in seconds — no design skills needed.", dan "Google Forms is too plain with no customization. Typeform is beautiful, but costs too much. OrbitDesk Prime is the best of both worlds — beautiful forms, at a price that works for you."
- Header: logo "OrbitDesk Prime" (mark kotak ungu), nav Pricing, Templates, Features, Blog, Contact, Sign In, pill hitam "Try Demo Now".
- How it works: 3 langkah bernomor dengan teks persis.
- AI features: 5 item dengan judul dan deskripsi persis.
- Design features: 4 kartu dengan teks persis.
- Audiences: 6 audience dengan quote persis; sequence scroll-pinned (heading berganti saat scroll).
- Testimonials: 7 quote dengan nama dan peran persis; panel gradient coral / oranye dengan wordmark "OrbitDesk Prime".
- Final CTA: "You're just one form away from a better response rate." + "Try Demo Now".
- Footer: "All the Form features", "© 2025 OrbitDesk Prime. All rights reserved."
- Pricing: Free $0 (5 fitur), Pro $20/month Yearly / $25/month Monthly, toggle bekerja dan harga berubah.
- Demo app: "Guest", "Create your first form", 6 chip template; klik "Client Onboarding" mengisi prompt box dengan "Gather project requirements and contact details from new clients." dan chip berubah ungu / lavender.
- Animasi §8A: word reveal, audience pinned, avatar melayang, CTA fade-in — diterapkan; accordion — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Placeholder text prompt bar hero.
- Perilaku expand / collapse accordion AI features.
- Jawaban FAQ halaman Pricing.
- Tujuan tautan "See example →" dan "Get in touch →".
- Isi di balik "Sign In".
- Footer halaman Pricing (terpisah).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
