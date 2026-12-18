# Spesifikasi Replika 1:1 — Static Bloom (No. 236)

- **Nomor gabungan:** 236 (DPS-500 #36, Awwwards)
- **Situs asli:** https://staticbloom.example
- **Observasi:** browser Env 1, 27 Nov 2026, 08:28–09:03 Makkah; homepage dimuat 2×, di-scroll penuh, hover diulang 2×, halaman kedua INFO dibuka
- **Laporan inspeksi:** `../laporan-inspeksi-batch-08-dps.md` (bagian No. 236)
- **Status:** replika homepage + halaman INFO; footer homepage tidak teramati (lihat §12)

## §1. Identitas situs

- Nama situs: Static Bloom
- URL homepage: https://staticbloom.example
- Halaman kedua yang diobservasi: https://staticbloom.example (INFO).
- Tidak ada cookie banner yang teramati. Tidak ada login.
- Loader: layar off-white polos dengan teks "Static Bloom" kecil hitam di tengah, sebelum homepage muncul (kedua load sama).

## §2. Struktur halaman

1. Loader off-white "Static Bloom".
2. Homepage: reel proyek diagonal/horizontal — scroll vertikal menggerakkan karya menyamping dan diagonal; navigasi atas "WORK", "INFO", "CONTACT US"; bar bawah raksasa "Static Bloom", "&", "GRIT".
3. Halaman INFO (klik "INFO"): latar off-white pucat, teks hitam; heading, layanan, klien, agensi, persona klien, pendiri, footer.

## §3. Warna (kata-kata saja, tanpa kode warna)

- Latar halaman: off-white pucat.
- Panel proyek: latar hitam.
- Judul panel: mint pucat (BLOOMS, LIVING CRAFT, STRIDEX, OAKFRAME), lilac pucat (GRIDLEAF LONDON), pink pucat (disebut untuk judul panel secara umum).
- Teks: hitam di latar terang; abu kecil untuk navigasi; putih untuk judul di atas panel hitam.

## §4. Tipografi (kata-kata saja, tanpa nama font)

- Judul proyek dan bar bawah: kapital sangat besar, sangat tebal, padat, spasi rapat.
- Navigasi dan label: kapital kecil polos.
- Body copy: huruf kecil polos.

## §5. Navigasi (homepage)

- Kiri ke kanan: "WORK", "INFO", "CONTACT US" — kapital kecil abu.
- Label tengah berubah mengikuti halaman yang sedang dibuka.

## §6. Homepage — reel proyek (urutan scroll)

### Panel 1 — BLOOMS

- Judul: "BLOOMS" — kapital sangat besar warna mint pucat di atas hitam.
- Label: "FULL-SERVICE", "SOCIAL CONTENT", "FILM, BRAND, SOCIAL MEDIA, & PR".
- Tautan: "View full project", "CLICK TO VIEW FULLSCREEN".
- Gambar: bentuk bunga abu-abu di latar hitam.
- Video panel dilaporkan "Unable to play media." di browser observasi — konten bergerak tidak teramati (lihat §12).

### Panel 2 — GRIDLEAF LONDON

- Judul: "GRIDLEAF LONDON" — kapital sangat besar warna lilac pucat di atas hitam.
- Label: "FILM, SOCIAL MEDIA & PR", "BRAND FILM", "FASHION FILM".
- Tautan: "View full project".
- Gambar: seseorang memakai jaket puffer gelap di depan dinding biru teal.

### Panel 3 — LIVING CRAFT

- Judul: "LIVING CRAFT" — kapital sangat besar warna mint pucat di atas hitam.
- Label: "BRAND FILM", "FILM".
- Tautan: "View full project".
- Gambar: seseorang dengan lengan terangkat di depan langit biru cerah.

### Panel 4 — STRIDEX

- Judul: "STRIDEX" — kapital sangat besar warna mint pucat di atas hitam.
- Label: "SOCIAL CONTENT", "SOCIAL MEDIA".
- Tautan: "View full project".
- Gambar: seseorang memakai kacamata hitam di interior bermandikan cahaya pink.

### Panel 5 — OAKFRAME

- Judul: "OAKFRAME" — kapital sangat besar warna mint pucat di atas hitam.
- Label: "BRAND FILM", "FILM".
- Tautan: "View full project".
- Gambar: seorang wanita bergaun putih di latar pucat.

### Setelah panel 5

- Scroll lebih lanjut menampilkan judul-judul yang tumpang tindih dan bertransisi; tidak ada footer yang jelas terlihat di homepage (lihat §12).

## §7. Bar bawah (homepage)

- Kiri ke kanan: "Static Bloom", "&", "GRIT" — kapital sangat besar, sangat tebal, spasi rapat, warna hitam.
- Kata "Static Bloom" dan "GRIT" terduplikasi di markup halaman sebagai efek Static Bloom (statis, tanpa gerakan teramati — lihat §8A baris 3).

## §8. Animasi dan interaksi

### 8A. Tabel per-animasi

| No. | Gerakan / Animasi | Pemicu — Elemen | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Layar loader off-white dengan teks "Static Bloom" kecil hitam di tengah, lalu fade/cut ke homepage | Load — layar loader | Terverifikasi | tidak tercatat |
| 2 | Reel proyek horizontal/diagonal: panel-panel bergeser menyamping dan diagonal saat scroll vertikal, judul-judul tumpang tindih saat transisi dan panel berikutnya mengambil alih | Scroll vertikal — seluruh rangkaian proyek | Terverifikasi | tidak tercatat |
| 3 | Duplikasi Static Bloom pada wordmark "Static Bloom" / "GRIT" (terduplikasi/offset di markup dan di bar bawah) — efek statis, tanpa gerakan teramati | Load — wordmark dan bar bawah | BELUM TERAMATI | tidak tercatat |
| 4 | Hover pada judul "BLOOMS" dan "View full project" — tidak ada perubahan yang terkonfirmasi secara visual | Hover 2× — judul proyek dan tautan | BELUM TERAMATI | tidak tercatat |
| 5 | Video-video homepage — dilaporkan "Unable to play media." di browser observasi, konten bergerak tidak teramati | Load — video homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan/elemen.

## §9. Halaman kedua — INFO (https://staticbloom.example)

Latar off-white pucat, teks hitam. Teks verbatim sesuai urutan di laporan:

- Heading: "THOUGHTFUL, INTENTIONAL, & SCALABLE" — kapital hitam sangat besar.
- "Who we are" — "Static Bloom is a creative studio built for those who crave work that is thoughtful, intentional, and" [terpotong di rendering halaman — sisanya tidak teramati].
- "What we do".
- "Brand & Identity" — "Brand systems" / "Logo + visual identity" / "Design language development".
- "Content & Marketing" — "Advertising campaigns" / "Social-first content" / "Editorial + branded storytelling" / "Short-form and long-form filmmaking".
- "Web & Digital" — "Website design & development" / "UX/UI systems" / "Web infrastructure for internal teams".
- "Film & Documentary" — "Short documentaries" / "Documentary series" / "Brand focused films".
- "Why Us ?" — "We build systems, not one-offs, creating culturally attuned work through a reliable partnership. Eve" [terpotong — sisanya tidak teramati].
- "Select Clients" — "Gridleaf", "Parcel Business", "Atlasync", "Bend Film Festival", "SPORTSCAST", "FairwayJoy", "lumenwear", "Metaline", "Microsys", "OakFrame", "Mill Valley Film Festival", "Pumara", "OpenLoom", "Samsong", "Sports Illuminated".
- "Select Agencies & Studios" — "Accent Song Production Studios", "Butler, Shine, Stern, and Partners", "CYLNDR Studios", "BLOOMS", "Godfrey Dadich Partners", "McKinley Advertising", "Makers Production", "Never Not Productions", "Publica Groupe", "United Talent Agency".
- "Who we work with".
- "The Creative Leader" — "For the leaders shaping the creative future. You want work that elevates your brand, energizes your" [terpotong — sisanya tidak teramati] — butir: "Bring in a network of high-caliber creators", "Build systems your internal team can actually use", "Deliver work that wins new business and keeps clients excited", "Create standout visuals that don't look like everyone else".
- "The Vision Builder" — "For people responsible for how their company shows up in the world, but who don't speak creative. Yo" [terpotong — sisanya tidak teramati] — butir: "Build a clean, consistent brand foundation", "Look professional to investors, customers, and leadership", "Create content that feels elevated—no guesswork", "Give your internal team tools they can use without stress".
- "The Story Champion" — "For those hunting for original voices. You want a point of view, not just pretty visuals." — butir: "Bring diverse voices and stories into your slate", "Deliver emotionally resonant films with cultural depth", "Build narratives that feel signature, thoughtful, and elevated".
- "We create work distinctly for your brands voice" [sic — tanpa apostrof pada "brands"].
- "BEYOND THE MAJORITY".
- "Meet the founder," / "Maren Ostle." — "She is a ceative leader whose work blends design, documentary, and editorial storytelling into a dis" [sic — "ceative", sisanya terpotong — tidak teramati].
- Teks tautan: "breaking rules on purpose" — ", an instinct that evolved into a signature style rooted in originality." — "Her award-winning background in cinematography, design, and art direction gives her an unusual level" [terpotong — sisanya tidak teramati].
- Foto di bawah heading: tampak depan rumah, pagar tanaman hijau, dan dua orang, sebagian dalam bingkai.
- Scroll halaman INFO naik-turun tidak menunjukkan animasi reveal yang jelas; heading dan teks sudah tampil. Durasi: tidak tercatat.

### Footer halaman INFO

- "LI", "IG", "W.", "© 2026 Static Bloom. All rights reserved.", "WORK", "INFO", "CONTACT US", "Privacy Policy,", "Terms of Services".

## §10. Footer (homepage)

- Footer homepage TIDAK teramati — tidak ada di build (lihat §12). Footer yang direplika hanya footer halaman INFO (§9).

## §11. Kontradiksi dan typo (dipertahankan verbatim)

- "ceative" (untuk "creative").
- "brands voice" tanpa apostrof.
- "Why Us ?" dengan spasi sebelum tanda tanya.
- "Terms of Services" (jamak).
- Wordmark terduplikasi ("Static Bloom" dua kali, "GRIT" dua kali) di markup.
- Beberapa paragraf body terpotong di tengah kalimat dalam rendering halaman; ujungnya tidak teramati, bukan dilengkapi.

## §12. Tidak teramati / hanya data halaman (TIDAK masuk build)

- Footer homepage: tidak terlihat setelah scroll penuh melewati panel OAKFRAME — tidak ada di build.
- Semua video homepage: dilaporkan "Unable to play media." — konten bergerak tidak teramati; di build diganti placeholder statis berlabel (lihat laporan-beda).
- Hover pada judul "BLOOMS" dan "View full project": percobaan pertama ditolak karena tertutup overlay; tidak ada perubahan hover yang terkonfirmasi.
- Ujung paragraf yang terpotong di halaman INFO (§9): disalin sampai titik potong saja.
- Duplikasi wordmark: efek statis di markup, tanpa gerakan teramati — di build dirender sebagai lapisan teks terduplikasi yang offset secara statis (lihat laporan-beda).
