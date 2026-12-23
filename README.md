# Dimensomania

A minimalist, fullscreen incremental game about dimensional exploration.

[Play on GitHub Pages](https://upzdesign.github.io/Dimensomania/) (capital D), or open `index.html` in a modern browser. No dependencies.

## v0.9.2 — Discovering geometric properties

- Convex and concave forms now receive the same large white discovery bloom and a dedicated read-and-continue educational card as other geometry milestones. The property lesson queues behind a new shape's lesson, so neither discovery is lost. First-time property discoveries remain recorded, and existing discoveries now have their lessons in the journal without replaying previously earned rewards.
- Geometry Tools is now a slim white toggle beside the Upgrades navigation. Its compact nonmodal panel opens above the bottom navigation; the same icon, close control, or Upgrades button closes it. The tools icon stays available after unlocking, across dimension changes, ascension, and saved games.
- Every scrollable dialog has a fixed header and accessible close control; only the content scrolls. The educational card's Continue button stays fixed even on a short display. Tools stays within the available bottom area so the geometry remains visible.

## v0.9.1 — Guided discovery

- New first-time educational discoveries show a centered, readable white card. The discovery animation appears first; the card stays until **Continue** is pressed, including after reloading. Several simultaneous discoveries queue in order. The card blocks accidental gameplay input but passive production continues. The discovery journal and optional field-note setting remain.
- Compact bottom dock: only uncompleted available upgrade categories are shown, with a single card taking the full width; collapse the cards from the persistent navigation. Study/discovery actions are highlighted above the dock. During a study or pending construction the production cards collapse automatically. Optional geometric aids live in Tools instead of taking playfield space. The evolution action appears when all requirements are met.
- In 1D, Midpoint, Thirds and Golden Ratio become playable at 2, 6 and 11 total upgrade levels. Previously completed studies and unlocked forms are retained. The third and fourth production categories in 0D–2D open at 3 and 6 upgrade levels in addition to their existing conditions.
- Permanent **Auto-alignment** has five speed levels (1×, 2×, 3.5×, 5.6×, 8.75× relative to its original correction speed). Purchase or upgrade from Tools, and pause/resume without paying again. It carries through dimension changes and ascension, corrects gently while idle, and pauses during active manipulation, study and construction. Old saves with purchased auto-correction migrate to level 1. Other refinement purchases still reset per dimension.

## v0.9.0 — Geometry studio & dimensional harmony

- **1D studies:** extend a line, slide a marker to its midpoint, divide it into thirds and explore the golden ratio. Each study teaches a geometric concept, grants length and permanently boosts production within that dimension by 20%. Finish all three studies and align the line before evolving. New field notes also explain linear flow and unit length.
- **2D discovery path:** the existing production upgrades now unlock Curve, Wavelength, Angle and the polygon sequence at 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18 and 20 purchased upgrade levels. Unlocking a form costs no additional area; manipulate the string or pull the new point to complete the discovery. Existing discovered forms are preserved when loading an old save.
- **Harmony:** production increases as the active geometric form approaches perfection; 100% gives ×1.5 production. Every dimension requires a perfect final form plus its existing production requirements to evolve. The paid Align Geometry refinement gradually corrects eligible forms automatically. Core 3D shape progression is unchanged and will be refined separately.
- **Discovery feedback:** large white discovery text appears above the playfield and gently grows and fades away. Educational field notes are still nonmodal, dismissible and collected in the journal.
- **Ambient audio:** original procedural, dimension-specific tones, soft interaction sounds and three-note discovery chimes. Ambient sound, interactions and volume are independently adjustable. Audio starts after user interaction; it fades away when the page is hidden or the game is paused.
- **Geometry Studio:** revisit discovered forms from the menu, pause screen or journal without spending resources or advancing the story. Adjust scale, rotation, curvature, wave cycles and natural pattern detail. Curve unlocks Fibonacci spiral (successive quarter-circle approximation), Triangle unlocks the Koch snowflake and Hexagon unlocks a gap-free hexagonal tessellation. Educational notes accompany every form.
- **Contemplation:** hide the interface in play or in the studio, then restore controls using the small top-right button. Passive production continues. Reduced-motion support and existing local saves are retained; someone already beyond 1D does not need to replay the studies.

## v0.8.1 — Discovery bloom

- Discovery notifications gently bloom into view, remain readable, and expand slightly as they dissolve over 1.2 seconds. Educational field notes use the same soft grow-out when dismissed or expired; they remain nonmodal and available in the journal. Reduced motion uses a short opacity-only exit.
- Discovery notifications and educational cards have separate desktop positions so one does not cover the other. Gameplay, saved progress and costs are unchanged.

## v0.8.0 — The living string

- Explore the line as a continuous flexible string. Buying Curve, Wavelength or Angle smoothly interpolates the preceding contour into the new one, without moving either endpoint. Dragging immediately takes priority over animation; a quiet traveling light follows the actual path. Wavelength bends and oscillations remain stable until the player changes them.
- Construct the triangle by pulling its third point and watching the closing edge draw in. New polygon points glow where the new edges meet; the final decagon gradually softens into a continuous contour before being sculpted into a circle. No forced repositioning or automatic perfection.
- Dimensional arrival illustrates the extra axis in 2D and expands a circular silhouette into the projected sphere mesh in 3D. Existing slow sphere-to-cube extrusion remains intact.
- Live readouts while dragging show actual geometric distance, curve path versus chord, wave cycles, angle, polygon area and vertex count, circle radius spread and 3D axis scale, independent of the economy.
- 23 contextual field notes explain dimensions, distance, density, lines, curves, angles, polygons, circles, spheres, cubes and higher-dimensional projections. The first-time notes disappear after 14 seconds, are dismissible at any time, and are preserved in the Discovery journal as expandable lessons. The density and speculative higher-dimensional mechanics are explicitly identified as game abstractions. Field notes can be disabled in Settings; reduced motion suppresses new geometric animation.
- Save schema remains compatible; the new optional factsSeen and fieldNotes settings default safely for older games. Progression balance, prices, gestures and evolution requirements are unchanged.

## v0.7.2 — Geometry milestones

- Affordable curve, wavelength, angle and polygon discoveries now use a dedicated bright milestone card with a miniature form symbol. Locked milestones remain gray; a purchased shape awaiting its new-point gesture remains outlined and highlighted.
- Line-form unlocks and completed shapes trigger a local miniature expansion: a momentary glow, two softly dissipating ripples, subtle growth and a contained burst of white sparkles. The construction purchase itself has a smaller priming effect. No white-out or blocking transition occurs; the full-screen Big Bang remains reserved for dimension changes. Reduced motion keeps discovery text without the additional motion.
- Geometry Tools are now a small white icon next to the bottom upgrade toggle. Optional curve/angle/warp controls retain their existing functions. The upgrade grid, economy, requirements and save format are unchanged.

## v0.7.1 — Singularity touch controls

- The top-right menu, selected-point icon, movement arrows and discovery button appear as soon as the first tap creates the singularity, before Compression. The core is automatically selected at all times in 0D; both movement icons retain this selection.
- Relative dragging works from anywhere on the unobstructed playfield, with a substantially wider range. Pointer release now processes the final touch coordinate (including a gesture with no intermediate move event); window-level pointer events provide a fallback if capture is unavailable. An interrupted 0D gesture keeps the moved point instead of snapping it back.
- The initial core has a subtle selection halo. Existing save schema, production and evolution requirements are unchanged.

## v0.7.0 — Evolving forms

- Point-selection and free-movement/rotation icons live directly beneath the top-right menu. Tap the point icon to cycle through controls, and the arrows to release the selection. Forced controls stay selected. The discovery icon opens a dedicated journal.
- A fixed two-column upgrade grid preserves card width and alignment with one, two, three or four revealed upgrades. Segmented level bars illuminate on purchase; capped upgrades get a quiet mastery notification. Evolution progress combines production density, completed upgrade levels and, in 2D, geometric construction/perfection. 
- 3D uses a single continuous cube-sphere surface: ten Volume Extrusion levels progressively flatten the sphere into a cube. Other purchases develop the surface lattice, edge currents and pressure instead of creating overlapping solids. 4D extends a single projected tesseract, with currents and phase coherence. 5D builds a connected reality network with a convergence core. These are game abstractions of higher dimensions, not physical models.
- During dimensional arrival, the resulting form is drawn dark against the white screen, then fades to luminous white as the deep-space background returns. The 1D reveal briefly illustrates the axis before returning to the point that the player can stretch. Near evolution, subtle breathing, glow and pressure intensify, with reduced-motion support.
- The Discovery journal highlights unlocked forms and geometric properties, including convexity, concavity, intersecting edges, right angles, parallel edges, equal sides and radial symmetry. Mastered forms have brighter outlines. Existing discoveries and completed dimensional progression reconstruct the catalog; the save schema, upgrade prices and evolution requirements are unchanged.

## v0.6.0 — Dimensional mastery

- The singularity is automatically selected as soon as it exists. Drag from anywhere on the free canvas—even before buying Compression, after reloading, or without touching the dot. Compression unlocks its centering/perfection challenge. The single endpoint in 1D is likewise always selected.
- Production upgrades have finite levels: **10 / 5 / 3 / 3** in each dimension, 21 levels total. Every level adds a small visual improvement and production gain. The evolution action remains locked until all production upgrades and the dimension’s density goal are complete. Existing higher levels are capped and their excess purchase costs are refunded within the saved lifetime production of that dimension.
- **1D** is a straight line only. Pull the endpoint outward and increase its length. The art builds up along the line as upgrades are bought.
- **2D** starts with just two connected points. Unlock a Curve, explore its bend, unlock a Wavelength, explore the wave, then discover an Angle. Pull the angle into the first closed Triangle; then construct Rectangle, Square, Pentagon and subsequent polygons through Decagon and Circle. Each new open form requires a manipulation before the next becomes available. Optional round corners and angle measurements return after the first closed shape.
- A circle must reach the 100% perfection display (99.5% mathematical tolerance) before the 3D evolution is available. Equal radii and even spacing are scored. The ideal contour is visible during adjustment, and an optional purchased Align Circle aid slowly balances it if manual sculpting is difficult. The completed contour is rendered as a true circle. The dimensional implosion/white-out reveals a sphere with equal axes, and soft wireframe details fade in.
- The former "Refinement 0/5" button is now **Geometry tools · Optional aids**, normally revealed in 2D. Its precision, measurement, symmetry, stabilization and auto-correction options are helpful but not required for evolution.
- v0.1–0.5 saved games migrate: current dimensional stage, balances, shapes, discoveries and previously purchased aids remain. Existing 2D polygons do not need to replay open-form exploration. Earlier 1D curve/wave purchases are refunded when migrating a 1D save.

## v0.5.0 — Sculpting and discovery

Select a luminous control with a tap, or cycle the selection using the small point selector. Drag from anywhere on the empty game field to move the selected control by the same relative amount, without the shape jumping to the finger; the active point has a soft double ring. The initial line and newly purchased 2D constructions are automatically selected. Select a different point by tapping it, or use Release (Rotate in higher dimensions) to restore free-field dragging. Taps still generate resources. Precision halves movement, including remote drags. Geometry stays stable under the finger while dragging.

Geometric discovery messages appear after committing real changes: convex, concave and intersecting forms, right angles, parallel edges, equal sides and radial symmetry. Each is a one-time discovery with a small resource reward and is recorded in the Statistics journal; the quality multiplier continues to reward perfection. These observations are preserved across evolution, ascension and saved-game migration.

The upgrade dock is compact on mobile, with a collapsible production panel from 2D, subtle affordable styling, and live previews of additional resources per tap and per second. The geometric playfield smoothly adjusts to the available space, and displayed controls remain progressively revealed. All earlier quiet-cosmos effects remain.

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
Mouse or touch. Tap the field to generate resources. Tap a luminous control to select it, then drag anywhere on free canvas to move it. Alternatively drag directly on a control. Release the selection to rotate higher-dimensional geometry or drag free space to generate resources. Enter/Space on the field taps or completes a purchased construction; Escape opens the menu. Enable Precision for smaller movements or Measurement to reveal numerical targets.

## Test
Run `node test.js` for progression, perfection, discovery classification and persistence, production previews, refinement purchases, correction, save migration, offline gains, ascension, and a simulated UI interaction smoke test. Art is procedural Canvas rendering.
