# SPESIFIKASI REPLIKA — vantagegridtwo.example

- URL: https://vantagegridtwo.example
- Jenis situs: SaaS / web app — kalender, tugas, dan booking link untuk Google Calendar
- Tanggal observasi: 27 Nov 2026 (08:39–08:42 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: vantagegridtwo.example
- URL: https://vantagegridtwo.example
- Jenis situs: SaaS / web app — kalender, tugas, dan booking link untuk Google Calendar
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:39–08:42 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL diminta | Status observasi |
|---|---|---|
| Homepage | / | Termuat (pricing hanya seksi di homepage) |
| Pricing | /pricing | 404 (template 404 polos bersama) |
| About | /about | 404 (template 404 polos bersama) |
| Blog | /blog | 404 (template 404 polos bersama) |
| Contact | /contact | 404 (template 404 polos bersama) |
| Careers | /careers | 404 (template 404 polos bersama) |

- Kelima path tetap di URL yang diminta (TIDAK ADA redirect) dan menampilkan SATU template 404 polos yang sama (tanpa header, navigasi, atau footer).
- TIDAK ADA halaman pricing/about/blog/contact/careers mandiri — pricing hanya seksi di homepage.

## §3. DESAIN GLOBAL

- Latar putih bersih; header putih sticky; tipografi sans-serif; tombol pill hitam.
- TIDAK ADA loader, dialog cookie, atau popup.
- TIDAK ADA section statistik, testimoni, strip logo pelanggan, section pers, atau klaim numerik lain (selain hemat pricing di bawah).

## §4. HEADER / NAVIGASI

- Header sticky/fixed: tetap terlihat di atas viewport di setiap screenshot scroll, dari hero sampai footer.
- Tampilan header: latar putih. Kiri: logo "vantagegridtwo.example" (mark gelap + wordmark "vantagegridtwo.example"). Tengah: "Features", "Scheduling", "Pricing", "FAQ". Kanan: tombol pill hitam "Sign in".
- Tujuan tautan header TIDAK diklik sehingga TIDAK terverifikasi.

## §5. HOMEPAGE — HERO

- Heading (H1): "Your calendar, tasks and meetings, all in one place." Kata-katanya disela ikon ilustrasi kecil di screenshot: ikon kalender setelah "Your", ikon clipboard/tugas setelah koma pertama, ikon kamera video sebelum "meetings", dan ikon centang hijau dalam kotak sebelum "one".
- Subheadline: "vantagegridtwo.example works with your Google Calendar. Plan your week, share when you are free, and see every time zone at a glance."
- Tombol: tombol hitam "Try it free for 14 days" dan tombol abu-abu muda "Get the macOS app".
- Di bawah hero, label pill hitam "TRY IT" dan teks: "Drag on the grid to make an event, move it between days or back to your tasks."
- Demo kalender interaktif (TIDAK diklik/diseret): panel bergaya jendela dengan dot merah, kuning, hijau di kiri atas dan "vantagegridtwo.example" di tengah atas. Sidebar kiri: "Today" dengan tugas "Book flights to Lisbon" (dicentang dan dicoret), "Reply to Sam", "Draft the Q4 agenda", "Renew passport", dan "+ Add a task"; "Upcoming" dengan "Send the invoice" dan "Plan the offsite". Grid utama: "September 2026", kontrol "Today" dan "Week", hari "Mon 21", "Tue 22", "Wed 23", "Thu 24", "Fri 25", jam "9 AM" sampai "5 PM". Event yang terlihat: "Standup", "Roadmap review", "Deep work", "Lunch with Sam", "1:1 with Ana", "Call the Tokyo team", "Focus time", "Interview: design", "Gym", "Drinks".
- Kontrol mode demo di atas grid: "Tasks" (terlihat expanded), "One-off scheduling" (collapsed), "Booking page" (collapsed). Ketiganya TIDAK diklik.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero dan demo kalender interaktif (di atas).
2. "PLAN YOUR WEEK" — "Plan your week in one place". Subheadline: "Your events and tasks side by side, in one calendar." Lima tab terlihat (TIDAK ADA yang diklik):
   - "E Create events by typing" — "Press E and type “lunch with Sam tomorrow at 1pm”. It goes straight on your calendar."
   - "Q Tasks next to your calendar" — "Tick tasks off, or drag one onto a day to block time for it."
   - "⌘K Use the command menu" — "Press ⌘K and type what you want to do, like “month” to switch to month view."
   - "/ Search your events" — "Press / to see what is coming up, or type a word to find it in titles, notes and places."
   - "3 Choose how many days to show" — "Press 2 to 9 to show that many days. Press ⇧⌘E to hide weekends."
   Tab pertama terpilih di tampilan yang terlihat. Panel demonya menampilkan teks yang diketik "Lunch with Sam tomorrow at 1pm", kontrol "Add ↵", "Lunch with Sam", "Thu, 1:00 – 2:00 PM", dan kalender kecil "Wed 16", "Thu 17", "Fri 18" dengan "Design review", "Standup", "Lunch with Sam", "1:1 with Ana". Tombol "Replay" terlihat di panel ini.
3. "TIME ZONES AND PEOPLE" — "Work with people in other cities". Subheadline: "See their time next to yours, and their week next to your own." Empat tab terlihat (TIDAK ADA yang diklik):
   - "See other time zones" — "Add clocks for other cities next to yours, so you know when people are awake."
   - "Z Travel mode" — "Press Z to see your week in another time zone. Your home clock stays next to it."
   - "Know when you have moved" — "Land in another city and vantagegridtwo.example asks once if you want your week in local time."
   - "P See someone’s calendar" — "Press P and pick a person. Their week shows in front of yours. Press P again to swap."
   Tab pertama terpilih. Panel demonya menampilkan jam "London", "New York", "Tokyo". Tombol "Replay" terlihat.
4. "HOW IT WORKS" — "Get started in three steps". Subheadline: "You keep your Google Calendar. vantagegridtwo.example works on top of it."
   - Step 1 — "Sign in with Google": "Your calendars show up in seconds. Every change goes back to Google." Demo menampilkan panel "Continue with Google" dan kalender "Work", "Personal", "Family", masing-masing "Synced".
   - Step 2 — "Plan your week": "Drag to add an event, type one in, or drop a task on a day." Demo menampilkan hari "Mon", "Tue", "Wed", label "Sync", "Focus" dan "10–12" dan "Lunch".
   - Step 3 — "Share when you are free": "Send a link. When someone books, the invite lands in both calendars." Demo menampilkan "Coffee chat · 30 min", waktu "10:00", "11:30", "14:00", "Link copied", "vantagegridtwo.example".
5. "SHARE YOUR TIME" — "Let people book time with you". Subheadline: "Booking pages, one-time links, and no more double bookings." Enam tab terlihat (TIDAK ADA yang diklik):
   - "B Share your booking page" — "Set your weekly hours once and share vantagegridtwo.example Guests pick a time."
   - "Guests can move or cancel" — "Every invite has a link to pick a new time or cancel. No emails back and forth."
   - "S Send one-time links" — "Mark the hours you are free and send the link. It closes after one booking."
   - "F Find a time for everyone" — "Pick the people and see the hours when they are all free, even if one calendar is private."
   - "Avoid double bookings" — "An event on one calendar blocks the same time on your other calendars."
   - "All your Google accounts" — "Connect work, personal and side projects, and see them all in one week."
   Tab pertama terpilih. Panel demonya menampilkan "Your name", "vantagegridtwo.example", "30 min · Intro call", grid bulan "September 2026" (hari 31, 1–30), "Thursday, 24 September", waktu "9:00", "9:30", "10:30", "11:00", "13:00", "15:30", "Booked for Thu 24, 10:30", "Invitation sent to you both". Tombol "Replay" terlihat.
6. "ASSISTANT AND MAC APP" — "Get help with your week". Subheadline: "Ask the assistant for changes, see today on your Mac, and use your calendar from coding tools." Enam tab terlihat (TIDAK ADA yang diklik):
   - "⌘I Ask the assistant" — "Say what you need in plain words. It suggests the changes and waits for your OK."
   - "Find clashes" — "Ask if anything overlaps. It lists each clash and suggests moves you approve at once."
   - "Ask when a colleague is free" — "It reads their calendar and offers times on both clocks, never in their night."
   - "Add travel time" — "Say how long the trip takes, and it holds that time before and after the meeting."
   - "See today in your menu bar" — "The Mac app shows today’s events in the menu bar and reminds you before each one."
   - "Use it from coding tools" — "Connect Claude Code, Cursor and others to your calendar with one key."
   Tab pertama terpilih. Panel demonya menampilkan "Thu 24" dan "Fri 25", "Planning sync", "1 – 2 PM", "Gym", "1 PM", "Travel · 25 min", "Design review", "3 – 4 PM", "Here's the plan", "Move Design review to Fri, 3:00 PM", "Hold 25 min travel before it", "Approve", "Not now", dan permintaan yang diketik "Move my 3pm to Friday and add travel time". Tombol "Replay" terlihat.
7. "THE DETAILS" — "More features you will use every day". Sepuluh item, masing-masing heading + satu baris teks:
   - "Connect all your Google accounts" — "See work, personal and side projects in one week."
   - "Keyboard shortcuts for everything" — "Do everything without the mouse. Press ? to see every shortcut."
   - "Event reminders" — "Get an alert before each event, in the browser or on your Mac."
   - "Travel mode" — "Press Z to see your week in another time zone. Your home clock stays next to it."
   - "Clocks for other cities" — "Show the time in other cities next to your own hours."
   - "Hide weekends" — "Hide weekends and declined events."
   - "Undo any change" — "Press ⌘Z to undo, even a change the assistant made."
   - "Search your events" — "Search by title, notes, guests or place."
   - "Change the hour height" — "Make hours taller on busy days, or shorter to see the whole day."
   - "Free time zone converter" — "Compare cities at vantagegridtwo.example No account needed."
8. "PRICING" — "One simple plan" (lihat §7).
9. "FAQ" — "Frequently asked questions" (lihat §8).
10. Final CTA — "Start planning your week with vantagegridtwo.example".
11. Footer (lihat §9).

## §7. PRICING (SEKSI HOMEPAGE)

- Eyebrow: "PRICING". Heading: "One simple plan".
- Subheadline: "Try every feature free for 14 days. We remind you before your first charge, and you can cancel anytime."
- Tombol toggle billing: "Monthly" dan "Yearly Save 11%". TIDAK ADA yang diklik.
- Plan bulanan seperti yang tampil: "Monthly plan", "$7", "a month", "Billed monthly."
- Tombol: "Start your 14-day free trial". Di bawahnya: "Nothing is charged for 14 days."
- Daftar "Everything included":
  - "Unlimited booking links and blocking rules"
  - "The Mac app with a menu bar agenda"
  - "Find a time with anyone, on their clock"
  - "Tasks next to your week"
  - "Clocks for other time zones"
  - "MCP server for your coding tools"
  - "No vantagegridtwo.example badge on your booking page"
  - "Week, day and month views, typing events, search, reminders and every shortcut are included too."
- TIDAK ADA harga lain di homepage. Harga tahunan TIDAK terverifikasi karena toggle "Yearly" TIDAK diklik.

## §8. FAQ (SEKSI HOMEPAGE)

- Eyebrow: "FAQ". Heading: "Frequently asked questions".
- Baris intro: "Anything else? Email us at hello@vantagegridtwo.example."
- Sembilan pertanyaan, semuanya collapsed; TIDAK ADA yang diklik sehingga jawaban TIDAK terlihat:
  - "What is vantagegridtwo.example?"
  - "Does it work with my Google Calendar?"
  - "Can I connect more than one Google account?"
  - "What happens when my trial ends?"
  - "How does the booking page work?"
  - "Will the assistant change my calendar on its own?"
  - "Is there a Mac app?"
  - "Does it work on my phone?"
  - "Can I use it from my coding assistant?"

## §9. FINAL CTA DAN FOOTER

- Heading final CTA: "Start planning your week with vantagegridtwo.example".
- Teks: "Sign in with Google and try everything free for 14 days."
- Tombol/tautan: "Start your free trial" dan "Download for Mac".
- Footer, baris pertama: "vantagegridtwo.example" diikuti "Your calendar, tasks and meetings in one place, on top of Google Calendar."
- Kolom footer:
  - "PRODUCT": "Features", "Scheduling", "Pricing", "FAQ".
  - "APPS AND TOOLS": "Mac app", "Time zone converter", "Sign in".
  - "LEGAL": "Privacy", "Terms".
- Kontak footer: "hello@vantagegridtwo.example" (tampil dua kali di footer, dan juga di intro FAQ). TIDAK ADA nomor telepon, alamat pos, atau tautan sosial media yang terlihat di teks footer atau screenshot.
- Copyright: "© 2026 vantagegridtwo.example".

## §10. KOMPONEN & INTERAKSI

- Demo kalender hero: TIDAK diklik/diseret; mode "Tasks" expanded, dua mode lain collapsed.
- Tab-tab section: hanya tab pertama tiap section yang terlihat; TIDAK ADA tab yang diklik.
- Tombol "Replay" di empat panel demo: TIDAK diklik.
- Toggle billing Monthly/Yearly: TIDAK diklik.
- FAQ: 9 pertanyaan collapsed, jawaban TIDAK terlihat.
- Gerakan yang teramati: konten demo panel zona waktu berubah/replay antar tampilan (jam London/New York/Tokyo berubah dari 09:00/04:00/17:00 menjadi 13:00/08:00/21:00); penyebab dan timing TIDAK terverifikasi. Garis "now" merah dan blok event demo hero statis di screenshot yang diambil.
- Reload: homepage direload sekali. Setelah reload halaman dimuat lagi di posisi scroll yang sama (dekat footer), bukan di atas; browser mengembalikan posisi scroll. Konten setelah reload sama seperti sebelum reload. TIDAK ADA loader atau dialog cookie saat reload.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Konten demo panel zona waktu berubah / replay antar tampilan | Otomatis | Page text mencatat "London 09:00", "New York 04:00", "Tokyo 17:00", sementara screenshot berikutnya menunjukkan "13:00", "08:00", "21:00" untuk kota yang sama — demo berubah/replay; penyebab dan timing TIDAK terverifikasi | Tidak ditiming | Terverifikasi |
| 2 | Tombol "Replay" di panel demo | Klik | Tombol "Replay" terlihat di empat panel demo; TIDAK diklik saat observasi | Tidak ditiming | BELUM terverifikasi |
| 3 | Tab-tab section berganti konten (Plan your week, Time zones, Booking, Assistant) | Klik | Tab-tab terlihat (5 + 4 + 6 + 6); TIDAK ADA yang diklik — hanya tab pertama tiap section yang terlihat | assistant-dot 1,1 detik ease-in-out infinite + assistant-shimmer 1,6 detik linear infinite (indikator panel demo Assistant, CSS); pergantian tab digerakkan JS — durasi transisi tab tidak ada di CSS | BELUM terverifikasi |
| 4 | Mode demo hero ("One-off scheduling", "Booking page") berganti | Klik | Mode "Tasks" expanded; dua mode lain collapsed dan TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 5 | Toggle Monthly / Yearly mengubah harga | Klik | Toggle "Monthly" dan "Yearly Save 11%" terlihat; TIDAK ADA yang diklik | Tidak ditiming | BELUM terverifikasi |
| 6 | FAQ accordion membuka jawaban | Klik | 9 pertanyaan collapsed; TIDAK ADA yang diklik sehingga jawaban TIDAK terlihat | buka/tutup 150ms (grid-template-rows, default transition-duration situs .15s, CSS) | BELUM terverifikasi |
| 7 | Garis "now" merah di demo hero bergerak | Otomatis | Garis "now" merah dan blok event statis di screenshot yang diambil; gerakan TIDAK teramati | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 9 | Dialog cookie / popup persetujuan | Load | Tidak ada dialog cookie, banner, atau popup | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Trial: "Try it free for 14 days" / "Start your 14-day free trial" → sign-in Google (TIDAK diuji).
- Booking demo: pilih waktu → "Booked for Thu 24, 10:30" → "Invitation sent to you both" (hanya di panel demo; TIDAK diuji sungguhan).

## §12. YANG TIDAK ADA

- TIDAK ADA halaman pricing/about/blog/contact/careers mandiri (kelimanya 404).
- TIDAK ADA loader, dialog cookie, popup, section statistik, testimoni, atau strip logo pelanggan.
- TIDAK ADA harga tahunan yang terverifikasi.
- TIDAK ADA jawaban FAQ yang terverifikasi.

## §13. YANG BELUM PASTI

- Harga tahunan: toggle "Yearly Save 11%" TIDAK diklik.
- Jawaban FAQ: kesembilan pertanyaan collapsed dan TIDAK diklik.
- Tab yang tidak terpilih di section "Plan your week", "Time zones", "Booking", dan "Assistant", mode demo "One-off scheduling" dan "Booking page", dan tombol "Replay": TIDAK ADA yang diklik.
- Tujuan tautan header, footer, dan CTA: TIDAK ADA yang diklik.
- Tombol "Go to the home page" dan tautan "It is here" di halaman 404: TIDAK diklik.
- Beberapa label tab di page text terpotong (misalnya deskripsi "Find a time for everyone" dan "Ask when a colleague is free"); wording yang lebih lengkap di atas diambil dari screenshot dan page text yang terbaca, dan wording yang tidak sepenuhnya terbaca TIDAK dikarang.
- Apakah situs punya perilaku cookie/persetujuan setelah interaksi: TIDAK ADA interaksi yang dilakukan, jadi TIDAK diuji.
