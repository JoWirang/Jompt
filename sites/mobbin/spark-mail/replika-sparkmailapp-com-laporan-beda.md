# Laporan Beda — Metrik 13 (gabungan No. 674)

Perbandingan antara situs asli (laporan inspeksi batch 95) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | "Metrik 13" / "Product" / "Teams" / "Pricing" / "Resources" / "Buy now" | Dibangun apa adanya; "Pricing" membuka view kedua | Tidak |
| 2 | Homepage | Hero | "Email that does the work for you" / "Metrik 13 brings your inbox, calendar, and AI assistant together — so you stay focused on the work that matters." / "Free download" / "Buy now" / "Start your 14-day free trial" / "Available on Windows, Mac, iOS, Android, and Web" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Panel aplikasi hero | "Priority" / "New email from …" / "Partnership opportunity — audience expansion collaboration" / "Ethan Bennet" / "Anna Clark" / "Find emails waiting for my reply" / "Archive this week's read newsletters" / "Show today's top priorities" / "Ask me anything …" / "Try 'Summarize this thread'" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Own your attention | "Own your attention" / "Metrik 13 filters the noise and puts the important stuff first." / "Email, organized for you" / "Metrik 13's AI learns what matters most, then surfaces the emails that need you and tucks away the ones that don't." / "Priority Inbox" / "Gatekeeper" / "Mute Threads" / "Smart Folders" / "Explore Email" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Bring your own Agent | "Bring your own Agent" / "Metrik 13 works with your AI — on your terms. Connect any agent to handle routine tasks across your inbox, calendar, and contacts." / "Metrik 13 ~ agent session" / "&gt;_" / "connected · agent · inbox, calendar, contacts" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Take back your time | "Take back your time" / "Metrik 13 +AI writes, summarizes, and drafts for you — so email takes minutes, not hours." / "AI Assistant" / "Action items for Smith contract" / "From: hello@metrik13.example" / "To: Anna, Rowan, Samir" / "Thanks for taking the time to sync. Here are the action items from our meeting: • Samir to set up a meeting. • Anna to clarify how payment milest…" [terpotong] / "Open Draft" / "Ask me anything …" | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 7 | Homepage | Keep context where it matters | "Keep context where it matters" / "The calendar in your inbox" / "Meetings, notes, and emails all in one place — no more tab switching." / "Mon 15" / "Tue 16" / "Weekly Team Meeting" / "in 15 minutes" / "Start Transcription" / "Join" / "Team Planning" / "10:00 AM - 11:30 AM" / "Action items:" [terpotong] | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 8 | Homepage | Work better together | "Work better together" / "Shared Drafts" / "Private Comments" / "Assignments" / "Delegate and Discuss" / "Work together on email without the forwards and CCs." / "Assign emails, leave private comments, and share drafts — all without leaving your inbox." / "Private by default" / "Only your team can see your internal conversations. Your clients and contacts never will." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Works everywhere you do | "Works everywhere you do" / "Connects to MailHub, SkyBox Mail, OfficeMail, Exchange, Yonder Mail, IMAP" / "Works across Mac, Windows, iPhone, iPad, watch, Android" / "Free download" / "Buy now" / "Connect Metrik 13 to the tools you already use" / "Tasklane" / "Notebay" / "Grizzly Notes" / "Everleaf" / "Chatterbox" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Testimoni | "What our users love about Metrik 13" + 3 testimoni (George, Matt, Prerit) | Dibangun apa adanya | Tidak |
| 11 | Homepage | Secure and private email | "Secure and private email" / "Your email is yours. Metrik 13 keeps it that way — with end-to-end encryption, no ads, and no data selling." / "No ads. No data selling. Ever." / "GDPR COMPLIANT" / "ISO 27001:2022" / "An inbox you can rely on" / "Free download" / "Buy now" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | Kolom More features / Download / Teams features / Resources / Metrik 13 Limited / Languages + "Copyright © 2007 - 2026 Metrik 13 Limited." + teks trademark vendor [terpotong] | Dibangun apa adanya, teks terpotong TIDAK dilengkapi | Tidak |
| 13 | /pricing/ | Halaman kedua | "Choose your plan" / "Monthly" / "Yearly SAVE 17%" / Plus $8.25/bln ($120→$99/thn) / Pro $16.58/bln ($240→$199/thn) / Enterprise "Let's Talk" / "Compare plans" + tabel Essentials | Dibangun sebagai view kedua di file yang sama | Tidak |
| 14 | §8A r1 | Nav background berubah | BELUM, "tidak tercatat" (perubahan warna, bukan gerak) | Nav dibangun statis putih; perubahan latar tidak dibangun | Tidak — §8A BELUM |
| 15 | §8A r2 | Nav sticky | BELUM, "tidak tercatat" | Nav dibangun sticky (position: sticky) sebagai layout, tanpa klaim durasi | Tidak — §8A BELUM |
| 16 | §8A r3 | Section muncul | BELUM, "tidak tercatat" | Section tampil berurutan tanpa animasi | Tidak — §8A BELUM |
| 17 | §8A r4/r5 | Hover Product / Buy now | BELUM, tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 18 | §8A r6 | Panel hero | BELUM, tampil statis | Dibangun statis | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Semua baris §8A BELUM, "tidak tercatat" — tidak ada nilai terminal yang dipakai sebagai fill. Nilai terminal (header `.4s cubic-bezier(.4,0,.2,1)`, submenu opacity `.2s`, chevron `.5s`, preloader spin 1s, loader `.8s`) semuanya kandidat/terminal-only.
- Teks terpotong ("…how payment milest…", "Action items:", teks trademark vendor) tampil terpotong — JANGAN dilengkapi.
- Nama logo integrasi lain selain Tasklane, Notebay, Bear, Everleaf, Chatterbox — tidak terbaca, tidak dibangun.
- Teks kartu testimoni lain selain George, Matt, Prerit — tidak terbaca, tidak dibangun.
- TIDAK ADA stand-in pada situs ini.
- Catatan kontaminasi: satu baris teks milik situs lain (671 Opal) sempat tertulis di laporan Metrik 13 lalu dikoreksi sendiri — baris itu TIDAK dikutip di file Metrik 13 mana pun dan TIDAK dibangun; diperiksa sebelum serah, tidak ada di file-file ini.
