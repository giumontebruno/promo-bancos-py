const test=require("node:test"),assert=require("node:assert/strict");
const {apply}=require("../app-web/gnb-directories.js"),dir=require("../app-web/gnb-christmas.js");
const row=(id,cat,n)=>({id,bank:"GNB",source_url:"https://www.beneficiosbancognb.com.py/v2/beneficios/categorias/"+cat,benefit_summary:"Hasta "+n+" cuotas sin intereses",terms:{ends_on:"2026-12-31"}});
test("Official GNB directories make exactly scoped travel and education listings searchable",()=>{
 const v=apply(row("ff90f5c159ceaa37",14,18)),e=apply(row("9d9cb95dc64c2047",272,12));
 assert.equal(v.gnb702Merchants.length,262);assert.equal(e.gnb702Merchants.length,365);
 assert.match(dir.merchantDetail(v,"Ace Tours"),/ASUNCION/);
 assert.equal(dir.merchantsForQuery(e,"Universidad Columbia")[0].name,"UNIVERSIDAD COLUMBIA");
 for (const q of ["Universidad Central del Paraguay","Universidad Central del PY","Universidad Central"]) {
  assert.deepEqual(dir.merchantsForQuery(e,q).map(m=>m.name),["UNIVERSIDAD CENTRAL DEL PY"]);
 }
 for (const q of ["Central Next","Universidad Central del Paraguay Sede Asuncion"]) {
  assert.equal(dir.merchantsForQuery(e,q).length,0);
 }
 assert.equal(dir.merchantsForQuery(v,"Tienda Inventada").length,0);
 assert.equal(apply({...v,source_verification:"unconfirmed",gnb702Merchants:undefined}).gnb702Merchants,undefined);
 assert.equal(apply({...e,terms:{ends_on:"2027-12-31"},gnb702Merchants:undefined}).gnb702Merchants,undefined);
});
