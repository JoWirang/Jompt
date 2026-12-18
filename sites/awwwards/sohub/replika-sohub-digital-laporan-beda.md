# Laporan Beda — Folio System Group (gabungan No. 702)

Perbandingan antara situs asli (laporan inspeksi batch 101, PENUH) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loading screen | Layar hitam dengan logo putih mirip planet sebelum homepage | Tidak dibangun sebagai overlay (transient); homepage dibangun langsung | Tidak — §8A r1 BELUM |
| 2 | Homepage | Robot hero | Robot hijau di tengah hero; tidak ada gerak yang tertangkap | Placeholder gambar berlabel "[GAMBAR — robot hijau]" | Tidak — §8A r2 BELUM |
| 3 | Homepage | Panel menu | Panel menu muncul seketika saat "MENU" diklik | "MENU" membuka view Studio (tautan "STUDIO" di footer juga); isi panel menu tidak tercatat di screenshot, jadi tidak dibangun | Tidak — §8A r3 BELUM |
| 4 | Homepage | Scroll reveal | Section muncul saat scroll tanpa fade yang tertangkap | Section dibangun statis (tanpa animasi) | Tidak — §8A r4 BELUM |
| 5 | /studio | Video "Play Reel" | Hanya satu frame statis yang terlihat | Placeholder video + label "Video placeholder — Play Reel (frame statis saat observasi)" + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hero | "Folio System Group" raksasa [terpotong], "Your story builds" / "our history.", "Scroll" | Dibangun apa adanya; "Folio System Group" raksasa ditampilkan terpotong | Tidak |
| 7 | Homepage | Work | "We are a diligent team, that's passionate about turning ideas into digital realities." + "2UP Lumen" [terpotong], "Rasp" [terpotong], "Thalia", "AURA Team", "QVR Innovations", "Profit Parlour" | Dibangun apa adanya; teks [terpotong] tidak dilengkapi | Tidak |
| 8 | Homepage | Services | Daftar layanan + deskripsi "Marketing Campaigns" dan "3D Visualization" + "✳ Our team will work closely with you, taking the time to understand your" [terpotong] | Dibangun apa adanya; teks [terpotong] tidak dilengkapi | Tidak |
| 9 | Homepage | CTA + footer | "Don't be shy" / "CHAT WITH Folio System Group" / "BOOK A MEETING" / "© Folio System Group Digital" / "Award-Winning Digital Agency" / "STUDIO" / "WORK" / "CONTACT" / "GO UP" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Gambar footer "URANIUM 238" | Teks "URANIUM 238" di dalam gambar footer | Teks placeholder berlabel "[GAMBAR footer — URANIUM 238]" + §11 (preseden 547) | Tidak |
| 11 | /studio | Halaman kedua | "studio" [terpotong] / "We thrive off of your satisfaction." / "Scroll" / "Team" / "We are a dynamic team, passionate about turning ideas into digital realities." / "Home /01" / "Studio /02" / "Play Reel" / "Unique thinkers, artists, makers, and doers." / "development by releasing never before seen experiences" [terpotong] | Dibangun sebagai view kedua di file yang sama (klik "MENU" atau "STUDIO"); teks [terpotong] tidak dilengkapi | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen (§8A baris 1, BELUM): transient — tidak dibangun sebagai overlay. Terminal: `.loader-wrapper` tanpa aturan transition/animation — keluarnya digerakkan JS, tanpa durasi CSS (tetap "tidak tercatat").
- Robot hero (§8A baris 2, BELUM): tidak ada gerak yang tertangkap — dibangun sebagai placeholder gambar berlabel. Kandidat terminal `.float-anim` 6s terikat ke gambar lain (footer/CTA), bukan robot — bukan fill.
- Panel menu (§8A baris 3, BELUM): muncul instant — isinya tidak tercatat di screenshot, jadi tidak dibangun; "MENU" membuka view Studio.
- Scroll reveal (§8A baris 4, BELUM): tanpa gerak yang tertangkap — section dibangun statis. Terminal-only `.h-word gradMove` 5s dan marquee 32s bukan reveal scroll (marquee 0× di homepage).
- Video "Play Reel" (§8A baris 5, BELUM): hanya satu frame statis — placeholder video + §11; 0 tag `<video>` di HTML homepage.
- "URANIUM 238": teks di dalam gambar footer — placeholder berlabel + §11 (preseden 547).
- Teks [terpotong] ("Folio System Group" raksasa, "2UP Lumen", "Rasp", "✳ Our team will work closely with you, taking the time to understand your", "studio", "development by releasing never before seen experiences") — tidak dilengkapi.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi).
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
