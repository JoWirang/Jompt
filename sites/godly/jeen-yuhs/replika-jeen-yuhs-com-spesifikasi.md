# Spesifikasi Replika 1:1 — Beacon Learning East — https://beaconlearningeast.example

Gabungan No. 341 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× bila memungkinkan, satu halaman kedua dibuka (Terms & Conditions). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Beacon Learning East
- URL: https://beaconlearningeast.example
- Jenis: situs entertainment (pengalaman satu layar penuh), satu homepage + halaman kedua Terms & Conditions.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar hitam memenuhi seluruh viewport pada setiap screenshot.
- Tidak ada teks, gambar, atau warna lain yang terlihat untuk dideskripsikan, dan tidak ada font yang terlihat.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada menu navigasi yang terlihat di layar.
- Struktur halaman mencantumkan header dengan elemen-elemen berikut (hanya ada di struktur halaman, tidak terlihat di layar — §12): field "ENTER EMAIL", tombol ">", tautan "TERMS & CONDITIONS" dan "PRIVACY POLICY", dan "Toggle audio".
- Tidak ada yang dipakai kecuali mengklik "TERMS & CONDITIONS".

## 4. Hero

- Tidak ada hero yang terlihat; halaman seluruhnya hitam di setiap screenshot.
- Saat load pertama muncul layar loading: "LOADING" dengan persentase yang naik dari "LOADING 0%" ke "LOADING 17%" lalu berhenti; setelah 20 detik tambahan masih di 17%.
- Browser juga melaporkan "5 videos" dengan catatan "unable to play media".
- Setelah reload layar loading hilang dan halaman seluruhnya hitam.

## 5. Isi homepage

- Area main dalam struktur halaman hanya berisi satu karakter "1" (hanya ada di struktur halaman, tidak terlihat di layar — §12).
- Tidak ada teks, harga, angka, atau teks footer lain yang terlihat atau ada.
- Tidak ada gambar yang terlihat; tidak ada heading yang terlihat.

## 6. Footer

- Footer ada dalam struktur halaman; tidak ada teks footer yang terlihat atau ada di layar.

## 7. Halaman kedua — Terms & Conditions (https://beaconlearningeast.example)

- Layar hitam yang sama seperti homepage, item header/footer yang sama ("ENTER EMAIL", ">", "TERMS & CONDITIONS", "PRIVACY POLICY", "Toggle audio"), dan area main kosong.
- Tidak ada teks terms yang terlihat atau ada.

## 8. Animasi

- Layar loading "LOADING" dengan persentase naik dari 0% ke 17% lalu macet di 17% (masih 17% setelah 20 detik tambahan). Ini indikator loading, bukan animasi; durasi tidak tercatat.
- Setelah reload, tidak ada fade, slide, gerakan, atau animasi lain yang teramati; tidak ada perubahan terlihat saat scroll ke bawah dan kembali ke atas.
- Layar hitam / gagal putar video adalah kegagalan loading di lingkungan ini, bukan blokir bot; situs tidak di-retry berulang.
- Nilai durasi dari inspeksi terminal (reveal .7s/.75s, slide 1s) ada di section INSPEKSI TERMINAL pada prompt.md — nilai itu tidak pernah terlihat di browser, jadi tidak dipetakan ke baris §8A mana pun.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Loading percentage "LOADING 0%" to "LOADING 17%", then stuck | Load, full screen | BELUM TERAMATI (loading indicator, not an animation; percentage stuck at 17%) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: load pertama — layar loading "LOADING 0%" naik ke "LOADING 17%" lalu macet — layar hitam. Reload — layar loading hilang, halaman seluruhnya hitam. Klik "TERMS & CONDITIONS" — halaman /terms/ dengan layar hitam yang sama dan area main kosong.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Yang terlihat di layar hanyalah layar hitam dan, pada load pertama, layar loading "LOADING 0%" sampai "LOADING 17%" yang macet. Tidak ada konten lain yang terlihat untuk direplika.
- Lima video dilaporkan "unable to play media" — video tidak pernah terlihat atau terdengar; tidak ada pengalaman video yang direplika.
- Kecepatan naiknya persentase loader tidak terukur (hanya perubahan 0% ke 17% yang terlihat, dalam interval yang tidak terukur); build mensimulasikan hitungan 0% ke 17% lalu berhenti, tanpa mengklaim durasi.
- Teks struktur halaman ("Home.", "ENTER EMAIL", ">", "TERMS & CONDITIONS", "PRIVACY POLICY", "Toggle audio", konten main "1") hanya ada di struktur halaman dan tidak direplika sebagai teks terlihat di build.
- Tidak ada elemen audio di build, meski struktur halaman mencantumkan "Toggle audio".

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks verbatim yang ada di struktur halaman (tidak terlihat di layar): "Home." ; "ENTER EMAIL" (kotak teks email, dibiarkan kosong — tidak ada form yang diisi) ; ">" (tombol submit) ; "TERMS & CONDITIONS" ; "PRIVACY POLICY" ; "Toggle audio" ; konten main "1".
- Browser melaporkan "5 videos" dengan catatan "unable to play media"; HTML mentah dari inspeksi terminal TIDAK mengandung tag `<video>` atau `<img>` sama sekali (0) — media dimuat lewat JS.
- Angka "22%" dan "100%" muncul di HTML mentah (inspeksi terminal), tetapi tidak pernah terlihat di layar — tidak direplika di build.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
