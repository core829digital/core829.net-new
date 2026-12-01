import { test } from "node:test";
import assert from "node:assert/strict";
import { categorizeLead, categoryFromField, categoryNote } from "../lib/leadCategory.ts";

const c = (svc: string, msg: string) => categorizeLead(svc, msg);
test("chiave e nomi del modulo", () => {
  assert.equal(categoryFromField("webapp"), "webapp");
  assert.equal(categoryFromField("E-commerce"), "ecommerce");
  assert.equal(categoryFromField("Server Personalizzati"), "server");
  assert.equal(categoryFromField("cybersecurity"), "cybersecurity");
  assert.equal(categoryFromField("Custom Servers"), "server");
  assert.equal(categoryFromField("SEO Indexing"), "seo");
  assert.equal(categoryFromField(""), null);
  assert.equal(categoryFromField("Altro"), null);
  assert.equal(categoryFromField("custom"), "custom");
  assert.equal(categoryFromField("Analisi personalizzata"), "custom");
  assert.equal(categoryFromField("ai"), "ai");
  assert.equal(categoryFromField("events"), "events");
});
test("riconoscimento dal messaggio", () => {
  const cases: [string, string][] = [
    ["Vorrei aprire un negozio online per vendere i miei vini, magari con Shopify", "E-commerce"],
    ["Ciao, ci serve un penetration test sul nostro sito, temiamo vulnerabilità", "Cybersecurity"],
    ["Mi serve una workstation con due GPU NVIDIA per rendering", "Server Personalizzati"],
    ["Vogliamo un chatbot con intelligenza artificiale per il customer care", "AI per aziende"],
    ["We want to automate invoicing with our CRM via API integration", "Automazioni B2B"],
    ["Cerchiamo un gestionale web su misura con area riservata per i clienti", "Creazione WebApp"],
    ["Vorremmo migliorare il posizionamento su Google, siamo in seconda pagina", "Indicizzazione SEO"],
    ["Ci servono campagne Meta Ads e gestione Instagram", "Marketing a 360 Gradi (Organico e Paid)"],
    ["Fotografo e videomaker per il nostro evento aziendale", "Foto e video per eventi"],
    ["Rifare il sito web della nostra azienda, restyling completo", "Creazione WebDesign"],
    ["Vreau un magazin online pentru produsele mele", "E-commerce"],
    ["Necesitamos una tienda online", "E-commerce"],
    ["Wir brauchen einen Penetration Test", "Cybersecurity"],
  ];
  for (const [msg, label] of cases) assert.equal(c("", msg).label, label, msg);
});
test("«ai» minuscolo italiano non è AI", () => {
  assert.notEqual(c("", "Scrivo ai vostri uffici per un sito web nuovo").label, "AI per aziende");
  assert.equal(c("", "We need an AI assistant").label, "AI per aziende");
});
test("scelta del modulo prevale, gli altri servizi sono citati", () => {
  const r = c("ecommerce", "Negozio online e poi campagne Google Ads e SEO");
  assert.equal(r.label, "E-commerce");
  assert.equal(r.source, "form");
  assert.ok(r.others.includes("Indicizzazione SEO") && r.others.includes("Marketing a 360 Gradi (Organico e Paid)"));
  assert.match(categoryNote(r), /^\[Citati anche: /);
});
test("nessuna categoria", () => {
  const r = c("", "Buongiorno, vorrei un preventivo, grazie");
  assert.equal(r.label, "");
  assert.equal(r.source, null);
  assert.equal(categoryNote(r), "");
  assert.match(categoryNote(c("", "negozio online")), /riconosciuto dal testo/);
});
