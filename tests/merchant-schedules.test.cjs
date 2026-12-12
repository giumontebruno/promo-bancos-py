const test=require("node:test"), assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const schedules=require("../app-web/merchant-schedules.js");
const dates=require("../app-web/ui-date.js");
const gnb=require("../app-web/gnb-christmas.js");
const sources=require("./fixtures/continental-wednesday-2026-12.json");
test("Wednesday rebates and daily financing are distinct across the five affected chains",()=>{
  assert.equal(sources.length,5);
  for(const p of sources){
    const [rebate, financing]=schedules.expand(p);
    assert.equal(rebate.id,p.id); assert.equal(rebate.terms.ends_on,p.terms.ends_on);
    assert.equal(financing.id,p.id+"-cuotas"); assert.equal(financing.terms.ends_on,p.terms.ends_on);
    assert.doesNotMatch(rebate.merchant_name,/miércoles/i);
    assert.doesNotMatch(financing.benefit_summary,/reintegro|%/i);
    assert.doesNotMatch(rebate.benefit_summary,/cuota/i);
    assert.equal(dates.matches("2026-12-13",rebate.promotion_days),false);
    assert.equal(dates.matches("2026-12-16",rebate.promotion_days),true);
    assert.equal(dates.matches("2026-12-13",financing.promotion_days),true);
    assert.deepEqual(rebate.terms.limits.map(x=>x.amount),[1000000]);
    assert.deepEqual(financing.terms.limits.map(x=>x.amount),[50000000]);
    assert.match(rebate.raw_detail,/conjunto para todos los supermercados/);
  }
});
test("a name containing a weekday is not enough to override another promo",()=>{
  const example=sources.find(p=>p.merchant_name.includes("Salemma"));
  for(const p of [{...example,bank:"Itaú"}, {...example,raw_detail:"Todos los días."}, {...example,source_url:"https://example.org"}])
    assert.deepEqual(schedules.expand(p),[p]);
});
test("an exact merchant search displays the real GNB merchant, not the campaign heading",()=>{
  const js=fs.readFileSync("app-web/app.js","utf8"), source=require("./fixtures/gnb-702-december-2026.json").find(p=>p.bank==="GNB");
  const p=gnb.apply(source);
  const ctx={state:{query:"TecnoStore"},PaybackGnbChristmas:gnb,normalizeDisplayName:x=>x,normalizeDayName:x=>String(x||"").toLowerCase()};
  vm.runInNewContext(js.slice(js.indexOf("function getPromoTitle("),js.indexOf("function appliesToSelectedDay(")),ctx);
  assert.equal(ctx.getPromoTitle(p),"TecnoStore");
  ctx.state.query="";assert.equal(ctx.getPromoTitle(p),"Comercios adheridos");
});
