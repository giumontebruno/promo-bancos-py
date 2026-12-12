// Split weekly rebates from daily financing only when Continental's source explicitly lists both.
(function (root) {
  "use strict";
  const campaign = /[\s"'“”–—-]*mi[eé]rcoles de supermercados[\s"'“”]*$/i;
  const official = /^https:\/\/(?:www\.)?bancontinental\.com\.py\/api\/comercios(?:\?|$)/i;
  const days = ["lunes","martes","miércoles","jueves","viernes","sábado","domingo"];
  const knownNames = new Map([
    ["supermercado salemma","Salemma"], ["stock supermercados","Stock"],
    ["la bomba supermercados","La Bomba"]
  ]);
  const clean = x => String(x || "").replace(/\s+/g," ").trim();
  function expand(promo) {
    const name = clean(promo.merchant_name);
    const raw = clean(promo.raw_detail);
    if (promo.bank !== "Continental" || !official.test(promo.source_url || "")
      || !campaign.test(name) || !/^los mi[eé]rcoles,\s+(?:en|para)\b/i.test(raw))
      return [promo];
    const merchant = name.replace(campaign,"").trim();
    if (!merchant) return [promo];
    const base = {...promo, merchant_name: knownNames.get(merchant.toLowerCase()) || merchant,
      campaign_name:"Miércoles de Supermercados", promotion_days:["miércoles"], day_text:"Los miércoles"};
    const pair = raw.match(/^(.*?)\s*Adem[aá]s,\s*todos los d[ií]as\s*:\s*[-–]?\s*(Hasta\s+(\d+)\s+cuotas sin intereses)\.\s*(L[ií]mite de compra mensual de(?: hasta)? Gs\.\s*([\d.]+) por cuenta de tarjeta\.)\s*(.*)$/i);
    const weekly = raw.match(/L[ií]mite de compra semanal de(?: hasta)? Gs\.\s*([\d.]+) por cuenta de tarjeta[^.]*\./i);
    if (!pair || !weekly || !promo.id || !promo.terms?.ends_on) return [base];
    const purchase = (match, period, evidence) => ({kind:"purchase",currency:"PYG",
      amount:Number(match.replace(/\./g,"")),period,evidence});
    const evidenceWeekly=clean(weekly[0]);
    const evidenceMonthly=clean(pair[4]);
    const rates=[...new Set([...pair[1].matchAll(/\b(\d{1,2})\s*%/g)].map(m=>m[1]+"%"))];
    if (!rates.length) return [base];
    const noLimits=(promo.terms.additional || []).filter(s=>!/cuotas|l[ií]mite de compra/i.test(s));
    const rebate={...base,raw_detail:clean(pair[1]+" "+pair[6]),
      percentages:rates,benefit_summary:rates.map(r=>r+" de reintegro").join("; "),
      caps_and_minimums:evidenceWeekly,terms:{...promo.terms,additional:noLimits,
        limits:[purchase(weekly[1],"weekly",evidenceWeekly)]}};
    const financing={...base,id:promo.id+"-cuotas",promotion_days:days,day_text:"Todos los días",
      campaign_name:"Financiación",benefit_type:"cuotas_sin_intereses",benefit_summary:pair[2],
      percentages:[],level_rules:"",level_benefits:[],raw_detail:clean(pair[2]+". "+pair[4]+" "+pair[6]),
      caps_and_minimums:evidenceMonthly,terms:{...promo.terms,additional:noLimits,
        limits:[purchase(pair[5],"monthly",evidenceMonthly)]}};
    return [rebate,financing];
  }
  const api={expand};
  if(typeof module==="object" && module.exports)module.exports=api;
  else root.PaybackMerchantSchedules=api;
})(typeof window==="object"?window:globalThis);
