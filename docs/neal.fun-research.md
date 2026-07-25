# neal.fun — Design Deconstruction & 33 Original Game/Interactive Ideas in the Same Spirit

## TL;DR
- **neal.fun is a one-person portfolio of ~40 free, no-account, instantly-playable browser toys** that repeatedly go viral by taking a single simple mechanic (scroll, click, drag, guess, combine) and executing it with surprising depth, humor, and a hidden educational or emotional payload — Infinite Craft and The Password Game are the breakout hits, but the "theme" is broader: making abstract data and internet culture tangible and shareable.
- **The underlying patterns are learnable and repeatable:** scale-via-scroll, absurd escalating constraints, resource-allocation simulators, data-made-personal, infinite-combination generators, estimation/guessing games, archive/nostalgia explorers, collective/multiplayer "one shared object," and interface satire — all with a shareable ending and zero friction.
- **This report catalogs every major neal.fun project, distills Neal Agarwal's stated design philosophy (in his own words), maps adjacent creators (The Pudding, Bruno Simon, WikiTrivia, GeoGuessr), and delivers 33 original ideas** organized by pattern, each with a name, mechanic, hook, and build-difficulty/data-source flag — plus a deep dive on the strongest 5.

---

## Key Findings

1. **The unifying "theme" is not a genre — it's a method.** Every neal.fun project reduces to one legible promise understandable in a single glance ("scroll down through the ocean," "spend Bill Gates' money," "make a password"), then adds unexpected depth. The doorway is always simple even when the execution is complex.

2. **Scrolling and other ordinary browser gestures are treated as the mechanic, not navigation.** In The Deep Sea, scrolling *is* depth; the fact arrives "exactly when the body wants it." This bodily use of the browser is a signature and is cheap to replicate.

3. **No accounts, no paywalls, no ads, instant play.** The site is supported by voluntary "Buy me a coffee" donations and merch, not monetization gates. Friction is the enemy; shareability is the growth engine.

4. **Most projects end in a shareable artifact or a social comparison** — your password, your iPhone design, your circle score, "X% of people agreed with you," your life stats. The shareable moment is engineered, not incidental.

5. **Education is smuggled inside a toy.** Deep Sea, Size of Space, Space Elevator, Printing Money, Life Stats, and Internet Artifacts all teach real things sourced from real data, but never feel like lectures.

6. **Neal keeps a running idea list — reported at 1,300 ideas in 2023 (Embedded) and "more than 1,600 ideas for game designs" by 2025 (Fast Company) — and validates ideas with a minimal prototype before committing.** He picks projects that force him to learn something new.

7. **The genre has adjacent masters worth borrowing from:** The Pudding (scrollytelling data journalism), Bruno Simon (playful WebGL portfolios), WikiTrivia and GeoGuessr (data-fed guessing games), and the "weird web" revival ethos generally.

---

## Details

### A. Complete catalog of neal.fun projects

Drawn from the live neal.fun index (≈40 tiles) plus Wikipedia's dated project list. Grouped by the design pattern each one exemplifies.

**Scale / scroll visualizations (educational payload, one gesture):**
- **The Deep Sea (2019)** — Scroll down from the surface to the Mariana Trench; sea creatures and facts appear at their real depths. Hook: the scroll physically *becomes* descent; the length is the point. Per Neal, it has "been viewed over 10 million times and it's even appearing in some aquariums" (Glitch, 2020).
- **The Size of Space (2019)** — Scroll sideways to compare objects from an astronaut up to the observable universe. Hook: relative scale you feel rather than read.
- **Space Elevator (2023)** — Scroll up from ground to space, discovering atmospheric layers, aircraft, and the highest altitudes animals live. Hook: single-axis journey with a temperature-gauge twist (it doesn't simply get colder).
- **Printing Money (2020)** — Visualizes flows of money by watching bills accumulate at different hourly wages (minimum wage $7.25/hr vs. Fortune 500 CEO ~$4k/hr). Hook: makes wage inequality viscerally tangible.
- **Progress** — A timeline of life, civilization, science, and technology showing how progress has accelerated. Hook: zoom through deep time.
- **Size of Life** — Scale visualization of living things.

**"Spend / allocate a resource" simulators:**
- **Spend Bill Gates' Money** — Given ~$100B and a store, try to spend it all; even huge purchases barely dent the total. Hook: you *feel* the scale of billionaire wealth. One of the site's first big hits, with over 80 million page views (per Infinite Craft's Wikipedia article).
- **The Auction Game (2020)** — Guess the real sale prices of famous/absurd auctioned items and artworks. Hook: value is arbitrary; the reveal surprises.
- **Sell! Sell! Sell! (2021)** — A stock/selling game. Hook: pressure and timing.
- **Win The Powerball / Conquer the World (legacy)** — Odds and strategy toys.

**Absurd escalating-constraint games (interface satire):**
- **The Password Game (2023)** — Create a password that must satisfy ever-more-ridiculous, mutually-conflicting rules (include a Roman numeral that multiplies to a target, a chess move, a burning captcha). Released June 27, 2023 and developed in about two months as a parody of password policies; per Wikipedia it "went viral… has been played over 10 million times."
- **I'm Not a Robot (2025)** — A CAPTCHA "game" of 48 escalating levels parodying human-verification tests. Per Fast Company (Sept 2025), Neal says "That's how hard it is. I think less than 1% have completed it," estimating roughly two hours to clear all 48 levels; the game had been played by more than 2.5 million people since its September launch. Hook: satire of an AI-saturated web where proving you're human gets absurd.
- **Absurd Trolley Problems (2022)** — The trolley problem escalated into ever-weirder moral dilemmas; shows the % of players who agreed. Hook: moral self-reflection plus social comparison.
- **Dark Patterns (2018)** — Demonstrates manipulative UI tricks. Hook: educational interface-satire.

**Infinite-combination / sandbox generators:**
- **Infinite Craft (2024)** — Combine four starting elements (Fire, Water, Earth, Wind) into endless AI-generated results; discover things no one has found before. Released Jan 31, 2024 (web), with iOS and Android apps following that spring. Hook: open-ended emergence + "first discovery" bragging rights; a cross-platform viral phenomenon.
- **Sandboxels** — A falling-sand/particle simulation sandbox (community-associated). Hook: emergent chemistry/physics play.
- **Design the Next iPhone (2022)** — Drag normal-then-absurd components onto an iPhone and "present to Tim Cook." Hook: creative toy with a shareable silly result.

**Data-made-personal tools:**
- **Life Stats (2020)** — Enter your birthdate; see personalized live counters (heartbeats, blinks, distance traveled around the sun) alongside world changes in your lifetime. Built with data from the UN Department of Economic and Social Affairs and the World Bank. Hook: statistics about *you*.
- **Life Checklist** — Check off life milestones and see what's ahead. Hook: personal reflection.
- **Who Was Alive? (2018)** — Explore who was alive at a given time. Hook: historical perspective.
- **Where does the day go? (2018)** — Visualizes how you spend your time.
- **Baby Map** — A live world map lighting up (roughly) where babies are being born in real time, driven by demographic data (India, China, Nigeria glow constantly). Hook: ambient, mesmerizing scale-of-humanity feeling.

**Archive / nostalgia explorers:**
- **Internet Artifacts (2023)** — A scrollable interactive museum of internet milestones. Per Smithsonian Magazine, it holds a catalog of exactly 57 "internet artifacts" spanning 1977 (an ARPANET map) to 2007 (the iPhone announcement), with touchable pieces (AOL login with modem sound, first webcam, the first MP3 — Suzanne Vega's "Tom's Diner"). Hook: touchable, playable web history.
- **Ten Years Ago (legacy)** — See what websites looked like a decade ago. Neal wanted it "to be like a little window to the past" (Newsweek).
- **Wonders of Street View (2023)** — A curated gallery of weird/beautiful Google Street View finds. Hook: serendipity of the mundane.

**Skill / drawing challenges (shareable score):**
- **Draw a Perfect Circle (2023)** — Freehand a circle; get a % accuracy score (a halo at 95%+). Hook: instant score + share.
- **Draw Logos From Memory** — Draw brand logos (McDonald's, Nike, Apple, Starbucks) from memory, then compare. Hook: the funny gap between memory and reality.
- **Constellation Draw** — Draw your own constellations.
- **Paper** — A digital paper folding/tearing toy.
- **Macaroni Art / Draw Your Island / Grandpa's Art Show (legacy)** — Creative drawing toys.

**Simulators / "what if" engines:**
- **Asteroid Launcher (Dec 5, 2022)** — Customize an asteroid (material, diameter, speed, angle), drop it anywhere on a map, and see realistic crater/fireball/shockwave/wind/earthquake/casualty results. Built on peer-reviewed models: Collins, Melosh & Marcus's "Earth Impact Effects Program" (2005, Imperial College London/Univ. of Arizona); Rumpf's "Population Vulnerability Models for Asteroid Impact Risk Assessment"; "The Effects of Nuclear Weapons, 3rd ed."; FEMA 426 explosive-blast data; and Columbia/CIESIN's Gridded Population of the World v4. Hook: personalized destruction on your hometown, grounded in real physics.
- **Universe Forecast (2020)** — A "forecast" for the cosmos.
- **Rocks (2021)** — A toy about rocks.

**Collective / multiplayer "one shared object":**
- **Internet Roadtrip (May 6, 2025)** — Thousands of players vote every 10 seconds to steer a shared car through Google Street View, honk, or change the radio; the car travels at roughly 3 mph and began in Boston aiming for Canada. Peak concurrent users reached about 2,500, and real stations (WMUA in Amherst, MA and WBOR in Brunswick, ME) engaged with players. Hook: "Twitch Plays" collective decision-making + emergent community rituals (players visited the real WBOR studio).
- **Cursor Camp (2026)** — A multiplayer social hub where you *are* your mouse cursor exploring a summer-camp map alongside strangers (each flagged by country), doing wholesome activities. Hook: Club-Penguin-like ambient togetherness with hidden secrets/badges.
- **Wiki Spy (2026)** — A newer game presenting images pulled from Wikipedia pages; search or click to surface related images and make connections. Hook: exploratory Wikipedia image association.

**Other / toys:**
- **Ambient Chaos (2021)** — A soundboard-style ambient noise mixer.
- **Let's Settle This (2022)** — Vote/settle debates.
- **Earth Reviews (2022)** — Rate real things on Earth (rain, babies, Mondays) as if leaving feedback to improve "the simulation." Hook: funny framing + collective ratings.
- **Days Since Incident (2022)** — A counter parody.
- **Speed** — A visualization of different speeds.
- **Share This Page (2019)** — A meta-toy about sharing.

### B. Neal Agarwal's design philosophy (in his own words)

- On **idea generation and selection:** "I follow a lot of talented people on Twitter, and they're an endless source of inspiration. I've also kept a list of ideas for the past 5 years, and whenever I have a new idea I write it down immediately. Most of the ideas I write down are half-baked, but I usually figure out the rest later. I think the best way to come up with ideas is to read a lot and experiment often." (Glitch blog, 2020). That list was reported at 1,300 ideas in 2023 (Embedded) and "more than 1,600 ideas for game designs" by 2025 (Fast Company).
- On **validating fast:** "For my process I try to get a minimal version of the idea working early on. The goal is to validate or invalidate the idea before committing too much time. From then on it's basically just experimentation and alchemy." (Glitch blog).
- On **picking projects:** "I try to pick projects that will force me to learn something new." (Glitch blog).
- On **the web as a data-visualization medium:** "The goal with a lot of projects on neal.fun is to visualize the world in new ways… Endless scrolling, unlimited scale and animations/music are some examples of the things that are not feasible in print media." (Glitch blog).
- On **the "weird web" mission:** "Flash was all over the internet, and the internet felt like a digital burning man… Social media and mobile apps ate everything up, and the web became boring again." (It's Nice That, 2019). "So my goal is to explore what's possible on the modern web… I think it's very possible that we will see a new generation of people creating crazy things on the web again."
- On **why he does it:** "I like poking fun at the internet because I really love it and I know it can be better. I think the web is one of the best creative mediums ever made, up there with paintings and movies…" (attributed via Business Insider, 2023).
- On **designing for an AI age (I'm Not a Robot):** "All these new AIs are coming out, and they are doing more and more things that traditionally only humans could do. So how do you design a test that can only be solved by humans?" (Fast Company, 2025).

**Design principles distilled from the work and the quotes:**
1. **One-glance premise.** If you can't describe it in five words, it's not a neal.fun idea.
2. **A common gesture becomes the mechanic.** Scroll, drag, click, type.
3. **Hidden depth / escalation.** Start trivially easy, escalate to absurd or profound.
4. **Real data, real stakes, playful frame.** Cite sources; keep it fun.
5. **A shareable ending.** A score, a creation, a stat, or a "% agreed."
6. **Zero friction.** No login, no download, works on mobile, loads fast.
7. **Emotional or cultural use, not transactional.** It's okay for a thing to exist just because the idea was interesting.

### C. Adjacent creators & sites for inspiration

- **The Pudding (pudding.cool)** — Scrollytelling "visual essays" (JavaScript/D3.js/Svelte) on culture and data; famous pieces roast your streaming music or map film gender tropes across 2,000+ scripts. Peabody-winning. Borrow: rigorous data storytelling + interactive scroll, with transparent methods and open data on GitHub.
- **Bruno Simon (bruno-simon.com)** — Award-winning WebGL/Three.js (+ Cannon.js physics) portfolio where you drive a toy car through a 3D world to explore his work. Borrow: physics-as-delight, playful navigation, hidden easter eggs.
- **WikiTrivia (Tom J. Watson)** — Sort Wikipedia/Wikidata events on a timeline; three lives, streak-based, open-source. Borrow: free live data → effectively infinite content (but note its known pitfall — bad/edge-case dates need curation).
- **GeoGuessr (Anton Wallén)** — Guess your location from Street View; grew from novelty to a game with a World Championship. Borrow: real-world imagery → deduction loop with a competitive tail.
- **The "weird web" tradition** — Emoji Kitchen, Little Alchemy (Infinite Craft's precursor), Patatap, The Useless Web, Ze Frank; single-serving toys and generative combination.
- **Neal's own inspiration list** — Web Curios, Waxy.org, Kottke, FlowingData, the html review, Low-Tech Magazine (per his Arc Browser interview).

---

## Original Idea Bank (33 ideas), organized by pattern

Legend: **[Simple]** = a weekend build, mostly front-end; **[Medium]** = needs a dataset or light backend; **[Heavy]** = significant data sourcing, ML, or realtime backend.

### 1. Scale / scroll pieces
1. **Deep Time Elevator** — Scroll down through Earth's crust; each screen-height is a geologic era with the fossils, climate, and atmosphere of that layer, ending at the core. *Hook:* you dig through time; shareable "how far did you get." **[Medium]** — data: geologic timescale, USGS.
2. **The Long Now Ladder** — Scroll up through *future* time (100 years, 10k, heat death of the universe), showing projected events (Sun becomes a red giant, continental drift). *Hook:* existential awe; screenshot the year you stopped. **[Medium]** — data: astrophysics/geology projections (label clearly as projections, not certainties).
3. **One Atom to Everything** — Zoom (scroll) from a quark up to the cosmic web, Powers-of-Ten style but interactive with facts at each order of magnitude. *Hook:* the classic film made scrollable. **[Medium]**.
4. **The Weight of the Internet** — Scroll to visualize data volumes: one tweet → your photo library → all of Netflix → the entire indexed web, each rendered as tangible physical stacks. *Hook:* makes "the cloud" physical. **[Simple]**.
5. **Sound Floor** — Scroll down through decibel levels (whisper → concert → jet → loudest sound possible), with real audio samples and what each level does to your body. *Hook:* audio makes it visceral. **[Simple]**.

### 2. Absurd escalating-constraint games
6. **The Terms & Conditions Game** — "Just accept the terms" — but each clause you accept spawns a more absurd clause you must negotiate/redline to proceed. *Hook:* Password-Game energy aimed at EULAs; shareable final contract. **[Simple]**.
7. **Name That Baby** — Name a baby, but a growing bureaucracy rejects it for escalating reasons (must contain a chemical element, can't share initials with a dictator, must be pronounceable backwards). *Hook:* combinatorial absurdity; share your surviving name. **[Simple]**.
8. **Unsubscribe** — Try to unsubscribe from a newsletter; every "unsubscribe" opens a more manipulative dark-pattern retention screen. *Hook:* rage-comedy + real UX critique. **[Simple]**.
9. **Set a Meeting** — Schedule one meeting across escalating time zones, calendars, and passive-aggressive constraints until it's impossible. *Hook:* universal office pain. **[Simple]**.
10. **The Autocorrect Game** — Type a sentence while an increasingly "helpful" autocorrect fights you with worse and worse substitutions you must outmaneuver. *Hook:* everyone has an autocorrect horror story. **[Medium]**.

### 3. Spend / allocate a resource simulators
11. **Spend a Country's Budget** — Given a real national budget, fund ministries and see tradeoffs (fund healthcare, defense drops; deficit alarms). *Hook:* feel governing tradeoffs. **[Medium]** — data: OECD/IMF/national budgets.
12. **Carbon Wallet** — You get the planet's remaining "carbon budget"; spend it on flights, steak, streaming, and watch the temperature dial move. *Hook:* personal-scale climate stakes. **[Medium]** — data: IPCC carbon budgets, per-activity emissions.
13. **Buy the Whole Team** — Given a sports salary cap, assemble a roster and see if you're over the cap / how you'd rank. *Hook:* fantasy-sports meets scale. **[Medium]** — data: public salary datasets.
14. **A Day of Your Life in Money** — Enter your salary; watch money drain in real time as you "live" a day (rent ticking per second, coffee, commute). *Hook:* time = money made literal. **[Simple]**.
15. **Spend the GDP** — Pick a country's annual GDP and try to buy world landmarks, companies, and megaprojects. *Hook:* Bill-Gates game at civilization scale. **[Medium]** — data: World Bank GDP, asset price estimates.

### 4. Data-made-personal tools
16. **Your Life in Weeks (Live)** — Your entire life as a grid of ~4,000 weeks, filled in live, with milestones plotted and a gentle "you are here." *Hook:* the famous chart, personalized and animated. **[Simple]**.
17. **What Was #1 When You Were Born** — Enter a birthdate; get the #1 song, movie, headline, price of milk, and what the world looked like. *Hook:* nostalgic identity card to share. **[Medium]** — data: Billboard, box office, CPI, news archives.
18. **Your Cosmic Address** — Enter your location; animate your exact path through space right now (Earth's spin + orbit + solar system + galaxy), with live speed. *Hook:* "you've moved 2M km since you opened this." **[Medium]**.
19. **Doppelgänger Census** — Enter your birth year/country; estimate how many people share your exact name/birthday and where. *Hook:* uncanny personal statistics. **[Heavy]** — data: SSA names, census data.
20. **Heartbeats Left** — A sober, tasteful counter estimating heartbeats/summers/full moons remaining based on actuarial life tables. *Hook:* memento mori that makes people call their mom. **[Simple]** — data: actuarial tables.

### 5. Infinite-combination / generative
21. **Infinite Recipe** — Combine ingredients to generate (AI) plausible dish names and descriptions; discover "first-invented" dishes. *Hook:* Infinite-Craft loop in a kitchen; screenshot your cursed creation. **[Heavy]** — LLM backend.
22. **Genre Blender** — Mash two music genres and get an AI-generated fake band name, album cover, and 10-second audio stub. *Hook:* shareable fake bands. **[Heavy]**.
23. **Evolution Lab** — Combine traits to build a creature and see if it survives randomized environments. *Hook:* emergent, funny monsters + survival bragging. **[Medium]**.
24. **Frankenlaw** — Combine two real laws/policies from different countries into a "new law" and see simulated consequences. *Hook:* satirical civics. **[Medium]**.

### 6. Guessing / estimation games
25. **Higher or Older** — Two Wikipedia entities appear; guess which is older / bigger / more populous. Streak-based, three lives. *Hook:* WikiTrivia meets "Higher/Lower," endless free content. **[Medium]** — data: Wikidata.
26. **Price Is Wrong: History Edition** — Guess the price of everyday goods across decades (a loaf of bread in 1950 vs 2020). *Hook:* inflation made visceral. **[Medium]** — data: historical CPI.
27. **Guess the Country by Sound** — Hear a street ambience / radio clip and guess the country. *Hook:* GeoGuessr for the ears. **[Heavy]** — data: licensed/created audio.
28. **How Many?** — Rapid-fire Fermi-estimate quiz (piano tuners in Chicago, breaths per day) with a "closer than 50% of players" reveal. *Hook:* estimation + social comparison. **[Simple]**.
29. **Real or AI?** — Shown an image/paragraph/voice, guess human vs AI; your accuracy plotted against everyone's. *Hook:* timely, unsettling, endlessly shareable. **[Medium]**.

### 7. Archive / nostalgia explorers
30. **Museum of Dead Tech** — A scrollable, touchable museum of extinct gadgets (floppy, Walkman, dial-up) with working sound/animation. *Hook:* Internet-Artifacts formula for hardware. **[Medium]**.
31. **The Yearbook of the Web** — Pick a year; get an interactive collage of that year's memes, viral videos, slang, and design trends. *Hook:* time-capsule nostalgia to share with your cohort. **[Heavy]** — data: archives, Know Your Meme.

### 8. Collective / multiplayer "one shared object"
32. **One Pixel Planet** — Everyone online shares one zoomable planet and can plant one thing per hour; the world is collectively terraformed over weeks. *Hook:* r/place meets a persistent shared world. **[Heavy]** — realtime backend.
33. **The Group Aquarium** — A shared tank where each visitor adds/feeds one fish; the ecosystem thrives or collapses based on collective behavior. *Hook:* ambient collective care, Cursor-Camp wholesomeness. **[Heavy]**.

---

## The Strongest 5 (deeper dives)

**1. The Terms & Conditions Game [Simple, high-virality].** Opens with a familiar "☐ I accept the Terms & Conditions." The moment you check it, a clause materializes: "Clause 1: You agree to give up your left sock." You accept or strike it. Each acceptance/rejection triggers escalating clauses — some contradict earlier ones, some require you to solve a mini-puzzle to redline them, some demand you "initial here" by drawing. The comedic engine is the same escalation ladder that made The Password Game a 10-million-play hit, but pointed at a universally-hated ritual everyone recognizes. *Shareable moment:* your final absurd signed contract as an image. *Build:* pure front-end, scripted rule tree; no backend. This is the highest ratio of virality to effort in the list.

**2. Carbon Wallet [Medium, educational payload].** You're handed the planet's remaining carbon budget for 1.5°C as a personal "wallet." You spend it on real choices — a round-trip flight (visible chunk gone), a year of beef, a new phone every year — and a temperature dial and countdown respond. It's Spend Bill Gates' Money inverted: instead of "you can't spend it all," the gut-punch is "you run out shockingly fast." *Shareable moment:* "I blew the 1.5°C budget by March." *Build:* front-end with a static emissions dataset (IPCC budgets, per-activity CO₂e). Must clearly cite sources and label uncertainty — the same rigor that got Asteroid Launcher taken seriously (it credits Imperial College's Earth Impact Effects Program and FEMA blast data) and Deep Sea adopted by aquariums.

**3. Higher or Older [Medium, infinite replay].** Two cards drawn from Wikidata (a person, a building, a species, a country). Prompt rotates: "Which is older?" / "Which is bigger?" / "Which has more people?" You pick; correct answers extend your streak, three misses end the run, and each card links to its Wikipedia article for rabbit-holing. Because it's fed by live open data, content is effectively infinite and self-updating — the same durability that keeps WikiTrivia and GeoGuessr alive for years. *Shareable moment:* streak score + a daily challenge mode. *Build:* needs a Wikidata query layer and data-cleaning (WikiTrivia's known weakness is bad dates — curation matters).

**4. Your Cosmic Address [Medium, awe + personal].** Enter your location and the page computes and animates your true motion through space right now: Earth's rotation (~0.5 km/s at mid-latitudes), orbit around the Sun (~30 km/s), the Sun around the galaxy (~230 km/s), the galaxy through the cosmos. A live odometer ticks up the distance you've traveled since the page loaded. It fuses Life Stats' personalization with Size of Space's awe. *Shareable moment:* "I've traveled 4 million km since I started reading this." *Build:* front-end math + a geolocation/timezone lookup; no heavy backend.

**5. What Was #1 When You Were Born [Medium, nostalgia identity card].** Enter a birthdate and receive a beautifully laid-out "snapshot of your day zero": the #1 song (with a playable clip), the #1 film, a front-page headline, the price of everyday goods, and world population then vs. now. It marries Internet Artifacts' nostalgia with Life Stats' personalization and produces the single most screenshot-friendly artifact in the set — an identity card people post on birthdays. *Shareable moment:* the card itself, purpose-built for social feeds. *Build:* needs several datasets (Billboard/official charts, box office, a news-headline archive, CPI). Licensing for music clips is the main constraint — use short official preview APIs or link out.

---

## Recommendations

**Stage 1 — Ship a "weekend win" to learn the loop (now).** Build one **[Simple]** escalating-constraint game — **The Terms & Conditions Game** is the top pick — because it needs no data pipeline, mirrors the proven Password Game mechanic, and has a built-in shareable artifact. Benchmark to watch: shares-per-visitor and median session length. If it doesn't produce screenshots organically, the escalation ladder needs sharper jokes before you scale up.

**Stage 2 — Add an educational scroll/allocation piece (next 1–2 months).** Build **Carbon Wallet** or a **Deep Time Elevator**. These take longer because of data sourcing, but they earn the "smuggled vegetables" credibility that gets neal.fun-style projects into classrooms and press (Deep Sea in aquariums; Internet Artifacts in Smithsonian Magazine). Benchmark: press pickups and educator/embed requests. Rigorously cite sources and label projections — this is where credibility (and virality via "actually accurate") is won or lost.

**Stage 3 — Invest in one infinite-content or collective flagship (3–6 months).** **Higher or Older** (self-updating Wikidata content) or a collective toy like **One Pixel Planet** (community flywheel) are the projects with the longest tail. These need a backend and, for guessing games, serious data cleaning. Benchmark: 7-day return rate and community formation. A Discord forming spontaneously — as happened within days for Internet Roadtrip (peak ~2,500 concurrent players) — is the leading indicator of a durable hit.

**Cross-cutting rules that should gate every release:**
- Keep the premise describable in five words; if not, cut scope.
- No accounts, no downloads, mobile-friendly, sub-2-second load.
- Engineer the shareable ending *first*, then build backward.
- Cite real data sources visibly; label anything speculative as a projection.
- Prototype the core gesture in a day; kill it fast if the gesture isn't fun (Neal's own "validate or invalidate the idea before committing too much time").

**What would change these recommendations:** If your goal is press and institutional reach rather than raw traffic, invert the order and lead with the educational Stage-2 piece. If you have a realtime-backend engineer and appetite for moderation load, jump to a Stage-3 collective toy first — its ceiling is highest but so is its operational cost (Internet Roadtrip required Cloudflare and anti-bot measures within days of launch when bots flooded the vote in Bar Harbor, Maine).

---

## Caveats
- **Project counts and dates vary by source.** neal.fun's live index shows ~40 tiles; secondary sources say "35+" or "38+." Some legacy/hidden games (Eyechat, Ten Years Ago, Conquer the World, Grandpa's Art Show, Macaroni Art) have been rotated off the main index. I used the live index plus Wikipedia's dated list as the spine.
- **A few 2025–2026 titles are lightly documented.** Cursor Camp, Wiki Spy, Constellation Draw, and Size of Life are recent; details come from early press, fan wikis, and forums and may evolve. Treat mechanics for the newest titles as provisional.
- **Some philosophy quotes are second-hand.** The "enshittification / best creative medium" quote is attributed via Business Insider (paywalled) and reproduced elsewhere; the "1,300 → 1,600+ ideas" figures come from Embedded and Fast Company reporting, not a single primary document. The August 2025 Orthogonal Bet podcast has no public transcript, so I did not quote it directly.
- **Fan-wiki and SEO-blog sources** (Fandom, various "neal-fun" clone sites) were used only for corroboration of what each toy does, not for interpretive claims. Clone domains (nealfun.pro, neal-fun.org, etc.) are not affiliated with Neal Agarwal.
- **The idea bank is original brainstorming.** Any resemblance to existing niche projects is unintentional; before building, do a quick prior-art search (e.g., "your life in weeks" tools already exist and would need a fresh twist).