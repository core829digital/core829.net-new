---
slug: website-speed-core-web-vitals
title: "Website speed: the three metrics that really matter (and how to check them in five minutes)"
description: "LCP, INP and CLS explained without jargon: what they measure, the thresholds Google considers good, and five checks you can run today to find out whether your site is slow."
date: 2026-12-01
tags: [Performance, SEO]
author: CORE829 Team
---

A slow website isn't something you notice from a tool's score: you notice it when a customer taps a button and nothing happens, or when the text they were reading jumps down because an image arrived. Google summed up this experience in three metrics called the **Core Web Vitals**. They are the only ones you should look at to begin with.

## The three metrics, in plain words

**LCP (Largest Contentful Paint): how long the main content takes to appear.** It is the moment the largest element on the screen (usually the opening image or the headline) becomes visible. Threshold considered "good": **2.5 seconds or less**.

**INP (Interaction to Next Paint): how ready the site is when you touch it.** It measures the delay between a tap or click and the visible response. "Good" threshold: **200 milliseconds or less**.

**CLS (Cumulative Layout Shift): how much the page moves while loading.** A unitless number: the lower, the more stable the page. "Good" threshold: **0.1 or less**.

The thresholds apply to the 75th percentile of real visits, not to a one-off test on your fast computer.

## Why it matters to you

- They are real visitor data: if most people use mid-range phones on mobile networks, that is the experience that counts, not yours.
- They are among the signals Google considers when assessing page experience. On their own they won't put you at the top of the results, but a slow site starts at a disadvantage.
- Above all: a slow, unstable page makes people leave, and every departure is one enquiry fewer.

## Five checks to run today

1. **Open PageSpeed Insights** (pagespeed.web.dev), enter the address of your most important page and look first at the "real-user data" section, if shown, then at the lab test.
2. **Look at the images.** The most frequent cause of a high LCP is huge photographs uploaded exactly as they came out of the camera. They should be resized and in a modern format (WebP or AVIF), with width and height declared.
3. **Count third-party scripts.** Chat, advertising pixels, maps, social widgets: each one adds work to the visitor's phone. Keep only what you really use and load it after the content.
4. **Look for layout shifts.** Reload the page with a throttled connection (developer tools → network → "Fast 3G"): if something moves while it loads, space isn't reserved for images, banners or fonts.
5. **Try it on a phone, for real.** Tap every main button: does it respond at once? If there is a noticeable delay, you are looking at an INP problem.

## What not to do

- **Don't chase 100 out of 100.** Lab scores change from one test to the next; what counts are the three metrics on real data.
- **Don't add an "accelerator" plugin as your first move.** It often adds code of its own; remove the superfluous first.
- **Don't optimise the home page and forget the rest.** The pages that bring in enquiries (services, booking) need measuring as much as the first one.

## How we work

In CORE829 projects speed is a starting requirement, not a finishing touch: static pages where possible, optimised images, deferred loading of what isn't needed immediately, and a final check on a production build, on phone and desktop. If you want to know where your site stands today, [write to us](/contatti): we'll send you a short summary of the three metrics and the first things to fix.
