# GenLayer Portal — Builder > Milestones: WarrantyDesk v2 — one-time appeal with new-evidence review (BERSYARAT)

GERBANG KERAS: submit HANYA bila WarrantyDesk sudah ACCEPTED di My submissions (Milestones butuh Linked Project diterima) DAN slot Milestone minggu itu tersedia. Cek form live untuk rentang PTS + evidence yang diminta (contoh peserta lain +300 PTS; rentang resmi belum terverifikasi publik). Poin bukan tunai, penerimaan tidak terjamin. Cek My submissions anti-duplikat; jangan submit dua kali.

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — PAT tidak bisa buat repo)
1. Buat repo GitHub BARU via browser: `Pras454/warranty-desk-v2` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/milestones/warranty-desk-v2 && python3 push-to-github.py`.
3. Verifikasi https://github.com/Pras454/warranty-desk-v2 HTTP 200.
Bila form Milestone menerima repo project asal + explorer v2 sebagai evidence unik, repo v2 tetap bukti terkuat; jangan pakai URL evidence yang persis sama dengan submission project asal.

## Field siap salin (sesuaikan urutan form live)
- Linked Project: WarrantyDesk (hanya yang ACCEPTED)
- Milestone title:
```
WarrantyDesk v2 — one-time appeal with new-evidence review
```
- Description (843 karakter):
```
Since the original WarrantyDesk submission, we shipped a real v2: a one-time appeal flow. After a claim is resolved, its creator can open exactly one appeal with a new public https evidence page; GenLayer validators re-judge rules, original evidence and appeal evidence under consensus and record the appeal verdict separately — the original verdict is never erased and a second appeal is rejected on-chain. New contract WarrantyClaimJudgeV2 on Studionet 61999 at 0x593B6D22EB9414c2272c3f7E25690b5801d59433 (original v1: 0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329), with an updated live app at https://pras454.github.io/warranty-desk-v2/ showing claims, verdicts and appeal state read from chain. Verified live with 6 asserted PASS cases including an appeal that changed the outcome on new evidence (repo test output). AI assistance disclosed.
```
- Evidence (tambahkan semua, unik):
```
https://github.com/Pras454/warranty-desk-v2
https://explorer-studio.genlayer.com/address/0x593B6D22EB9414c2272c3f7E25690b5801d59433
https://pras454.github.io/warranty-desk-v2/
https://studio.genlayer.com/?import-contract=0x593B6D22EB9414c2272c3f7E25690b5801d59433
```
- Expected verification outcome:
```
The steward opens the v2 app, sees resolved claims plus the appeal verdict recorded separately from the original, and matches the deploy, resolve and resolve_appeal transactions on the Explorer contract 0x593B6D22EB9414c2272c3f7E25690b5801d59433.
```

## Detail pendukung
Contract v2 (Studionet 61999): 0x593B6D22EB9414c2272c3f7E25690b5801d59433
Contract v1 asal: 0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329
Deploy tx v2: 0x1c0a78ea696a93f44ba33054248de4581d6d81bf40c2fbfa0e3459195852489f
create_claim tx: 0x8a46384470ebc26dff1d695df9a0f8b7ae2969d6ef504ed482c354858b281024
create_claim tx: 0x0f42d7169489338eb95444e4a08dd99a9a90c4f12a729051cf76ea00179120e1
create_claim tx: 0x23afcef69a6d19129a49a777751658ed9bff584594963d2a3dee3a8979792a84
create_claim tx: 0x3733cecf12573e661e66c1ec45ee7cd80980d86d98ec9b427e0569cc0e7df61e
create_claim tx: 0x0c9127101f78afcbfd0cb7d92932d9d28143e05202f8a3051b5175a8adefac61
add_evidence tx: 0x24bd01027195c2725f3fd178fd4cb1051e32cc602e1b2bab16bc75a27c14778c
add_evidence tx: 0xc15f4ec03a268839a7554012dc5cab3f85837d99f482eaacb411bb4bd2a217b9
add_evidence tx: 0x117f470dd594eb54d73aeb1e84fc1482dff3a57cc53b7378578cfa0443d28b32
resolve_claim tx: 0x7a31fe055e40b56df2c6159c44fbead200168bb770b76d33d886d1eeea7fbb1d
resolve_claim tx: 0x7257f9abfb7677ef8917be531ddd4b493a00c4b27dd3ab1421e69e935205f06f
resolve_claim tx: 0xc7a58bb2d7df6be1df6d62b69b4af1f480724ddb465b03339b83d3caa49d9e02
resolve_claim tx: 0x7f0b532b703bfa839ea3672176812b2f7f4b7875ba4b0a15b8c4c57a7e4f61e6
cancel_claim tx: 0xc10ff92545d7a7377dcd5a04979bed813f845fe2c8e90c915b97eae227d6af91
open_appeal tx: 0x01eef82795aeb276a51b92e5d45963a0a73328185a76c358ec70b4f0d1311e2c
resolve_appeal tx: 0xbdd8e51e6d186a97586c2868892ec489d5e4e5a874dde0b8da892a498feda810
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Hasil uji v2: PASS case0 expected covered_repair got covered_repair; PASS case1 expected covered_replacement got covered_replacement; PASS case2 expected not_covered got not_covered; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled; PASS appeal -> covered_repair

Kejujuran karya: fitur v2 nyata (appeal sekali dengan bukti baru, vonis banding terpisah, banding kedua ditolak di kontrak), dibangun+dideploy+diuji live 15 Dec 2026 sebelum project diterima supaya siap submit minggu yang sama saat diterima. Bukti uji JSON contoh di repo sendiri. AI assistance disclosed.
