---
slug: viteza-site-ului-core-web-vitals
title: "Viteza site-ului: cele trei metrici care contează"
description: "LCP, INP și CLS explicate fără jargon: ce măsoară, pragurile bune pentru Google și cinci verificări pe care le puteți face azi ca să aflați dacă site-ul este lent."
date: 2026-12-01
tags: [Performanță, SEO]
author: Echipa CORE829
---

Un site lent nu se recunoaște după scorul unui instrument: se simte atunci când un client apasă un buton și nu se întâmplă nimic sau când textul pe care îl citea sare în jos pentru că a apărut o imagine. Google a rezumat această experiență în trei metrici numite **Core Web Vitals**. Sunt singurele la care ar trebui să vă uitați la început.

## Cele trei metrici, pe înțelesul tuturor

**LCP (Largest Contentful Paint): cât durează până apare conținutul principal.** Este momentul în care cel mai mare element de pe ecran (de obicei imaginea de început sau titlul) devine vizibil. Prag considerat „bun”: **2,5 secunde sau mai puțin**.

**INP (Interaction to Next Paint): cât de pregătit este site-ul când îl atingeți.** Măsoară întârzierea dintre o atingere sau un clic și răspunsul vizibil. Prag „bun”: **200 de milisecunde sau mai puțin**.

**CLS (Cumulative Layout Shift): cât se mișcă pagina în timpul încărcării.** Un număr fără unitate de măsură: cu cât este mai mic, cu atât pagina este mai stabilă. Prag „bun”: **0,1 sau mai puțin**.

Pragurile se aplică percentilei 75 a vizitelor reale, nu unui test izolat făcut pe calculatorul dumneavoastră rapid.

## De ce contează pentru dumneavoastră

- Sunt date reale ale vizitatorilor: dacă majoritatea oamenilor folosesc telefoane de gamă medie pe rețele mobile, aceea este experiența care contează, nu a dumneavoastră.
- Se numără printre semnalele pe care Google le ia în calcul când evaluează experiența paginii. Singure nu vă vor aduce în fruntea rezultatelor, dar un site lent pornește dezavantajat.
- Mai ales: o pagină lentă și instabilă îi face pe oameni să plece, iar fiecare plecare înseamnă o solicitare în minus.

## Cinci verificări de făcut azi

1. **Deschideți PageSpeed Insights** (pagespeed.web.dev), introduceți adresa celei mai importante pagini și priviți mai întâi secțiunea „date de la utilizatori reali”, dacă apare, apoi testul de laborator.
2. **Uitați-vă la imagini.** Cea mai frecventă cauză a unui LCP ridicat sunt fotografiile uriașe, încărcate exact așa cum au ieșit din aparat. Ar trebui redimensionate și într-un format modern (WebP sau AVIF), cu lățimea și înălțimea declarate.
3. **Numărați scripturile terțe.** Chat, pixeli de publicitate, hărți, widgeturi sociale: fiecare adaugă muncă pe telefonul vizitatorului. Păstrați doar ce folosiți cu adevărat și încărcați-l după conținut.
4. **Căutați deplasările de aspect.** Reîncărcați pagina cu o conexiune limitată (instrumente pentru dezvoltatori → rețea → „Fast 3G”): dacă ceva se mișcă în timpul încărcării, nu este rezervat spațiu pentru imagini, bannere sau fonturi.
5. **Încercați pe un telefon, pe bune.** Atingeți fiecare buton principal: răspunde imediat? Dacă există o întârziere vizibilă, aveți o problemă de INP.

## Ce să nu faceți

- **Nu urmăriți scorul 100 din 100.** Scorurile de laborator se schimbă de la un test la altul; contează cele trei metrici pe date reale.
- **Nu adăugați un plugin „accelerator” ca prim pas.** Adesea aduce cod propriu; eliminați mai întâi ce este de prisos.
- **Nu optimizați doar pagina de start, uitând restul.** Paginile care aduc solicitări (servicii, rezervări) trebuie măsurate la fel de mult ca prima.

## Cum lucrăm

În proiectele CORE829 viteza este o cerință de pornire, nu o retușare finală: pagini statice acolo unde se poate, imagini optimizate, încărcare amânată a ceea ce nu este necesar imediat și o verificare finală pe versiunea de producție, pe telefon și pe desktop. Dacă doriți să aflați unde se află site-ul dumneavoastră astăzi, [scrieți-ne](/contatti): vă trimitem un scurt rezumat al celor trei metrici și primele lucruri de corectat.
