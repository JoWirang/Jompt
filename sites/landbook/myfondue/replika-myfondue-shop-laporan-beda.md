# Laporan Beda — Solstice Roasters Craft (gabungan No. 755)

Perbandingan antara situs asli (laporan inspeksi batch 111, PARTIAL cookie #25) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Foto krem pucat panci fondue dari atas, tangan di tepi, gambar garis hitam cangkir/garpu/roti, teks tulisan tangan gelap di kanan: "wer het s" / "Brot verlorä?" | Dibangun apa adanya sebagai hero statis; foto diganti placeholder berlabel "[GAMBAR — panci fondue dari atas]" | Tidak |
| 2 | Homepage | Hero slider | Slider RoyalSlider (nilai terminal: fade 600 ms tiap 4000 ms, autoPlay) — tapi di observasi hero tetap foto diam di setiap frame | Hero STATIS, tanpa autoplay slider — sesuai yang teramati, bukan nilai terminal | Tidak — §8A BELUM, "tidak tercatat"; nilai terminal terminal-only |
| 3 | Homepage | Section bawah | "EINLADEN. ZURÜCKLEHNEN UND GENIESSEN" — "Lass dir dein Fondue nach Hause liefern" — "Wir sorgen für die frische Produktion und Lieferung innert 3-4 Arbeitstagen. Alle Zutaten werden zu Deinem Wunschdatum in einer Kühlbox geliefert." — "Einladen, zurücklehnen und geniessen" — "Und natürlich unter dem Hashtag" — "#myfondue" — "auf deinen Social Media Profilen teilen." — "FONDUEPARTY" — "MISCHEN" — "LIEFERN" — "GENIESSEN" — "Mische dein eigenes Fondue" — "Wir mischen fixfertige Fonduemischungen. Wähle aus über 45 hochwertigen, regionalen und exklusiven Zutaten und gestalte dein individuelles Fondue." — "LOS GEHT'S" | Dibangun apa adanya dari glimpse load pertama; foto section diganti placeholder berlabel | Tidak |
| 4 | Homepage | Strip footer | "+41 55 412 68 83" — "hello@solsticeroasterscraft.example" — "MILCH MANUFAKTUR EINSIEDELN" — stempel lingkaran hitam — ujung kanan link footer sebagian tertutup kartu cookie | Dibangun apa adanya; tiga ujung link footer yang sebagian tertutup kartu cookie TIDAK dibangun (teks tidak lengkap, tertutup dialog) | Tidak — dicatat di §12 spec |
| 5 | Homepage | Kartu cookie | "Lust auf Cookies?" / "Wir nutzen Cookies für den Betrieb unserer Webseite und die Analyse von Besucherdaten." / "Alle akzeptieren" / "Alle ablehnen" / "Einstellungen verwalten" / "Datenschutzerklärung" | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 6 | Homepage | Hover | Tidak dites (observasi berhenti di dialog cookie) | Tanpa perubahan saat hover | Tidak — tertunda, menunggu keputusan Jo |
| 7 | Homepage | Bagian di bawah section EINLADEN / MISCHEN / LIEFERN / GENIESSEN | Tidak teramati (halaman tidak bisa di-scroll setelah load ke-2) | Tidak dibangun | Tidak — tertunda, menunggu keputusan Jo |
| 8 | Halaman kedua | — | Tidak dibuka (observasi berhenti di dialog cookie) | Tidak ada view kedua | Tidak — tertunda, menunggu keputusan Jo |

## Yang tidak bisa direplika (dan kenapa)

- Kartu cookie — tidak diklik dan tidak dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Hover dan halaman kedua — tidak teramati karena observasi berhenti di dialog cookie (PARTIAL, grup cookie #25); tertunda menunggu keputusan Jo.
- Bagian homepage di bawah section EINLADEN / MISCHEN / LIEFERN / GENIESSEN — tidak teramati; tidak dibangun.
- Ujung kanan link footer ("…enschutz", "…ressum", "…kie Einstellungen") — sebagian tertutup kartu cookie, teks tidak lengkap; tidak dibangun.
- §8A 0/2, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
