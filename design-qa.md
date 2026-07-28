# MelnykLabs Mini City — Design QA

Source visual truth:
`docs/design/melnyklabs-hover-labels-reference.png`

Final desktop overview evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/melnyklabs-final-reference-aligned-1280x720.png`

Final desktop hover evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/melnyklabs-final-developer-hover-1280x720.png`

Final compact evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/melnyklabs-final-compact-821x814.png`

Final compact hover evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/melnyklabs-final-compact-developer-hover-821x814.png`

State: Central Plaza overview with `quality=full`, plus the Developer Studio
hover state. The supplied source is a fixed 1536×1024 render; the selected
in-app browser supplied native 1280×720 and 821×814 viewports. The source and
browser captures were inspected together at original resolution rather than
distorting the reference to a different aspect ratio.

## Reference comparison

The implementation now follows the reference's concrete layout:

- Project District 1, Developer Studio, and Project District 3 form the back
  row;
- Project District 2 and Service Garage balance the left and right edges;
- Innovation Lab and Contact Station complete the lower arc;
- Developer Studio, the monument, the guide, and Contact Station share the
  main vertical axis;
- the guide stands in front of the monument in a green shirt with visible hair;
- the original sports car remains on the circular road;
- labels appear only over the building currently under the pointer.

## Comparison points

| Surface | Result |
| --- | --- |
| Building inventory | Seven buildings are visible and distributed around the ring without occupying the car lane. |
| Reference hierarchy | Developer Studio is the back-center landmark; Contact Station is smaller and centered on the lower axis. |
| Hover labels | All seven buildings expose a dark two-line card, colored outline, glow, and connector matching the reference language. |
| Edge safety | Desktop and compact label positions were checked; left, right, and top cards remain inside the viewport. |
| Character | The project-owned guide asset now uses the reference's green shirt, dark trousers, skin tone, and low-poly hair instead of the former mustard jacket and visor. |
| Camera | Wide screens start closer to the diorama so the city carries similar visual weight to the supplied render. |
| Interaction | Navigation, one-way car travel, camera look, zoom, content panels, contact form, reduced motion, and HTML fallback remain intact. |

## Closed findings

- [x] Replaced the earlier uneven arrangement with the reference's back-row,
  side-pair, and lower-arc composition.
- [x] Moved Contact Station onto the Developer–monument axis and added its
  aligned pedestrian crossing.
- [x] Reduced Contact Station's model scale so it no longer dominates the
  lower foreground.
- [x] Moved the guide into the visible center-front position and regenerated
  the original GLB with reference-aligned colors and hair.
- [x] Added hover-only callouts for all seven buildings, including responsive
  offsets and per-building scale where depth required it.
- [x] Increased the wide-screen visual weight of the city and verified the
  compact menu layout at 821×814.

## Intentional deviations

- The source is a rendered concept; production keeps reproducible, original
  low-poly GLBs instead of copying the exact meshes or textures.
- The seventh building is retained at the owner's request and integrated as
  the Innovation Lab in the lower-left arc.
- Essential portfolio content remains semantic HTML rather than being baked
  exclusively into WebGL.
- The hero copy, working form, route rail, reduced-motion behavior, WebGL
  fallback, and `Shift + scroll to zoom` hint remain functional production
  additions beyond the static reference.

## Validation

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 35/35 passed across nine suites.
- `VITE_BASE_PATH=/melnyklabs-mini-city/ npm run build` — passed.
- Browser/IAB desktop — final overview and Developer Studio hover checked.
- Browser/IAB compact 821×814 — city, menu layout, character, and hover card
  checked.
- All seven hover labels were exercised individually and their client bounds
  inspected.
- No application error was logged. The only console warning is the upstream
  Three.js `Clock` deprecation in the development dependency path.

## Compact callout regression QA

Source defect evidence:
`/Users/serhii/Desktop/Знімок екрана 2026-07-21 о 13.45.02.png`

Post-fix implementation evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/melnyklabs-compact-contact-callout-1280x720.png`

Viewport and state: the source is a browser-framed close Contact Station view
with its panel open; the selected IAB surface supplied a native 1280×720
close Contact Station view. The focused callout regions were inspected
together. The post-fix card was also measured directly in the browser.

**Findings and comparison history**

- [P1 closed] The original callout inherited camera-distance scaling and grew
  to cover most of the scene. The fix removes `distanceFactor`; the same
  Contact callout now remains 220×56.7 px at the close camera.
- [P2 closed] The callout duplicated the title and summary while the Contact
  information panel was open. The fix suppresses the matching callout whenever
  that panel is open; pointer highlighting remains active.
- No actionable P0/P1/P2 finding remains.

**Required fidelity surfaces**

- Typography: Inter, uppercase title hierarchy, weight, and copy are retained
  at a smaller `.78rem`/`.68rem` desktop scale.
- Spacing and layout rhythm: width, padding, radius, connector, and shadow are
  reduced to the compact proportions visible in the supplied concept family.
- Colors and tokens: the existing ink background, cream copy, and per-location
  accent border remain unchanged.
- Image and asset fidelity: no 3D model, texture, crop, or lighting asset was
  changed by this UI-only correction.
- Copy and content: every location title and description remains unchanged;
  duplicate visible content is removed only while the full panel is open.

**Validation**

- Contact hover with panel closed: 220×56.7 px and inside the 1280×720 viewport.
- Contact hover with panel open: no `.building-callout` rendered.
- Lint, TypeScript, 35/35 tests, and GitHub Pages base-path build passed.
- Browser console: no application error; only the known upstream Three.js
  `Clock` deprecation warning.

## Six-building coordinate pass — 1440×900

Reference evidence:
`docs/design/melnyklabs-hover-labels-reference.png`

Implementation evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/31-building-only-v2-1440x900.png`

Combined comparison:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/32-reference-vs-building-only-v2.png`

Viewport and state: 1440×900, Central Plaza overview, `quality=full`, no
information panel, with the environment intentionally reduced to the six
buildings, central monument, guide, car, road, foundations, and approaches.

### Closed findings

- [P0 closed] Removed Innovation Lab from the rendered scene so the inventory
  matches the six-building reference: Project Districts 1–3, Developer Studio,
  Service Garage, and Contact Station.
- [P0 closed] Contact Station moved to the lower-right/front-center sector and
  no longer covers the navigation car.
- [P1 closed] The three back buildings, two side buildings, and foreground
  Contact Station now match the reference's measured screen centers and visual
  hierarchy at 1440×900.
- [P1 closed] Building model scales, vertical proportions, foundations, camera
  targets, curb stops, and guide point targets were updated from the same
  location data.
- [P1 closed] All peripheral street furniture and trees are omitted from this
  pass, leaving the road and building pads unobstructed for coordinate review.
- [P2 closed] Building colors, foundation/road contrast, header inset, hero
  inset, and compact hover-card size were aligned with the supplied concept
  family without adding new assets.

### Explicitly deferred

Trees, benches, lamps, shrubs, secondary curb detail, and final environment
density will be restored one category at a time only after the owner approves
the building coordinates and rotations.

final result: passed

## Reference composition reconstruction — in progress

Source visual truth:
`docs/design/melnyklabs-mini-city-reference.png` (1600×1000).

The source of truth has changed from the former six-building interim pass to
the complete seven-building reference. The current reconstruction restores the
Innovation Lab, rebuilds the seven-building arc from shared coordinate data,
returns the streetscape, and removes the prior initial-view zoom instruction.

**Current findings**

- [P1 in progress] The former start camera was a route close-up rather than the
  source's high three-quarter overview. It now uses the shared overview pose,
  but needs a rendered same-viewport comparison for final distance and yaw.
- [P1 in progress] The former city omitted the Lab and all streetscape props.
  The seven buildings, trees, lamps, benches, shrubs, and wider road detail are
  now mounted; their density and exact screen positions require the same
  comparison pass.
- [P2 in progress] Header, hero CTA, route rail, hint, atmosphere, and key
  light were adjusted toward the reference measurements. Typography and spacing
  still require pixel-level visual review.

**Validation so far**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 37/37 passed.
- `VITE_BASE_PATH=/melnyklabs-mini-city/ npm run build` — passed.
- Browser DOM and console check — seven destinations and the restored city
  shell load with no application error.
- Browser screenshot capture at the required 1600×1000 viewport timed out in
  the current in-app browser surface, so a normalized same-viewport comparison
  has not yet been completed.

Current QA state: blocked

## Contact Station foundation alignment

Reference evidence:
`/Users/serhii/Desktop/Знімок екрана 2026-07-22 о 12.08.57.png`

Rendered evidence:
`/Users/serhii/.codex/visualizations/2026/07/20/019f8152-211e-7680-aa18-45a660cc8a42/contact-station-grounded-1280x720.png`

- [P1 closed] The Contact Station model sat above its foundation and retained
  an obsolete `0.37` vertical-only scale. It now uses the uniform `0.86` model
  scale and its lower GLB bound aligns to the foundation at height `0.97`.
- Desktop Contact navigation and compact 390×844 rendering both keep the
  building seated on the platform.

final result: passed

## Six-building primary scene QA — current

Source visual truth:
`docs/design/melnyklabs-hover-labels-reference.png`.

Viewport and state: 1440×900, full-quality city overview. The landing header,
hero, and CTA remain from the companion landing reference; this comparison
evaluates the city diorama beneath them. A live hover over Project District 1
was also verified at the same viewport.

**Closed in this pass**

- [P1 closed] Physical inventory is the six-building target: Project Districts
  1–3, Developer Studio, Service Garage, and Contact Station. Innovation Lab
  remains reachable through semantic navigation, but no longer creates an
  additional physical building.
- [P1 closed] The three back buildings, lower-left Project District 2,
  lower-right Service Garage, front Contact Station, obelisk, car, and guide
  are all visible in their reference sectors at 1440×900.
- [P1 closed] Contact Station and Service Garage face the camera with their
  authored façades visible rather than blank side walls.
- [P2 closed] Project District 1 hover renders a compact two-line callout with
  its orange border and connector; it does not open a panel or cover the city.
- [P2 closed] Small trees are scaled below the building hierarchy and repeated
  furniture no longer casts costly secondary shadows.

**Still in progress**

- [P1] The circular platform has been replaced with a twelve-edge, layered
  footprint. Road and curb treatment still needs its final reference pass.
- [P2] Trees, benches, lamps, shrubs, and façade micro-details need individual
  placement refinement after the road/plaza pass. None may obstruct the car
  corridor.

**Validation**

- Browser/IAB: full-quality WebGL overview captured successfully at 1440×900.
- Browser/IAB: Project District 1 hover-callout state captured successfully.
- Browser/IAB: the revised full-quality tabletop and warm-lamp overview
  rendered at 1440×900 with no console error.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 37/37 passed.
- `npm run build` — passed.

Current QA state: in progress

## Six-building overview calibration — 2026-07-22

Source visual truth:
`docs/design/melnyklabs-hover-labels-reference.png` (1600×1000).

Implementation evidence:
in-app Browser capture at a 1440×900 CSS viewport, full quality, DPR 2
(2880×1800 capture). State: Plaza overview, no information panel; a separate
pointer-hover check showed the compact District 1 callout.

**Closed in this calibration**

- [P1 closed] The overview camera is now front-centred so the back row is
  symmetrical: District 1, Developer Studio, and District 3 occupy the same
  visual rhythm as the reference.
- [P1 closed] The visible city uses only the six physical reference buildings.
  District 2, Service Garage, and Contact Station are placed as the lower-left,
  lower-right, and front-centre buildings; the initial car pose is on the
  front-left road arc.
- [P1 closed] Garage and Contact façades face the overview. Their signs,
  garage door, and awning are visible rather than presenting blank backs.
- [P2 closed] The building map, yaw values, overview camera, car stop, and
  guide targets are all in data modules and are protected by 39 automated
  configuration and route tests.

**Still actionable**

- [P1] The generated reference has a richer, more detailed street and platform
  finish. Road kerbs, paved plaza layers, building-pad transitions, and the
  platform bevel still need a dedicated fidelity pass.
- [P2] Trees, benches, lamps, shrubs, and façade micro-detail placement need
  a separate comparison pass after the road/plaza geometry is final. Props
  must remain outside the vehicle corridor.

**Validation**

- Browser/IAB capture — current 1440×900 overview loaded with no console
  errors; top navigation, hero CTA, route rail, six buildings, car, guide, and
  hover label were visible.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 39/39 passed.
- `npm run build` — passed (only the existing deferred Three.js chunk-size
  warning remains).

final result: blocked

## Ref.png façade and overview pass — 2026-07-24

Source visual truth:
`/Users/serhii/Desktop/Screenshots/Ref.png` (1566×1004 px).

Implementation evidence: Browser/IAB local capture of
`http://127.0.0.1:5173/?quality=full&revision=facades-v2` at 1440×900 CSS px,
full quality, Central Plaza overview, no information panel. The browser
capture is transient in this environment and has no filesystem image path.

**Findings**

- [P1] Scene shell still differs from the selected Ref.png overview.
  Location: desktop overview.
  Evidence: Ref.png is a city-first composition with hover labels; the local
  product keeps the approved landing header, hero CTA, route rail, and bottom
  instruction layer. The hero overlaps part of the lower-left Innovation Lab.
  Impact: it changes the visual hierarchy even though it preserves the
  companion landing-page requirements.
  Fix: decide whether the final Ref.png overview should become a dedicated
  scene-first entry state, or keep the companion hero intentionally.

- [P1] The six physical assets are closer in silhouette but do not yet match
  Ref.png's exact screen positions, façade depth, paving mesh density, or
  material richness.
  Location: all six buildings and central streetscape.
  Evidence: the 34° overview now fills the reference viewport more closely;
  rooftop modules, awnings, and steps are present, but the generated concept
  remains more detailed and the road is still a simpler continuous ring.
  Impact: this is the dominant remaining visual gap.
  Fix: import the six GLBs into an editable Blender layout scene and apply
  measured positions/rotations, then re-import those transforms into
  `src/data/locations.ts` and tune the road/paving from the same layout.

**Required fidelity surfaces**

- Fonts and typography: Inter and the production navigation/hero hierarchy
  are intact; Ref.png itself contains no corresponding header/hero, so this
  is an intentional state mismatch rather than a font substitution.
- Spacing and layout rhythm: 1440×900 scene scale improved with the 34° lens;
  lower Contact Station now reaches the foreground reference area, but the
  HTML hero changes the lower-left visual rhythm.
- Colors and visual tokens: indigo, warm cream, coral, mint, mustard, and
  lavender remain aligned. New facade geometry uses the same palette.
- Image and asset fidelity: all building additions are original project GLB
  geometry regenerated by the supplied Blender 3.6 pipeline. No static
  screenshot or substitute asset is used.
- Copy and content: Innovation Lab is the lower-left physical building and
  all accessible navigation remains correct.

**Comparison history**

- Earlier P1: the six-building city was under-scaled at the overview camera.
  Fix: changed `CityCanvas` from a 40° to 34° lens. Post-fix Browser/IAB
  capture at 1440×900 shows all six buildings, car, plaza, and Contact Station
  in a larger reference-family composition.
- Earlier P1: rooftop and frontage silhouettes were too sparse. Fix:
  regenerated all project-owned GLBs with roof trays, utility volumes,
  awnings, and steps. Post-fix capture shows the additional physical depth.

**Implementation checklist**

1. Produce an editable six-building Blender layout file for measured placement.
2. Apply returned transforms to locations, car stops, foundations, road gaps,
   and furniture as a single data change.
3. Re-capture the same 1440×900 scene, test Lab and Contact navigation, and
   repeat this QA comparison.

final result: blocked

## Crosswalk gap correction — 2026-07-24

Source visual truth:
`docs/design/melnyklabs-hover-labels-reference.png`.

The review screenshot showed the old zebra crossings aligned directly with
building façades. That contradicted the reference, where crossings belong in
the open intervals of the circular street.

**Implemented for this targeted pass**

- [P1 implemented] Replaced the five façade-derived crossings with six
  gap-derived crossings: Contact/Service, Service/District 3,
  District 3/Studio, Studio/District 1, District 1/District 2, and
  District 2/Contact.
- [P1 revised] The later focused Contact/Service crop showed the required
  interpretation: each zebra is on its own radial street link **between** the
  adjacent buildings, not on the circular vehicle ring. Six short links now
  extend through those named gaps, with tangential white bars repeated across
  each link.
- [P2 implemented] Added a regression suite that verifies every gap midpoint,
  its clearance from all reference façades, and that each stripe stays inside
  its dedicated between-building street link.

**Verification**

- Browser/IAB: full-quality local preview reloaded; the loading layer
  dismissed and no console errors were reported.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 45/45 passed.
- `npm run build` — passed (only the existing deferred Three.js chunk-size
  warning remains).

Overall reference QA remains in progress; this pass closes only the crossing
placement issue.

## Reference lock and lower-row calibration — 2026-07-22

The source of truth remains
`docs/design/melnyklabs-hover-labels-reference.png`. The companion landing
image governs the HTML header and hero only; it does not create a seventh
physical building.

**Closed since the previous calibration**

- [P1 closed] The lower row now uses the reference depth ordering: Project
  District 2 on the lower-left, Service Garage on the lower-right, and Contact
  Station front-centre. Their target cameras and guide stops use the same data
  coordinates.
- [P1 closed] The tabletop now distinguishes the lavender upper slab, dark
  driving ring, warm kerbs, raised twelve-sided pedestrian plaza, and inner
  monument paving.
- [P1 improved] The plaza now has inset twelve-sided paver rings and restrained
  radial seams, while each building foundation receives a thin perimeter curb.
  Both details use existing location geometry, so they preserve the locked
  building map and car lane.
- [P1 improved] A three-tier octagonal plinth now grounds the landmark and
  brings the central hierarchy closer to the reference's monument base.
- [P1 improved] The tabletop gains an intermediate inset structural band,
  making its foreground side read as a deliberately stepped diorama instead of
  a single flat extrusion.
- [P2 improved] The 19 existing tree clusters retain their safe reference
  coordinates but now use smaller shared trunk and crown geometry, restoring
  the intended façade and monument hierarchy.
- [P2 improved] Compact road-facing shrub groups now fill the sparse building
  pads around the Studio and outer districts while remaining outside the tested
  vehicle corridor.
- [P2 closed] Building pads receive only short pedestrian approaches. Trees,
  benches, lamps, and shrubs are guarded by data tests so they cannot enter the
  car corridor.

**Still actionable**

- [P1] Match the generated reference's remaining bevel, paving, and façade
  mesh detail.
- [P2] Tune exact tree, bench, lamp, shrub, and small façade placements against
  a stable same-viewport screenshot.

**Validation**

- Browser/IAB: full-quality overview loads at 1440×900 with no console errors.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test -- --run` — 42/42 passed.
- `npm run build` — passed (only the known deferred Three.js chunk-size warning).

final result: blocked
