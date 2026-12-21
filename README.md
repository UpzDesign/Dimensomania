# Dimensomania

A minimalist, full-viewport incremental geometry game. Start with nothing and discover dimensions through interaction.

## Play
Open `index.html` directly in a modern browser, or serve it with any static web server. No dependencies. On GitHub Pages: https://upzdesign.github.io/Dimensomania/

## v0.2.0
- A deep-space main menu with optional browser fullscreen. HUD, pause button and tools appear progressively.
- **0D — Singularity:** touch the void, gather energy, unlock upgrades, and collapse at critical density.
- **1D — Extension:** drag the singularity outward to form a line. Extend it, generate length, and expand into the plane.
- **2D — Geometry:** area generates automatically. Unlock and drag the construction handles in sequence: line → rectangle → square → pentagon → hexagon → heptagon → octagon → nonagon → decagon → circle. The rectangle extrudes from the line; square reshapes its four corners. Optional curve and angle upgrades give production bonuses and alternative rendering modes. Drag existing vertices freely between constructions.
- **3D — Matter:** the circle becomes a wireframe sphere. Discover solids, gravity, and orbit.
- **4D — Hyperspace:** higher-dimensional geometry and time dilation.
- **5D — Multiverse:** converge and ascend for a permanent resonance bonus.
- White-out dimensional transitions, local saves, offline generation (up to 12h), reduced-motion setting, stats, backup import/export. Previous saves migrate automatically; incomplete old 2D saves begin the new shape sequence.

## Controls
Mouse or touch; use the highlighted points and target rings for constructions. Enter/Space on the focused play field completes the currently unlocked construction or taps the singularity. Escape opens the pause menu. Browser fullscreen support varies by browser and device; the game fills the available viewport even without fullscreen.

## Tests
Run `node test.js` for the progression, economy, shape-construction, migration, and save tests.

All visual assets are procedural Canvas artwork.
