// Live lifecycle test on Studionet. Evidence = small public JSON
// documents hosted under this slug, rules/facts stated up front.
// Expected verdicts are asserted and printed as PASS/FAIL lines.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/warranty-desk-v2/evidence";
const RULES = `${BASE}/warranty-terms.json`;
const CASES = [{"label": "Aurora X5 smartphone", "kind": "battery", "ev": "diagnosis-repair.json", "exp": "covered_repair"}, {"label": "Aurora X5 smartphone", "kind": "defect", "ev": "diagnosis-replacement.json", "exp": "covered_replacement"}, {"label": "Aurora X5 smartphone", "kind": "water_damage", "ev": "diagnosis-excluded.json", "exp": "not_covered"}, {"label": "Aurora X5 smartphone", "kind": "screen", "ev": "", "exp": "inconclusive"}, {"label": "Aurora X5 smartphone", "kind": "accidental_damage", "ev": "", "exp": "cancelled"}];
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
const base = Number(await readRetry("total_claims", []));
console.log("total before", base);
for (const c of CASES) await write(addr, "create_claim", [c.label, RULES, c.kind]);
for (let i = 0; i < CASES.length; i++) {
  if (CASES[i].ev) await write(addr, "add_evidence", [base + i, `${BASE}/${CASES[i].ev}`]);
}
for (let i = 0; i < CASES.length; i++) {
  const c = CASES[i];
  if (c.exp === "cancelled") {
    await write(addr, "cancel_claim", [base + i]);
  } else {
    for (let attempt = 0; attempt < 3; attempt++) {
      try { await write(addr, "resolve_claim", [base + i]); }
      catch (e) { console.log("resolve error case" + i, String(e.message || e).slice(0, 160)); }
      const chk = await readRetry("get_claim", [base + i]);
      if (chk.status === "resolved") break;
      console.log("resolve not recorded case" + i + " attempt " + attempt + ", retrying");
    }
  }
  const got = await readRetry("get_claim", [base + i]);
  console.log("case" + i, got);
  const ok = c.exp === "cancelled" ? got.status === "cancelled" : got.verdict === c.exp;
  console.log((ok ? "PASS" : "FAIL") + " case" + i + " expected " + c.exp + " got " + (got.verdict || got.status));
}

// Appeal flow: open one appeal on case 2 with new evidence, resolve it.
await write(addr, "open_appeal", [base + 2, `${BASE}/appeal-independent-diagnosis.json`]);
for (let attempt = 0; attempt < 3; attempt++) {
  try { await write(addr, "resolve_appeal", [base + 2]); }
  catch (e) { console.log("appeal resolve error", String(e.message || e).slice(0, 160)); }
  const chk = await readRetry("get_claim", [base + 2]);
  if (chk.appeal_status === "appeal_resolved") break;
  console.log("appeal not recorded attempt " + attempt + ", retrying");
}
{ const c = await readRetry("get_claim", [base + 2]);
  console.log("appeal case2", c);
  console.log(c.appeal_verdict === "covered_repair" && c.appeal_status === "appeal_resolved" ? "PASS appeal -> covered_repair" : "FAIL appeal expected covered_repair got " + c.appeal_verdict); }

console.log("total after", await readRetry("total_claims", []));
