# Laporan Beda — Chronicle Nine West Studio (gabungan No. 599)

Perbandingan antara situs asli (laporan inspeksi batch 80) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Preloader / intro hitam | Intro hitam, lalu nama + bunga daisy fade/muncul | Overlay hitam memudar 0,3 detik, ease, saat load | Tidak — sesuai §8A baris 1 |
| 2 | Homepage | Scroll — section slide/fade in | Konten slide/fade in + latar hitam→krem→hitam | Section fade-in saat masuk view (JS IntersectionObserver), tanpa durasi | Tidak — §8A Terverifikasi, "tidak tercatat" |
| 3 | Homepage | Tabel cases — baris SAPRIT | Baris SAPRIT mengembang tunjukkan preview situs klien | Baris SAPRIT tampil mengembang dengan placeholder berlabel "[Gambar] Preview situs SAPRIT (situs klien — SAPRIT.CO.UK)" | Tidak — keadaan mengembang seperti teramati; isi preview = situs klien (§12) |
| 4 | Homepage | Team — kelopak pink | Kelopak pink melayang di pegunungan, posisi beda antar screenshot | Placeholder berlabel "[Gambar] Pegunungan berbatu abu-abu dengan kelopak pink melayang" + kelopak pink statis | Tidak — §8A Terverifikasi, "tidak tercatat"; gerak dari JS tanpa durasi terukur |
| 5 | Homepage | Hover "OUR PROJECTS" | Highlight latar gelap | Hover state: highlight latar gelap saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 6 | Homepage | Klik "OUR PROJECTS" | Smooth scroll ke anchor cases (#case, 2642 px ke bawah) | Tautan href="#case" dengan scroll-behavior smooth | Tidak — sesuai §8A; second view sebagai anchor |
| 7 | Homepage | Jam live | "04:40 AM EET" → "04:41" → "04:44" → "04:45 AM EET" (tick per menit) | Jam live EET JS nyata, tick per menit | Tidak |
| 8 | Homepage | H1 | "Chronicle Nine West studio" (huruf berjarak lebar) | Dibangun "Chronicle Nine West studio" dengan letter-spacing lebar | Tidak — kontradiksi HTML "introckstudio" dicatat §11 |
| 9 | Homepage | Hero | Pills "Interaction" / "Trust" / "Result"; "PEOPLE DON'T LOVE WEBSITES. THEY LOVE THE FEELINGS THEY EVOKE. WE CREATE THOSE FEELINGS."; "GET A DECISION" | Dibangun apa adanya; bunga daisy sebagai placeholder berlabel | Tidak |
| 10 | Homepage | Feeling + layanan | "[I] Feeling is the first step towards trust" + paragraf; "[II] What we are experts in and what services we can provide" + 8 pills layanan | Dibangun apa adanya | Tidak |
| 11 | Homepage | Cases | "CASES" / "OUR PROJECTS SPEAK ABOUT US BETTER THAN ANY WORDS COULD" / tabel CLIENT / PROJECT / NICHE + 4 baris + "VIEW ALL CASES" / "GO TO THE SITE" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Opportunity + services | "[I] The perfect opportunity to create a web project that will leave behind not just an impression, but a result that can begin today" / "Let's create this together"; "PROJECT FROM SCRATCH TO LAUNCH — Landing, Corporate Website, Online Store"; "WEB DESIGN (UI/UX) — Website, Online Store, App, Interface"; "DEVELOPMENT" | Dibangun apa adanya; "DEVELOPMENT" hanya judul (item tidak teramati) | Tidak — item Development tidak teramati (§12) |
| 13 | Homepage | Team | Paragraf [U][I][N][D][T][R] verbatim | Dibangun apa adanya, termasuk "[terpotong]" pada [D] | Tidak — huruf bracket tidak dilengkapi (§11) |
| 14 | Homepage | Form konsultasi | Label [ 01 ]–[ 05 ], pilihan budget 3,000-5,000$ / 5,000-10,000$ / 10,000-20,000$ / 20,000$+, telepon +38 066 043 76 57, WhatsApp +380 XX XXX XX XX, "DISCUSS PROJECT DETAILS", "NO TIME TO WAIT FOR FEEDBACK? WRITE TO US: Chronicle Nine West WhatsApp / Introck_studio / chronicleninewest.example" | Dibangun statis (tidak diisi); pilihan budget sebagai radio; nomor telepon verbatim | Tidak — form tidak diisi |
| 15 | Homepage | Footer | "chronicleninewest.example" / navigasi / "TELEGRAM / INSTAGRAM / BEHANCE" / "© 2025" | Dibangun apa adanya | Tidak |
| 16 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Scroll fade-in (§8A baris 2, Terverifikasi, "tidak tercatat"): tidak ada aturan scroll-reveal di CSS; build memakai fade-in generik saat masuk view tanpa durasi.
- Kelopak pink team (§8A baris 4, Terverifikasi, "tidak tercatat"): kata "petal" 0× di CSS dan 0 keyframes di seluruh situs; gerakan dikendalikan JS tanpa durasi terukur; build memakai kelopak statis + placeholder berlabel.
- Baris SAPRIT mengembang (§8A baris 3, BELUM): durasi mengembang tidak terpetakan di CSS (hanya ikon +/- 0,5 detik, terminal-only, tidak diisi karena baris BELUM); build menampilkan baris dalam keadaan mengembang seperti teramati.
- Hover "OUR PROJECTS" (§8A baris 5, BELUM): 0,6 detik di CSS hanya terminal-only, tidak diisi karena baris BELUM; build memakai hover state tanpa durasi.
- Smooth scroll (§8A baris 6, Terverifikasi, "tidak tercatat"): mekanisme `scroll-behavior: smooth` ada di CSS tanpa durasi; build memakai scroll-behavior smooth.
- H1 "Chronicle Nine West studio" vs HTML "introckstudio": kontradiksi dicatat dua arah di §11; build memakai yang terlihat di screenshot.
- Huruf bracket team [U][I][N][D][T][R]: dikutip persis, tidak dilengkapi jadi kata.
- Isi preview SAPRIT = situs klien, bukan copy Chronicle Nine West — tidak dikutip dan tidak dibangun isinya.
- Item layanan Development, Branding, Graphics, Other: tidak teramati — tidak dibangun.
- Tidak ada video yang main; tidak ada form yang diisi.
