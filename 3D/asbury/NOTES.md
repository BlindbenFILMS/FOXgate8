# Asbury Park · walkable 3D map — project notes

A prototype made by the Blind Canvas Project.
Page: `3D/asbury.html` (live after a push: `https://blindbenfilms.github.io/FOXgate8/3D/asbury.html`).
It sits beside the gallery and shares nothing with it except `vendor/` (three.js r160, Archivo) and two gallery images.

Started 29 Nov 2026. Keep this file up to date at the end of every session.

## Design rules (decided, do not re-ask)

- Claude takes the lead on design calls and shows pictures as parts come together.
- The town is laid out at true scale from real map data. Streets and sidewalks are a little wider than life so you can read the shop fronts across the road.
- Detailed boardwalk from Convention Hall to the Casino; the rest of town is simple blocks for now.
- Landmarks are modelled from what the buildings look like. Do not ask Ben to take or send photos: find reference online, or ask the Chamber. Photos found online are reference only, never textures.
- Business names are in plain lettering. Real logos only when the business or the Chamber supplies them. No recreated logos, no known characters.
- Closed landmarks (Convention Hall, Casino, Carousel House) can be walked into and are shown in their prime, with a sign "What would YOU do in this building?" and an idea board. Keep that sign playful and clearly not a real plan.
- Games sit all through the map, each with a "This game sponsored by:" line.
- Avatars and vehicles come last.
- Accessibility is the signature feature.
- The fuller brief (who it is for, the sponsor plan, what to be careful about) is in the private handoff note Ben keeps outside this folder. This file is published with the site, so keep business plans and private details out of it.

## Files

| File | What it holds |
| --- | --- |
| `3D/asbury.html` | The page: styles (Modernist system), the panels, the start screen |
| `asbury/main.js` | Start-up, walking, the camera, the map view, pins, cards, lists, games panel, stamps, idea boards |
| `asbury/town-data.js` | Baked map data: streets, ocean, lakes, sand, parks, building outlines (© OpenStreetMap contributors, ODbL) |
| `asbury/town.js` | Builds the town from the data: ground, streets, blocks, trees, boardwalk, beach, collision |
| `asbury/places.js` | The 63 places (name, kind, address, one line, open/closed, where it stands) and the categories |
| `asbury/signs.js` | All lettering in one texture and one mesh; picks the wall each sign hangs on |
| `asbury/landmarks.js` | Hand-built: Paramount, Grand Arcade, Convention Hall, Casino, Carousel House and carousel, pavilions, bandshell, Stone Pony, Wonder Bar, Madam Marie's, Blind Canvas kiosk, Asbury Lanes, jetty |
| `asbury/games.js` | The 19 games and their booths, beach flags and court |
| `asbury/avatar.js` | The visitor (stand-in until the real avatars) |
| `asbury/life.js` | Strollers on the boardwalk, clouds |
| `asbury/sound.js` | Ocean (on the side the water is on) and the carousel waltz, made in the browser |
| `asbury/tools/` | Test and packing scripts used while building (see "Testing") |

The map frame: **u** = metres toward the ocean, **v** = metres up the boardwalk (north-north-east). World x = u, z = −v, y up.
`GEO` in `town-data.js` converts latitude and longitude to (u, v).

## The look (polish pass, 29 Nov 2026)

Ben's note after the first version: the boardwalk buildings were too short, awnings sat just above head height, and the whole thing looked generic and flat.

- **Scale.** The walking camera rides low, near eye height, and looks slightly up, so buildings stand over you. Boardwalk pavilions are two storeys (10.4 m to the parapet, turrets to about 19 m). Shop floors are 4.3 m. Awnings start at 3.3 m on the boardwalk and 2.8 m downtown. Keep new buildings to these proportions.
- **Sun and shadows.** One sun, from the south-east, 38 degrees up (`SUN` in `town.js`). Everything that stands still casts and takes shadows. The shadow picture is redrawn only when the view has moved on, so it costs little. The flat ground layers are unlit colour, so the ground takes shadows through a separate sheet (`shade`). Hand-built pieces are drawn two-sided: `faceSun()` turns every triangle toward the sun so shadows land correctly on them. Use it on any new hand-built mesh.
- **Depth without the sun.** A soft dark edge on the ground along every wall (`town.finish()`, call it once after all buildings are in), walls a little darker toward the ground, a second soft light from the north-west so shaded walls and interiors keep their shape, and a faint large-scale mottle over the ground and the deck.
- **Pavilions** (`pavilion()` in `landmarks.js`): shopfront bays with tall glass and double doors, striped awnings, a sign band (shop signs sit one per bay, in the middle of the bay), arched windows above, cornice, parapet, a skylight on the roof, a copper-roofed turret at each boardwalk corner.
- **Ordinary buildings** (`town.js`): cornices, awnings over shop bays that face a street, air handlers on flat roofs, chimneys on houses.
- **Streets and boardwalk:** crosswalks where a street ends at another, lamps on the main streets, banners on the boardwalk lamps, planters by the rail, wet sand at the water's edge, a sea that deepens offshore, gulls, the sun's disc.
- **Slower phones:** "Shadows and fine detail" in the menu turns the shadows and soft ground layers off. It also switches itself off once if the walk drops under about 22 pictures a second.
- A warning from experience: these files keep whole blocks on one line. Never add a `//` comment in the middle of such a line: it comments out the rest of the block. Check each file with `node --input-type=module --check < file.js`.

## Link options

- `asbury.html?at=<place id>` opens standing in front of that place (ids are in `places.js`, for example `stone-pony`, `convention-hall`, `asbury-lanes`). Good for QR codes on tables and in shop windows.
- `?at=<game id>` opens at a game with its card up (ids are in `games.js`, for example `whack-a-mole`, `volleyball`, `pinball`). Every place card and game card has COPY LINK, which makes these.
- `?map=1` opens on the map. `?walk=1` skips the start screen.
- `?sponsor=<game id>:<Business Name>` tries a business name on a game, to show a sponsor how it would look (several: `a:Name;b:Name`). The card marks it "(preview)". Game ids are in `games.js`.
- `?fox=1` walks as the fox.

## Games

Games are the existing FOXGATE pages, opened in a panel over the map with a sponsor line. Paths are relative to `3D/asbury/`.
Booths along the boardwalk, three inside the Casino, flags on the beach and in the water, plus pinball at Silverball and bowling and the diner game at Asbury Lanes (those three sit on the place's card).

To give a game a sponsor: add `sponsor: 'Business Name'` to its line in `games.js`. The booth plate, the card and the game panel pick it up.

**Boardwalk pass (stamps).** Each game played earns a stamp (a result reported by the game, or 20 seconds of play). "My stamps" in the menu shows all 19. At 5 stamps a reward box unlocks; today it is a labelled SAMPLE, not a real offer. Stamps are kept on the device (`localStorage`, key `asbury.pass`).
Several games report a score or their Back button to the page that hosts them (message types containing "minigame"); the map listens for those. Others report nothing yet.


## Accessibility

- Every place is in a searchable list (the same list a screen reader uses); games are in it too.
- START WHERE I AM (start screen) and WHERE AM I? (menu) use the phone's location: if you are in town you are set down where you really stand and NEAR ME opens.
- NEAR ME: the closest places and the closest game, with feet, walking minutes and clock directions; it can read them aloud.
- Location is announced as you walk ("The boardwalk, near 3rd Avenue").
- The ocean sound is always on the side the water is on and gets louder nearer the shore. It is made in the browser: a low rumble plus the wash of the waves in the range a phone speaker can play.
- Bigger text option; keyboard controls; pins are real buttons; touch targets are 44 px or more (the small game markers on the whole-town map are the exception: zoom in, or use the Games filter or the list).
- Cards dock at the top on an upright phone and down the right side on a phone held sideways; the view slides out from under them.

## Testing

Phones first: 390×844 and 844×390, then desktop.
`asbury/tools/play.js` opens the page in headless Chromium and runs a script: `s_ui.js` (phone walkthrough), `s_play.js` (walking, walls, carousel, idea board), `s_map.js` (filters, list, Near Me), `s_pass.js` (stamps), `s_views.js` (named camera views), `s_desk.js` (desktop), `s_here.js` (phone location), `s_sound.js` (measures the sound level and which side the ocean is on). Paths inside them point at the build machine and need adjusting.
`pack.py` builds the private preview (the map plus 7 games in one folder, no path starting with "_"); `serve.py` is a small server that fills in files from the public repo.
Syntax check a module with `node --input-type=module --check < file.js` (plain `node --check` misses errors in these files).

## Known limits (29 Nov 2026)

- Outside the boardwalk landmarks, buildings are simple blocks at real outlines with generic fronts; heights are estimates.
- The look has only been checked in a simulated phone. Speed on a real phone, with shadows on, is not yet known.
- 23 of the 63 places are placed from their street address (`est: true` in `places.js`) and should be walked and checked. 17 are marked "check it's open" and need a call.
- Strollers are stand-ins and do not get out of your way. No vehicles yet.
- The sound has been measured (level, left and right, the off switch) but not listened to. Someone should say how the ocean and the carousel waltz actually sound on a phone.
- Games not yet added from the FOXGATE download: skee-ball, cornhole and the newer pizza and breakfast shifts (they need extra files).
- Prizes and discount codes are not wired to anything real.

## Next

1. Walk it on a real phone; collect what looks wrong.
2. A short list of featured places; real logos from businesses that want them.
3. More landmark detail downtown (Cookman Avenue fronts) and around the lakes.
4. Avatars, then vehicles.
5. A sample table card with a QR code that opens the map at that restaurant.
