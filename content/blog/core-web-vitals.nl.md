---
slug: websitesnelheid-core-web-vitals
title: "Websitesnelheid: de drie metrics die echt tellen"
description: "LCP, INP en CLS zonder jargon uitgelegd: wat ze meten, welke drempels Google goed vindt en vijf controles om vandaag te zien of uw site traag is."
date: 2026-12-01
tags: [Performance, SEO]
author: CORE829 Team
---

Een trage website merkt u niet aan de score van een tool: u merkt hem als een klant op een knop tikt en er niets gebeurt, of als de tekst die iemand las omlaag springt omdat er een afbeelding binnenkomt. Google heeft deze ervaring samengevat in drie metrics, de **Core Web Vitals**. Het zijn de enige waar u om te beginnen naar hoeft te kijken.

## De drie metrics, in gewone woorden

**LCP (Largest Contentful Paint): hoe lang het duurt voordat de hoofdinhoud verschijnt.** Het is het moment waarop het grootste element op het scherm (meestal de openingsafbeelding of de kop) zichtbaar wordt. Drempel die als "goed" geldt: **2,5 seconden of minder**.

**INP (Interaction to Next Paint): hoe vlot de site reageert als u hem aanraakt.** Het meet de vertraging tussen een tik of klik en de zichtbare reactie. Drempel voor "goed": **200 milliseconden of minder**.

**CLS (Cumulative Layout Shift): hoeveel de pagina beweegt tijdens het laden.** Een getal zonder eenheid: hoe lager, hoe stabieler de pagina. Drempel voor "goed": **0,1 of minder**.

De drempels gelden voor het 75e percentiel van echte bezoeken, niet voor een eenmalige test op uw snelle computer.

## Waarom het voor u belangrijk is

- Het zijn gegevens van echte bezoekers: als de meeste mensen een telefoon uit het middensegment op mobiele netwerken gebruiken, telt die ervaring en niet de uwe.
- Ze behoren tot de signalen die Google meeweegt bij de beoordeling van de pagina-ervaring. Op zichzelf brengen ze u niet bovenaan de resultaten, maar een trage site begint met een achterstand.
- Bovenal: een trage, onstabiele pagina jaagt mensen weg, en elk vertrek is een aanvraag minder.

## Vijf controles voor vandaag

1. **Open PageSpeed Insights** (pagespeed.web.dev), voer het adres van uw belangrijkste pagina in en kijk eerst naar het onderdeel "gegevens van echte gebruikers", als dat wordt getoond, en daarna naar de labtest.
2. **Bekijk de afbeeldingen.** De meest voorkomende oorzaak van een hoge LCP zijn enorme foto's die precies zo zijn geüpload als ze uit de camera kwamen. Ze moeten zijn verkleind en in een modern formaat staan (WebP of AVIF), met opgegeven breedte en hoogte.
3. **Tel de scripts van derden.** Chat, advertentiepixels, kaarten, socialemediawidgets: elk daarvan geeft de telefoon van de bezoeker extra werk. Houd alleen over wat u echt gebruikt en laad het na de inhoud.
4. **Zoek naar verschuivingen in de lay-out.** Laad de pagina opnieuw met een vertraagde verbinding (ontwikkelaarstools → netwerk → "Fast 3G"): als er iets verschuift tijdens het laden, is er geen ruimte gereserveerd voor afbeeldingen, banners of lettertypen.
5. **Probeer het echt op een telefoon.** Tik op elke hoofdknop: reageert hij meteen? Als er een merkbare vertraging is, heeft u een INP-probleem.

## Wat u beter niet doet

- **Jaag niet op 100 van de 100.** Labscores verschillen van test tot test; wat telt zijn de drie metrics op echte gegevens.
- **Voeg niet als eerste stap een "versneller"-plugin toe.** Die voegt vaak zelf extra code toe; verwijder eerst wat overbodig is.
- **Optimaliseer niet de homepage en vergeet de rest.** De pagina's die aanvragen opleveren (diensten, boeken) moeten net zo goed worden gemeten als de eerste.

## Zo werken wij

Bij CORE829-projecten is snelheid een uitgangspunt, geen afwerking: waar mogelijk statische pagina's, geoptimaliseerde afbeeldingen, uitgestelde lading van wat niet direct nodig is en een eindcontrole op een productiebuild, op telefoon en desktop. Wilt u weten waar uw site vandaag staat? [Schrijf ons](/contatti): we sturen u een kort overzicht van de drie metrics en de eerste dingen die moeten worden verbeterd.
