const test=require("node:test"), assert=require("node:assert/strict");
const {add}=require("../app-web/basa-shopping.js"), {matches}=require("../app-web/ui-date.js");
test("Basa lists exact malls and two 50% tiers only in the official purchase window", ()=>{
  const rows=add([]), on=(r,d)=>r.terms.starts_on<=d&&r.terms.ends_on>=d&&matches(d,r.promotion_days);
  assert.equal(rows.length,56);assert.equal(new Set(rows.map(r=>r.id)).size,56);
  assert.equal(rows.filter(r=>on(r,"2026-12-13")).length,56);
  assert.equal(rows.filter(r=>on(r,"2026-12-14")).length,0);
  const mariscal=rows.filter(r=>r.merchant_name==="Shopping Mariscal");
  assert.deepEqual(mariscal.map(r=>r.terms.limits.map(l=>l.amount)),[[1200000,600000],[3000000,1500000]]);
  assert.ok(rows.every(r=>r.percentages[0]==="50%" && r.raw_detail.includes("Infonet")));
  assert.equal(add(rows).length,56);
  assert.equal(rows.filter(r=>r.merchant_name==="Villa Morra Shopping").length,2);
  assert.equal(rows.filter(r=>r.merchant_name==="Shopping Fuente"||r.merchant_name==="Fuente Shopping").length,4);
});
