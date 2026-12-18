# Laporan Beda — Driftless 20 (gabungan No. 630)

Perbandingan antara situs asli (laporan inspeksi batch 86) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Panel pinned ganti tab | Panel "Handled every day" di-pin, tab berganti "Ten specialists" → "Nothing goes out without you" → "One brief every morning" saat scroll | Panel sticky; tab berganti mengikuti scroll dengan transisi terukur (max-height .45s / opacity .35s / margin .45s; button dan p opacity .3s) | Tidak — §8A Terverifikasi, nilai terukur |
| 2 | Homepage | Heading "One team" berubah | Heading berubah ads → reviews → reports saat scroll | Heading berubah mengikuti scroll (tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat"; bukan stand-in |
| 3 | Homepage | "guessing." tercoret | Kata "guessing." tercoret saat section di-scroll | Coretan muncul saat section masuk viewport, garis coret transform .55s delay .25s; warna .5s delay .5s (nilai terukur) | Tidak — §8A Terverifikasi, nilai terukur |
| 4 | Homepage | Hover "Start free" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Hover "Watch the tour" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 6 | Homepage | Gap antar section | Gap kosong besar sebelum konten berikut tampil | Gap besar antar section dibangun sebagai jarak kosong | Tidak — §8A BELUM (bukan gerak) |
| 7 | Homepage | Hero | H1 "Driftless 20 your new marketing team.", "Ten specialists run your ads, Google listing, posts and reviews every day, and ask you before they spend or post. From $149 a month." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Panel tur produk | "Driftless 20 · Larkspur Bakehouse", "Good morning, Dana. Visits are up 12%, and ads brought 18 sales.", "Visits 9,164", "Sales from ads 18", "Cost per sale $23.05", "Sales ↑ 18", "Visits ↑ 12%", "CPA ↓ 5%", brief "Waiting for your OK", "Approve", "Skip" | Dibangun apa adanya; panel statis | Tidak |
| 9 | Homepage | Email + "Why owners" | "From Driftless 20", "To You", "Subject Your marketing, handled", "…day with your team", "Tour · 0:30", "Customers find you", "Why owners hand marketing to Driftless 20", "…and guessing." | Dibangun apa adanya; "…day with your team" tampil terpotong seperti teramati | Tidak |
| 10 | Homepage | Pricing | Starter $149, Growth $399, Agency $999 (10 klien); "Start with 14 days free, no card" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Angka demo | "Visits 9,164", "Sales from ads 18", "Cost per sale $23.05", "Visits ↑ 12%", "CPA ↓ 5%" + "Sample figures shown are from a demonstration account." | Dibangun apa adanya; catatan akun demo di footer | Tidak — akun demo (§11) |
| 12 | Homepage | FAQ + akhir | "What owners ask first.", "Still deciding? Start free and read your first brief tomorrow morning.", 6 pertanyaan FAQ, "Driftless 20 your team tomorrow morning.", "Connect your accounts today. Your first brief arrives at 7:00 AM." | Dibangun apa adanya; teks yang tertutup cookie card tampil terpotong ("What owners / ask first.", "…eciding? Start free and read your first …omorrow morning.", "Driftless 20 your te… / …eam tomorrow / …orning.") | Tidak — terpotong seperti teramati (§12) |
| 13 | Homepage | Footer | "© 2026 Tallgrass Labs. All rights reserved. Sample figures shown are from a demonstration account.", "Powered by Tallgrass Media", link footer | Dibangun apa adanya | Tidak |
| 14 | /agencies | Halaman kedua | "Driftless 20 your agency's new team.", "$999 a month for ten clients", tombol "Start free" dan "Watch the tour", panel "Clients 5", "Today 1" | View kedua; toggle "For agencies" membukanya, "For business" kembali | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Panel pinned ganti tab (§8A baris 1, Terverifikasi): nilai terukur dipakai langsung — tab max-height .45s / opacity .35s / margin .45s; button dan p opacity .3s — bukan stand-in.
- "guessing." tercoret (§8A baris 3, Terverifikasi): nilai terukur dipakai langsung — garis coret transform .55s delay .25s; warna .5s delay .5s — bukan stand-in.
- Heading "One team" berubah (§8A baris 2, Terverifikasi, "tidak tercatat"): pergantian teks digerakkan JS tanpa durasi CSS — build mengganti teks saat scroll tanpa durasi yang dikarang; bukan stand-in.
- Hover "Start free" dan "Watch the tour" (§8A baris 4–5, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Gap antar section (§8A baris 6, BELUM): bukan gerak — build hanya memberi jarak kosong.
- Cookie card kecil TIDAK dibangun (§12); teks yang tertutupnya tampil terpotong seperti teramati.
- Pemetaan isi per tab panel "Handled every day" tidak tercatat di observasi — daftar tugas tim ditampilkan penuh di bawah ketiga tab; yang berganti saat scroll adalah tab aktifnya.
- Kartu "A few more things you'll like." + section "Tell it your goal" terlewat saat scroll — tidak dibangun (§12).
- Angka-angka tur produk adalah angka akun demonstrasi — dicatat di footer seperti aslinya.
- Link footer "How it works" dan "The team" adalah anchor same-page (#how / #team), bukan halaman kedua.
