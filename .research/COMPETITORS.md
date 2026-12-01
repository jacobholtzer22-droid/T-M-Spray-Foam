# T&M Spray Foam competitor research (2026-12-01)

Method: six searches from the brief (WebSearch), then `curl` of each candidate's HTML (title, H1, H2, word count via tag-stripped text, ld+json @type) and Playwright screenshots at 1440 and 390 into .research/. Raw HTML is in .research/html/.
Search reality: every one of the six queries returned mostly BBB, Angi, HomeAdvisor, Thumbtack and Yellow Pages pages. Those were dropped. The drywall query returned only directories (no contractor site worth keeping).

## A. Top five local/regional contractor sites by ranking (SEO)
Ranking = order of appearance across the Marion, Carbondale, Mt Vernon, southern Illinois queries.

| # | Site | Where | Blocked? |
|---|------|-------|----------|
| 1 | marioninsulation.com | Marion IL, 12 southern IL towns | no |
| 2 | armorguardit.com | Simpson/Marion IL | no |
| (3) | directsealsprayfoaminsulation.com | Cobden IL | BLOCKED (no response to curl or Playwright), replaced |
| (4) | energysaverssi.com | Carterville IL | BLOCKED (no response to curl or Playwright), replaced |
| 3 | greenspaceconstruct.com | St. Louis MO (our west edge) | no |
| 4 | greenstarplusinsulation.com | Charlestown IN / Louisville KY (our east edge) | no |
| 5 | webuildtru.com (Tru-Bilt) | Marion IL, pole barns plus spray foam | no, but its /spray-foam/ page is a job ad, so only homepage used |

Dropped on purpose: the client, tnminsulation.com, Kolly Insulation and insulationinstallationpro.com (national doorway pages), all directories. Halo Thermal is Mount Pleasant IOWA (its "Marion" page is Marion, Iowa), so it is a design reference only.

### SEO notes
| Site | Title pattern | H1 pattern | Pages | Words (home / service page) | Schema | Notes |
|---|---|---|---|---|---|---|
| Marion Insulation | "Professional Spray foam insulation Marion IL \| Marion Insulation" | "Spray Foam Insulation in Marion IL - Lower Bills, Warmer Rooms" | 16 service pages, 12 "insulation-contractor-near-<town>-il" town pages, about, contact | 2,655 / 1,716 (town page 1,834) | LocalBusiness, Service, OfferCatalog, FAQPage, BreadcrumbList, City/State | H2s are customer questions ("What does spray foam actually do for a home in Marion?", "What happens when you call...?"). How-it-works (3 steps), reviews, service-area grid, FAQ, office location. Internal links: service to town to service. Repeats "Marion, Williamson County, southern Illinois" |
| ArmorGuard | "Spray Foam Services in Southern Illinois \| Armorguard" ; "Spray Foam Insulation Southern Illinois \| Armorguard" | Home H1 is literally "Home" (weak); service H1 "Spray Foam Insulation" | services, spray foam, roofing coatings, polyurea, get-a-quote, about | 511 / 1,499 | LocalBusiness, FAQPage on service page | Targets "southern Illinois" as the region keyword. No town pages |
| Green Space Construction (St. Louis) | "St. Louis Spray Foam & Attic Insulation - Green Space Construction" | "St Louis Spray Foam Insulation" | services tree, weatherization, financing program page, blog | 516 / 830 | WebPage, BreadcrumbList only | Has a financing/rebate page. Thin H2s |
| Green Star Plus (S. Indiana/KY) | "Spray Foam Insulation \| Southern Indiana & Louisville KY" | "Spray Foam Insulation in Southern Indiana & Louisville, KY" | per-material pages, gallery, about, careers | 692 / 1,433 | Article, Service/OfferCatalog | Best explainer H2s: "What Is Spray Foam Insulation?", "Open-Cell vs. Closed-Cell", "Where Is Spray Foam Insulation Used?", FAQ |
| Tru-Bilt | "Tru-Bilt Buildings - Pole Barn Building Company" | "Home" | pole barns, commercial, financing, gallery, FAQ, spray foam (job ad) | 346 / 529 | WebPage only | Shows page set buyers expect: Gallery, FAQ, Financing |
Medians: homepage about 520 to 690 words; service page 1,433 to 1,499 (median across the four with real service pages is about 1,466).

What they answer that T&M does not: what spray foam is, open vs closed cell, where it goes (attic, walls, crawl space, pole barn roof), how the estimate visit goes, what happens after you call, per-town pages with local text, FAQ schema on service pages, a region keyword ("southern Illinois") in titles.
What they cannot be beaten on with facts we do not have: reviews, years, license, financing. T&M has none of these on file, so none are claimed.

### What we do to beat them (each tied to a finding)
| Change | Finding it answers |
|---|---|
| Home title "Spray Foam Insulation in Mount Vernon, IL \| T&M Spray Foam" (58 chars) and H1 "Spray Foam Insulation in Mount Vernon, IL and Southern Illinois" | Marion/ArmorGuard/Green Star all put service + place first and name the region. ArmorGuard's H1 "Home" is a gap we beat |
| Service titles "<Service> in Mount Vernon, IL \| T&M Spray Foam", H1 "<Service> in Mount Vernon, IL" (state added) | Same service + city + state pattern as Marion Insulation |
| Service pages go from about 170 words to roughly 900 to 1,100 (cap 1,200) with question H2s: what it is, open vs closed cell, where it is used, how an estimate visit works, what affects the quote | Median competitor service page is about 1,466 words and they use question H2s; the cap is 1,200, so we aim just under it and stay on topic. All trade explanations are [general] and phrased "typically" |
| FAQ on home grows from 4 to 8 questions (open vs closed cell, attic and walls, do you do estimates, what happens after I call, which towns) | Marion Insulation and Green Star FAQ blocks; every answer uses only config facts or "typically" |
| Home page gets a process section and a "what spray foam is" block, and the service area block names every town (18 already in config, all with pages) | Marion's "How it works" and town grid; Green Star's explainer H2s |
| Gallery stays on home (9 photos) and in the nav | Green Star and Tru-Bilt both have Gallery pages |
| Not done: reviews, license, years, financing, "Insured" | Not in site.config.ts. Components still render nothing when null |

## B. Three best-LOOKING sites (design)
Picked from the screenshots in .research/*-1440.png and *-390.png. Note: Elite's screenshot shows its scroll-reveal sections blank (headless, no scroll), so its notes come from the first screen and the footer plus the HTML.

1. **Halo Thermal Protection (halothermal.com, Iowa, midwest regional)**: sticky white nav with a bordered pill "Request your free estimate", full-width photo hero with a one-line all-caps headline sitting on the photo's lower edge, alternating pure-dark and white bands, bold heavy sans (Roboto-style) in caps, photo tiles by building type with outlined button labels, testimonial cards in dark band, service-area block with map, final CTA band. Not template-like because: big type-first bands, real crew and truck photo, hard rhythm of dark/light.
2. **American Foam Solutions (amfoamsolutions.com)**: hero with a short two-line headline, one blue accent word, quote card pinned right, a four-point benefit row, full-width photo, "How it works" in three numbered steps, six service cards, one testimonial, trust block, dark footer. Phone and a red "Get a Free Quote" in a sticky header. Not template-like because: the quote card is in the hero and the steps are numbered and short.
3. **Elite Spray Foam Solutions (elitesprayfoamsolutionsil.com, Illinois)**: dark navy hero with a diagonal red slash, huge condensed headline with one coloured word, two buttons (Call Now, Get Free Estimate) and a three-item proof row, service cards, projects, FAQ, closing section with the form beside a big headline. Not template-like because: one strong graphic device (the slash) and a closing "Ready to get started" panel with form.
Also reviewed: Marion Insulation (1,400 px of photo-card service grid, dense) and ArmorGuard (thin, cookie banner hides the hero; the weakest design, noted only for SEO).

### Structure taken
Sticky header with phone plus estimate button (Halo, AmFoam, Elite). Hero with both buttons and a proof row (Elite, AmFoam). Numbered how-it-works (AmFoam, Marion). Photo service cards (Marion, AmFoam). Dark/light band rhythm and caps display type (Halo). Closing CTA panel (Elite, Halo). Town grid (Marion).
Not copied: text, images, logos, the red/navy/yellow colour schemes, diagonal slash, map.

## C. Direction chosen
"Spec sheet": cool concrete-grey ground, graphite bands, one cobalt blue accent, Barlow Condensed headings (hard condensed, engineering-drawing feel) with IBM Plex Sans body. Split hero (type left, stacked photos right), a spec strip of the seven services, numbered process, hairline rules, 0.5rem radius. Reason: every ranking competitor is navy/red or black/yellow with full-bleed heroes; a light grey and graphite "installer's spec sheet" with blue stands apart, and the photos (cream foam, steel, timber) sit well on grey.

## D. Recent builds (do not repeat)
| Build | Palette | Fonts | Hero | heading accent / radius |
|---|---|---|---|---|
| AA-CoastalDesignDevelopmentLLC | navy #243B55 + brass #B68A43 on cream #F6F1E7 | Fraunces + Hanken Grotesk | split | none / 0.1875 |
| AA-EJLandscaping | espresso #2B1D16 + terracotta #A3411F on #F7F1E7 | Fraunces (roman+italic) + Hanken Grotesk | full-bleed with stats | italic word / 0.125 |
| AA-AmazingHomeImprovements | deep teal navy #0A2434 + green #0E6B48 on #F4F1EA | Playfair Display + Outfit | full-bleed with stats | italic word / 0 |
| AA-ArmorExteriorServicesLlc | slate #22303F + red #C42126 on #F4F6F8 | Bricolage Grotesque + Hanken Grotesk | full-bleed | underline rule / 0.125 |
| AA-GiltechRoofing | black #161616 + red #CF1B22 on #111 | Roboto bold italic caps + Hanken Grotesk | full-bleed | accent word / 0 |
Ours: graphite #232A30, cobalt accent, grey ground, Barlow Condensed + IBM Plex Sans, split hero with photo stack and spec strip, radius 0.5rem. No serif, no cream, no red, no green, no gold, no italic accent word.
