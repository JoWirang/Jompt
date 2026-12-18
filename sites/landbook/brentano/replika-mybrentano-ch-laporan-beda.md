# Laporan Beda — Pebble Craft Group (gabungan No. 778)

Perbandingan antara situs asli (laporan inspeksi batch 116) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Baris tipis: "Hallo. Wir sind Pebble Craft Group" (huruf gaya mesin ketik berjarak lebar, B distilasi) + "DE" dalam lingkaran + "Shop" / "Blog" / "Über uns" masing-masing dengan lingkaran panah + ikon tas belanja outline + lingkaran kaca pembesar | Dibangun apa adanya; ikon tas dan kaca pembesar digambar sebagai SVG inline (bukan aset eksternal) | Tidak |
| 2 | Homepage | Hover "Über uns" | Lingkaran panah terisi hitam dengan panah putih (fill swap tanpa gerak); "Shop" dan "Blog" tidak menunjukkan perubahan di screenshot | Hover pada tautan nav mengisi lingkaran panah menjadi hitam dengan panah putih — diterapkan ke ketiga tautan (perilaku yang sama dengan yang teramati pada "Über uns"); tanpa transisi (instant, sesuai CSS) | Tidak — §8A r1 BELUM |
| 3 | Homepage | Body | Sepenuhnya blank off-white pucat di semua load, tanpa scrollbar, tanpa konten, tanpa footer | Dibiarkan kosong seperti aslinya (hanya header) | Tidak — §11 |
| 4 | Homepage | Strip cookie | Strip hitam kecil di bawah: "Wir verwenden Cookies:Wir können diese zur Analyse unserer Besucherdaten platzieren, um unsere Website zu verbessern, personalisierte Inhalte anzuzeigen. Für weitere Informationen zu den von uns verwendeten Cookies findest du in den Datenschutzbestimmungen." + tombol "Akzeptieren" (tidak diklik) | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 5 | Homepage | Modal newsletter | Muncul pada load ke-2 di atas halaman abu-abu yang diredupkan: "Willst du immer auf dem neusten Stand sein?" / "Melde dich für unseren Newsletter an." / "Deine E-Mail-Adresse" (placeholder; tidak diisi); ditutup via X | TIDAK dibangun (pop-up §12); teks hanya di §12 spec | Tidak — §11 |
| 6 | Halaman kedua | Shop | Hanya filter yang terlihat ("Zielgruppe" / "Alle" / "Anwendungsbereich" / "Alle"); produk tidak pernah termuat, sisa halaman blank | TIDAK dibangun; didokumentasikan di §9 spec | Tidak — §11 |
| 7 | Homepage | Animasi §8A | r1 hover lingkaran BELUM, r2 modal newsletter BELUM, r3 scroll tanpa gerak BELUM, r4 loading Shop BELUM — durasi "tidak tercatat" | Statis, tanpa animasi (hover fill swap instan, tanpa transisi) | Tidak — §8A 0/4, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Body homepage — kosong di semua load; tidak ada konten yang bisa direplika. Build hanya berisi header, sesuai aslinya.
- Strip cookie — tidak dibangun (aturan keras); teksnya hanya dicatat di §12 spec.
- Modal newsletter — tidak dibangun (pop-up §12); teksnya hanya dicatat di §12 spec.
- Halaman Shop — hanya filter yang terlihat; produk tidak pernah load.
- Footer — tidak pernah terlihat selama observasi.
- Rotasi gambar intro tiap 2 detik (JS situs asli, `setInterval … 2e3`) — tidak terlihat di browser observasi karena body kosong, jadi TIDAK dibangun dan TIDAK masuk §8A; dicatat di §11 spec.
- §8A 0/4, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
