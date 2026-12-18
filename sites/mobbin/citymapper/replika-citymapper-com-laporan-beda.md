# Laporan Beda — ArcadeNine One (gabungan No. 696)

Perbandingan antara situs asli (laporan inspeksi batch 100) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header bar hijau | Tetap di atas saat halaman di-scroll (sticky) | Header dibangun tetap di atas (position: sticky) | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Hover "GO" | Tidak ada perubahan warna atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Switch City" | Tidak ada perubahan warna atau gerak terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Hero | "Making Cities Usable" / "Plan a journey on our web app" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Planner | Field "Start" / "End" / "Now" / "Arrive" / "Leave", tombol "GO", "London", "Switch City" — tidak diisi | Field kosong berlabel dibangun apa adanya | Tidak |
| 6 | Homepage | Unduh aplikasi | "Download Our App" / "One of the most loved apps on mobile" / "iPhone" / "Android" / "Apps of the Year" / "5 years in a row" / "Apple" / "Editors' Choice + Apps of the Year" / "Google" | Dibangun apa adanya | Tidak |
| 7 | Homepage | "Our Cities" | "Our Cities" / "All the major transit cities are" [terpotong] | Dibangun apa adanya, teks terpotong tidak dilengkapi | Tidak |
| 8 | Homepage | "How ArcadeNine One Works" | "How ArcadeNine One Works" / "Your city, your transit, your way" / "We make it easier to navigate your city, bringing" [terpotong] / "Discover nearby transit in one tap" / "Find a route that works for you" / "Get real-time transit updates" | Dibangun apa adanya, teks terpotong tidak dilengkapi | Tidak |
| 9 | Homepage | "Advertise with Us" | "Advertise with Us" / "Get your brand seen" [terpotong] / "Our network covers 400+ major cities" [terpotong] / "Tell me more" | Dibangun apa adanya, teks terpotong tidak dilengkapi | Tidak |
| 10 | Homepage | "News" | "News" / "ArcadeNine One now uses AI powers, "Best for you" helps you choose the right route" / "Hello UChicago! We've partnered with UChicago to make getting around campus and Chicago easier!" / "2025 – That's a wrap! Read on for official partnerships, award for quirkiest transport mode, wacky feedback and our employee" [terpotong] | Dibangun apa adanya, teks terpotong tidak dilengkapi | Tidak |
| 11 | Homepage | "Love ArcadeNine One?" | "Love ArcadeNine One?" / "Help us make cities usable!" / "Download ArcadeNine One for iOS" / "Download ArcadeNine One for Android" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | "ArcadeNine One" / "Our Cities" / "Meet Me" / "News" / "Love" / "Company" / "MaaS" / "Advertising" / "Press Kit" / "Contact Us" / "Jobs" / "Terms" / "Privacy" | Dibangun apa adanya; "Our Cities" membuka view kedua | Tidak |
| 13 | Homepage | Strip cookie | Strip kecil di bawah: teks "By clicking "Accept All"…" + "View our partners" / "Manage access" / "Accept All" | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 14 | /cities | Halaman kedua | "Our Cities" / "ArcadeNine One Everywhere" / "We're live in many cities all across the world, serving millions of commuters on their daily travels." / "With the majority of the US and Europe covered, we're fast expanding to cover all metro areas around the globe." / "search" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie kecil di bawah — tidak diklik dan tidak dibangun (banner cookie/privacy tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Teks yang terpotong di tepi screenshot — ditampilkan terpotong, JANGAN dilengkapi.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
