---
slug: velocidad-web-core-web-vitals
title: "Velocidad web: las tres métricas que importan de verdad"
description: "LCP, INP y CLS explicados sin jerga: qué miden, los umbrales que Google considera buenos y cinco comprobaciones para saber hoy mismo si su web es lenta."
date: 2026-12-01
tags: [Rendimiento, SEO]
author: Equipo CORE829
---

Una web lenta no se nota por la puntuación de una herramienta: se nota cuando un cliente pulsa un botón y no pasa nada, o cuando el texto que estaba leyendo salta hacia abajo porque ha llegado una imagen. Google resumió esta experiencia en tres métricas llamadas **Core Web Vitals**. Son las únicas que conviene mirar para empezar.

## Las tres métricas, con palabras sencillas

**LCP (Largest Contentful Paint): cuánto tarda en aparecer el contenido principal.** Es el momento en que el elemento más grande de la pantalla (normalmente la imagen de portada o el titular) se hace visible. Umbral considerado «bueno»: **2,5 segundos o menos**.

**INP (Interaction to Next Paint): lo preparada que está la web cuando la toca.** Mide el retraso entre un toque o clic y la respuesta visible. Umbral «bueno»: **200 milisegundos o menos**.

**CLS (Cumulative Layout Shift): cuánto se mueve la página mientras carga.** Es un número sin unidad: cuanto más bajo, más estable es la página. Umbral «bueno»: **0,1 o menos**.

Los umbrales se aplican al percentil 75 de las visitas reales, no a una prueba puntual en su ordenador rápido.

## Por qué le importa

- Son datos de visitantes reales: si la mayoría usa móviles de gama media con redes móviles, esa es la experiencia que cuenta, no la suya.
- Están entre las señales que Google tiene en cuenta al valorar la experiencia de página. Por sí solas no le llevarán a lo más alto de los resultados, pero una web lenta parte con desventaja.
- Sobre todo: una página lenta e inestable hace que la gente se marche, y cada abandono es una solicitud menos.

## Cinco comprobaciones para hoy

1. **Abra PageSpeed Insights** (pagespeed.web.dev), introduzca la dirección de su página más importante y mire primero la sección de «datos de usuarios reales», si aparece, y después la prueba de laboratorio.
2. **Revise las imágenes.** La causa más frecuente de un LCP alto son fotografías enormes subidas tal como salieron de la cámara. Deben redimensionarse y estar en un formato moderno (WebP o AVIF), con el ancho y el alto declarados.
3. **Cuente los scripts de terceros.** Chat, píxeles publicitarios, mapas, widgets de redes sociales: cada uno añade trabajo al móvil del visitante. Conserve solo lo que realmente use y cárguelo después del contenido.
4. **Busque saltos de diseño.** Recargue la página con una conexión limitada (herramientas para desarrolladores → red → «Fast 3G»): si algo se mueve mientras carga, no se está reservando espacio para imágenes, banners o fuentes.
5. **Pruébela en un móvil, de verdad.** Pulse cada botón principal: ¿responde al instante? Si hay un retraso perceptible, se trata de un problema de INP.

## Qué no hacer

- **No persiga el 100 sobre 100.** Las puntuaciones de laboratorio cambian de una prueba a otra; lo que cuenta son las tres métricas con datos reales.
- **No instale un plugin «acelerador» como primer paso.** A menudo añade código propio; elimine primero lo superfluo.
- **No optimice la página de inicio y se olvide del resto.** Las páginas que traen solicitudes (servicios, reservas) deben medirse tanto como la primera.

## Cómo trabajamos

En los proyectos de CORE829 la velocidad es un requisito de partida, no un retoque final: páginas estáticas siempre que es posible, imágenes optimizadas, carga diferida de lo que no se necesita de inmediato y una comprobación final sobre una versión de producción, en móvil y en ordenador. Si desea saber en qué punto está hoy su web, [escríbanos](/contatti): le enviaremos un breve resumen de las tres métricas y de lo primero que conviene corregir.
