# Culture Atlas

A time-traveling collection of 26 interactive 3D miniature rooms, 531 sourced stories, 20 topics and 81 paths. Each scene is an artistic interpretation, not an exact reconstruction of a single interior.

## Run locally

Serve this directory with a static web server such as `python -m http.server 8000`, then visit http://localhost:8000/. No package installation or build step is required. The interactive rooms use Three.js and WebGL. The archive remains available independently of the renderer.

## Play

Choose **Play → EraGuessr** to date one of 105 original 3D scenes, from 1800 to 2025. Practice is unlimited. Every year within the accepted range earns full points. After guessing, turn on numbered clues, review sources, or explore the corresponding Atlas era. See the [game and scene authoring guide](./ERAGUESSR.md) for scoring, inspection, research limits and future daily mode.

## Reading and definitions

Hover over a word in the prose, then click it. On touchscreens, tap the word. For keyboard access, Tab to a paragraph, use Left and Right to move between words and press Enter. Escape or the close button dismisses just the definition. Titles, navigation, links, search terms and input controls are excluded.

[dictionary.js](./dictionary.js) contains the reader and a glossary of terms used in the exhibits. The first word outside the glossary loads [a site-specific English lexicon](./atlas-words.js) with 4,750 headwords and 1,552 additional forms, adapted from [Princeton WordNet 3.0](https://wordnet.princeton.edu/), with the license included in that file. The standalone edition embeds both. For a word missing locally, the reader requests only that clicked word from the [Free Dictionary API](https://dictionaryapi.dev/), not the surrounding text or any typed input. Some specialized names may only have a reference search link. General dictionary senses are not guaranteed to be the intended historical meaning.

## Explore

- Drag the room to orbit. Shift-drag to pan. Scroll or pinch to zoom. Reset restores the original view.
- Select an object for its story and source. Try the Tokyo ledger, the Christmas sneakers or the computer's buddy list.
- Use the bottom timeline to change illustrated rooms. Explore eras contains the chronological archive and story paths, including the history of jeans.
- Press / to search. Use left and right arrows to change rooms when focus is outside the 3D viewer.

## Timeline

The 26 illustrated stops span the 1800s to the current 2025–now chapter: one stop per decade through the 1990s, then one every five years. The first visit opens in the 1920s. Hover anywhere on the bottom timeline and scroll up to visit earlier rooms or down to visit later ones. Scrolling stops at either end. Over the 3D room, scrolling zooms instead. You can also select a date, use the arrows, or jump with Explore eras. The location, date, title, individual sentences and actions slide in consecutively. The 3D camera tracks sideways and orbits into the isometric view, reversing direction when you go back. Reduced motion skips both effects. Share a room using its URL fragment (for example, #1890 or #1970). Search a year to open its period and browse its records. Earlier and cross-period material is available through the archive.

The 82 markers open object stories and interactive comparisons. Follow the Next links to explore a room in sequence. The narrative passages in `stories.js` build on the evidence cards, with sources and related records linked in each panel. Each entry identifies the period and place it documents. Rooms are composite illustrations; nearby periods and international comparisons appear together. Try changing the shopping list in the 1940s, comparing smartphone access in the 2015–19 room, or opening From bootcut to baggy in Explore eras.

## Research

Culture-Atlas.json contains the source register, evidence cards, topic index and timeline. The scope is global with a US emphasis. The latest research cutoff is December 25, 2026. The archive distinguishes documented examples from measured trends. Source links do not confer permission to reproduce third-party material.


[Evidence notebook](research/Evidence-Notebook.md) · [Source guide](research/Source-Guide.md) · [Timeline plan](research/Timeline-Plan.md) · [Gap audit](research/Research-Gap-Audit.md) · [Research brief](research/Culture-Research-Prompt.md)

## How the rooms work

The room models in `rooms.js` are built from solid meshes and procedural textures. The period-specific props, illustrations and materials in `details.js` are added before repeated shapes are batched into instances separately for the floor and each cutaway wall. The orthographic camera in `viewer.js` projects story markers from model coordinates and hides foreground walls when you turn a room around. Without WebGL, the original three rooms use illustrated fallbacks and the other periods present their objects as a linked reading list. Only the three most recently visited scenes are cached. Evicted geometries, materials and textures are disposed.

Three.js r160 and Bootstrap Icons are used under the MIT license. Their notices are included in the vendored library and HTML, respectively.