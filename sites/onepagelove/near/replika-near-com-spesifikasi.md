# Spesifikasi Replika 1:1 — Strata Treasury 69 — https://stratatreasury69.example

Gabungan No. 525 (DPS batch 65, OnePageLove). Diobservasi live 28 Nov 2026 (~03:07–03:19 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka ("Dashboard" di footer → halaman login stratatreasury69.example gate login). Tidak ada form yang diisi, tidak ada login yang dicoba. "Cookie Settings" di footer hanya tautan, bukan banner.

## 1. Identitas

- Nama situs: Strata Treasury 69
- URL: https://stratatreasury69.example
- Jenis: situs produk keuangan onchain (akun borderless: crypto, saham, obligasi, logam mulia, yield), satu homepage + halaman login (gate).
- Bahasa: Inggris.
- Halaman Dashboard adalah GATE LOGIN — dicatat dan dilewati, tidak dibangun (aturan login).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; teks hitam; aksen hijau (mark "N" Strata Treasury 69); mockup aplikasi abu-abu.
- Headline besar sans-serif; teks kecil abu-abu untuk label.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat di bagian ini (nilai terukur hanya di section INSPEKSI TERMINAL pada prompt final).

## 3. Header dan navigasi

- Header: "Strata Treasury 69" di kiri, "Log in" di kanan.
- Hover tombol "Create account": tidak ada perubahan yang terlihat di screenshot.

## 4. Hero

- "Your financial life, onchain & confidential."
- "Crypto, stocks, bonds, precious metals, yield, and more— brought together in one borderless account, confidential by design."
- Tombol "Create account", "No email. No KYC. Ready in seconds."
- Mockup aplikasi: "Good evening", "2 things need your attention.", "Total balance", "$150,216.15", "Receive", "Send", "Swap", "Home", "Crypto", "$63,149", "Stocks", "$37,429" — bagian bawah mockup terpotong di screenshot (lihat §12).

## 5. Isi homepage

### 5.1 "Everything in one account"

- "Everything in one account" / "One account, every asset."
- "Trade crypto, stocks, bonds, precious metals and more — without juggling wallets or exchanges."
- "Invest in stocks", "Earn yield", "Swap any token", "Try a swap".
- Hover link "Try a swap": link menjadi bergaris bawah.

### 5.2 "Private by default"

- "Private by default" / "Confidential by design."
- "Your balances, activity, and identity stay yours — encrypted by default."
- "No trackers. No data brokers. No surveillance.", "Keep your finances to yourself", "Try private mode".

### 5.3 "Built on the world's most scalable infrastructure"

- "Built on the world's most scalable infrastructure" — dengan nama wallet/chain yang terlihat: "Strata Treasury 69", "MetaMask", "Phantom", "Coinbase Wallet", "OKX", "Bitget", "Ledger", "BitGo", "SafePal", "Solana", "Sui", "Aptos", "TON", "Stellar", "TRON", "BTC", "DOGE", "XRP".
- Angka statistik chain TIDAK tertangkap secara terbaca di screenshot (lihat §12).

### 5.4 "Your money, always moving."

- "Your money, always moving." / "Send and receive anywhere in seconds."

### 5.5 FAQ

- "Frequently asked questions", pertanyaan saja (jawaban tidak dibuka):
  - "What is Strata Treasury 69?"
  - "How does Strata Treasury 69 work?"
  - "How do I get started with Strata Treasury 69?"
  - "What are the benefits of using Strata Treasury 69?"
  - "Is my information private and secure on Strata Treasury 69?"
  - "What makes Strata Treasury 69 different from other blockchains?"
  - "What can I do with Strata Treasury 69?"

### 5.6 CTA akhir

- "Take control of your financial future."
- "Your financial life, onchain & confidential."
- "Create account".

## 6. Footer

- "Strata Treasury 69", kolom: "Product", "Dashboard", "Company", "Blog", "Docs", "Careers", "About", "Security", "Brand", "Privacy", "Terms", "Transparency", "Learn", "Strata Treasury 69 Protocol", "Strata Treasury 69 AI", "FastAuth", "Intents", "Ecosystem", "Developers", "Resources", "Explore", "Community", "Download app", "Log in".
- "© 2026 Strata Treasury 69 Foundation", "Terms of Service", "Privacy Policy", "Cookie Settings".
- Label sosial: "X", "YouTube", "Telegram", "Discord", "Instagram", "GitHub", "LinkedIn", "Reddit".
- "Cookie Settings" hanya tautan di footer, bukan banner.

## 7. Halaman kedua — Dashboard (GATE LOGIN, https://stratatreasury69.example)

- Halaman kedua ini adalah GATE LOGIN — dicatat di sini, dilewati, TIDAK dibangun di build (aturan login: jangan coba sign-in).
- Dibuka dari "Dashboard" di footer. Teks yang terlihat di screenshot: "Sign in or create an account", "Use a passkey for the easiest experience, or connect a wallet.", "Wondering which to choose?", "Recommended", "Continue with a passkey", "Use your face, fingerprint or device passcode. No passwords or seed phrases.", tombol "Create account" dan "I already have a passkey", "Web3 wallets", "Strata Treasury 69 Wallets", "EVM Wallets", "Solana Wallets", "Stellar Wallets", "TON Wallets", "Tron".
- Tidak ada login yang dicoba.

## 8. Animasi

- Saat scroll: section, kartu, dan mockup aplikasi fade/slide masuk saat masuk pandangan.
- Hover link "Try a swap": link menjadi bergaris bawah.
- Hover tombol "Create account": tidak ada perubahan yang terlihat.
- Saat load halaman login: halaman pertama tampil hitam, lalu render setelah beberapa detik.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover tombol "Create account" — tidak ada perubahan yang terlihat | Hover, hero | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |
| 2 | Hover link "Try a swap" — link menjadi bergaris bawah | Hover, section "Everything in one account" | BELUM TERAMATI (dibangun sebagai hover state di build; nilai terminal tetap terminal-only) | tidak tercatat |
| 3 | Scroll reveal — section, kartu, dan mockup aplikasi fade/slide masuk | Scroll, homepage | Terverifikasi | tidak tercatat |
| 4 | Load halaman login — halaman hitam lalu render setelah beberapa detik (render tertunda) | Load/navigasi, halaman login | BELUM TERAMATI (halaman login; perilaku JS, bukan animasi CSS) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: header "Strata Treasury 69" + "Log in" — hero + mockup aplikasi — "Everything in one account" — "Private by default" — "Built on the world's most scalable infrastructure" — "Your money, always moving." — FAQ — CTA akhir — footer. Halaman Dashboard adalah gate login dan tidak dibangun.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Bagian bawah mockup aplikasi terpotong di screenshot — hanya baris yang terbaca ("Crypto" "$63,149", "Stocks" "$37,429") yang dibangun; sisanya tidak ditebak (lihat §12).
- FAQ dibangun sebagai daftar pertanyaan saja, tanpa jawaban (jawaban tidak dibuka saat observasi); tidak ada jawaban yang dikarang.
- "Try a swap" dibangun sebagai tautan dengan garis bawah saat hover; status §8A baris 2 tetap BELUM TERAMATI dan nilai terminal 0,15s tidak masuk §8A.
- Scroll reveal di build memakai fade stand-in 0.6s yang diungkap di sini, di laporan-beda, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Halaman Dashboard/login TIDAK dibangun; tautan "Dashboard" dan "Log in" di build tidak menavigasi ke mana pun.
- "Cookie Settings" hanya tautan footer, bukan banner — dibangun sebagai teks footer biasa.
- Angka mockup aplikasi dipakai verbatim ("$150,216.15", "$63,149", "$37,429").

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Halaman Dashboard/login (lihat §7): gate login — dicatat, dilewati, TIDAK dibangun, tidak ada login yang dicoba.
- Bagian bawah mockup aplikasi terpotong di screenshot — tidak teramati, tidak ditebak.
- Statistik chain (angka-angka di section "Built on the world's most scalable infrastructure") TIDAK tertangkap secara terbaca di screenshot — tidak dikutip, tidak dikarang.
- Jawaban FAQ tidak dibuka saat observasi — tidak teramati, tidak dikarang.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini; "Cookie Settings" hanya tautan footer.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Link "Try a swap" sudah bergaris bawah di HTML mentah (class dasar) vs garis bawah muncul saat hover di observasi — keduanya seperti yang teramati.
  - Nilai hover underline ada sebagai utility generik di CSS (duration-150) vs status §8A baris 2 BELUM TERAMATI — keduanya dicatat apa adanya.
- Nilai terminal lain yang tidak masuk §8A (hanya di section INSPEKSI TERMINAL pada prompt final): hero load 0,6s, ticker 160s, status-swap-in 0,18s / status-swap-out 0,12s, animasi kartu agen finansial 1,1–2s.
