---
slug: velocita-del-sito-core-web-vitals
title: "Velocità del sito: le tre metriche che contano davvero (e come controllarle in cinque minuti)"
description: "LCP, INP e CLS spiegati senza gergo: cosa misurano, quali sono le soglie indicate da Google e i cinque controlli che puoi fare oggi per capire se il tuo sito è lento."
date: 2026-12-01
tags: [Performance, SEO]
author: Team CORE829
---

Un sito lento non si nota dal punteggio di uno strumento: si nota quando un cliente tocca un pulsante e non succede niente, o quando il testo che stava leggendo salta in basso perché è arrivata un'immagine. Google ha riassunto questa esperienza in tre metriche, chiamate **Core Web Vitals**. Sono le uniche che dovresti guardare per cominciare.

## Le tre metriche, in parole semplici

**LCP (Largest Contentful Paint): quanto ci mette a comparire il contenuto principale.** È il momento in cui l'elemento più grande della schermata (di solito l'immagine di apertura o il titolo) è visibile. Soglia indicata come «buona»: **2,5 secondi o meno**.

**INP (Interaction to Next Paint): quanto è pronto il sito quando lo tocchi.** Misura il ritardo tra un tocco o un clic e la risposta visibile. Soglia «buona»: **200 millisecondi o meno**.

**CLS (Cumulative Layout Shift): quanto si muove la pagina mentre si carica.** Un numero senza unità: più è basso, più la pagina è stabile. Soglia «buona»: **0,1 o meno**.

Le soglie valgono per il 75% delle visite reali, non per la prova fatta una volta sul tuo computer veloce.

## Perché ti riguarda

- Sono dati reali di visitatori: se la maggior parte delle persone usa telefoni di fascia media su rete mobile, conta quell'esperienza, non la tua.
- Fanno parte dei segnali che Google considera nella valutazione dell'esperienza di pagina. Da soli non portano in cima ai risultati, ma un sito lento parte in svantaggio.
- Soprattutto: una pagina lenta e instabile fa abbandonare, e ogni abbandono è una richiesta in meno.

## Cinque controlli da fare oggi

1. **Apri PageSpeed Insights** (pagespeed.web.dev), inserisci l'indirizzo della tua pagina più importante e guarda prima la sezione «dati reali degli utenti», se presente, poi la prova di laboratorio.
2. **Guarda le immagini.** Le cause più frequenti di un LCP alto sono fotografie enormi caricate così come escono dalla macchina fotografica. Devono essere ridimensionate e in formato moderno (WebP o AVIF), con larghezza e altezza dichiarate.
3. **Conta gli script di terze parti.** Chat, pixel pubblicitari, mappe, widget social: ognuno aggiunge lavoro al telefono del visitatore. Tieni solo ciò che usi davvero e caricalo dopo il contenuto.
4. **Cerca i salti di layout.** Ricarica la pagina con la connessione rallentata (strumenti per sviluppatori → rete → «3G veloce»): se qualcosa si sposta mentre carica, mancano le dimensioni riservate a immagini, banner o caratteri.
5. **Prova da telefono, davvero.** Tocca ogni pulsante principale: risponde subito? Se c'è un ritardo percepibile, stai guardando un problema di INP.

## Cosa non fare

- **Non inseguire il 100 su 100.** Il punteggio di laboratorio cambia da una prova all'altra; contano le tre metriche sui dati reali.
- **Non aggiungere un plugin «acceleratore» come prima mossa.** Spesso aggiunge a sua volta codice; prima si toglie il superfluo.
- **Non ottimizzare la home e dimenticare il resto.** Le pagine che portano contatti (servizi, prenotazione) vanno misurate quanto la prima.

## Come lavoriamo noi

Nei progetti CORE829 la velocità è un requisito di partenza, non una rifinitura: pagine statiche dove possibile, immagini ottimizzate, caricamento differito di ciò che non serve subito, e una verifica finale su una build di produzione, su telefono e desktop. Se vuoi sapere dove si trova oggi il tuo sito, [scrivici](/contatti): ti mandiamo un breve resoconto delle tre metriche e dei primi interventi.
