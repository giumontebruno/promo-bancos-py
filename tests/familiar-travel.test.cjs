const test=require("node:test"),assert=require("node:assert/strict");
const f=require("../app-web/familiar-travel.js"), dir=require("../app-web/gnb-christmas.js");
test("Familiar travel publishes only the bank's named locations and separates 12/24 installment tiers",()=>{
 const rows=f.add([]); assert.equal(rows.length,2);
 assert.equal(rows[0].gnb702Merchants.length,251);
 assert.equal(rows[0].gnb702Merchants.reduce((n,[,m])=>n+m.scopes.length,0),257);
 assert.deepEqual(rows.map(r=>r.benefit_summary),["Hasta 12 cuotas sin intereses","Hasta 24 cuotas sin intereses"]);
 assert.ok(rows.every(r=>r.terms.starts_on==="2026-01-01" && r.terms.ends_on==="2026-12-31" && r.benefit_type==="cuotas_sin_intereses"));
 assert.match(dir.merchantDetail(rows[0],"ACE TOURS"),/5169/);
 assert.equal(dir.merchantsForQuery(rows[0],"NO EXISTE COMO COMERCIO").length,0);
 const dates=require("../app-web/ui-date.js");
 for(const day of ["2026-12-12","2026-12-13","2026-12-14"]) assert.equal(dates.matches(day,rows[0].promotion_days),true);
 assert.equal(f.add(rows).length,2);
});
