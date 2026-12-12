const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const gnb = require("../app-web/gnb-christmas.js");
const all = require("./fixtures/gnb-702-december-2026.json");
const offers = all.filter((p) => ["b1f6bf045c6d08e8", "df494abe25608b57", "712f1e2d35601b04"].includes(p.id));
const install = offers.find((p) => p.id === "712f1e2d35601b04");
test("official campaign terms and shared purchase cap are not cloned into separate offers", () => {
  assert.equal(offers.length, 3);
  for (const source of offers) {
    const p = gnb.apply(source);
    assert.equal(p.id, source.id);
    assert.equal(p.terms.starts_on, "2026-12-10");
    assert.equal(p.terms.ends_on, "2026-12-31");
    assert.match(p.source_document_url, /5454_.*-v2\.pdf$/);
    assert.deepEqual(p.terms.limits.filter((x)=>x.kind==="purchase").map(x=>x.amount), [5000000]);
    assert.match(p.caps_and_minimums, /forma conjunta/i);
    assert.equal(p.terms.limits.some(x=>x.amount===250000), p.id!==install.id);
    assert.equal(/250\.000/.test(p.raw_detail), p.id!==install.id);
  }
});
test("search by enrolled merchant, use only official branch scopes", () => {
  const p = gnb.apply(install);
  assert.match(gnb.merchantDetail(p, "TecnoStore"), /Todas las sucursales/);
  assert.match(gnb.merchantDetail(p, "Beltec"), /Todas las sucursales/);
  assert.match(gnb.merchantDetail(p, "Joolz"), /Shopping del Sol/);
  assert.doesNotMatch(gnb.merchantDetail(p, "Joolz"), /Todas las sucursales/);
  assert.match(gnb.merchantDetail(p, "Mango"), /Shopping del Sol.*Paseo la Galería/);
  assert.match(gnb.merchantDetail(p, "Piccolino"), /Todas las sucursales/);
  assert.equal(gnb.merchantsForQuery(p, "local inexistente").length, 0);
  assert.equal(gnb.merchantsForQuery(gnb.apply({...install, bank:"Continental"}), "TecnoStore").length, 0);
});
test("production matchesQuery wires verified aliases without altering Continental", () => {
  const app = fs.readFileSync("app-web/app.js","utf8");
  const ctx = { PaybackGnbChristmas:gnb, state:{query:"TecnoStore"}, normalizeDayName:s=>s.toLowerCase() };
  vm.runInNewContext(app.slice(app.indexOf("function matchesQuery("),app.indexOf("function matchesBank(")),ctx);
  assert.equal(ctx.matchesQuery(gnb.apply(install)),true);
  const continental = all.find(p=>p.bank==="Continental"&&p.merchant_name==="Tecnostore");
  assert.equal(ctx.matchesQuery(gnb.apply(continental)),true);
  assert.equal(gnb.apply(continental),continental);
});

test("restaurant and spa directories remain campaign-scoped with different shared caps", () => {
  const extra = require("./fixtures/gnb-701-703-december-2026.json");
  assert.equal(extra.length, 5);
  for(const r of extra) {
    const row = gnb.apply(r);
    const food = row.source_url.endsWith("/701");
    assert.equal(row.terms.starts_on, "2026-12-10");
    assert.equal(row.terms.ends_on, "2026-12-31");
    assert.deepEqual(row.terms.limits.filter(x=>x.kind==="purchase").map(x=>x.amount), [food?2000000:1500000]);
    assert.equal(gnb.merchantsForQuery(row, "O Gaucho").length, food?1:0);
    assert.equal(gnb.merchantsForQuery(row, "Dermobeauty").length, food?0:1);
    if(food) assert.match(gnb.merchantDetail(row,"O Gaucho"), /Asunción, San Bernardino/);
  }
});
