const test=require("node:test"),assert=require("node:assert/strict");
const bnf=require("../app-web/bnf-december.js"), listings=require("../app-web/gnb-christmas.js"), dates=require("../app-web/ui-date.js");
test("December BNF preserves QR split, scope, dates and separate caps",()=>{
 const rows=bnf.add([]); assert.equal(rows.length,4);
 const find=(name)=>rows.filter(x=>listings.merchantsForQuery(x,name).length);
 const box=find("BOX Mayorista"), plub=find("PLUB");
 assert.equal(box.length,2);assert.equal(plub.length,2);
 assert.equal(dates.matches("2026-12-12",box[0].promotion_days),true);
 assert.equal(dates.matches("2026-12-13",box[0].promotion_days),false);
 assert.equal(dates.matches("2026-12-17",plub[0].promotion_days),true);
 assert.deepEqual(box[1].terms.limits.map(l=>l.amount),[2000000,600000]);
 assert.deepEqual(plub[1].terms.limits.map(l=>l.amount),[1500000,450000]);
 assert.match(plub[0].benefit_summary,/15%.*física.*20%.*QR/);
 assert.match(plub[1].benefit_summary,/25%.*física.*30%.*QR/);
 assert.match(listings.merchantDetail(plub[0],"PLUB"),/App PLUB/);
 assert.equal(bnf.add([box[0]]).filter(x=>x.source_url===box[0].source_url).length,1);
});
