const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
test('app and beta display sourced physical and QR rates separately',()=>{
 for(const app of ['app-web','beta-web']){
  const source=fs.readFileSync(app+'/app.js','utf8');
  const start=source.indexOf('function getBenefitLines(');
  const end=source.indexOf('\nfunction ',start+1);
  const context={};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  const summary='15% de reintegro con tarjeta física; 20% de reintegro con QR';
  assert.deepEqual(Array.from(context.getBenefitLines({bank:'BNF',benefit_summary:summary})),summary.split('; '));
 }
});
