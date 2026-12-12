const test=require('node:test'),assert=require('node:assert/strict');
const {add}=require('../app-web/familiar-gastro.js');
test('Verified Familiar restaurants keep merchant, date, channel and shared cap',()=>{
 const all=add([]), p=all.find(x=>x.merchant_name==='JURASSIC FOOD PARK');
 assert.equal(all.length,115);
 assert.equal(new Set(all.map(x=>x.id)).size,115);
 assert.equal(p.terms.starts_on,'2026-12-11');
 assert.equal(p.terms.ends_on,'2026-12-31');
 assert.equal(p.promotion_days.length,7);
 assert.match(p.raw_detail,/Bancard/);
 assert.match(p.terms.exclusions[0],/Gourmet.*M.vil/);
 assert.equal(p.terms.limits[0].amount,500000);
 assert.equal(new Set(all.map(x=>x.shared_cap_id)).size,1);
 assert.equal(all.some(x=>x.merchant_name==='LOMITOLO'),false);
 assert.equal(add(all).length,115);
 const prior={...p,id:'prior-offer',merchant_name:'Jurassic Food Park'};
 assert.equal(add([prior]).filter(x=>x.merchant_name.toLowerCase()===prior.merchant_name.toLowerCase()).length,1);
});
