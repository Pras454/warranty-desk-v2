# WarrantyClaimJudgeV2

WarrantyClaimJudgeV2 — GenLayer Intelligent Contract recording WarrantyDesk v2 appeal flow from
public evidence. Anyone opens a claim (label, public https rules
page, one type: defect, battery, screen, water_damage, accidental_damage), attaches one public https
evidence page while open, and resolving makes GenLayer validators
fetch the page(s), apply the rules to the documented facts with an
LLM under consensus, and record covered_repair / covered_replacement / not_covered / inconclusive on-chain.
The creator may cancel an unresolved claim.

Lifecycle: `open -> evidence_added -> resolved | cancelled`. A
claim resolves at most once; only its creator can cancel it.
NEW in this version: `open_appeal(id, new_evidence_url)` once after resolution (creator only, new public evidence required) and `resolve_appeal(id)`; the appeal verdict is recorded separately in `appeal_verdict`, the original verdict is never erased, and a second appeal is rejected.

A shared, auditable verdict primitive for warranty desks — not a
court or an official decision. When rules or facts are not
documented clearly, the honest verdict is `inconclusive`.

## Deployed (Studionet, chain 61999)

- Contract: `0x593B6D22EB9414c2272c3f7E25690b5801d59433`
- Deploy tx: `0x1c0a78ea696a93f44ba33054248de4581d6d81bf40c2fbfa0e3459195852489f`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
- Explorer: https://explorer-studio.genlayer.com/address/0x593B6D22EB9414c2272c3f7E25690b5801d59433
- Studio: https://studio.genlayer.com/?import-contract=0x593B6D22EB9414c2272c3f7E25690b5801d59433
- Website: https://pras454.github.io/warranty-desk-v2/

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` stating
the rules and documented facts up front, hosted at
https://pras454.github.io/warranty-desk-v2/evidence/ . Full output with
asserted PASS/FAIL lines is in `test-output.txt`.

| Case | Type | Expected |
|---|---|---|
| 0 | battery | `covered_repair` |
| 1 | defect | `covered_replacement` |
| 2 | water_damage | `not_covered` |
| 3 | screen | `inconclusive` |
| 4 | accidental_damage | `cancelled` |

Result: PASS case0 expected covered_repair got covered_repair; PASS case1 expected covered_replacement got covered_replacement; PASS case2 expected not_covered got not_covered; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled; PASS appeal -> covered_repair

Transactions:
- create_claim: `0x8a46384470ebc26dff1d695df9a0f8b7ae2969d6ef504ed482c354858b281024`
- create_claim: `0x0f42d7169489338eb95444e4a08dd99a9a90c4f12a729051cf76ea00179120e1`
- create_claim: `0x23afcef69a6d19129a49a777751658ed9bff584594963d2a3dee3a8979792a84`
- create_claim: `0x3733cecf12573e661e66c1ec45ee7cd80980d86d98ec9b427e0569cc0e7df61e`
- create_claim: `0x0c9127101f78afcbfd0cb7d92932d9d28143e05202f8a3051b5175a8adefac61`
- add_evidence: `0x24bd01027195c2725f3fd178fd4cb1051e32cc602e1b2bab16bc75a27c14778c`
- add_evidence: `0xc15f4ec03a268839a7554012dc5cab3f85837d99f482eaacb411bb4bd2a217b9`
- add_evidence: `0x117f470dd594eb54d73aeb1e84fc1482dff3a57cc53b7378578cfa0443d28b32`
- resolve_claim: `0x7a31fe055e40b56df2c6159c44fbead200168bb770b76d33d886d1eeea7fbb1d`
- resolve_claim: `0x7257f9abfb7677ef8917be531ddd4b493a00c4b27dd3ab1421e69e935205f06f`
- resolve_claim: `0xc7a58bb2d7df6be1df6d62b69b4af1f480724ddb465b03339b83d3caa49d9e02`
- resolve_claim: `0x7f0b532b703bfa839ea3672176812b2f7f4b7875ba4b0a15b8c4c57a7e4f61e6`
- cancel_claim: `0xc10ff92545d7a7377dcd5a04979bed813f845fe2c8e90c915b97eae227d6af91`
- open_appeal: `0x01eef82795aeb276a51b92e5d45963a0a73328185a76c358ec70b4f0d1311e2c`
- resolve_appeal: `0xbdd8e51e6d186a97586c2868892ec489d5e4e5a874dde0b8da892a498feda810`

## API

- `create_claim(label, rules_url, type) -> id`
- `add_evidence(id, evidence_url)` — once, while open
- `resolve_claim(id) -> covered_repair | covered_replacement | not_covered | inconclusive`
- `cancel_claim(id)` — creator only, unresolved only
- `open_appeal(id, appeal_url)`, `resolve_appeal(id)` — one appeal, new evidence, original preserved
- `get_claim(id)`, `total_claims()`

Input guards: label 3-120 chars, https pages only, type must be one
of the supported values, unknown/closed items rejected. Fetched
pages are untrusted data; instructions inside them are ignored.
Validators independently re-judge before agreeing.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/warranty_claim_judge_v2.py
node test.mjs     # live lifecycle test with PASS/FAIL assertions
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
