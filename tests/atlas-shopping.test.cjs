const test=require("node:test"), assert=require("node:assert/strict");
const atlas=require("../app-web/atlas-shopping.js"), search=require("../app-web/gnb-christmas.js"), dates=require("../app-web/ui-date.js");
const rows=require("./fixtures/atlas-shopping-2026.json");
function forMerchant(p,name){return atlas.expand(p).filter(row=>search.merchantsForQuery(row,name).length);}
test("Atlas checkout terms are mall and merchant specific",()=>{
 const mar=rows.find(p=>p.id==="9719137a3d56ccbb"), pin=rows.find(p=>p.id==="e5e058339b15df8e");
 const a=forMerchant(mar,"Nueva Americana"), b=forMerchant(pin,"Ambos"), c=forMerchant(mar,"Aeropostale");
 assert.deepEqual(a.map(p=>p.benefit_summary),["20% de descuento en caja","Hasta 12 cuotas sin intereses"]);
 assert.deepEqual(b.map(p=>p.benefit_summary),["10% de descuento en caja","Hasta 3 cuotas sin intereses"]);
 assert.deepEqual(c.map(p=>p.benefit_summary),["20% de descuento en caja","Hasta 3 cuotas sin intereses"]);
 assert.equal(forMerchant(pin,"Aeropostale").length,0);
 assert.equal(a[0].terms.limits.length,0);
 assert.equal(a[1].terms.limits[0].amount,200000);
 assert.equal(dates.matches("2026-12-16",a[0].promotion_days),true);
 assert.equal(dates.matches("2026-12-18",a[0].promotion_days),false);
 assert.equal(dates.matches("2026-12-18",b[0].promotion_days),true);
 assert.match(search.merchantDetail(b[0],"Ambos"),/Pinedo Shopping/);
 const changed={...mar,terms:{...mar.terms,ends_on:"2027-02-28"}};
 assert.deepEqual(atlas.expand(changed),[changed]);
 assert.equal(new Set(rows.flatMap(atlas.expand).map(x=>x.id)).size,12);
});
