const {test} = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const source = fs.readFileSync("app-web/app.js", "utf8");

function app(merchantCategories) {
  const context = {
    normalizeDayName: value => String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(),
    PaybackTarjeteaCategories: {categoryOrder: ["Electrodom\u00e9sticos", "Tecnolog\u00eda", "Estaciones de servicio", "Educaci\u00f3n"], merchantCategories},
    state: {activeCategory: "Todas"}, PREMIUM_CATEGORY: "Black",
  };
  vm.runInNewContext(
    source.slice(source.indexOf("const CATEGORY_GROUPS ="), source.indexOf("const METRO_AREA_TERMS =")) +
    source.slice(source.indexOf("function getPromoCategoryGroup("), source.indexOf("function renderCategoryIcon(")) +
    source.slice(source.indexOf("function matchesCategory("), source.indexOf("function sectionPromotions(")),
    context,
  );
  return context;
}

test("verified exact merchant takes Tarjetea's category without changing terms or id", () => {
  const a = app({compumarket: "Electrodom\u00e9sticos", puma: "Estaciones de servicio"});
  const promo = Object.freeze({id: "ce84ef9f687b38be", category: "Combustible", merchant_name: "COMpuMARKET", benefit_summary: "Hasta 12 cuotas sin intereses"});
  a.state.activeCategory = "Estaciones de servicio";
  assert.equal(a.matchesCategory(promo), false);
  assert.equal(a.matchesCategory({merchant_name: "Puma", category: "Combustible"}), true);
  a.state.activeCategory = "Electrodom\u00e9sticos";
  assert.equal(a.matchesCategory(promo), true);
  assert.equal(promo.category, "Combustible");
  assert.equal(promo.id, "ce84ef9f687b38be");
});

test("official exact sector remains usable and ambiguous or missing merchant is not guessed", () => {
  const a = app({compumarket: "Electrodom\u00e9sticos"});
  assert.equal(a.getPromoCategoryGroup({merchant_name: "Otro surtidor", category: "Combustible"}), "Estaciones de servicio");
  assert.equal(a.getPromoCategoryGroup({merchant_name: "Un instituto", category: "Educaci\u00f3n"}), "Educaci\u00f3n");
  assert.equal(a.getPromoCategoryGroup({merchant_name: "CompuMarket Express", category: "Tecnolog\u00eda"}), "Tecnolog\u00eda");
  assert.ok(a.getCategoryOrder("Electrodom\u00e9sticos") < a.getCategoryOrder("Tecnolog\u00eda"));
});

test("Puma clothing does not absorb the distinct GNB fuel campaign", () => {
  const a = app({puma: "Indumentaria", "puma energy": "Estaciones de servicio"});
  const merchant_name = "Puma";
  assert.equal(a.getPromoCategoryGroup({merchant_name, category: "Combustible", bank: "GNB",
    source_url: "https://www.beneficiosbancognb.com.py/v2/beneficios/categorias/579"}), "Estaciones de servicio");
  assert.equal(a.getPromoCategoryGroup({merchant_name, category: "Comercios", bank: "Sudameris"}), "Indumentaria");
});
