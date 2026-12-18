# Laporan Beda — Metrik Co (gabungan No. 760)

Perbandingan antara situs asli (laporan inspeksi batch 112, observasi PARTIAL) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Metrik Co" / "Agent" / "BTR" / "Landlord" / "Tenant" / "Our Products" / "Company" / "Help & Support" / "Login" / "Request a demo"; header putih, logo biru gelap, tombol biru | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "Simplifying deposits, providing choice" + "Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong]; headline besar biru gelap bergaya serif di kiri, ilustrasi besar di kanan (layar dashboard, kunci besar, centang dalam lingkaran, seseorang) | Dibangun apa adanya; "offering more choice to" [terpotong] tidak dilengkapi (ditulis "offering more choice to"); ilustrasi diganti placeholder [GAMBAR — ilustrasi dashboard, kunci besar, centang, dan orang] | Tidak |
| 3 | Homepage | Panel newsletter (§8A r1) | Panel biru gelap besar menutupi 3/5 bawah viewport setelah reload; "Take it to your inbox." + form "First name *" / "Last name" / "Email *" + "No Deposit" / "Tenant Guarantor" / "Deposit Boost" / "Tenant Shield" + "Submit" | TIDAK dibangun — teksnya hanya di §12 | Tidak — panel tidak dibangun; §8A r1 BELUM, durasi tidak tercatat |
| 4 | Homepage | Chat bubble | Bubble kecil di kanan bawah: "Hi. Need any help?" | TIDAK dibangun — teksnya hanya di §12 | Tidak — chat widget tidak dibangun |
| 5 | Homepage | Hover | Tidak ada hover yang diuji (panel muncul sebelum pengujian) | Tidak ada efek hover yang dibangun | Tidak — hover tertunda (§11) |
| 6 | Halaman kedua | — | Tidak dikunjungi (observasi berhenti saat panel menutupi konten) | Tidak dibangun sebagai view | Tidak — halaman kedua tertunda (§11) |
| 7 | Homepage | Konten di bawah hero | Tidak teramati — tertutup panel | Tidak dibangun | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Panel newsletter (§8A baris 1, BELUM): panel muncul menutupi 3/5 bawah halaman setelah reload — teksnya hanya dicatat di §12, tidak dibangun. Panel BUKAN komponen `.flatfairFormPopup` milik situs (panel disuntik HubSpot runtime, tidak ada di HTML homepage) — komponen situs itu kotak putih terpusat 600px, tanpa transisi/animasi. Tidak ada durasi kemunculan panel yang terukur; nilai .07 detik milik dropdown nav tidak dipetakan ke panel ini.
- Chat bubble "Hi. Need any help?" (§12): chat widget tidak dibangun, teksnya hanya dicatat.
- Hover dan halaman kedua tertunda — observasi berhenti sebelum keduanya sempat diuji/dikunjungi.
- Teks [terpotong] ("Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong]) — tidak dilengkapi di build maupun di dokumen.
- Konten di bawah hero tidak teramati karena tertutup panel — tidak dibangun.
- Tidak ada banner cookie atau dialog cookie yang terlihat di situs ini — panel ini BUKAN grup cookie.
- Tidak ada stand-in di situs ini — baris §8A BELUM dan build tidak memakai durasi pengganti.
