---
slug: website-geschwindigkeit-core-web-vitals
title: "Website-Speed: die drei Kennzahlen, auf die es ankommt"
description: "LCP, INP und CLS ohne Fachjargon erklärt: was sie messen, welche Schwellenwerte Google als gut ansieht und fünf Checks, um Ihre Seite heute zu prüfen."
date: 2026-12-01
tags: [Performance, SEO]
author: CORE829-Team
---

Eine langsame Website erkennen Sie nicht am Wert eines Tools: Sie merken es, wenn ein Kunde auf eine Schaltfläche tippt und nichts passiert, oder wenn der Text, den er gerade liest, nach unten springt, weil ein Bild nachgeladen wurde. Google hat diese Erfahrung in drei Kennzahlen zusammengefasst, die **Core Web Vitals**. Für den Anfang sind es die einzigen, die Sie im Blick haben sollten.

## Die drei Kennzahlen in einfachen Worten

**LCP (Largest Contentful Paint): wie lange der Hauptinhalt braucht, um zu erscheinen.** Es ist der Moment, in dem das größte Element auf dem Bildschirm (meist das Titelbild oder die Überschrift) sichtbar wird. Als „gut“ gilt ein Wert von **2,5 Sekunden oder weniger**.

**INP (Interaction to Next Paint): wie reaktionsbereit die Website ist, wenn Sie sie berühren.** Gemessen wird die Verzögerung zwischen einem Tippen oder Klicken und der sichtbaren Reaktion. Als „gut“ gilt ein Wert von **200 Millisekunden oder weniger**.

**CLS (Cumulative Layout Shift): wie stark sich die Seite beim Laden bewegt.** Eine Zahl ohne Einheit: Je niedriger, desto stabiler die Seite. Als „gut“ gilt ein Wert von **0,1 oder weniger**.

Die Schwellenwerte beziehen sich auf das 75. Perzentil realer Besuche, nicht auf einen einmaligen Test auf Ihrem schnellen Rechner.

## Warum das für Sie wichtig ist

- Es sind echte Besucherdaten: Wenn die meisten Menschen Smartphones der Mittelklasse im Mobilfunknetz nutzen, zählt diese Erfahrung, nicht Ihre eigene.
- Sie gehören zu den Signalen, die Google bei der Bewertung der Seitenerfahrung berücksichtigt. Allein bringen sie Sie nicht an die Spitze der Ergebnisse, aber eine langsame Website startet mit einem Nachteil.
- Vor allem aber: Eine langsame, unruhige Seite lässt Menschen abspringen, und jeder Absprung ist eine Anfrage weniger.

## Fünf Checks für heute

1. **Öffnen Sie PageSpeed Insights** (pagespeed.web.dev), geben Sie die Adresse Ihrer wichtigsten Seite ein und sehen Sie sich zuerst den Abschnitt „Echtnutzerdaten“ an, falls vorhanden, danach den Labortest.
2. **Schauen Sie sich die Bilder an.** Die häufigste Ursache für einen hohen LCP sind riesige Fotos, die genau so hochgeladen wurden, wie sie aus der Kamera kamen. Sie sollten verkleinert sein und in einem modernen Format vorliegen (WebP oder AVIF), mit angegebener Breite und Höhe.
3. **Zählen Sie die Skripte von Drittanbietern.** Chat, Werbe-Pixel, Karten, Social-Widgets: Jedes davon bedeutet zusätzliche Arbeit für das Smartphone des Besuchers. Behalten Sie nur, was Sie wirklich nutzen, und laden Sie es nach dem Inhalt.
4. **Suchen Sie nach Layout-Verschiebungen.** Laden Sie die Seite mit gedrosselter Verbindung neu (Entwicklerwerkzeuge → Netzwerk → „Fast 3G“): Bewegt sich beim Laden etwas, wird für Bilder, Banner oder Schriften kein Platz reserviert.
5. **Probieren Sie es auf einem echten Smartphone.** Tippen Sie jede wichtige Schaltfläche an: Reagiert sie sofort? Bei spürbarer Verzögerung haben Sie ein INP-Problem.

## Was Sie lassen sollten

- **Jagen Sie nicht 100 von 100 Punkten nach.** Laborwerte schwanken von Test zu Test; entscheidend sind die drei Kennzahlen auf Basis echter Daten.
- **Installieren Sie nicht als Erstes ein „Beschleuniger“-Plugin.** Es bringt oft eigenen Code mit; entfernen Sie zuerst das Überflüssige.
- **Optimieren Sie nicht nur die Startseite und vergessen den Rest.** Die Seiten, die Anfragen bringen (Leistungen, Buchung), müssen genauso gemessen werden wie die erste.

## So arbeiten wir

In CORE829-Projekten ist Geschwindigkeit eine Anforderung von Anfang an, kein Feinschliff am Ende: statische Seiten, wo es möglich ist, optimierte Bilder, verzögertes Laden dessen, was nicht sofort gebraucht wird, und eine abschließende Prüfung auf einem Produktions-Build, auf Smartphone und Desktop. Wenn Sie wissen möchten, wo Ihre Website heute steht, [schreiben Sie uns](/contatti): Wir schicken Ihnen eine kurze Zusammenfassung der drei Kennzahlen und der ersten Maßnahmen.
