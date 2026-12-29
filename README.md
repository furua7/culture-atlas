# Culture Atlas

A time-traveling collection of three interactive miniature rooms, 531 sourced stories, 20 topics and 81 paths. Each scene is an artistic interpretation, not an exact reconstruction of a single interior.

## Run locally

Serve this directory with a static web server such as `python -m http.server 8000`, then visit http://localhost:8000/. No package installation or build step is required. The interactive rooms use Three.js and WebGL. The archive remains available independently of the renderer.

## Explore

- Drag the room to orbit. Shift-drag to pan. Scroll or pinch to zoom. Reset restores the original view.
- Select an object for its story and source. Try the Tokyo ledger, the Christmas sneakers or the computer's buddy list.
- Use the bottom timeline to change illustrated rooms. Explore eras contains the chronological archive and story paths, including the history of jeans.
- Press / to search. Use left and right arrows to change rooms when focus is outside the 3D viewer.

## Research

Culture-Atlas.json contains the source register, evidence cards, topic index and timeline. The scope is global with a US emphasis. The latest research cutoff is December 25, 2026. The archive distinguishes documented examples from measured trends. Source links do not confer permission to reproduce third-party material.


[Evidence notebook](research/Evidence-Notebook.md) · [Source guide](research/Source-Guide.md) · [Timeline plan](research/Timeline-Plan.md) · [Gap audit](research/Research-Gap-Audit.md) · [Research brief](research/Culture-Research-Prompt.md)

## How the rooms work

The room models in `rooms.js` are built from solid meshes and procedural textures. The orthographic camera in `viewer.js` projects story markers from model coordinates and hides foreground walls when you turn a room around. The three illustrations in the assets folder are fallbacks for browsers without WebGL.

Three.js r160 and Bootstrap Icons are used under the MIT license. Their notices are included in the vendored library and HTML, respectively.