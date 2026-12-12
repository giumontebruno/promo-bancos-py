// Merchant-specific tiers verified in Banco Atlas's artwork.
(function(root) {
  "use strict";
  const configs = {
  "9719137a3d56ccbb": {
    "url": "https://www.bancoatlas.com.py/web/Tiendas%20adheridas%20Mariscal.jpg",
    "mall": "Shopping Mariscal",
    "day": "miércoles",
    "start": "2026-02-04",
    "end": "2027-01-27",
    "groups": [
      [
        20,
        3,
        [
          "Maestro",
          "Raphaella Booz",
          "Albertina",
          "Eneache",
          "Denoir",
          "Champs Elysées",
          "Havaianas",
          "Aéropostale",
          "Martel",
          "American Look",
          "Daniel Cassin",
          "Nice",
          "New Balance",
          "Timberland",
          "Eureka Kids",
          "CAT",
          "Parfois",
          "Isadora",
          "Óptica Carrón",
          "Match",
          "Puma",
          "Sport House",
          "TL Sports & Outdoors",
          "Patrol",
          "Skechers",
          "Odette Jewels",
          "Joyería Armele",
          "Indio",
          "Discovery",
          "Rondina",
          "O Boticário",
          "Outdoors",
          "Alemania Cell",
          "NASA Jeans",
          "iMarket",
          "Kérastase",
          "Maybelline"
        ]
      ],
      [
        20,
        12,
        [
          "Nueva Americana",
          "Prüne"
        ]
      ],
      [
        10,
        3,
        [
          "Verónica Torres"
        ]
      ]
    ]
  },
  "e5e058339b15df8e": {
    "url": "https://www.bancoatlas.com.py/web/Tiendas%20adheridas%20Pinedo.jpg",
    "mall": "Pinedo Shopping",
    "day": "viernes",
    "start": "2026-03-20",
    "end": "2027-02-26",
    "groups": [
      [
        20,
        3,
        [
          "Martel",
          "Nice",
          "New Balance",
          "Puma",
          "Eneache",
          "Jean Vernier",
          "Maestro",
          "Eskala",
          "Guess",
          "Patrol",
          "Timberland",
          "Pampero",
          "Urban Haus",
          "TL Sports & Outdoors",
          "CAT",
          "Verdad Consecuencia",
          "SPH",
          "Traffic London",
          "Fuschia",
          "RYC Electrónica",
          "Compumarket",
          "Tienda Móvil",
          "Alemania Cell",
          "Óptica Visión",
          "Dresspa",
          "Indio",
          "Jeep",
          "Crocs"
        ]
      ],
      [
        15,
        3,
        [
          "Aphrodite",
          "Lupo"
        ]
      ],
      [
        10,
        3,
        [
          "Skechers",
          "Ambos"
        ]
      ]
    ]
  }
};
  const norm = value => String(value || "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  function expand(promo) {
    const c=configs[promo.id];
    if (!c || promo.bank!=="Atlas" || promo.source_url!==c.url || promo.terms?.starts_on!==c.start || promo.terms?.ends_on!==c.end) return [promo];
    const scope="Solo en locales del listado de " + c.mall + ", con tarjetas de crédito Atlas y POS de la Red Infonet.";
    const minimum="Compra mínima de Gs. 200.000 solo para cuotas; se solicitan en caja.";
    const exclusions=promo.terms.exclusions || [];
    const raw=scope + " Consumo personal. " + exclusions.join(". ");
    const range = iso => iso.split("-").reverse().join("/");
    const base={...promo,merchant_name:c.mall,merchant_locations_or_group:c.mall,
      day_text:"Los "+c.day,promotion_days:[c.day],ordinal_weekdays:[],month_days:[],last_days_of_month:0,
      validity:"Del "+range(c.start)+" al "+range(c.end),verified_cards:"Tarjetas de crédito Atlas"};
    return c.groups.flatMap(([rate,n,names],i) => {
      const directory=names.map(name=>[norm(name),{name,scopes:[c.mall+(["Puma","Sport House"].includes(name) && c.mall==="Shopping Mariscal" ? " (excluye productos CCP, APF y Libertad)" : "")]}]);
      const common={...base,gnb702Merchants:directory};
      const terms={...promo.terms,cards:["Tarjetas de crédito Atlas"],additional:[scope],limits:[]};
      return [
        {...common,id:i?promo.id+"-d"+i:promo.id,benefit_type:"descuento",percentages:[rate+"%"],
          benefit_summary:rate+"% de descuento en caja",caps_and_minimums:"",raw_detail:raw+" Descuento aplicado en caja.",terms},
        {...common,id:promo.id+"-c"+i,benefit_type:"cuotas_sin_intereses",percentages:[],
          benefit_summary:"Hasta "+n+" cuotas sin intereses",caps_and_minimums:minimum,raw_detail:raw+" "+minimum,
          terms:{...terms,limits:[{kind:"minimum",amount:200000,currency:"PYG",period:null,evidence:minimum}]}},
      ];
    });
  }
  const api={expand};
  if(typeof module==="object" && module.exports)module.exports=api;else root.PaybackAtlasShopping=api;
})(typeof window==="object"?window:globalThis);
