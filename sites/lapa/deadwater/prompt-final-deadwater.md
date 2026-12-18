# PROMPT FINAL — Halcyon Co 94 (#702, Lapa, batch 141)

Replika 1:1 situs Halcyon Co 94 (https://halcyonco94.example) — homepage berbahasa Prancis + 5 sub-halaman (semuanya 404 hitam identik). Tulis SEMUA copy dari spesifikasi `spesifikasi-deadwater.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header pil terang sticky: logo "Halcyon Co 94"; tautan "Vision" dan "Contact"; tombol menu bundar (hamburger, tidak dibuka).
- Banner bahasa kanan bawah: "This page is also available in English." + tombol "Switch to English" + "✕" (tidak diklik).
- Hero: H1 "Halcyon Co 94" (display sangat besar); H2 "Design et développement d'objets numériques sur-mesure"; label "DEPUIS 2012"; "Halcyon Co 94 - LE STUDIO"; tautan "Voir le projet"; showcase media sebagai panel berlabel (proyek "Excurio" — "Expéditions Immersives" / "Expérience immersive, design de site web & identité visuelle"; panel catatan: setelah reload tampil "Atout Capital").
- Le studio: H2 "Le studio"; copy ringkasan (studio didirikan 2012 oleh developer dan desainer; studio berukuran manusia, objek digital sur-mesure); angka "0 ans d'expérience", "20 + projets réalisés", "10 + clients accompagnés" + panel catatan (counter tertangkap mid-animation; nilai akhir tidak terverifikasi).
- Réalisations: H2 "Réalisations", label "NOS PROJETS", tautan "Voir tous les projets"; 6 proyek sesuai spesifikasi, masing-masing tautan "Voir le projet".
- Services: H2 "Services", tautan "Découvrir nos services"; 3 kartu Design / Développement / Digital sesuai spesifikasi (termasuk item masing-masing).
- Distinctions: H2 "Distinctions"; copy "Nous faisons les choses bien, et ça se remarque."; tautan "Voir nos distinctions"; penghargaan "Awwwards", "FWA", "The Webby Awards", "CSS Design Awards", "Behance"; jumlah "5 Site of Day", "12 Honorable Mention", "FWA of the Day" 0, "Awwwards - Developer Awards" 0 + panel catatan (tertangkap mid-animation).
- À propos: H2 "À propos"; copy ringkasan; "Yannick Pignot" — "Co-fondateur / Designer"; "Benjamin Coudrin" — "Co-fondateur / Développeur"; tautan "Découvrir notre vision".
- Contact CTA: label "NOUS CONTACTER", headline "Un projet en tête ?", email "hello@halcyonco94.example", tombol "Nous contacter".
- Footer (dari page text): "LinkedIn — Halcyon Co 94", "Halcyon Co 94 ©2026 - Paris" + panel catatan (tidak terverifikasi visual).

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA 404 hitam identik. H1 "404"; copy "Aucune page n'est disponible à cette adresse."; tautan "Retour à la page d'accueil". TANPA header/nav/footer/gambar/video/harga.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 21 <video> di HTML mentah TIDAK dibangun sebagai video.
- JANGAN membangun H1 di luar yang teramati; H1 404 adalah "404".
- JANGAN mengarang nilai akhir counter — tampilkan apa adanya + panel catatan.
- JANGAN mengarang testimoni.
- H1 di HTML mentah (sr-only, judul lengkap) BERBEDA dari H1 visual browser; build mengikuti browser.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (huruf naik) | tidak tercatat (tidak ada @halcyonco94 di CSS; animasi via JS, durasi tidak terukur) | tidak tercatat | BELUM terverifikasi |
| 2 | Hero showcase (video/showreel) | 21 <video> di HTML mentah (loop, muted, playsInline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 3 | Loader/spinner | 0 elemen loader/spinner di HTML mentah; tidak ada loader terlihat di browser | tidak tercatat | terverifikasi |
| 4 | Header (sticky pill) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Reveal saat scroll (fade/slide) | tidak tercatat (tidak ada @halcyonco94 di CSS) | tidak tercatat | BELUM terverifikasi |
| 6 | Counter (Le studio, Distinctions) | tidak tercatat (nilai akhir tidak terverifikasi; tertangkap mid-animation) | tidak tercatat | BELUM terverifikasi |
| 7 | Tombol/hover | transition-duration .3s (3× di CSS); .15s; .5s; .6s | ease (12× di CSS); ease-out (7×) | terverifikasi |
| 8 | Banner bahasa / cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | 404 statis (terverifikasi observasi) | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco94.example — dicek terminal 28 Nov 2026, homepage 57.180 byte, CSS 1 file (Astro, 33.035 karakter).
- Font: --font-humane (display), --font-sans, --font-mono; file woff2 di /_astro/fonts/ (nama font tidak tercantum di nama file).
- Warna token: #F6F6F6, #cfcfcf, #616161, #323232, #9e9e9e, #d2d2d2, #E0E0E0.
- Durasi & easing: TIDAK ada @halcyonco94 dan TIDAK ada animation shorthand di CSS; transition-duration .3s (3×), .15s, .5s, .6s; easing ease (12×), ease-out (7×), ease-in-out (4×), cubic-bezier(.4,0,.2,1), cubic-bezier(.165,.84,.44,1), cubic-bezier(.77,0,.175,1).
- Breakpoint: width>=64rem, 40rem, 48rem, 80rem, 96rem. Radius: tidak ada border-radius di CSS. Ukuran teks tersering: 2rem, 8rem, 6.75rem, 5rem, 2.875rem. prefers-reduced-motion: 1 aturan.
- H1 di HTML mentah: sr-only "Halcyon Co 94 - Studio de design et développement web sur-mesure" — BERBEDA dari H1 visual browser "Halcyon Co 94"; build mengikuti browser.
- 21 elemen <video> di HTML mentah (loop, muted, playsInline; showreel dengan poster) TIDAK terlihat sebagai player di browser; TIDAK dibangun sebagai video.
- 0 elemen loader/spinner di HTML mentah.
- Meta description: "Studio de design et développement web depuis 2012. Nous concevons des expériences numériques sur-mesure, exigeantes et durables."
- Folder /tmp/deadwater-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
