# Laporan Beda — Beacon Labs 391 (beaconlabs391.example)

- **URL:** https://beaconlabs391.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** replika-puresunfarms-com-spesifikasi.md + prompt-replika-puresunfarms-com-final.md + index.html

## Tabel beda

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Age gate | Seluruh situs | TIDAK ADA konten homepage yang teramati — kedua load hanya menampilkan age gate (gate TIDAK dibuka) | Replika ADALAH age gate-nya saja; TIDAK ADA halaman kedua | Tidak ada — isi di balik gate BELUM TERAMATI, jangan dikarang | — |
| 2 | Age gate | Tombol lokasi | Tombol "US" disorot kuning pucat (tampak terpilih/dis orot di screenshot) | Tombol "US" ditampilkan dengan sorotan kuning pucat | Tidak ada — status terpilih tidak terkonfirmasi | — |
| 3 | Age gate | Checkbox | Kedua checkbox terlihat tercentang di tampilan browser | Kedua checkbox ditampilkan tercentang | Tidak ada — status tercentang tidak terkonfirmasi | — |
| 4 | Age gate | reCAPTCHA | Iframe berlabel "reCAPTCHA" terdaftar [unavailable] di tampilan aksesibilitas, tidak terlihat sebagai widget di screenshot | Tidak ditampilkan sebagai widget; dicatat di catatan bawah build | Tidak ada — widget tidak terlihat di screenshot | — |
| 5 | Age gate | Warna / font | Warna dan font asli (tidak ada kode hex / nama font yang dipublikasikan) | Warna memakai nama warna CSS deskriptif (darkgreen, palegoldenrod); font memakai keluarga generik sans-serif | Tidak ada — hex / nama font tidak dipublikasikan | — |

## Yang sudah sama

- Layout gate fullscreen hijau gelap, 2 kolom sama besar, teks kuning pucat/krem, garis tipis pucat membelah tengah vertikal dan bawah horizontal.
- Header: "Beacon Labs 391" (kiri atas) + "PLEASE VERIFY YOUR AGE" (kanan atas).
- Kolom kiri: "STEP ONE" / "Confirm your Location" / "Canada" / grid tombol "AB", "BC", "MB", "NB", "NL", "NT", "NS", "NU", "ON", "PE", "QC" (greyed/dimmed, ikon info kecil), "SK", "YT" / "United States" / tombol "US" / "International" / tombol "INT" / checkbox: "You consent to our use of location services to display content relevant to you. You may adjust your location manually at any time in the future."
- Kolom kanan: "STEP TWO" / "Are you over 21 years of age?" / tombol "NO" dan "YES" (persegi besar ber-outline) / checkbox: "By entering beaconlabs391.example you confirm you're of the legal age in your current location, and accept our Privacy Policy and Terms of Use."
- Bar bawah tengah: "PROCEED" dengan panah kanan "→".
- Tombol-tombol TIDAK mengarah ke mana pun di build (tidak ada homepage yang teramati di balik gate).

## Yang BELUM TERAMATI

- SELURUH isi situs di balik age gate — gate tidak dibuka.
- Apakah tombol "US" memang terpilih secara default atau hanya disorot — tidak terkonfirmasi.
- Apakah checkbox benar-benar tercentang atau hanya tampil tercentang — tidak terkonfirmasi.
- Widget reCAPTCHA — tidak terlihat sebagai widget di screenshot.
- TIDAK ADA animasi yang teramati di gate — seluruh §8A BELUM TERAMATI (0 terverifikasi).
- Durasi / easing semua animasi — tidak tercatat.
- Perilaku tablet / mobile — not verified.
