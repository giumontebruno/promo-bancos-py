// Banco Basa terms, December 11–13. Each card tier has a campaign-wide limit.
(function(root) {
  const source = "https://bancobasa.com.py/storage/app/media/pdf/bases-condiciones/tarjetas-institucionales/diciembre%202026/BASA%20SHOPPING%20FEST.pdf";
  const malls = [
    "Shopping del Sol", "Shopping Mariano", "Shopping Mariscal", "Shopping Multiplaza",
    "Paseo La Galería", "Pinedo Shopping", "Shopping San Lorenzo", "Fuente Shopping",
    "Shopping América", "Shopping Costanera", "Shopping Dubái", "Shopping Fuente",
    "Shopping La Rural", "Shopping Lago", "Shopping Miller", "Shopping París",
    "Shopping Transchaco", "Villa Morra Shopping", "D Shopping", "Distrito Perseverancia",
    "Mall Excelsior", "Paseo 1811", "Century Plaza", "Paseo Vía Allegra",
    "Paseo Alameda", "Plaza Madero", "Plaza Norte", "Estación Los Jardines"
  ];
  const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const fmt = amount => new Intl.NumberFormat("de-DE").format(amount);
  const tiers = [["Oro",1200000],["Black",3000000]];
  const exclusions = ["No aplica a compras por web, app o cupones. No se acumula con otras promociones."];
  const days = ["viernes", "sábado", "domingo"];
  const start = "2026-12-11", end = "2026-12-13";
  const rows = malls.flatMap(name => tiers.map(([tier, cap]) => {
    const card = "Mastercard crédito " + tier;
    const scope = "Compras presenciales en comercios dentro de " + name + "; solo POS Infonet (Bancard).";
    const purchase = "Tope de compra de la promoción: Gs. " + fmt(cap) + ".";
    const refund = "Reintegro máximo: Gs. " + fmt(cap/2) + ".";
    return {
      id: "basa-202612-shopping-fest-" + slug(name) + "-" + tier.toLowerCase(),
      bank:"Basa", category:"Shoppings", merchant_name:name, merchant_locations_or_group:name,
      benefit_type:"reintegro", benefit_summary:"50% de reintegro", percentages:["50%"],
      offer_label:card, verified_cards:card,
      raw_detail:[scope,...exclusions].join(" "), validity:"Del 11/12/2026 al 13/12/2026",
      caps_and_minimums:purchase+" "+refund+" El tope no se renueva por shopping.",
      source_url:source, source_page_url:source, source_document_url:source, source_verification:"verified",
      promotion_days:days, day_text:"Del 11 al 13 de diciembre", month_days:[], ordinal_weekdays:[], last_days_of_month:0,
      terms:{version:1,starts_on:start,ends_on:end,conflicting_dates:false,cards:[card],
        limits:[{kind:"purchase",amount:cap,currency:"PYG",period:"monthly",evidence:purchase},
          {kind:"refund",amount:cap/2,currency:"PYG",period:"monthly",evidence:refund}],
        exclusions,additional:[scope],issues:[],status:"parsed"}
    };
  }));
  function add(existing) {
    if (existing.some(row => row.bank==="Basa" && [row.source_url,row.source_document_url].includes(source))) return existing;
    return existing.concat(rows);
  }
  const api={add};
  if(typeof module==="object"&&module.exports)module.exports=api;else root.PaybackBasaShopping=api;
})(typeof window==="object"?window:globalThis);
