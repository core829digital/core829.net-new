---
slug: szybkosc-strony-core-web-vitals
title: "Szybkość strony: trzy metryki, które naprawdę się liczą"
description: "LCP, INP i CLS bez żargonu: co mierzą, jakie progi Google uznaje za dobre oraz pięć kontroli, które zrobisz dziś, by sprawdzić, czy Twoja strona jest wolna."
date: 2026-12-01
tags: [Wydajność, SEO]
author: Zespół CORE829
---

Wolną stronę zauważa się nie po wyniku w narzędziu, tylko wtedy, gdy klient dotyka przycisku i nic się nie dzieje albo gdy czytany tekst przeskakuje w dół, bo doładował się obraz. Google ujęło to doświadczenie w trzech metrykach zwanych **Core Web Vitals**. Na początek tylko na nie warto patrzeć.

## Trzy metryki prostymi słowami

**LCP (Largest Contentful Paint): jak długo pojawia się główna treść.** To moment, w którym staje się widoczny największy element na ekranie (zwykle obraz otwierający lub nagłówek). Próg uznawany za „dobry”: **2,5 sekundy lub mniej**.

**INP (Interaction to Next Paint): jak szybko strona reaguje na dotyk.** Mierzy opóźnienie między dotknięciem lub kliknięciem a widoczną reakcją. Próg „dobry”: **200 milisekund lub mniej**.

**CLS (Cumulative Layout Shift): jak bardzo strona „skacze” podczas ładowania.** Liczba bez jednostki: im niższa, tym stabilniejsza strona. Próg „dobry”: **0,1 lub mniej**.

Progi dotyczą 75. percentyla rzeczywistych wizyt, a nie jednorazowego testu na Twoim szybkim komputerze.

## Dlaczego to ważne dla Ciebie

- To dane prawdziwych odwiedzających: jeśli większość osób korzysta ze średniej klasy telefonów w sieciach komórkowych, liczy się ich doświadczenie, a nie Twoje.
- Należą do sygnałów, które Google bierze pod uwagę, oceniając komfort korzystania ze strony. Same nie wyniosą Cię na szczyt wyników, ale wolna strona zaczyna z gorszej pozycji.
- Przede wszystkim: wolna, niestabilna strona zniechęca ludzi do pozostania, a każde wyjście to o jedno zapytanie mniej.

## Pięć kontroli na dziś

1. **Otwórz PageSpeed Insights** (pagespeed.web.dev), wpisz adres swojej najważniejszej podstrony i spójrz najpierw na sekcję „dane od rzeczywistych użytkowników”, jeśli jest dostępna, a potem na test laboratoryjny.
2. **Przyjrzyj się obrazom.** Najczęstszą przyczyną wysokiego LCP są ogromne zdjęcia wgrane dokładnie takie, jakie wyszły z aparatu. Powinny być przeskalowane i w nowoczesnym formacie (WebP lub AVIF), z zadeklarowaną szerokością i wysokością.
3. **Policz skrypty zewnętrzne.** Czat, piksele reklamowe, mapy, wtyczki społecznościowe: każdy z nich dokłada pracy telefonowi odwiedzającego. Zostaw tylko to, z czego naprawdę korzystasz, i ładuj po treści.
4. **Szukaj przesunięć układu.** Załaduj stronę ponownie z ograniczonym łączem (narzędzia deweloperskie → sieć → „Fast 3G”): jeśli coś się przesuwa podczas ładowania, nie zarezerwowano miejsca na obrazy, banery lub czcionki.
5. **Wypróbuj na prawdziwym telefonie.** Dotknij każdego głównego przycisku: czy reaguje od razu? Jeśli opóźnienie jest zauważalne, masz problem z INP.

## Czego nie robić

- **Nie goń za wynikiem 100 na 100.** Wyniki laboratoryjne zmieniają się z testu na test; liczą się trzy metryki na danych rzeczywistych.
- **Nie zaczynaj od wtyczki „przyspieszającej”.** Często dodaje własny kod; najpierw usuń to, co zbędne.
- **Nie optymalizuj tylko strony głównej, zapominając o reszcie.** Podstrony, które przynoszą zapytania (usługi, rezerwacja), trzeba mierzyć tak samo jak pierwszą.

## Jak pracujemy

W projektach CORE829 szybkość jest wymaganiem wyjściowym, a nie ostatnim szlifem: strony statyczne tam, gdzie to możliwe, zoptymalizowane obrazy, odroczone ładowanie tego, co nie jest potrzebne od razu, oraz końcowa kontrola na wersji produkcyjnej, na telefonie i komputerze. Jeśli chcesz wiedzieć, jak wypada dziś Twoja strona, [napisz do nas](/contatti): wyślemy Ci krótkie podsumowanie trzech metryk i pierwsze rzeczy do poprawy.
