# Laporan Beda — Ridgeline Group (gabungan No. 1014)

Perbandingan antara situs asli (laporan inspeksi batch 163) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "Menu" | Tombol berubah dari putih menjadi biru gelap | Hover mengubah warna tombol menjadi biru gelap secara instan (tanpa transisi) | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover tombol kalender / rendez-vous | Tombol berubah menjadi biru gelap dengan ikon putih | Hover mengubah warna tombol menjadi biru gelap secara instan | Tidak — §8A r2 BELUM |
| 3 | Homepage | Klik "Menu" | Panel menu biru pucat di kanan muncul di screenshot berikutnya, tanpa slide/fade tertangkap | Klik "Menu" membuka panel menu kanan secara instan (tanpa slide/fade); berisi "Services", "Parodontie", "Implantologie", "Chirurgie", "Dentisterie esthétique", "Dentisterie générale", "Guides", "Portraits de nos experts", "À propos", "Équipe", "Carrière", "Nous joindre" | Tidak — §8A r3 BELUM |
| 4 | Homepage | Scroll reveal layanan dan panduan | Section muncul seiring scroll | Section dibangun terlihat statis, tanpa animasi reveal | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hero | "Ridgeline Group" / "Centre dentaire" / "+ Implantologie" / "Soins dentaires pour tous" / "+ de soins" / "+ de précisions" / "+ de sourires" | Dibangun apa adanya; foto diganti placeholder foto (tanpa aset eksternal) | Tidak |
| 6 | Homepage | Intro / tentang | "… technologie de pointe. Chaque visite assure un service précis et attentif, conçu pour améliorer la santé et l'esthétique de votre sourire." [awal terpotong] / "Prendre rendez-vous →" / "+ À propos" / "Une approche personnalisée où la précision technique rencontre le bien-être et la santé dentaire de chaque patient" / "Chaque visite associe expertise médicale et attention bienveillante, pour sublimer la santé et l'esthétique de votre sourire." / "En savoir plus →" | Dibangun apa adanya, teks ditampilkan terpotong | Tidak |
| 7 | Homepage | Layanan | "+ Services" / "Des soins d'exception pour chaque sourire" / "Nous proposons une gamme complète de services dentair…" [terpotong oleh panel cookie] / "Voir tout" / "Parodontie" / "Implantologie" / "Dentisterie générale" | Dibangun apa adanya, teks ditampilkan terpotong, JANGAN dilengkapi | Tidak |
| 8 | Homepage | Panduan | "+ Guides" / "Nos conseils pratiques" / "Voir tout →" / "Blanchiment dentaire à domicile" / "Les greffes gingivales" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Footer | Kolom Services / Guides / À propos / Clinique / Contact / Rendez-vous / Infolettre + "201-1000 chemin des Érables, Val-Ménard, (Qc) G0A 0A0 Canada," / "hello@ridgelinegroup.example" / "Tél. 000 000-0000" / "Téléc. 000 000-0001" / "Facebook" / "Instagram" / "Prendre rendez-vous" / "S'inscrire →" / "Politique de confidentialité" [sebagian tertutup panel cookie] | Dibangun apa adanya | Tidak |
| 10 | /services/parodontie/ | Halaman kedua | "Parodontie" / "Des soins spécialisés pour la santé de vos gencives" / paragraf pendekatan edukatif dan kolaboratif [kata-kata akhir sebagian tertutup panel cookie] | Dibangun sebagai view kedua di file yang sama (klik "Parodontie" di menu atau footer) | Tidak |
| 11 | Homepage | Panel cookie | Panel putih kanan bawah: "+ Nous respectons votre vie privée" + teks cookie + tombol "Accepter", "Refuser", "En savoir plus" | TIDAK dibangun (aturan keras: banner cookie tidak pernah direplika); teksnya hanya dicatat di §12 spec/prompt | Tidak — panel sudut, BUKAN grup cookie |

## Yang tidak bisa direplika (dan kenapa)

- Tidak ada gerak yang terverifikasi di situs ini (§8A 0/4, semua BELUM) — build tidak memakai animasi berdurasi apa pun; hover dan panel menu memakai perubahan instan.
- Nilai terminal-only (descriptor fade-in 2 detik + slide-up 1 detik, delay 0,6/0,7/0,8 detik; transisi Vue generik 1,3 detik; hover tombol 0,3 detik) TIDAK dipakai mengisi §8A — elemen persisnya tidak terkonfirmasi dari CSS saja dan observasi tidak menangkap geraknya; nilai-nilai itu hanya didokumentasikan di section INSPEKSI TERMINAL pada prompt final.
- Foto close-up orang tersenyum dan klinik diganti placeholder foto (tanpa aset eksternal) — build mandiri satu file.
- Headline hero "Soins dentaires pour tous" hanya jelas di capture hover load 2 — tetap dibangun sebagai headline hero (§11).
- Panel cookie: panel sudut kanan bawah, tidak menutupi halaman — BUKAN grup cookie; tidak dibangun, teksnya hanya di §12.
