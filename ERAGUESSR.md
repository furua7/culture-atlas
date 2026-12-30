# EraGuessr

Open **Play → EraGuessr** or visit [the practice route](./#play) on the static site. No account, timer, install, or daily limit. The three game scripts load only on demand. The downloadable, self-contained preview instead includes them so it can be played offline. External sources need a connection.

## Playing and scoring

Inspect a miniature before guessing. Drag to orbit, Shift-drag to pan, wheel to zoom. On touchscreens, use one finger to turn, two to move, and pinch to zoom. Focus the canvas for arrows, Shift+arrows, +/− and Home. Reset or double-click restores the starting view. Enter a year or use the slider, then submit. **Show clues in 3D** adds three numbered buttons; select one to focus its explanation. Explore this era takes you to the Atlas period containing the representative year.

The input accepts whole years from 1800 through 2025 inclusive. With earliest year a, latest b and guess y:

    d = max(a - y, y - b, 0)
    points = round(1000 * exp(-d / 13))

All years inside the window earn 1,000. For 1996–2000, 1994 is two years early (857); 2001 is one year late (926). Only distance to the nearer boundary counts. Difficulty does not multiply points. A shuffled bag cycles through 105 scenes without replacement and avoids repeating the last scene immediately after a refill. Returning from the Atlas resumes the round in memory; a full reload starts fresh.

## Historical interpretation

These are staged illustrations, not photographs of documented rooms. A target year is representative, not a secretly exact answer. The interval estimates when the depicted combination makes sense, not a statistical confidence interval or the dates on which ownership was possible. A launch establishes availability in a market, not household adoption. Museum objects can document form without demonstrating prevalence. Older equipment can coexist with new releases. In particular:

- The early bank favors changing dress silhouettes and print culture; it is not a representative survey of nineteenth-century households. Some references are comparative across countries. Most scenes are US settings; the others cover Britain, France, Australia, Japan and the UAE.
- Deductions are made from a combination of cues. Some supporting details are intentionally long-lived; a bookcase or a table isn't a year stamp. Colors, fixtures, generic stock and situations are interpretive. Small objects are exaggerated for visibility.
- The last windows are truncated at 2025. In particular eg-104 and eg-105 use a single year because the modeled combination starts at the current cutoff. Revisit both before adding another completed year. A revival does not date every similar vintage object.
- Numeric reference keys expand to the corresponding T entry and its sources in [Culture-Atlas.json](./Culture-Atlas.json). Named keys point to additional references, including museum collections and manufacturer launch notices, in [era-bank.js](./era-bank.js). The result deduplicates URLs. Sources contextualize clues; no source is offered as proof of a fictional room or an exact closing year.

## Architecture and authoring

- [atlas.js](./atlas.js): Play registry, lazy loading, history, WebGL fallback, and handoff of the single viewer. Add future games to the registry rather than the timeline.
- [era-game.js](./era-game.js): practice bag, rules, result, optional clue review, and local inspector. No question titles, dates, source links or clue controls are put into the round UI before submission. This is not anti-cheat: anyone can read downloaded scripts.
- [era-bank.js](./era-bank.js): stable IDs, 105 plans across 20 setting groups (26 Easy, 48 Medium, 31 Hard), 135 clue asset definitions and a supplemental bibliography. Records are plain data, separate from models. Each has its own layout, description, date rationale and ordered clue references.
- [era-models.js](./era-models.js): a dedicated builder, not a selection of the 26 gallery scenes. The shared primitives in [rooms.js](./rooms.js) construct a new plinth, walls, work surfaces, and props. Materials, basic shapes and furniture families recur. The seed controls decorative variation, not selection of clues. The first finish character chooses the palette and the second a treatment (e.g. e for open frontage, f for evening).
- [viewer.js](./viewer.js): keyboard, pointer and touch controls, camera-dependent wall cutaways, projected markers and an LRU cache of three environments shared with the Atlas. Repeated components are batched per wall or floor, and evicted GPU resources are disposed. No continuous render loop while idle.

To author a question, choose a unique stable ID and seed. Select a region, setting, difficulty and finish. Arrange eight groups on a 3×3 plan, numbered from 0 through 8 in row order from back to front. Each token encodes cell, support, and asset key: `4wchat` places the buddy-list computer on a central workbench. Supports: f floor, d desk, w workbench, k cabinet, l low table, p pedestal, t round table. The first three placements must match the ordered clue keys. These receive the review anchors. Keep one cell open and place tall furniture away from the foreground.

For new evidence-bearing models, add a category, **from** (conservative earliest year for this interpretation, not necessarily an invention date), name, visual explanation and source IDs. Put regional use, adoption and overlap reasoning in the record and explanation; there is no automated end-of-use cutoff. Include all clue sources in the record refs. Check that other supporting props fit too. Supply a model in the builder; an unknown key throws rather than drawing a substitute cube. Inspect at multiple angles with both large and small viewports before accepting a scene.

## Inspection and checks

Serve as described in [README.md](./README.md) and open [local scene inspection](http://localhost:8000/?inspect=1). For the standalone file append `?inspect=1` before the hash. Only loopback hosts and local files enable this option. Filter by decade, setting and difficulty, then select a scene or use Next scene. Metadata checks cover duplicate plans/IDs, ordered dates, cited clues, overlapping cells, known asset lower bounds and missing source records. The counters show cache size, renderer draws and textures. **Metadata OK does not mean historically verified.**

Checks performed during development:

- Viewed rendered contact sheets for all 105 scenes and adjusted obstructions. Checked each scene at 1280×800 and 375×812 browser viewport sizes for result content, source link presence, marker projection, canvas sizing and horizontal overflow. The sweep observed at most three cached rooms, 194 draws and 30 textures. These are not frame-rate guarantees.
- Played through a full practice bag plus the next draw; checked hidden clues before submission, input sync, invalid-year rejection, camera movement, reset, clue focus, return to the Atlas, both timeline wheel directions and opening all 82 markers across 26 rooms. Checked deferred loading with intercepted static responses and the unavailable-renderer path.
- Evaluated all 23,730 scene/whole-year combinations against interval bounds, plus invalid inputs. Checked 365 deterministic daily lineups and perfect three-round totals.

These checks did not include physical phone hardware, long-running GPU profiling, expert verification of every prop, or a live availability audit of every external link. Editorial date windows and regional assumptions should be revisited as better evidence becomes available.

## Future daily mode (not enabled)

Use a UTC calendar day (YYYY-MM-DD) and freeze the ordered bank version for that day across clients. `EraRules.daily(day, records)` selects three different scenes deterministically. `EraRules.challenge(day, records, saved)` returns the next record, points out of 3,000, completion flag, and a spoiler-free share string on completion. Save only day, ids and guesses; append each validated guess once, then recompute. Never persist the returned next record as public share data.

A future store can retain one completed result per UTC day and derive totals, average, and consecutive completed dates from that history. Keep the practice bag independent. Persistent storage, streak UI, stats, share controls, synchronization, anti-cheat and any daily gate are deliberately not active.