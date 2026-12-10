# Games and Stuff

A collection of interactive web applications and games.

Live at <https://funtimes.xobedistuo.com>.

## Applications

### Spanish Matching Game

A memory game on a card grid. Spanish/English word pairs are dealt face down; flip
a card and find its translation. Matches stay revealed, misses are shown for a
second and then hidden again.

Pairs are drawn at random from ~60 common Spanish words, or you can paste in your own
list (one pair per line, Spanish first, separated by a comma, `=`, tab, or ` - `).
Enough pairs to fill the grid are picked at random from whatever list is in play.

You can also pick a **themed set** — 50 topic word lists (food & drink, travel, common
verbs, clothing, the body, emotions, idioms, slang, and many more — see
`vocab/manifest.json` for the full list), ~30-50 pairs each, kept in `vocab/`. To add
one, append an entry to the manifest and drop a matching `vocab/<name>.txt` in the same
one-pair-per-line format (`#` starts a comment line). The sets are fetched at
runtime, so they need the page served over http(s) — opened straight from disk
(`file://`) the fetch fails, the "themed set" option hides itself, and the default
and paste-your-own lists still work.

The **grid size** is adjustable: any rows × columns from 2×2 up to 6×9, as long as
one side is even so the cells split into pairs. The largest board, 6×9, is 27
pairs — every themed set (30+ pairs) and the default list (~60) can fill it; a
short paste-your-own list is rejected with a message rather than dealt an
incomplete board.

When every pair is matched you get three numbers:

- **Total time** taken.
- **Tries** — how many two-card turns you took.
- **Forgotten matches** — misses where the translation of your *first* card had
  already been shown earlier. You had seen it, but picked the wrong second card.

### Emergency Compliment

A wall-mounted "IN CASE OF EMERGENCY, BREAK GLASS" case. Click or tap the
glass (or press Enter/Space on it) to swing the hammer, shatter the pane, and
reveal a single weirdly specific compliment on a card behind the frame. Hit
"Reset case" to re-glue the glass and arm the next one.

Compliments are drawn from a 55-entry list via a shuffle-bag: every
compliment is shown once before any repeats, and the bag is reshuffled (with
a swap to avoid a back-to-back repeat) once exhausted. The bag's state
persists in `localStorage` so a reload doesn't reset the cycle. A short
synthesized crack sound plays on break via Web Audio (no audio files); a
mute toggle turns it off.

### Floor 13

A single-page elevator simulator with a button panel, synthesized chimes,
sliding doors, and shuffled strange-but-mundane vignettes for floors B and
1-12. The 13th floor has no visible button until a long-press on 12 briefly
reveals it for one uneasy ride.

### The Deliberator

A stern institutional console for moments of indecision. Type an optional
dilemma, press the big red button, watch twitching gauges and a bureaucratic
status log deliberate too hard, then receive a printed mundane decision from a
shuffle-bag of outcomes with rare long and deferred variants.

### Chess Chase

A Pac-Man-style maze chase, rendered on a `<canvas>` with Unicode chess glyphs
(no image assets). The maze is larger than the screen; a dead-zone camera keeps
your character in the middle 50% of the view as it scrolls. Collect every dot to
clear the board while dodging the pieces, dropping bombs in their path, and
zapping them with a short-range weapon.

Each piece moves by its own rules: the pawn plods, the knight crawls on
straights but gallops around corners, the rook rockets down straightaways, the
bishop and queen slide fast along diagonal zig-zag staircases, and the king is
slowest of all — he blocks his own pieces and defuses any bomb he steps on.
Movement is grid-based with smooth tile interpolation; holding two directions
walks a zig-zag staircase. Sound is synthesized via Web Audio (no files), with a
mute toggle. On-screen thumb controls appear on touch/small screens.

### Parcel Panic

A compact mouse-and-keyboard arcade sorter. Move the night-shift clerk with
WASD/arrows, choose a route color with `1`/`2`/`3` (or the on-screen buttons),
and aim/click to stamp falling parcels before they reach the deadline line.
Clean stamps build combos and charge a Space-bar dash for escaping or smashing
through delivery drones; three missed packages or drone collisions end the run.

### Lamp Moth Rodeo

A floaty porch-light arcade run about stealing glow without becoming dust. Steer
a moth with WASD/arrows, brake with Shift/Z, dash with Space, graze active lamp
rings for combo score, and bail out for blue moon pollen before heat, webs,
spiders, or swatter shadows end the rodeo.

### Lost & Found Weather

A cozy-surreal lost-and-found counter that turns misplaced objects into tiny
weather reports. Pick two or three hardcoded object buttons (umbrella, spare key,
pocket moon, receipt cloud, and more), then file a forecast assembled from their
traits with special hand-authored pair and trio discoveries.

### Tide Pool Radio

A cozy-surreal generative toy: click, tap, or use the keyboard to drop pebbles
into a moonlit tide pool and tune the nearest tiny station. Hermit crabs,
anemones, limpets, kelp, bottle caps, bubbles, and other inhabitants each have
their own shuffle-bag of short broadcasts.

Ripple rings and pebble drops are animated in CSS. Rapid overlapping ripples can
produce readable two-station interference lines, while idle transmissions surface
when the pool is left alone. A Low tide mode briefly reveals clickable relics
with archived object broadcasts. Sound is a soft synthesized Web Audio plunk with
a mute toggle; no audio files, persistence, tracking, or network calls are used.

### Switchboard Sprint

A one-screen arcade switchboard game. Move the operator cursor with WASD/arrows,
pick up ringing callers with Space, route them to the matching municipal desk,
tap X for a brief “please hold,” and avoid wrong transfers, expired patience, and
sparking cord spaghetti.

### Bellhop Bounce

A one-screen hotel-lobby arcade game. Move the bellhop cart with A/D or arrows,
tilt rebound angles with W/S, dash with Space, rotate the active elevator labels
with Z, and bounce color-tagged luggage into matching elevator doors before three
bags hit the floor too many times. Later luggage adds heavy trunks, wobbling
hatboxes, fragile bags, and VIP cases whose target floor changes midair.

### Trash Moon Tugboat

A floaty one-screen lunar sanitation arcade game. Thrust a tiny tug with
WASD/arrows, aim and fire a grappling hook with the pointer or Space, reel tethered
junk into a dangerous sling, cut loose with Z, and fling debris into the chomping
compactor before it bonks the glass-domed town.

### Pancake Seismograph

A keyboard-first one-screen arcade balancing game. Slide a plate with A/D or
arrows, lean the swaying pancake stack with Q/E or up/down, hit Space for a
cooldown spatula flip, and press Z to deliberately shed the top pancake before
quakes, syrup, butter slides, and mess end the run.

### Duckling Crossing Guard

A keyboard-first one-screen arcade escort game. Move the crossing guard with
WASD/arrows, hold Space to project a stamina-limited stop-sign zone, press Z to
whistle ducklings back into formation, and hop with X/Shift while trying to get
the whole nervous parade across the crosswalk before the bell.

### Grocery Cart Downhill

A one-screen downhill arcade racer. Steer a runaway grocery cart with A/D or
arrows, boost and brake with W/S, hold Space to skid around shelf islands, and
press Z to spend a charged honk that shoves small hazards aside before the
checkout finish line. Groceries, coupons, drift distance, and near-misses build
score and combo; hard crashes spend three damage pips.

### Boolean Beekeeper

A keyboard-first spatial logic puzzle set in a tiny gate-flower apiary. Move the
beekeeper cursor with WASD/arrows, rotate lanes and AND/OR/XOR/NOT/splitter
flowers with Space/Z/X, then release a calm swarm with Enter to see whether the
honey jars match the requested 0/1 targets across eight handcrafted puzzles.

### Gear Garden Almanac

A calm clockwork-greenhouse gear-ratio puzzle. Move a cursor with WASD/arrows,
pick up and place tooth-counted gears with Z/Enter, then press Space or the Test
button to crank the train and compare every flower's actual speed/direction with
its almanac target across ten handcrafted puzzles.

## Running it

There is no build step. Open `index.html` in a browser, or serve the directory with
any static file server. Every game is plain HTML/CSS/JS: `match_game.html` loads
`match_game.js`, `emergency-compliment.html` loads `emergency-compliment.js`,
`floor-thirteen.html` loads `floor-thirteen.js`, `the-deliberator.html` loads
`the-deliberator.js`, `chess-chase.html` loads `chess-chase.js`,
`tide-pool-radio.html` loads `tide-pool-radio.js`, `pancake-seismograph.html`
loads `pancake-seismograph.js`, and so on.

### Tessellarium

The one non-static-HTML entry: a planar tiling design tool built with
React/Vite/PixiJS, source at <https://github.com/kellyre/tessellarium>
(separate repo — it has its own build step, tests, etc.). It's deployed as
a *built* app into a `tessellarium/` subdirectory of this site, so it's
reachable at `/tessellarium/` without needing any Caddy config beyond the
existing `file_server` (which already serves `index.html` for directory
requests).

Building it for this deployment needs the subpath base set explicitly, so
its asset URLs and PWA manifest resolve under `/tessellarium/` and not the
site root:

```sh
cd path/to/tessellarium
VITE_BASE_PATH=/tessellarium/ npm run build
```

(On Windows/Git Bash, MSYS mangles a leading-slash env var into a Windows
path — prefix with `MSYS_NO_PATHCONV=1` too.)

Then rsync `dist/` into place alongside the rest of the site (see
"Deploying" below) — `rsync -a --delete` so removed files (a stale asset
hash from a previous build) don't linger.

### 3D Maze Building

A first-person three.js maze game (TypeScript/Vite), source in the sibling
`3dmaze/` folder. Like Tessellarium it's deployed as a built app, into a
`3dmaze/` subdirectory, reachable at `/3dmaze/`. Its Vite config uses
`base: './'`, so no base-path variable is needed:

```sh
cd ../3dmaze
npm run build
rsync -a --delete dist/ reed@funtimes.xobedistuo.com:/opt/sites/funtimes/3dmaze/
```

(Without rsync on Windows: `tar -C dist -cf - . | ssh reed@funtimes.xobedistuo.com
'cd /opt/sites/funtimes && rm -rf 3dmaze && mkdir 3dmaze && tar -xf - -C 3dmaze'`.)

## Traffic stats

Page views are counted with [GoatCounter](https://www.goatcounter.com), which uses
no cookies and collects no personal data, so no consent banner is needed. Every page
loads `analytics.js`, which holds the site code (`funtimes`; dashboard at
<https://funtimes.goatcounter.com>). Visits from localhost and `file://` aren't counted.
Tessellarium and 3D Maze Building are separate builds, so each has the GoatCounter
`<script>` tag directly in its own `index.html`.

## Deploying

The site is a plain static directory served by Caddy over HTTPS. `rsync`
(not a hand-maintained `scp` file list) so nothing added to the folder is
ever silently left off a deploy. `rsync` ignores `.gitignore`, so every
non-public directory has to be excluded explicitly — note `.claude/`
alongside `.git`:

```sh
# The hand-authored games/tools at the site root:
rsync -a --delete \
    --exclude .git --exclude .gitignore --exclude .claude --exclude tessellarium --exclude 3dmaze \
    ./ reed@funtimes.xobedistuo.com:/opt/sites/funtimes/

# Tessellarium's build output, into its own subdirectory:
rsync -a --delete path/to/tessellarium/dist/ \
    reed@funtimes.xobedistuo.com:/opt/sites/funtimes/tessellarium/
```
