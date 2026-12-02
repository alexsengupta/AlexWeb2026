# Web app inventory and facelift tracker

Each app is reviewed for: **(1) correctness** (does the code do what it claims), **(2) efficiency**, **(3) help and explanation**, then **(4) visuals and tablet/phone layout**.
A rebuilt app goes into `apps/<name>/index.html`. It becomes the "master" version once checked, and the old page is only re-linked to it after you sign off. At that point the old folder moves to `old_apps/`.

Status key: ⬜ not started · 🔍 reviewed · 🛠️ rebuilt, awaiting your check · ✅ signed off and linked from the site

_Last updated: 2 Dec 2026 (10 of ~40 apps done, none awaiting sign-off)_

## Progress

| # | App | Current location | Status | New location | Notes |
|---|-----|------------------|--------|--------------|-------|
| 1 | Fish flocking (boids) | was `simulations/flocking/` (now `old_apps/flocking/`) | ✅ | `apps/flocking/` | Live 18 Oct. Linked from Academic Apps and Vibing; the AI Rabbit Hole page links the old chat transcript in `old_apps/`. |
| 2 | Phantom traffic jams (was Motorway traffic) | was `simulations/traffic_model/` (now `old_apps/traffic_model/`) | ✅ | `apps/traffic/` | Live 18 Oct. Linked from Academic Apps ("Traffic Jam" card) and Vibing (button). |
| 3 | Schelling's town (was Schelling Segregation Model) | was `simulations/schelling_model/` (now `old_apps/schelling_model/`) | ✅ | `apps/schelling/` | Live 20 Oct. Linked from Academic Apps (card). |
| 4 | Why marine heatwaves accelerate (was MHW acceleration explainer) | was `simulations/MHW_acceleration/` (now `old_apps/MHW_acceleration/`, including the unused .nc files) | ✅ | `apps/mhw/` | Live 23 Oct. Linked from Academic Apps (card) and the MHW hub page (`MarineHeatwaves/mhw.html`). |
| 5 | Research group (was honeycomb) | was `students/research_group_honeycomb.html` (now `old_apps/research_group_honeycomb/`) | ✅ | `students/research_group.html` + `research_group.json` | Live 16 Nov. Linked from the homepage (index.html and js/homepage.js). |
| 6 | Climate indicators (was Climate indices dashboard) | was `climate indices/index.html` (now `old_apps/climate_indices_dashboard/`; data and `climate_dashboard.py` stay in `climate indices/`) | ✅ | `apps/climate-indices/` | Live 16 Nov. Opens from the homepage "Climate Indices" pop-up. ONI download fix confirmed on the VM. |
| 7 | Estuary (was 2-Layer Estuary Model) | was `simulations/estuary/model_2layer.html` and its `*_2layer.js` files (now `old_apps/estuary_2layer/`; a redirect remains at the old address) | ✅ | `apps/estuary/` | Live 2 Dec. Linked from the estuary hub page (`simulations/estuary/index.html`) in place of the old 2-layer card; the Academic Apps "Estuarine Dynamics" card still opens the hub. Physics rewritten; explainer and heat budget added. Test scripts in `apps/estuary/tests/`. |
| 8 | Coral heat-stress lab (replaces Coral bleaching simulator) | was `simulations/coral_lagoon/coral_bleaching_multiyear.html` (now `old_apps/coral_lagoon/`); the new app was first built in `My AI/Coral Model/` | ✅ | `apps/coral-heat-lab/` | Live 22 Nov. Linked from Academic Apps ("Coral Bleaching" card). A different, mechanistic model, not a rebuild of the old one. Source files and model tests are in `My AI/Coral Model/coral-heat-lab-src/`. |
| 9 | Is that trend real? (was Monte Carlo time series) | was `simulations/monte_carlo_simulation/` (four pages; now `old_apps/monte_carlo_simulation/`, with redirects at the old addresses) | ✅ | `apps/monte-carlo/` | Live 2 Dec. Linked from Academic Apps ("Monte Carlo" card). Statistics rewritten after four logic errors were found in the old version. Checks in `apps/monte-carlo/tests/`. |
| 10 | Fractal explorer | was `vibe/fractal/mandelbrot.html` (now `old_apps/fractal/`; a redirect remains at the old address) | ✅ | `apps/fractal/` | Live 29 Nov. Linked from Vibing for Fun. |

## Notes for later

- **AI Rabbit Hole page (`AIrabbithole/conceptual_models.html`):** this page features the old flocking app and its AI/user dialogue. The dialogue now lives at `old_apps/flocking/flocking_chat.html`. Both need replacing to match the new `apps/flocking/` app. Alex suggests using the worked example from his MEE paper "Every scientist a modeller" instead. *(noted 20 Oct 2026)*

## Still to do

### Academic Apps page (simulations and explainers)
| App | Current location | Status |
|-----|------------------|--------|
| Reef bathtub model (+ explainer) | `simulations/coral_reef_pH/` | ⬜ |
| Coral reef timeline | `simulations/coral_timeline_webapp/index.html` | ⬜ |
| Ocean SST explorer (seasonality) | `simulations/seasonality/index.html` | ⬜ |
| Synthetic SST generator | `simulations/syntheticSST/web_app/index.html` | ⬜ |
| Stommel basin simulator | `simulations/stommel_model/index.html` | ⬜ |
| Estuary model, 3-layer (and the estuary hub page) | `simulations/estuary/model_3layer.html`, `simulations/estuary/index.html` | ⬜ |
| Wave superposition | `simulations/waves/w7.html` | ⬜ |
| Deriving the Coriolis force | `teaching_content/Deriving_Coriolis_Force.html` | ⬜ |
| Overfitting and spurious skill | `teaching_content/overfitting/overfitting_app.html` | ⬜ |
| Correlation paradox (winds and sea ice) | `simulations/counterintuitive_correlations/correlation_madness.html` | ⬜ |
| Predator–prey model | `simulations/predator_prey/pred_prey_model.html` | ⬜ |
| Conceptual models (AI Rabbit Hole) | `AIrabbithole/conceptual_models.html` | ⬜ |

### Virtual reality (separate repo: `alexsengupta/quest`, served by GitHub Pages at https://alexsengupta.github.io/quest/; linked from Academic Apps)
| App | Location | Status |
|-----|----------|--------|
| Science in VR landing page | Quest repo `index.html` | ⬜ |
| Planetary energy balance (VR) | Quest repo `index_energybalance.html` | ⬜ |
| Bushfire spread (VR) | Quest repo `index_bushfire.html` | ⬜ |
| Fish school (VR) | Quest repo `index_fishschool.html` | ⬜ |

### Marine heatwaves
| App | Current location | Status |
|-----|------------------|--------|
| MHW hub page | `MarineHeatwaves/mhw.html` | ⬜ |
| MHW Live global map | `MarineHeatwaves/MHWlive/index.html` | ⬜ |
| MHW paper browser (all) | `MarineHeatwaves/all_mhw.html` | ⬜ |
| Polar MHW paper browser | `MarineHeatwaves/polar.html` | ⬜ |
| Subsurface MHW paper browser | `MarineHeatwaves/subsurface.html` | ⬜ |

### Homepage tools and other pages
| App | Current location | Status |
|-----|------------------|--------|
| AI Brief (homepage pop-up + archive) | `index.html` + `ai_brief/` | ⬜ |
| AI scaling / model growth | `AI_model_growth/index.html` | ⬜ |
| Carbonator (original) | `Carbonator.html` | ⬜ |
| Publications paper browser | `publications/publications.html` | ⬜ |
| Teaching portfolio | `teaching/teaching_portfolio.html` | ⬜ |
| BEES course map | `teaching/bees_course_maps/course_map.html` | ⬜ |
| Scientific schematics gallery | `schematics/index.html` | ⬜ |
| Seminars | `seminars/index.html` | ⬜ |
| AI Slop | `AI_SLOP/index.html` | ⬜ |
| AI Rabbit Hole hub | `AIrabbithole/index.html` | ⬜ |
| Family tree builder | `vibe/family_tree/FamilyTreeBuilder.html` | ⬜ |

### Not linked from anywhere (decide: keep, link or retire)
| App | Location | Note |
|-----|----------|------|
| Barotropic instability explorer | `simulations/instability/index.html` | Looks finished; may just need a link |
| Predator–prey with delay (3 versions) | `simulations/predator_prey2/` | Possibly a better successor to the linked predator–prey app |
| SSP Carbonator local builds (v2–v13) | `simulations/carbonator2_0/` | Probably superseded by the hosted Carbonator 2 |
| Old subsurface MHW browser | `MarineHeatwaves/index.html` | Replaced by `subsurface.html` |
| Draft wave versions and chat transcript | `simulations/waves/` | Development history |

---

## Review notes

### 1. Fish flocking: `apps/flocking/index.html`

**Correctness: problems in the old version, all fixed in the new one**
- **Edge wrap-around was only half done.** Fish wrapped at the edges, but their neighbour search did not look across the edge, so schools split apart at the boundary. Neighbour distances now wrap around too.
- **Separation didn't match its write-up.** The help text said the push grows as 1/d², but the code used 1/d, and the push also braked the fish's forward motion. Revision 2 replaces this with a force form (see below).
- **Fish moved one at a time in the demo.** Later fish reacted to positions that had already been updated, and the "move" step applied twice the force displayed. All fish now compute their steering from the same snapshot, then move together. A test confirms the result no longer depends on fish order.
- **Fear was weaker than claimed.** The help said fear overrides flocking, but in practice the maximum reduction in flocking forces was about 12%. Fear now scales flocking down by (1 − 0.8u), adds an escape force (now up to 3× the normal maximum after revision 2), and allows a short speed burst. Here u is an alarm level that rises from 0 to 1 as the threat gets closer.
- **Predators switched targets every frame.** They now keep a target for 45 steps and pause briefly after a catch.
- **Sliders that did nothing.** Changing the fish or predator count used to have no effect until reset. It now applies live.
- **Other fixes:**
  - Fast-forward no longer keeps running after you exit the demo.
  - The back link now goes to Academic Apps (it pointed at the old Playground redirect).
  - The reference is corrected to Reynolds (1987); the old page said 1986.

**Efficiency**
- **Neighbour search:** was an all-pairs check, which grows with the square of the fish count. It is now a uniform grid, which is close to linear.
- **Trails:** were drawn as about 15,000 separate line segments per frame. They are now a single fade over the canvas.
- **Screen sharpness:** the canvas now uses the full resolution of high-DPI (Retina) screens.
- **Measured speed:** 400 fish plus 3 predators at 6× speed holds 60 fps in headless Chromium. One model step takes 0.06 ms at 120 fish and 0.37 ms at 400 fish.

**Help and explanation**
- **New 9-step guided tour.** It uses a hand-placed group of fish and the same `steer()` function as the simulation, so the arrows show exactly what the model computes. You can drag any fish and the arrows update live. The weight sliders also update the tour arrows. The steps show:
  - neighbours inside the perception radius
  - each of the three rules in turn
  - the weighted forces added tip to tail
  - the capped turn
  - why every fish must update together
- **"About the model" panel** covers:
  - the full equations
  - the time-step order
  - how predators and startles work
  - polarisation, with the random-headings baseline of about 0.08 for 120 fish
  - what the model leaves out (blind spot, 3D, walls, noise, identical individuals; zone models of Couzin 2002)
  - four references
- **Five "Experiments to try".** Their claims were checked by running the model headless (mean polarisation over the last 1,000 of 3,000 steps):

  | Setting | Polarisation |
  |---|---|
  | Default | 0.95 |
  | No alignment | 0.10 |
  | Loners (no alignment or cohesion) | 0.12 |
  | Perception 2 BL | 0.76, in about 50 small groups |
  | No separation | Fish pile on top of each other (nearest neighbour at 0) |

  Predators catch roughly one fish every 250 steps. Cohesion made little difference to the catch rate. The predator experiment says so plainly and points to the confusion effect, which this model leaves out.

**Visuals and devices**
- **Layout:** the tank fills the screen and the control panel can be hidden on desktop. On tablets and phones the controls stack below the tank and the tour card sits under the tank.
- **Colours:** dark (deep water) and light (lagoon) themes, with fish-shaped markers. The force arrows use a colour-blind-checked palette (vermillion / blue / green) and carry text labels, so colour isn't the only cue.
- **New features:**
  - live polarisation plot
  - optional colour-by-heading
  - spotlight one fish to see its forces live
  - click or tap the water to startle the fish
  - presets
  - keyboard shortcuts: space to play/pause, arrow keys to step and to move through the tour
- **Accessibility:** respects reduced-motion settings (starts paused).
- **Checked at:** 1440×900, 820×1180 (iPad) and 390×844 (phone), with no horizontal scrolling.

**Revision 2 (18 Oct): changes from your feedback**
- **Start / Pause / Reset.** The page opens paused, with an arrow on every fish showing its starting heading. Pausing later shows the same arrows, fainter. The button reads Start, then Pause, then Resume. Reset gives new random positions and waits for Start. A step button sits beside it.
- **Dragging in the tour was broken.** A transparent drawing layer sat on top of the fish and swallowed every click. That layer now ignores clicks, which also fixes "tap the water to startle". The cursor changes to a hand over draggable fish.
- **Tour order.** It now starts with both circles (perception radius and personal space) together.
- **Force formulation changed (the model change you asked about).** Previously each rule used Reynolds' "desired velocity minus current velocity, capped" form. That made the separation arrow point partly backwards, and most arrows the same length (the cap). Now:
  - **Separation** points directly away from each intruder, scaled from 0 at the edge of personal space to 1 at contact.
  - **Alignment** = (neighbours' average velocity − own velocity) / cruise speed.
  - **Cohesion** = offset to the neighbours' centre / R.
  - The weighted sum is multiplied by a gain (0.06), then capped at 0.1 per step (inertia), plus a gentle return to cruising speed.
  - Re-tested over 3 seeds × 3,000 steps (mean polarisation / number of groups): default 0.99 / 2; no alignment 0.11 / 18; tight school 1.00 / 1; loners 0.09 / 50.
  - The About text and slider hints describe this form.
- **Weights kept, but explained.** Force sizes come from the geometry at each step; the weights are fixed traits (how much each fish cares about each rule). The tour shows the raw forces first, then applies the weights at the "overall push" step.
- **Presets** now reset the fish and wait for Start. Each has a description: it appears on hover, and below the buttons after you click one.
- **Predator experiment re-measured.** In this model, schooling fish are caught about twice as often as loners (20 vs 8.5 catches per 6,000 steps, over 6 runs). The experiment text now says so, and explains what the model leaves out.

**Before linking it from the site**
- Have a play with the tour and experiments and send me any changes.
- Done 18 Oct: Academic Apps and Vibing now point to `apps/flocking/`, and the old folder has moved to `old_apps/flocking/`.

### 2. Traffic: review of the old `simulations/traffic_model/motorway_traffic.html`

**Correctness**
- **"Detailed rules" pop-up opens on load.** Its CSS sets `display: none` and then `display: flex` in the same rule, so the pop-up covers the page as soon as it loads.
- **Help text doesn't match the code:**
  - The braking term is described as "exponentially stronger", but it actually goes as (desired gap / actual gap)².
  - The "Deceleration" slider is described as maximum braking, but it actually scales that braking term.
- **The car-following rule is a cut-down version of the Intelligent Driver Model (IDM).** It leaves out the closing-speed term, so cars can't anticipate a fast approach to a slower car.
- **Lane changes are unsafe:**
  - The gap check compares centre-to-centre distance against a gap that can be smaller than a car length, so cars can overlap.
  - During the 20-frame lane change, cars in the target lane can't see the merging car.
  - Two cars can merge into the same space from either side.
- **Start-up:** cars start at random positions with no minimum spacing, at zero speed.
- **Number of cars** can't be changed while the simulation is running.
- **Back link** goes to the old Playground redirect.

**Efficiency**
- Every car searches all other cars to find the car ahead (and several more times for lane changes), with physics running at 120 Hz. Sorting each lane once per step would be much cheaper.
- The canvas ignores high-resolution screens.

**Explanation**
- The rules are described, but nothing explains *why* jams appear without a cause, which is the whole point of the app.
- There are no measurements: average speed, traffic flow or stopped cars.
- There is no way to deliberately create a disturbance.

**Visuals and devices**
- Cars get random colours, so jams are hard to spot. Colouring by speed, plus brake lights, would make the backward-moving wave obvious.
- The control panel and the rules box sit on top of the road, and there is no tablet or phone layout.

### 2b. Rebuild: `apps/traffic/index.html`

**Model**
- **Car-following:** the Intelligent Driver Model (Treiber et al. 2000). Cars reach 2 m/s², lorries 1 m/s², with comfortable braking of 1.5 m/s² and a 2 m minimum gap. Vehicles are 4.5 m (cars) or 12 m (lorries).
- **Reaction time:** drivers use the gap and speeds as they were one reaction time ago.
- **Wobble:** an Ornstein–Uhlenbeck random acceleration with a 2 s memory.
- **Emergency braking:** applied based on the current situation, so cars never collide.
- **Lane changes:** MOBIL (Kesting et al. 2007), with a politeness setting.
- **Smooth driver:** a simplified version of the Stern et al. (2018) controller. It aims for its own average speed over the last 38 s, creeps faster only when the gap ahead is large, and blends towards the leader's speed when the gap gets small.
- **Update order:** all drivers decide from one snapshot, then all move together.
- **Speed:** each lane is kept sorted, so neighbour lookups are cheap; 150 vehicles at 6× speed holds 60 fps.

**Tested in Node** (ring of 230 m, 22 cars, reaction time 0.5 s unless stated):

| Test | Result |
|---|---|
| Perfect start, no wobble | Stays steady until a car brakes, then a jam forms |
| Reaction time 0–0.3 s | The disturbance fades |
| Reaction time 0.4 s or more | Jams form |
| Wobble 0.2 | First stopped car after 12–17 s (8 runs) |
| 14 cars | No jams |
| 12 / 14 / 16 / 18 / 22 / 26 cars | Flow 1,690 / 1,770 / 1,760 / 1,040 / 940 / 620 per hour |
| Time gap 2 s | No jams, but slower: flow 680 vs 1,057 per hour |
| Smooth driver, no wobble | Dissolves the jam within about 3 minutes |
| Smooth driver, wobble 0.15–0.3 | Share of cars stopped roughly halves (about 30% to 15%) |
| Motorway, 600 m × 3 lanes, 10% lorries | Flow peaks at about 2,070 per hour per lane at 30 vehicles per km per lane; falls to about 1,400 at 60 |

**Interface**
- **Two road modes:** the ring experiment and the motorway.
- **Car colours:** cars are coloured by speed, from red (stopped) through orange and yellow to light blue (free flow). The colours change in lightness as well as hue, so they work for colour-blind viewers.
- **Brake lights** show when a driver is braking hard.
- **Braking a car:** click any car, or use the button, to make it brake. That car is then highlighted in white, including in the space–time diagram.
- **Space–time diagram:** shows the last 3 minutes. On the motorway it plots the middle lane only, to stay readable.
- **Live numbers:** average speed, cars stopped, flow and time.
- **Presets:** each one resets the road.
- **Controls:** Start, Pause, a 1-second step, and Reset back to even spacing.
- **"Things to try":** the experiments quote the test numbers above.
- **8-step guided story:** it runs the real simulation.
- **About panel:** the equations, the smooth-driver controller, a flow table, limitations and 5 references.
- **Themes and layouts:** dark and light themes; checked at desktop, iPad and phone sizes.

**Revision 2 (18 Oct): changes from your feedback**
- **Motorway drawn as a long loop.** It's now a "stadium" shape (two straights joined by half-circles) that fills the screen, and stands upright on phones. Lanes are drawn about 1.4× real width.
  - On desktop, vehicles are about 1.7× larger than before (cars about 20 px long), and about 1.6× larger on phones.
  - The ring experiment stays circular, and is also larger, because the diagram no longer takes up its own space.
  - The model itself is unchanged (still 600 m), so all the test numbers still hold.
- **Space–time diagram is collapsible.** It's now a bar along the bottom of the road. Clicking the bar (or the switch in Display) slides it up over the bottom of the road. It records even while collapsed, so its history is there when you open it. It starts collapsed, and the guided story opens it at step 2.
- **New "Rules and parameters" window, for advanced users.** It lists all 10 rules: what each does, the equation, the fixed values, and the live value of the slider that controls it. Each control name jumps to its slider and highlights it. You can open it from the last story step, the About panel, and the Things to try section.

**Revision 3 (18 Oct): standout cars and brake lights**
- **The car you braked** is now white, with a dark outline, a pulsing ring and a "braking car" label for the first 8 seconds. Its line in the space–time diagram is also white.
- **The smooth driver** is now a purple car (a colour not used in the speed scale), with a purple halo. Its line in the diagram is purple, and all text that mentioned "amber" now says "purple".
- **Brake lights** now show as a bright red bar across the back of the car plus a red glow on the road behind it. They now appear from 0.8 m/s² of braking, and get stronger the harder the braking. The legend has a key for all three.

**Revision 4 (18 Oct): live.** The braked car's behaviour is now explained: it brakes at 4 m/s² for 2 s, then drives normally and stays white only so you can follow it. This appears in the label on the car, the legend, the story, the About panel and the Rules table. Academic Apps and Vibing now link to `apps/traffic/`, and the old folder has moved to `old_apps/traffic_model/`.

### 3. Schelling: review of the old app, and the rebuild in `apps/schelling/index.html`

**Old app: what was wrong**
- **Radius 1 used only 4 neighbours, not 8.** The cut-off was circular, so the diagonals (at distance 1.41) were excluded, even though the help text said radius 1 meant the 8 surrounding cells.
- **"Tolerance" worked backwards.** The slider was the minimum share of similar neighbours, so a higher value meant *less* tolerant.
- **Any slider change re-randomised the town.**
- **Random moves ignored the destination**, and agents were not re-checked before moving.
- **Slow:** every mover rescanned the whole grid for empty cells.
- **Group counts never changed**, so that display was useless, and the "1 group" option was meaningless.

**Rebuild**
- **The town:** a 40 × 40 grid of homes in blocks of 5 separated by streets. Each household is a little house in its group's colour. Moves are animated: the house fades in at its new home, and a ghost fades out at the old one. Unhappy households carry a white badge, and there's a key.
- **Headline:** "wanted 30% → got 74%", updated live.
- **Live numbers:** the share who want to move, the share with no other-colour neighbours, moves last round, and households that are unhappy but stuck.
- **Two charts:**
  - a histogram of how similar each household's neighbourhood is, now versus at the start, with a marker at the threshold;
  - average similarity and the share wanting to move, over time.
- **Inspect:** click any house to see its neighbourhood outlined and why it is happy or not.
- **Fixes and live changes:** 8 neighbours at radius 1 (square neighbourhood); the threshold now changes live; the town wraps at the edges. Unhappy households are re-checked before they move.
- **Presets:** 20%, 30%, 50% and 70%.
- **Guided story (7 steps):** a mixed town; a mild preference, highlighting an unhappy house; moving; the surprise; small changes giving big jumps; what the model does and doesn't show; going further.
- **Advanced options** (folded away and off by default; changing one builds a new town):
  - mixed preferences (an intolerant minority);
  - unequal groups (majority share), or 2–4 colours;
  - diversity seekers (Pancs & Vriend style, with an asymmetry setting);
  - choosy movers (best of N homes);
  - restlessness;
  - moving only nearby;
  - neighbourhood size.
- **About panel:** results tables with the tested numbers, the caveats, and 4 references.
- **Themes and layouts:** dark and light themes; checked at desktop, iPad and phone sizes.

**Tested in Node** (40 × 40, 10% empty, 2 equal groups; several runs averaged)

*Threshold sweep*

| Threshold | Final similarity | No other-colour neighbours |
|---|---|---|
| 20% | 57% | 6% |
| 25% | 57% | 6% |
| 30% | 74% | 26% |
| 50% | 85% | 51% |
| 60% | 97% | 86% |
| 70% | 99% | 96% |

A random town starts at about 50%. The jump between 25% and 30% is the step from needing 2 of 8 neighbours to 3 of 8.

*Advanced options*

| Option | Result |
|---|---|
| Intolerant minority (base threshold 20%; minority needs 75%) | 57% similar with none; 65% with 10% intolerant; 71% with 20% |
| Unequal groups, 80/20, threshold 30% | 79% of the minority unhappy at the start, 54% after 400 rounds of random moves; with choosy movers, 43% of the minority and none of the majority |
| Diversity seekers, ideal 50/50 | No segregation (49%) if being outnumbered feels no worse; 61% if a bit worse; 69% if twice as bad; 77% if much worse |
| Rule: leave if under 30% or over 70% similar | No segregation, with random or choosy moves, so the asymmetry is what matters |
| Restlessness | 2% → 86% (more segregated than 74%); 10% → 74% |
| Local moves | 70%, and slower; with 3% empty homes some households get stuck |

**Schelling revision 2 (20 Oct)**
- **Streets removed.** They had no role in the model and were purely decorative, so the houses are now bigger.
- **Clearer houses.** Each house has a dark outline, and empty plots are clearly lighter than occupied ones.
- **Stronger colours.** Blue #3f9cff, orange #ff9d00, teal #60e0d0 and pink #e8508a on dark (darker versions on light). All four pass the colour-blind separation check; the old green and pink were hard to tell apart.
- **Dark theme is now the default**, regardless of the system setting.
- **Key fixes:** the key no longer overlaps the town when there are 3–4 colours.

## 4. Why marine heatwaves accelerate (`apps/mhw/`)

**Review of the old page**
- **Correctness:** the basic idea (fixed threshold, uniform warming μ) was right. Two issues:
  - Intensity was measured above the threshold, not above climatology. The Hobday et al. (2016) standard is above climatology, so the new page uses that (Alex's choice).
  - MHW days and mean duration were counted differently (days excluded merged gaps; duration included them). Both now use event durations including joined gaps, so days = events × mean duration.
- **Efficiency:** the page carried 335 KB of data, including stored year and day-of-year arrays that can be computed from the index. SST is now stored to 0.01 °C as integers; the whole page is about 135 KB. All metrics are precomputed once per example, so playback only redraws.
- **Guidance:** the old page ran through examples, but nothing told the reader where to look, and the panels all competed for attention.

**What the new page does**
- Four examples (one peak, three peaks, many peaks, real ocean) plus an Explore tab.
- Each example is a short sequence of steps: set-up → warm it → compare with a straight line → other measures → key message.
- "Look at" chips name the panels that matter; the other panels fade. On tablet and phone the focused panels move up to sit directly under the text.
- Controls follow the story (revision 23 Oct): the set-up step has no controls; on the warming step the Play button sits in the text card; the slider appears only after the staged animation has played to the end, and stays for the later steps of that example. Explore has everything.
- Playback pauses automatically at key moments with a callout in the text and labels on the charts (e.g. each new peak crossing in example 2, 150 and 300 days a year in the real example).
- "Early rate, continued" dashed line on the MHW-days chart shows the acceleration; "if peaks just rose by μ" line on the intensity chart shows the lag.
- Light theme by default, dark available. Colours: warmed series blue, MHW days red, just-crossed amber, threshold black dashed, climatology grey.
- About panel: method (Hobday rules), data note (OISST v2.1, ~30°N 180°E, 1982 to Sep 2025, own trend of 0.34 °C/decade removed) and references.

**Tested numbers (real series)**

| Warming μ | MHW days/yr | Events/decade | Mean duration (d) | Mean peak intensity (°C) |
|---|---|---|---|---|
| 0 | 23.5 | 16.3 | 14.4 | 1.90 |
| 0.5 | 72.4 | 45.6 | 15.9 | 1.91 |
| 1.0 | 150.4 | 61.1 | 24.6 | 2.09 |
| 1.1 | 166 | 62.3 (max) | 26.7 | 2.16 |
| 1.5 | 234 | 57.7 | 40.6 | 2.40 |
| 2.0 | 300.6 | 36.6 | 82.1 | 2.86 |
| 3.0 | 355.3 | 10.1 | 352.8 | 4.02 |

Toy checks: one peak gives a straight line (about 14 days per 0.1 °C) and intensity = 1.75 + μ; three peaks cross at μ = 0.25 and 0.55, with average duration and intensity dropping at each crossing; many peaks give a smooth acceleration, events rising to about 10 then falling to 1 as everything merges by μ ≈ 1.7.

Tested at 1440×900, 820×1180 and 390×844 in both themes: no script errors, no horizontal scrolling.

## 5. Research group (`students/research_group.html`)

- Honeycomb replaced by photo tiles: current members first, alumni below (most recent first). Hover lifts and tilts the tile and slides up the project and "now"; click opens a profile card. Phones: two tiles per row, tap opens the profile.
- Data moved to `research_group.json` (new schema: type, status, years, title, area, research, now, earlier[], theme). Duplicate entries for people with two degrees merged (Mike, Annette, Yue).
- Updated 15–16 Nov 2026: added Ronak Rathore, Erika Lehmann (surname to confirm), Leon Jin, Chenyu Zheng; moved Zhaohui, Mike Eabry, Rosa, Tom Schmaltz, Siying Liu to alumni.
- Fixed: Anand's photo never loaded on the server (case-sensitive filename). Photos now 360 px thumbnails in `students/photos/` (336 KB instead of ~10 MB).
- To confirm: Tom's and Siying's finishing years.

## 6. Climate indicators (`apps/climate-indices/`)

**Bugs found in the old page**
- **ENSO showed La Niña during a strong El Niño.** The ONI download (scraping the CPC web page) silently stopped in Feb 2026, so the card used the Dec 2025 value (−0.5). Niño 3.4 was +2.6 °C in Sep 2026.
- "SST/T2m anomaly" files are actually absolute temperatures; the summary showed e.g. "Last year average +20.9 °C" as if it were an anomaly. Anomalies were relative to the whole record, with no stated baseline.
- Dates parsed with `new Date()` shift by a day/month for viewers west of UTC.
- Sea-ice loss coloured green (good); GISTEMP card said 1880–1920 baseline but data are vs 1951–1980; climatologies biased by incomplete first/last years; −9999 missing values written into the sea-ice CSVs.
- Charts were drawn while their section was collapsed, so they opened at the wrong size; legends overlapped axis titles; no way to zoom except mouse wheel; "last updated" date shown even when individual datasets had stopped updating.

**Downloader fixes (`climate indices/climate_dashboard.py`)**
- ONI now read from CPC's plain-text `oni.ascii.txt`, with the old web-page scrape as fallback.
- A file is never replaced by data that end earlier than the existing file.
- `last_updated.json` now also records each dataset's latest date.
- Sea-ice −9999 written as missing; dead parsers removed; Niño 3.4 missing-value test made robust.
- Confirmed by Alex on the VM (16 Nov): ONI download works again.

**New page**
- Summary cards with sparklines; each scrolls to its chart. ENSO state from the latest 3-month Niño 3.4 mean (uses ONI when current), with strength and whether the 5-season CPC criterion is met. Amber note when any dataset has stopped updating.
- Every time-series chart has a double-ended range slider (drag either end or the middle; presets 5/10/30 yr/All); the y-axis rescales to the visible window. "By year" views overlay years (current year red, last year orange) with a slider choosing which years.
- Anomalies vs 1991–2020 (daily climatology on a 365-day calendar, 31-day smoothed; monthly for sea ice). GISTEMP keeps NASA's 1951–1980.
- CO₂ gets a "yearly increase" view instead of the meaningless anomaly.
- Charts drawn lazily when scrolled into view (correct size); uses the smaller plotly-basic bundle; no PapaParse.
- Tested at 1440×900 and 390×844: no script errors, no horizontal scrolling.
- Homepage tooltip updated (it mentioned IOD and SAM, which the dashboard never showed).

## 7. Estuary, 2-layer (`apps/estuary/`)

**Problems found in the old model (`simulations/estuary/EstuaryModel_2layer.js`)**
- **Exchange flow driven by the wrong thing.** It depended on the top-to-bottom density difference in each box, not the along-estuary gradient. With surface heating switched off the two layers stayed identical forever; with it on, the diurnal cycle seeded a self-feeding stratification whose end state did not depend on the heating.
- **More river flow gave weaker layering** (the opposite of real estuaries), and with zero river flow the head stayed fresh.
- **Tidal mixing was numerical.** The tide only reduced layering through diffusion in the upwind scheme, so results changed with the number of boxes (salinity difference 5.8 / 11.7 / 16.7 / 19.3 for 10 / 20 / 40 / 80 boxes).
- **Salt and volume not conserved.** No vertical flow linked the layers; width was missing from the continuity equation (tapered geometry gave 107 m³/s out for 30 m³/s in).
- Time step 300 s or box length 1000 m gave NaN. Vertical-mixing slider showed 3e-5 while the model started at 1e-6. The TVD option gave half the correct advection; presets and CSV export were unreachable. Heat flux had zero mean and no convective mixing.
- Exchange-flow arrows were under 1 px and never drawn; heating arrows pointed away from the water; one model step per frame, so equilibrium took 7 to 14 minutes.

**New model**
- Resolved tide (shallow-water equations, quadratic friction, M2 plus optional S2 for spring–neap).
- Exchange flow from the along-estuary density gradient against tidal turbulence (Hansen and Rattray 1965, as in MacCready 2004), capped by gravity-current speed and by how fast turbulence can lift deep water.
- Mixing scales with the tidal current; optional damping by layering (off by default).
- Flux-form salt and heat with upwelling between layers; convective adjustment; coastal box outside the mouth.
- Heat budget: sunshine with day and night, loss proportional to water minus air temperature (40 W/m² per °C).
- Time step set internally; up to 20 model days per second.

**Tests (`apps/estuary/tests/acceptance.js`, run with `node acceptance.js`; all 16 pass. See also the audit below.)**
- Salt and heat budgets close to rounding error; a uniform tracer stays uniform.
- Salt intrusion shortens with river flow (slope −0.44); layering rises with river flow and falls with tidal range.
- Results change by 1 to 4% between 20, 40 and 80 boxes; finite at the corners of every slider range.
- Knudsen's relation holds to about 7% halfway up the salty reach at default settings. It fails near the mouth, with big tides and in shallow channels, because the tide carries much of the salt. The page shows that as its own line in the salt ledger.

**New page**
- Explainer (9 steps) that drives the live model with one process switched on at a time, with equations and a term-by-term key; Lab with 9 scenarios, main controls and an advanced drawer.
- Long section plus plan view; live or tidal-average view; colour by salinity, temperature or density; drifting specks and upwelling arrows.
- Readout strip, along-estuary profiles, residual flow, time series, heat budget bars, water-and-salt ledger. "About the model" lists what is left out.
- Checked in headless Chrome at 1440×1000 and 390×844, light and dark: no script errors. Not yet checked in Safari, on a real tablet or phone, or with the web fonts loaded.

**Known limits, for Alex to judge**
- Fixed interface, so the weak-tide (salt wedge) end is only qualitative.
- Linear heat loss gives too high an equilibrium temperature in hot scenarios (about 34 °C in the heatwave).
- The 3-layer model uses the old exchange formula and very likely has the same problems; not yet tested.

**Audit, 22 Nov (code re-read line by line; model tested against analytical solutions; page claims checked against the model)**

Defects found and fixed:
- **Tidal averages were shown before they were valid.** For 12 model hours after every reset the "tidally averaged" flows were part-cycle averages (e.g. 178 m³/s seaward when the true value was 0). They are now held back until a full day and a half has been averaged.
- **Flushing time flickered with the tide** (17.6 to 23.2 days in a steady state) because it used the instantaneous volume. Now steady (20.4).
- **Sign error in the step 3 equation** (river against stirring), given the stated direction of x.
- **Explainer statements that the model did not bear out**: the estuary filling "almost together" and slack "at high and low water" (high water at the head trails the mouth by 2 hours and the current turns 91 minutes after high water at default settings; the page now measures and shows both); "a couple of weeks" for the river to flush the salt (three); exchange speeds; "well mixed" under big tides (only with a weak river as well).
- **Salt ledger**: kg/s was missing the factor of density (2.5%); and it mixed instantaneous river flow with averaged exchange, which was wrong during a flood.
- **Tide**: the ocean level was applied one time step early and half a box seaward of the mouth (1 to 3% error in the tide). Moving the tidal sliders made the sea level jump, sending a spurious surge up the channel; changes are now eased in over half an hour.
- About-panel claims corrected (time step range; sensitivity to the number of boxes). Wrong message for an evaporating (inverse) estuary fixed; colour scales no longer saturate.

Checked and found correct (`apps/estuary/tests/analytical.js`, 14 checks):
- Tide against the exact solution for a closed channel with linear friction: within 0.5% everywhere.
- Advection converges at order 1.75; a bump 3 boxes wide carried 12 boxes keeps 92% of its height with no overshoot.
- River against stirring: exponential decay length within 0.2% of theory. River against exchange flow: Chatwin's (1976) solution, slope within 1.5% of theory.
- Layer interface (0.42) and transport coefficient (0.26) match the Hansen and Rattray profile.
- Heating with night-time convection matches an independent integration to 0.001 °C; sunshine averages to the set value.
- Tidal averaging leaves 0.1% of the tidal flow; no overshoots in salinity or temperature through a flood and a spring–neap cycle.
- In the browser: model speed matches the selected speed to 0.3%; every readout, bar, ledger row and tooltip matches the model; no sideways scrolling from 360 to 1440 px; no script errors.

Still not checked: Safari, a real tablet or phone, the web fonts.

## 8. Coral heat-stress lab (`apps/coral-heat-lab/`)

Status: ✅ live 22 Nov 2026. Replaces the old Coral bleaching simulator on the Academic Apps page (old version in `old_apps/coral_lagoon/`).

**What it is.** A virtual tank experiment built on the coral and symbiont energy-budget model of Pfab et al. (2024, *Coral Reefs*), with three tabs: the Lab, a 12-chapter step-through explainer ("How it works"), and Model notes (all equations, parameters and what was checked). For MSCI2060 and for showing to coral scientists.

**Correctness.**
- The model was re-ported from the authors' Mathematica code and checked against the paper's Fig. 3 and Fig. 5 (values read from the figures by eye). Severe 34 °C summer: S/H peaks at 0.23 on day 146 and falls to 0.014, as in the figure.
- The paper's figures are reproduced by the values in the authors' code (Q10 = 1.67, b = 6), not by Table 3 as printed (1.88, 5). With the Table 3 values the paper's own severe summer does not bleach (lowest S/H 0.074). The app defaults to the figure values, with Table 3 as a switch.
- Two symbiont types use the traits of Brown et al. (2022). Combining them with the Pfab temperature response is unpublished and is labelled so in the app.
- Added and labelled as extensions, off by default: damage that takes time to build and repair (one new parameter, repair time, default 21 days, not fitted to data), and extra heat tolerance for the tolerant symbiont.
- "Photosystems intact" and the Fv/Fm figure are a translation of the model's damage factor; the model itself has no Fv/Fm output. "Host collapsed" (95% tissue loss) is the app's rule, not the paper's.
- The answers given under "Experiments to try" were each checked by running the experiment.

**Checks done.** Headless Chrome at 1280 px and 390 px: no console errors, no sideways scrolling, dragging points, pinning runs, CSV download, link restore and the explainer's "Try this in the lab" buttons all work. Not yet tried on a real tablet or phone.

**Open points.**
- The model coral needs a much larger heat dose than real corals to bleach (about 8 °C-weeks without bleaching against a 30 °C summer maximum), and the host often starves before the coral whitens. Both are stated in the app; expect questions from coral scientists.
- No seasonal light, no dark mode.
- To rebuild after editing the source: `python3 build.py <path to index.html>` in `coral-heat-lab-src/`; `node test_model.js` re-runs the comparison with the paper.

**Audit and fixes, 22 Nov** (model code compared with the authors' source; numerical tests; every on-screen number and every stated result checked against the model). The fixed version overwrote the first one.

Defects found and fixed:
- **Damage-memory extension went wrong in very hot water.** It showed photosystems 100% intact at 39 to 41 °C because the time-stepping was unstable there. It is now advanced with its exact solution.
- **The tank could run hotter than the editor showed** (up to 41 °C, drawn clipped at 37 °C). The lab now holds the water within 18 to 37 °C and says so when a treatment hits the limit.
- **Outcome wording.** "Stayed healthy" appeared when the host had lost half its tissue, and the status read "Healthy" with 13% of photosystems working. Outcomes now say what happened ("Did not bleach, but the host lost tissue"); the status reads "Not bleached, host growing".
- **Starved host.** Negative surplus carbon is now held at zero, as in Cunning et al. (2017) and Brown et al. (2022). Results for the paper's figures are unchanged.
- **Shared links** are now checked value by value; a damaged link can no longer break the page. An intervention whose end is before its start now uses the two days in order.
- **"% of normal" in the diagram** now follows the chosen parameter set. A source comment miscited Cunning et al. (2017); the unverified author list for Pfab et al. (2022) is now "et al.".
- **Clarity.** Every control, plot and readout in the Lab has an "i" explanation; plots have axis titles and a key for the shading; a "New here?" panel gives a first step and leads to the tour and the guided experiments; the temperature editor works from the keyboard; kept runs carry a description; "usual summer maximum" is used throughout and its control sits with the temperature settings.

Found, and left as published at your request:
- **The results depend on a numerical setting in the authors' code** (the rate at which photosynthesis and symbiont growth relax, 1 per day). Making it near-instant moves the tipping point 0.5 to 0.75 °C cooler and changes the paper's Fig. 3 (peak S/H 0.23 to 0.19, bleached 77 to 91 days). The default stays at the published value so the app matches the paper; there is a switch under Model version and a table in Model notes. Worth raising with the authors, along with Table 3.

Checked and found correct (`coral-heat-lab-src/test_audit.js`, 9 checks, all pass; run with `node test_audit.js`):
- A second, independent transcription of the authors' rules agrees with the app to rounding error at 36,000 random states.
- Two identical symbiont types behave exactly as one. Quartering the time step changes S/H by less than 0.0001. Rescaling host biomass each step is exact.
- Heat dose matches hand calculation (1 °C cut-off, 12-week window). Damage memory matches its exact solution at any temperature.
- 648 runs across the extremes of every control give no invalid numbers. The coral is settled by day 0.
- In the browser: every displayed number matches the model; all eight guided-experiment answers hold; no console errors; no sideways scrolling at 390 px.

Still not checked: Safari, a real tablet or phone, the web fonts.

## 9. Is that trend real? Monte Carlo significance testing (`apps/monte-carlo/`)

Status: ✅ live 2 Dec 2026. The Academic Apps "Monte Carlo" card opens `apps/monte-carlo/index.html`; the four old pages redirect there.

**Errors found in the old version** (reproduced by re-running its code):
- **It tested the slider, not the data.** The "actual trend" compared with the histogram, and the trend removed from the series, were the trend typed into the slider. Real data only has a fitted slope. With the slider at 0 the answer was always "50th percentile".
- **The AR(1) test was too confident.** Its synthetic series had 75%, 52% and 26% of the data's spread at memory 0.3, 0.6 and 0.9, because the noise formula was scaled wrongly.
- **The test pages analysed a different series from the one on the setup page**: the pages used different random number generators with the same seed.
- **"Standard deviation" was not the standard deviation** once memory was added (0.58 of the stated value at memory 0.5, 0.23 at 0.9).
- The suggested block length was worked out before the trend was removed. The result was one-sided ("larger than X%") with no p-value.

**What the rebuild does**
- One page, eight locked steps done in order: make a series and lock it in; remove the trend; check the noise for memory (autocorrelation chart with a no-memory range and the AR(1) curve, and a plain-language reading that says which methods suit this noise); choose a method (suited ones are tagged and preselected, any can still be tried); build fake series (at least three by hand before "Make 1,000" appears); compare with the real trend; compare the three methods; false-alarm simulation study. Finished steps collapse to a one-line summary; later steps stay closed until reached. The method steps repeat for each method. Changing the series starts again.
- Step 8 (was "Which method can you trust?") is relabelled "How often does each method cry wolf?" and described as a simulation study that is only possible because the data were built; the step 3 check is presented as how to choose a method for a real series (your point, 28 Nov).
- Wording per your edits of 28 Nov: methods are "Resample the points" and "Resample in blocks" (with replacement, blocks kept intact), not "shuffle"; "remove the linear trend"; an "i" button explains the autoregressive AR(1) model; verdicts no longer say the test "found" the trend, only that the measured trend is or is not unlikely to be chance.
- Tests use the fitted line of best fit only. Two-sided p-value. After the verdict the page says what was really built in, and names false alarms and missed trends.
- Methods renamed in plain words, with the technical names alongside: Shuffle the points (simple bootstrap), Shuffle in blocks (moving-block bootstrap), Simulate the noise (AR(1)).
- As in the original, every noise value has its own colour (shuffle the points) or every block has one colour (shuffle in blocks), and the points fly to their new positions. Blocks are fixed, consecutive blocks as in the original; false-alarm rates are the same as for the moving-block version tried first.
- Glossary and a "how the calculations are done, and their limits" panel.
- The "simulate" method shows the memory as measured and after the short-record correction, with the formula worked through on the student's own numbers and the reason for it (added 28 Nov at your request, so the correction is taught as good practice). True memory 0.6: measured value averages 0.50 at 50 steps and 0.55 at 100; corrected, 0.56 and 0.58.

**Checks (`tests/check.js`, run with `node check.js`; all 14 pass)**
- Noise has the requested standard deviation (within 0.3%) and memory. Line fit exact; residuals carry no trend.
- Spread of shuffled-point trends matches the textbook formula (0.00338 against 0.00339).
- Simulated noise reproduces the fitted spread and memory. Block shuffle keeps runs intact. p-value counts both directions.
- False alarms with no real trend, 100 steps (300 series each): memory 0: 7%, 7%, 7% (points, blocks, simulate); memory 0.6: 36%, 14%, 9%; memory 0.8: 53%, 24%, 12%. A strong real trend is found every time by all three.
- Memory check, 100 steps: reports memory in 1% of memoryless series and 100% at memory 0.6 (but only about 77% at memory 0.3); accepts AR(1) for 97% of AR(1) series and 1% of cyclic series.
- In the browser (headless Chrome, 1280 px and 390 px): every step, all presets and slider extremes, no errors, no sideways scrolling.

**Open points**
- No method reaches 5% with strong memory in a short series; the page says so. Block length uses a rule of thumb (twice the decorrelation time).
- The data are AR(1) by construction, which flatters the "simulate" method. Stated on the page.
- Not checked: Safari, a real tablet or phone, the web font (Public Sans, falls back to the system font).
- Done 2 Dec: Academic Apps card points at `apps/monte-carlo/index.html`; old pages moved to `old_apps/monte_carlo_simulation/`, redirects left at the old addresses.

**Update, 28 Nov**
- **Shoaling bed added.** New control "Shoaling: depth at the head" (30 to 100% of the mouth depth); the bed rises steadily toward the head and is drawn in the long section. No wetting and drying, so the head is kept at least 1.3 × the lowest tide + 1.2 m deep; the control shows the depth actually used. At 50% the salt limit moves from 40 to 30 km.
- **Width control renamed** "Funnel: width at the head" and a "Funnel shape" scenario added (30% width, 50% depth at the head). The default and the explainer stay straight and flat, as the equations assume.
- **"The tides stop" fixed.** After a flood, a scenario or any fast-forward, the picture stayed on "Tidal average" when the speed was brought back to 1 h/s, so the tide looked frozen (the model tide was running throughout). It now returns to "Live" by itself, and the averaged view is labelled "tide averaged out".
- Specks no longer smear into a blur at the interface during fast-forward; with reduced-motion set, the page now starts paused once only, not after every step or scenario.
- Tests: 18 acceptance checks (shoaling funnel conserves volume, never dries at the corners) and 14 analytical checks, all passing.

## 10. Fractal explorer (`apps/fractal/`)

**Review of the old page:** maths correct for all ten fractals; good six-step tutorial. Weak points were navigation (box zoom plus a separate Pan mode, no wheel or pinch), no warning at the precision limit, smooth colouring computed with an escape radius of 2, one fixed strip per worker, and a tutorial that never explained Julia sets (and described sensitivity to "starting position" when the Mandelbrot set varies c, not the start).

**Changes**
- Navigation: drag to move, wheel or pinch to zoom about the pointer, double-click/double-tap to zoom in (shift for out). Mode button and box zoom removed. The previous picture is stretched as a placeholder while the new one is computed.
- Rendering: coarse pass first, then full detail from the screen centre outwards, as a queue of small bands shared between workers; stale work is dropped when the view changes. Main cardioid and period-2 disc skipped; periodicity check for other interior points (only switched on after an interior pixel). Escape radius 256 so the smooth colouring is exact. Colour follows the square root of the escape count. Canvas uses the device pixel ratio (max 2, max ~4 MP).
- Zoom stops at a pixel size of 1e-15 (about 3 trillion× on a desktop) with an explanation.
- "Julia set for a point…": live preview while moving over the Mandelbrot set; click to open that Julia set. Tutorial step 7 explains Julia sets with the same interaction. Step 6 wording corrected; escape rule and the Iterations slider explained in step 4.
- Tutorial opens on a first visit. View is stored in the page address ("Copy link"). Panel starts collapsed on phones.

**Tested**
- Fraction of never-escaping pixels matches the old page for every fractal type (differences under 0.0003), so the shortcuts add no false interior points.
- 2-core test machine, 1440×900: default view 196 ms → ~110 ms. Deep view (4 billion×, 1795 iterations) is unchanged at ~3.1 s for full detail, because nearly every pixel there escapes slowly, but the first coarse picture now appears in ~0.2 s.
- No script errors on desktop or phone; shared links restore the view, including a custom Julia set.
- Not tested: two-finger pinch on a real touch screen.
- Went live 29 Nov: `vibing.html` repointed; old files in `old_apps/fractal/`; `vibe/fractal/mandelbrot.html` is now a redirect.
