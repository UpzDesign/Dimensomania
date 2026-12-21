# Dimensomania

A minimalist, fullscreen incremental game about dimensional exploration.

[Play on GitHub Pages](https://upzdesign.github.io/Dimensomania/) (capital D), or open `index.html` in a modern browser. No dependencies.

## v0.4.1 — Quiet cosmos

Restored gentle tap and drag sparkles: tiny white glints travel a short distance, ease to a stop, and dissolve within 1.25–2.3 seconds. Upgrades retain their distinct geometric changes with a faint breathing glow instead of large radial bursts. Geometry turns approximately three times more slowly, with a very slight breathing motion; menus and messages use soft opacity fades instead of slides. The dimensional transition gently gathers light at the center, fades to white, reveals the new dimension, then dissolves into deep space. Reduced motion disables sparkles and ambient motion.

For a more relaxed pace, passive generation is 15% slower and active generation after 0D is 10% slower. The first singularity taps still yield one energy each, and the 1D interaction bonus is gentler with a longer timing window. Costs and existing resource balances are unchanged.

## v0.4.0 — Perfection and refinement

Each dimension has a distinctive geometric control challenge. Manipulating the geometry affects its live perfection score and all current production. The efficiency multiplier has a 25% minimum to prevent softlocks, and reaching 100% awards a 15% production bonus plus a one-time discovery reward per form. Passive efficiency slowly relaxes to 85% of its current rate without stabilization, and interacting restores it.

- **0D — Singularity:** buy Compression to unlock stability. Drag the core to the center.
- **1D — Extension:** pull out a line and straighten its midpoint; buy Wavelength, tune amplitude to 0.40 and frequency to 2 cycles; buy Curve and balance curvature to 0.55 and control symmetry to 2.50.
- **2D — Geometry:** unlock and manipulate triangle, rectangle, square, pentagon, hexagon, heptagon, octagon, nonagon, decagon and circle. Each new vertex or proportion retains the player's position; there is no automatic snapping. Triangle and regular polygons reward correct angles and equal edges; rectangles reward right angles and equal opposite edges, squares additionally require equal sides. The circle has ten independent radial controls, scored for equal radii and even spacing. Concave or crossing forms incur a penalty.
- **3D — Matter:** manipulate three radii of a rotating wireframe ellipsoid to form a sphere. Drag elsewhere to rotate and generate mass.
- **4D — Hyperspace:** distribute three phase markers evenly around the hypercube (120° apart). Drag elsewhere to rotate and create temporal flux; time dilation remains available.
- **5D — Multiverse:** position three universe nodes into a balanced equilateral network. Ascend at convergence to gain permanent resonance.

The **Refinement** menu progressively unlocks Precision (toggle fine drag), Measurement (show angles/radii/phase readings and targets), Symmetry (coupled partial correction), Stabilization (prevent passive efficiency loss), and Auto-correction (gradual geometric correction during play and offline). Upgrades cost the current dimension's resource and reset on evolution. Mastery achievements persist across dimensions and ascensions.

The previous visual design, progression, cinematic white-out, slow drift, native fullscreen option, reduced motion, saves, offline generation, stats and backup export/import are retained. v0.1–v0.3 saves migrate and completed forms/resources survive; old circles are converted into ten radial handles. No online account or server required.

## Controls
Mouse or touch. Tap the field to generate resources. Drag luminous controls to create and refine geometry; tap or drag free space to generate resources in 2D and higher dimensions. Enter/Space on the field taps or completes a purchased construction; Escape opens the menu. Enable Precision for smaller movements or Measurement to reveal numerical targets.

## Test
Run `node test.js` for progression, perfection calculations, mastery, refinement purchases, correction, save migration, offline gains, and ascension. Art is procedural Canvas rendering.
