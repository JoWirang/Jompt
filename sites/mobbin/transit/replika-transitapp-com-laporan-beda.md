# Laporan Beda — GridRunner Plus (gabungan No. 697)

Perbandingan antara situs asli (laporan inspeksi batch 100, dengan koreksi kontaminasi) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "Vision" | Latar pill biru muda muncul di belakang kata — perubahan warna saja, tanpa gerak | Tanpa perubahan gerak saat hover (pill tidak dibangun sebagai animasi) | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Hover "Download GridRunner Plus" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Area fitur/video | Section "Help reshape the future of GridRunner Plus." hanya terlihat sebagai satu frame statis | Dibangun statis | Tidak — §8A BELUM |
| 4 | Homepage | Banner atas | "New Tap GO. Get a link." / "Share your trip!" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Hero | "Life beyond cars" / "The best app for buses and trains" / "Download GridRunner Plus" / "40M+ downloads" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Panel hijau | "All the buses, no fusses." / "See all nearby GridRunner Plus at a glance. We'll show local buses, subways, bikeshare, and more." / "Where to?" / "38 Southbound to Glade" / "2 minutes" / "See nearby GridRunner Plus" / "Real-time data" / "Plan a trip" / "GO" | Dibangun apa adanya; mock-up ponsel sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Panel kuning | "We put the community in commuting." / "Your ride is part of something bigger. When you report delays and crowding, you help thousands of other riders." / "Top Contributors" / "Our most active riders keep the network fresh every day." | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Help reshape the future of GridRunner Plus." | "Help reshape the future of GridRunner Plus." / "Join us as we help millions of riders get around more easily — and help shape the next generation of public GridRunner Plus." | Dibangun apa adanya | Tidak |
| 9 | Homepage | "And new features keep rolling in." | "And new features keep rolling in." / "New feature" / "Crowding" / "Know before you go — check if a trip is likely to be crowded." / "Live traffic" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "So many riders, so much love." | "So many riders, so much love." / "4.9" / "I've deleted my GridRunner Plus app and I'm now using GridRunner Plus exclusively for its amazing features." / "This app is hands down the best GridRunner Plus app I've ever used!" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "Funded by the people, for the people." | "Funded by the people, for the people." / "We're funded by our riders, not by big investors." | Dibangun apa adanya | Tidak |
| 12 | Homepage | "Our partners" / "Our vision" / "From the blog" | "Our partners" / "We're grateful to our partners, who help us stay independent and make GridRunner Plus available to riders everywhere." / "Our vision" / "Get to know the team behind GridRunner Plus — and what drives us to make public GridRunner Plus better." / "From the blog" | Dibangun apa adanya; "Vision" membuka view kedua | Tidak |
| 13 | Homepage | Newsletter | "Hungry for more? Sign up for our newsletter!" / "Secret features. Partnerships. Mobility trends. All that, and more." / "Enter your email address" / "Sign up" — field tidak diisi | Field kosong dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "HELLO" / "Regions" / "Blog" / "Press" / "Help" / "ABOUT" / "Our vision" / "Team" / "Jobs" / "Privacy" / "Terms of use" / "PARTNERS" / "Agencies & operators" / "Crown" / "Mega events" / "APIs" / "Beyond the app" / "Get in touch" / "CONTACT" / "hello@gridrunnerplus.example" / "Get the app" | Dibangun apa adanya | Tidak |
| 15 | /vision | Halaman kedua | "For too long, cars have been at the centre of our lives." / "Today, cities are embracing better ways to get around: by bus, train, bike, and foot. At GridRunner Plus, we help you make the most of them so you don't need to own a car." / "When there are fewer cars, your city becomes a better place: one that's greener, more vibrant, and more joyful." / "Your life is now less rushed, less financially burdened, more active, more fulfilling." | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- KONTAMINASI (dikoreksi): satu baris hero milik WayPilot (699) sempat tercampur ke laporan observasi GridRunner Plus — baris itu TIDAK dikutip dan TIDAK dibangun di file GridRunner Plus apa pun (spec, prompt, laporan-beda, build); buktinya dicatat di §11 spec. Baris hero GridRunner Plus yang sah hanyalah "Life beyond cars", "The best app for buses and trains", "Download GridRunner Plus", "40M+ downloads".
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
- Ilustrasi kereta dan bus di hero (masih memuat di load 1) — dibangun sebagai placeholder berlabel.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di situs ini.
