---
slug: vitesse-du-site-core-web-vitals
title: "Vitesse d'un site : les trois métriques qui comptent vraiment"
description: "LCP, INP et CLS sans jargon : ce qu'ils mesurent, les seuils jugés bons par Google et cinq vérifications à faire aujourd'hui pour savoir si votre site est lent."
date: 2026-12-01
tags: [Performance, SEO]
author: Équipe CORE829
---

La lenteur d'un site ne se repère pas au score d'un outil : on la remarque quand un client touche un bouton et que rien ne se passe, ou quand le texte qu'il lisait saute vers le bas parce qu'une image vient d'arriver. Google a résumé cette expérience en trois métriques appelées les **Core Web Vitals**. Ce sont les seules que vous devriez regarder pour commencer.

## Les trois métriques, en termes simples

**LCP (Largest Contentful Paint) : le temps que met le contenu principal à apparaître.** C'est le moment où le plus grand élément de l'écran (en général l'image d'ouverture ou le titre) devient visible. Seuil jugé « bon » : **2,5 secondes ou moins**.

**INP (Interaction to Next Paint) : la réactivité du site quand on le touche.** Elle mesure le délai entre un toucher ou un clic et la réponse visible. Seuil « bon » : **200 millisecondes ou moins**.

**CLS (Cumulative Layout Shift) : à quel point la page bouge pendant le chargement.** Un nombre sans unité : plus il est bas, plus la page est stable. Seuil « bon » : **0,1 ou moins**.

Les seuils s'appliquent au 75e centile des visites réelles, pas à un test ponctuel sur votre ordinateur rapide.

## Pourquoi cela vous concerne

- Ce sont des données de vrais visiteurs : si la plupart des gens utilisent des téléphones d'entrée de gamme sur réseau mobile, c'est cette expérience qui compte, pas la vôtre.
- Elles font partie des signaux que Google prend en compte pour évaluer l'expérience de page. À elles seules, elles ne vous placeront pas en tête des résultats, mais un site lent part avec un handicap.
- Surtout : une page lente et instable fait fuir les visiteurs, et chaque départ est une demande de moins.

## Cinq vérifications à faire aujourd'hui

1. **Ouvrez PageSpeed Insights** (pagespeed.web.dev), saisissez l'adresse de votre page la plus importante et regardez d'abord la section « données utilisateurs réels », si elle s'affiche, puis le test en laboratoire.
2. **Examinez les images.** La cause la plus fréquente d'un LCP élevé, ce sont des photographies énormes, mises en ligne telles qu'elles sortent de l'appareil photo. Elles devraient être redimensionnées et dans un format moderne (WebP ou AVIF), avec largeur et hauteur déclarées.
3. **Comptez les scripts tiers.** Chat, pixels publicitaires, cartes, widgets de réseaux sociaux : chacun ajoute du travail au téléphone du visiteur. Ne gardez que ce que vous utilisez vraiment et chargez-le après le contenu.
4. **Cherchez les décalages de mise en page.** Rechargez la page avec une connexion bridée (outils de développement → réseau → « Fast 3G ») : si quelque chose bouge pendant le chargement, l'espace n'est pas réservé aux images, aux bannières ou aux polices.
5. **Essayez sur un vrai téléphone.** Touchez chaque bouton principal : répond-il immédiatement ? S'il y a un délai perceptible, vous êtes face à un problème d'INP.

## Ce qu'il ne faut pas faire

- **Ne courez pas après le 100 sur 100.** Les scores de laboratoire changent d'un test à l'autre ; ce qui compte, ce sont les trois métriques sur des données réelles.
- **N'ajoutez pas un plugin « accélérateur » en premier réflexe.** Il ajoute souvent son propre code ; supprimez d'abord le superflu.
- **N'optimisez pas seulement la page d'accueil en oubliant le reste.** Les pages qui génèrent des demandes (services, réservation) doivent être mesurées autant que la première.

## Notre façon de travailler

Dans les projets CORE829, la vitesse est une exigence de départ, pas une retouche finale : des pages statiques lorsque c'est possible, des images optimisées, un chargement différé de ce qui n'est pas nécessaire tout de suite et un contrôle final sur une version de production, sur téléphone et sur ordinateur. Si vous voulez savoir où en est votre site aujourd'hui, [écrivez-nous](/contatti) : nous vous enverrons un bref compte rendu des trois métriques et des premières corrections à apporter.
