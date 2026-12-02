# Asbury Park · walkable 3D map — project notes

Made by the Blind Canvas Project.
Page: `3D/asbury.html` (live after a push: `https://blindbenfilms.github.io/FOXgate8/3D/asbury.html`).
It sits beside the gallery and shares nothing with it except `vendor/` (three.js r160, Archivo) and two gallery images.

Started 29 Nov 2026. Last updated 1 Dec 2026. Keep this file up to date at the end of every session.

## Design rules (decided, do not re-ask)

- Claude takes the lead on design calls and shows pictures as parts come together.
- The town is laid out at true scale from real map data. Streets and sidewalks are a little wider than life so you can read the shop fronts across the road.
- Detailed boardwalk from Convention Hall to the Casino. Downtown, and every listed place elsewhere, has a front made to look like the real building (30 Nov 2026, see "Downtown and the listed places"). City buildings and places of worship are built by hand (1 Dec 2026, see "City buildings and places of worship"). The rest of town is simple blocks and pattern houses for now.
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
| `asbury/town.js` | Builds the town from the data: ground, streets, blocks, where the trees stand, boardwalk, beach, collision. `addFlat` and `addDeck` make floors a visitor stands on |
| `asbury/trees.js` | The trees themselves: the FOXGATE game's tree kit, cut to the kinds Asbury Park has; which kind stands where; three levels of detail |
| `asbury/props.js` | Street furniture from the FOXGATE game: café tables with parasols, benches, bins, planters, bike racks, yard shrubs, and where each stands. Also the swan boats and their dock on Wesley Lake |
| `asbury/houses.js` | The fronts of the houses away from downtown: porch, door, steps, front walk, a gable or a dormer to the street; a driveway down one side and a garage behind, where there is room |
| `asbury/cars.js` | Cars parked along the curbs: three kinds, drawn near the camera only |
| `asbury/poles.js` | Wooden utility poles and their wires along the house streets |
| `asbury/sounds/` | Eighteen short recordings, made smaller for the map (about 940 KB in all): `steps.mp3` (footsteps on stone, wood, grass, sand and water, one after another), `waves.mp3`, `gulls.mp3`, `crowd.mp3`, `lake.mp3`, `birds.mp3`, `car.mp3`, `train-run.mp3`, `train-brake.mp3`, `train-chime.mp3`, `bell.mp3`, `bowling.mp3`, `arcade.mp3`, `arcade-win.mp3`, `espresso.mp3`, `grill.mp3`, `cicada.mp3`, `fountain.mp3`. From Ben's own FOXgate8 sound library (`audio/meru`, `audio/shared`) |
| `asbury/train.js` | Trains on the North Jersey Coast Line: a locomotive and three double-deck coaches each way, stopping at the station |
| `asbury/traffic.js` | Cars on the move along the main roads, and the traffic lights at the main crossings: lanes, keeping their distance, stopping for you and at red lights |
| `asbury/fill.js` | The houses the map data lacks: a house on each clear lot along the streets from Main Street to Bergh Street, Asbury Avenue to Deal Lake |
| `asbury/places.js` | The 371 places (name, kind, address, one line, open/closed, where it stands) and the 12 categories. 63 are from the sheet. The rest were added on 1 Dec 2026 and are not in the sheet yet: Asbury Park Pedal Boats, the town services, the places of worship, Razzle Dazzle Laundromat, Art Alive Studios, the Main Street storefronts and, last, the 126 places of the storefront sweep (all marked "check") |
| `asbury/signs.js` | All lettering in one texture and one mesh; picks the wall each sign hangs on |
| `asbury/downtown.js` | The facade kit, and one recipe per real building: all of downtown, plus the listed places away from it |
| `asbury/civic.js` | The public buildings, each put up by hand from the kit: the Municipal Complex (City Hall, police), the train station, the Post Office, the firehouse, the library and nine churches. Also their pieces: pitched roofs, towers, spires, columns, steps, flagpoles |
| `asbury/landmarks.js` | Hand-built: Paramount, Grand Arcade, Convention Hall, Casino, Carousel House and carousel, pavilions, bandshell, Stone Pony, Wonder Bar, Madam Marie's, Blind Canvas kiosk, Asbury Lanes, the splash park, jetty |
| `asbury/games.js` | The 19 games and their booths, beach flags and court |
| `asbury/avatar.js` | The visitor (stand-in until the real avatars) |
| `asbury/life.js` | Strollers on the boardwalk, people walking the downtown sidewalks, people on the beach, gulls (flying and standing), sailboats, clouds |
| `asbury/sound.js` | Ocean (on the side the water is on), gulls near the beach, passing cars (on the side they are on), the carousel waltz, your footsteps on what is underfoot, people about, birds in the parks, the lap of a lake's edge, the trains, and as you pass them the arcade, the bowling alley, cafés and grills; cicadas in the shady streets; church bells on the hour. Made in the browser, with recordings from Ben's FOXgate8 library in `asbury/sounds/` once they have loaded. Only plays while the map is on the screen (see "Sound only while the map is on the screen") |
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

## Downtown and the listed places (30 Nov 2026)

The job: make the downtown buildings look like the real ones. `asbury/downtown.js` does it.

**How it works.** `town.js` hands this module every building outline in the downtown zone (inland of u = −60, below v = −330) and the outlines of the eight buildings elsewhere that hold a listed place (`OUT`, at the top of the file). No plain block is made for those. Then:

- A building with a **recipe** (the `RECIPES` list) is put up to match what is known about it.
- Every other downtown outline gets a plausible main-street front from the same kit (`autoLook`). It is the same one every time the page loads.

**The kit.** A front is described in its own frame: metres along the wall, metres out from it, metres up. Walls are brick, cut stone, rough stone, clapboard or stucco (tinted, tiling textures). Windows, doors and the lit shop interiors are small pictures drawn in code onto one sheet, so thousands of them cost one draw. On top of that: piers, belt courses, cornices with brackets, shopfronts with set-back doors, awnings, bay windows, tiled canopies, crests, a turret, flat roofs with clutter.

**A recipe** is one line. `at` is a point inside the building's map outline. The rest is the look; anything left out takes the default (`DEF`). The ones you will use most:

| Field | What it does |
| --- | --- |
| `g`, `fl`, `fh`, `top` | Street-floor height, floors above it, their height, the cornice and parapet zone |
| `wall`, `col`, `trim`, `sash` | Wall material and colours |
| `win`, `per`, `bayW` or `bays`, `floors` | Window type, windows per bay, bay width or count, per-floor changes |
| `cornice`, `belt`, `piers`, `oriel`, `crest`, `pent` | The relief on the front |
| `sf`, `sfCol`, `shops` or `shopW`, `awn`, `rooms` | Shopfronts: style, colour, how many, awnings, what is seen inside (A clothes, B shelves, C cafe, D gallery) |
| `face`, `street` + `d` | Which way the main front looks; stand it on that street's building line |
| `rect`, `poly`, `also` | Use this outline instead of the map's; swallow other outlines |
| `lots` | Several buildings sharing one map outline, left to right as you face them |
| `free` | A building standing alone in its lot: every wall is a front |
| `extra`, `roofExtra` | A one-off piece (a clock parapet, a porch, a set-back top floor) |
| `signY`, `signOut` | Where the place's sign hangs; `signOut` hangs it at the edge of a porch |

To change a building: find its line by the address in the comment, change the look, then check the file (see "Testing"). To add one: copy a line and give it a point inside the outline.

**Which building is which.** Looking them up corrected some first guesses:

- The **Steinbach Building** is the whole triangle between Cookman, Bangs and Emory. It is not 550 Cookman.
- **550 Cookman** is the long 1937 Art Deco block across the street, with the clock in its stepped parapet. House of Independents is in the red-brick infill at its south-west end.
- The corner building at Press Plaza is the old **Seacoast Trust bank**.
- 601 Mattison is the **Byram Building** (Black Swan). 603-607 is the **Press Building** (Reyla, Laylow); its wing on Bangs holds Barrio Costero.
- 601 Bangs is the eleven-storey **Electric Company** tower (Pascal & Sabine).
- 527 Lake is the Festhalle and Asbury Park Distilling.
- On Cookman's 700 block, the front with the one great arched window is 704-706 (Fun House); 708-710 is the grey front beside it.
- Art629 (631) is the narrow pale sage building; the coral brick front beside it is 635-637.
- 701 Lake, at Bond Street, is the Armory: brick, with battlements and corner towers.

Eleven pins in `places.js` were moved onto the right building or door to match.

**Sources, and how sure each one is.** Photos were looked at for reference only. Nothing from a photo is used as a texture.

| Buildings | Based on | How sure |
| --- | --- | --- |
| Cookman 500 block (Cross & Orange, Brickwall, 550, the brick infill, the bank), Steinbach, the Press Plaza wedge and turret, Byram, Press Building and its wing, Cookman 600-612, the Newberry store, 646-650 (Antique Emporium), Taka, 623-637 (the slate-blue clapboard front, Art629, the coral brick front), 700-702, 701-703, 704-706 (Fun House), 527 Lake, the Electric Company tower | The National Register listing for the Asbury Park Commercial Historic District (2014), and street pictures dated October 2025 | Good |
| Merchants National Bank, 206-208 Main, 228-230 Main | The Register, and a photo of each found online | Good |
| 640-644 (Book Co-op), 654-658 (Shoppes at the Arcade), 708-710, 718-720, 722 (Interwoven), 724, 711, 717-719 (Parlor Gallery), 721, Keystone on Bangs (Cardinal Provisions), the Armory at 701 Lake | The Register, and small street pictures on Google Maps | Fair to good |
| The rest of Cookman 600 and 700 (641-653, 705-709, 712-716, 723-725), 619-621, the other Main Street, Mattison and Bangs buildings with a recipe (Cook's Beehive, Levin's, the Shutt's corner, Bell Telephone, the W. S. Steinbach building, Monmouth Trust, 700 Mattison, Kinmonth) | The Register's written description only | Fair: right storeys, material and main features; colours are a best guess |
| 516 Cookman (Toast) | The Register only. It was behind scaffolding in the street pictures | Low |
| City Hall, the railway station, the Post Office | Rebuilt on 1 Dec 2026: see "City buildings and places of worship" | see there |
| The Asbury and its glass gallery corner, St. Laurent, Porta, Plaza Tapatia, Frank's Deli | Photos on Google Maps, November 2026 | Good |
| R Bar, the Memorial Drive shops (Ada's Gojjo, Milk Sugar Love) | Small street pictures on Google Maps | Fair |
| Mutiny BBQ | Its first pin was placed from the address and stood about 150 m off. Since 1 Dec 2026 it is Google's pin: 808 5th Avenue, beside Georgies (its Convention Hall spot closed in fall 2026). Its front is still the map's own | Low |
| Every other downtown outline | Nothing. A made-up front | Not real |

Left out on purpose: Porta's painted script and Plaza Tapatia's painted emblem are those businesses' own artwork. Their fronts carry the plain-lettered sign like everyone else.

**The streets.** Cookman Avenue is as wide as it really is between Main Street and Kennedy Park (`WIDE` in `town.js`), and every front on it stands on one building line, so the sidewalks reach the shopfronts. Trees and black lamp posts with banners stand at the kerb of Cookman, Mattison, Bangs, Emory and Bond; no tree stands in front of a listed place. A band of brick pavers runs along Cookman. Press Plaza has its planted triangle and flagpole.

**The rest of town is untouched.** `town.js` still works through every outline in the order the data lists it, including the ones this module takes, so each random choice (house colours, tree places, beach umbrellas) falls exactly as it did before. Four trees were taken out, at three spots (`OPEN`): in front of Porta's door, the Memorial Drive signs and the St. Laurent's porch.

**Cost.** About 302,000 triangles in the scene after this pass, up from 263,000. 85 to 104 draws a frame depending on where you stand (it was 94). Windows and doors take shadows but cast none. (The trees changed these numbers again the same day: see "The trees".)

**Limits of the kit.** Roofs are flat behind a parapet; pitched and hipped roofs are not in the kit yet. A wall counts as a front if a street runs within about 13 m of it. Where the map data holds two overlapping outlines for one building (the Bangs and Cookman corner), both are built.

## The trees (30 Nov 2026)

Ben's note: the trees needed help, the FOXGATE game has lots of good ones, but they must look like the trees Asbury Park has. `asbury/trees.js` does it.

**Where they come from.** The leaf shapes, the bark and the wind are the FOXGATE game's flora kit (`worlds/meru2-flora.js` in the 8 GATES project). A crown is a cluster of lumpy leaf blobs with the shading painted into their colours: dark underneath, sunlit on top. Trunks taper and fork. One wind shader sways a tree more the higher up it is. Leaves right in front of the camera fade away, so the camera never sits blind inside a crown. The greens are turned a little cooler and calmer than in the game, to sit with this map's lawns and soft house colours (`GRADE`).

**The kinds.** The game's palms, poplars and birches were left out: they are not Asbury Park trees.

| Kind | What it stands for | Where |
| --- | --- | --- |
| `shade` | The big old maples and oaks: a clear trunk, a high broad crown, up to about 13 m | Avenues, Sunset Park, Kennedy Park |
| `plane` | London planes: taller, pale flaking bark, a lighter crown | Avenues, parks |
| `street` | Round-headed kerb trees with a long clear trunk, so shopfronts show underneath | Downtown kerbs (slimmer there), Library Square, side streets |
| `cherry` | Small spreading trees, in summer leaf | Along Sunset Lake; a few on streets and in parks |
| `pine` | The game's evergreen. In the kit, but none is planted | Nowhere yet |

**Which tree stands where** (`asburyTrees()`). `town.js` still settles the places, exactly as before; this module only decides what grows there.

- A street is planted mostly with one kind, as real streets are. The avenues get the big kinds. One tree in five is a young one.
- Sunset Park: tall shade trees and planes. Library Square: round crowns. Kennedy Park: shade trees. Along Sunset Lake: mostly cherries.
- Near the beach (east of u = 300) trees stay smaller.
- Bradley Park, in front of Convention Hall, is an open lawn: only a few small trees near its edge stay (`LAWN` in `town.js`).

**How sure.** The shapes and the park choices follow photos looked at on Google Maps in November 2026 (Sunset Park, Library Square, 4th Avenue, Sunset Lake, Bradley Park, Cookman Avenue). Reference only, nothing copied. Which kind stands on which street was NOT looked up: it is worked out from the street's name, so it is always the same, but it is a guess. Someone who knows the avenues should say where it is wrong; a street can be given its kind by hand in `asburyTrees()`.

**Three levels of detail.** Every tree exists three times: the full tree (about 2,000 triangles), a simple one (240 to 360) and a far one (26: one leaf blob on a stick). A phone shows full trees within 30 m and simple ones to 140 m; a desktop, 70 m and 250 m (`R0`). Which one a tree shows is settled again only when the camera has moved 4 m (`forest.tick(camera)`, once a frame). "Shadows and fine detail" off, in the menu, also drops the full trees.

**Cost, measured.** The old trees were 87,000 triangles, always. Now, on a phone: 75,000 on the boardwalk and from above, about 111,000 on average in the streets, 143,000 at worst (by Sunset Lake). The whole scene on a phone, street furniture included, drawn each frame: 306,000 triangles on the boardwalk, 336,000 on Cookman Avenue, 339,000 on an avenue, 372,000 by Sunset Lake (it was 302,000 everywhere). 107 to 114 draws (it was 104). A desktop draws 410,000 to 450,000 in the leafy parts. (The houses added to this the next day: see "The houses".)

**The rest of town is untouched again.** Every tree place still takes its two turns of the dice in `town.js`, so houses, umbrellas and everything else fall as before. The trunks you walk round are where they were.

To change a tree's size or kind: `asburyTrees()`. To add a kind: a line in `parts()` and its name in `TREE_KINDS`; the far tree is measured from it by itself. Someone whose device asks for less motion gets trees that stand still.

## Street furniture (30 Nov 2026)

Ben's note: the FOXGATE game has lots of props, take a look. `asbury/props.js` brings in the ones that belong on these streets.

**The pieces** are the game's own (`worlds/meru2-market.js`, `meru2-plazadress.js`, `meru2-yardsdress.js` in the 8 GATES project), brought down from fox size to people size and cut lighter: the bistro table with two chairs and a striped parasol, the slatted bench, the bin, the stone planter with shrubs and flowers, the bike rack with two bikes. Left in the game: market stalls, the coffee kiosk, the red wayfinding totem, kites, the lifeguard tower.

**Where they stand** (counts on 30 Nov):

| Piece | How many | The rule |
| --- | --- | --- |
| Café table, two chairs, parasol | 42 | Outside every restaurant, café and bar that has room. At the kerb side where a street runs past, out on the deck on the boardwalk, on the forecourt elsewhere. Never one in front of the door. One stripe colour per place |
| Planter | 40 | One at each end of a row of tables; some at the kerb downtown |
| Bench | 177 | At the kerb downtown, facing the shops. Every 45 m along Sunset Lake and Wesley Lake, facing the water. Every 40 m round eight parks, facing in. Along the park paths, across from every second lamp; up to four round each paved circle |
| Bin | 48 | Beside every third bench |
| Bike rack | 3 | At the kerb downtown |
| Park lamp | 67 | Every 30 m along the paths through the parks, two on one side and then two on the other (`lamp` in `props.js`) |

**How sure.** Whether a real business puts tables out was NOT looked up. It is a rule: food or drink, plus room on the sidewalk. Bench places are a rule too. Parasols are plain stripes: no brand names, no logos.

**Walking.** Accessibility comes first here, so furniture must never trap anyone.

- Sidewalks narrower than 3.4 m get nothing. Every piece keeps a walker's width clear all round.
- What you walk round is a slightly lopsided diamond, not a box: walk into a bench and you slide past it. Square on to one of its four sides you stop, and a small turn frees you.
- A bin can be walked through.
- `tools/q_props.js` walks straight at every piece from eight sides for three seconds. On 30 Nov: 1,588 walks, nobody caught. Six needed a small turn. Run it after any change to the furniture.

**Cost.** The small pieces are drawn only near the camera (80 m on a phone, 160 m on a desktop), one draw for each kind: up to about 3,200 triangles on a phone. The parasols are one small mesh of 750 triangles, always drawn, so the map shows them from above. "Shadows and fine detail" off shortens the distance to 45 m.

To change who gets tables: the first loop in `buildProps()`. To add a piece: a function like `bench()` and a `put()` call.

## The houses (1 Dec 2026)

Away from downtown the houses were plain boxes under a hipped roof. Now each one that looks onto a street has a front.

**What was added.**

- **Roofs** (`town.js`). Of 573 houses, 240 now have a gable roof, 144 a hip and 90 a low hip with wide eaves. The 99 larger or L-shaped houses had a flat lid: 86 of them got a low pitched roof (`pitched()`), 13 with no clear middle keep the lid.
- **Window trim** (`town.js`). The house wall is a shade under white, so the white trim round each window shows.
- **Fronts** (`houses.js`). The wall nearest a street, looking straight at it, is the front. On it: a door in a white surround with a strip of glass each side, then one of three things. A porch with deck, posts, railing and its own roof (288 houses). Or a small landing with a hood over the door (104). Or, where the wall stands right at the sidewalk, one step up to the door (98). Two steps down, and a walk out to the sidewalk.
- **The roof's face to the street** (`houses.js`). A window in the gable, a cross gable over the door, or a dormer (230 houses).
- **Shrubs** (`props.js`). In front of the porch and along the front wall: 595, a third of them hydrangeas. Drawn only near the camera, like the furniture.
- 83 houses got nothing: no street in front of them within 32 m, or something stands in the way.

**How sure.** Nothing was looked up house by house. It is one kind of house, the shore house with a porch, which is what a photo of 4th Avenue on Google Maps shows (looked at in December 2026, reference only). Which house has a porch, which roof, which door colour: all worked out from where the house stands. Real houses differ. The map's houses are also fewer and bigger than the real ones (573 outlines for the whole town): that is the map data, and this pass did not change it.

**No dice.** `spot()` gives every place its own number, always the same. Nothing here takes a turn of the town's dice, so the rest of the town comes out exactly as before: tree places and every other piece were checked and are unchanged.

**Walking.** A porch or a landing is solid: you walk round it. None stands on a street or a sidewalk, and none was built where a tree or a lamp already stood (`tools/q_houses.js` checks both: 392 porches and landings, 0 and 0). A shrub can be walked through. The front walks are part of the ground, drawn with the town's flat ground layers, so shade and shadows fall on them.

**Cost.** 21,900 triangles for all the fronts, in one mesh, always drawn. The new roofs add 3,500. The far trees gave 5,700 back (a three-sided trunk). On a phone, each frame: 329,000 triangles on the boardwalk, 359,000 on Cookman Avenue, 363,000 on an avenue, 396,000 by Sunset Lake. That is about 23,000 more than the day before. 109 to 118 draws.

To change the rules: `buildHouses()` (who gets a porch: the line that sets `porch`). Door colours: `DOORS`.

## The swan boats on Wesley Lake (1 Dec 2026)

The real thing: pedal boats shaped like swans are hired out on the Asbury Park side of Wesley Lake, on Lake Avenue between Grand Avenue and Heck Street. Swan boats have been on this lake since 1889. The real fleet also has flamingos, ducks, pelicans and dragons. Here: swans only, in white, yellow and pink.

What is built (all in `props.js`):

- **A short walk** down from the lakeside path, and **a small paved quay** at the water with a stone edge and two shaded tables.
- **A low dock** out into the lake, shaped like a T: a stem 6.4 m long and a head 8.8 m wide, on dark piles with pale caps. You can walk out to the end.
- **Six boats tied up**: four at the head, bows out, and one each side of the stem.
- **Five boats out on the water.** Each goes slowly round its own long oval, one round in 80 to 120 seconds (about 0.8 m a second), and rocks a little. Someone who has asked their device for less motion gets boats that lie still.

**The boat** is made by hand from points, not from the game's kit (the first try used the kit's leaf blobs and looked like lumps). `swanGeo()` builds it once per colour, 348 triangles: a hull stretched over ten stations (`HULL`), with an open cockpit and a bench for two; a neck and head as a tube along a curve (`NECK`), with the black knob and the orange beak; two wings (`WING`); the tail turned up between them. Plain: no lettering, no logo.

**Where.** The business's own pin on the map is at 40.21646 N, 74.00664 W: in the town's frame (60.7, -423.3), on Lake Avenue in the middle of the block between Grand Avenue and Heck Street. The dock leaves the shore at the place nearest that pin, then slides along the shore until the walk misses the street trees and the quay misses the lake benches (it ended 11 m from the pin). `props.dock` says where it is. The first try, earlier the same day, stood one block too far west, between Emory Street and Grand Avenue: the street corners had been read wrongly off the data.

**Walking.** `town.addDeck()` is new: a floor at any angle, so the visitor stands on the boards (0.3 m up) and not in them. Over the water a visitor may only walk where a way runs, so the dock adds two short ways, kept narrow enough that nobody can step off the boards. The place name on the dock reads "Wesley Lake · The swan boat dock" (`props.zones`, added to the landmark zones in `main.js`).

**Cost.** At the lake: 3,300 triangles and 4 draw calls more per frame. Elsewhere: 52 triangles (the two parasols). The boats on the water cast no shadow: shadows are only redrawn when the view moves.

**Test.** `tools/q_dock.js` walks down from Lake Avenue, out to the end, and at every edge of the dock and the quay: 12 checks, all OK. `q_props.js`: 227 pieces, 0 caught.

**The business.** Asbury Park Pedal Boats is in the places list (Ben asked for it on 1 Dec 2026): kind "Arcade & fun", marked "check it's open" because it only runs in spring and summer. It has a pin, a card, a link (`?at=pedal-boats`) and a plain board on a post beside the lakeside path, just west of the quay (`turn` in its data says which way the board faces: new in `signs.js`). GO THERE sets you down on the quay, facing the dock. It is not in the "Asbury Park Map Places" sheet yet: add it there so the sheet and the map agree. No prices, hours or phone number on the card: they change.

Not done: you cannot ride a swan yet (the carousel shows how a ride could work).
The dock's place comes from the business's map pin. Its shape is made up: no survey, no photo.

## Sound only while the map is on the screen (1 Dec 2026)

What went wrong: the map was left open in a hidden browser pane inside a desktop app, after a test. The ocean kept playing over the speakers, even with the app's window closed.

A hidden tab is easy: the browser tells the page. That pane was not. Measured in it:

| The pane | What the page was told | Frames |
|---|---|---|
| App window closed | visible, in focus | none (timers still ran) |
| App window open, pane hidden | visible, in focus after a click | 24 to 46 a second |

So `sound.js` now has four guards. Any one of them is enough to make it quiet.

1. **The page is told it is hidden** (another tab in front, the window minimised, the phone locked or on another app): the sound sleeps at once.
2. **No pictures are being drawn.** `main.js` calls `snd.frame()` once for every frame. Each one holds the master volume open for two more seconds. When the frames stop, the volume closes by itself. This runs on the sound's own clock, so it needs no timer.
3. **A timer** sees three checks in a row with no frame (about 1.5 to 2 seconds) and puts the whole sound engine to sleep, so nothing is left running.
4. **Nobody at the map for ten minutes** (no touch, no key, no mouse move over it): the sound fades out over a few seconds. The next touch brings it back. Change `IDLE` in `sound.js` to make this longer or shorter.

Guards 1 to 3 cover a hidden tab, a minimised window, a locked phone and the first row of the table.
Nothing can cover the second row at once: from the inside, that page looks exactly like one on the screen. Guard 4 is the backstop for it.
**So after checking the map in a browser by remote control, close that tab.** Do not leave the map running where nobody can see it.

It wakes when the page is showing again and frames come at a real pace: three inside 1.2 seconds. One stray frame is not enough.
The volume swells back in over about half a second. The sound switch in the menu still rules: off stays off.
A page that is never drawn (opened in a hidden pane, then clicked by a test) makes no sound at all.
Every touch and key press also asks the sound to wake. A phone only lets sound start from a touch, and some only as the finger lifts.

Test: `tools/s_hush.js` (run with `play.js`). It cannot hide a real window, so it holds back the frames and the timers, tells the page it is hidden, and jumps the page's clock forward. 18 checks, all OK. `s_sound.js` gives the same levels as before.

Not covered: the 19 games are separate pages with their own sound. This change does not reach them. The map's own sound is already off while a game is open.
Not yet tried on a real phone.

## The pins while walking (1 Dec 2026)

Ben's note: too many pins on the screen, and they show through buildings. With more places coming, this had to change first. His instincts, built as he said them:

- **In plain sight only.** A pin shows only when you could see that storefront from where you stand. Never through a building. `sight()` in `main.js` looks from above: a line from the visitor to a point just in front of the storefront, and no building may stand across it. Trees, lamps, furniture, porches and rails hide nothing. It looks again every 0.4 s, and it takes two looks to lose a pin, so nothing flickers at a corner.
- **Near only.** Within 70 m (`PIN_NEAR`). The big landmarks (`top` in `places.js`): 150 m (`PIN_FAR`).
- **Grow.** The tag is small far off and grows as you come up to it. The name shows within 36 m (`PIN_NAME`), four names at most, never two on top of each other. A long name takes two lines on a phone and flips to the left of its tag when it would run off the screen.
- **Pulse.** The tag the red button offers pulses, and says what a tap does ("Tap to learn more", "Tap to play"; with a keyboard, "Press E"). It is always the same one as the red button, so only one pulses at a time. No pulse for someone who has asked their device for less motion.
- **The place whose card is open** stays marked from anywhere, as a guide.
- **The map view** is as it was: every pin, by the filter. With hundreds of places it will need grouping by zoom. That comes with the storefronts.

At eleven test spots the old rules showed 36 pins in all; the new rules show 9, none through a building.
Test: `tools/q_pins.js` (run with `evalpage.js`, `MOBILE=1` for a phone): at each spot, no pin through a building, none too far, four names at most, and the pulsing tag is the red button's.

## City buildings and places of worship (1 Dec 2026)

Ben's ask: every business with a storefront on the map, with a sign, looking as close to the real one as it can, and above all the city buildings, the churches and the places that serve the public. This is the first part of that: 6 town services and 9 places of worship. Each has a pin, a card, a sign and a building made by hand in `civic.js`. Two new categories in `places.js`: **Town services** (navy) and **Places of worship** (wine red).

How each was looked up (no photos asked of anyone, none used as a texture):
- **Name, address, open or closed, map pin:** the place's own Google Maps page, read on 1 Dec 2026. The pin was turned into the town frame with `GEO`.
- **The look:** Google Street View pictures (dated Sep and Oct 2025) and the air view, for shape and colour only. Most were seen once, from one side, and not sharply. Anything not seen is said below.
- **The outline:** the map's own (OpenStreetMap). A building is split by hand into boxes (nave, tower, wing), each with its own roof.

| Place | Address | Seen | Built as | Sure of |
| --- | --- | --- | --- | --- |
| City Hall and the Police Department (the Municipal Complex; the court is here too) | 1 Municipal Plaza | From Main Street, and from the air | Two flat-roofed blocks of brown brick, a lower link with the door, pairs of dark windows, a pale band, the car park in front, a flagpole. A plain teal panel stands where the real wall painting is (the painting itself is not copied) | Shape and colour: good. Lengths of the blocks, the back, the doors: guessed |
| Asbury Park train station | Cookman Ave at Main St | From the air only | A low brown-brick building with a shelter roof on two sides | **Low: not seen from the street.** The air view labels this building for city social services; the platforms are beside it |
| Post Office | 801 Bangs Ave | From Main Street | Pale stone, tall arched windows, small square ones above, a red clay tile roof | Main Street side: good. The Bangs Avenue doorway and the plain back: guessed |
| Fire Department | 800 Main St | From Main Street | Red-brick firehouse: two red engine doors, six white windows upstairs, a hipped slate roof with a white gable and two dormers, a flag | Front: good. Back wing and yard: guessed |
| Public Library | 500 1st Ave | From Grand Avenue | White, on a raised basement, dark hipped roof, arched windows, a gabled middle bay with a big arched window and a green canopy over the door | Front: good. Sides and back: guessed |
| Trinity Church (Episcopal) | 503 Asbury Ave | From Asbury Ave and Grand Ave | Grey stone: a square tower with red doors, the nave with its great pointed window to Grand Avenue, a red-brick parish hall with a white doorway | Good. The tower's height and the hall's details: guessed |
| First United Methodist Church | 906 Grand Ave | From Grand Ave | Brown brick: steps to a porch of three arches, a tall square middle with three arched windows and a green copper lantern, an apse, a long north wing | Front: good. The rest follows the map outline |
| First Baptist Church | 508 3rd Ave | From 3rd Ave and Grand Ave | Grey stone: a gabled front with one great pointed window, a square tower at the corner, lower halls behind | Front and tower: good. Halls: from the outline |
| Atonement Lutheran Church | 308 1st Ave | From 1st Ave | Low red brick, grey roof, white door under a slim dark spire, a wing of white-framed windows | Good |
| United Fellowship Baptist Church | 603 3rd Ave | From 3rd Ave, through trees | Red brick, a white porch of four columns, a tall white steeple | Steeple and porch: seen. Door, windows, back: guessed |
| First French Speaking Baptist Church | 412 Asbury Ave | From Asbury Ave | A flat-topped cream front with pilasters, a red middle bay with red doors and a big window, broad steps | Front: good |
| Ministerio Internacional La Senda | 700 Grand Ave | From Grand Ave, through trees | A tan gabled front with one great round arch; low side halls | Fair: mostly hidden by trees. (The map data still calls it St. George Greek Orthodox Church; Google marks that as permanently closed.) |
| Cathedral Assembly by the Shore | 1200 Grand Ave | From Grand Ave | Red brick, four white columns under a white gable, a red door, a white steeple with a dark spire | Good |
| Holy Spirit Church (Roman Catholic) | 705 2nd Ave | From 2nd Ave | Pale stone: a tall gabled front, a pointed doorway, a great pointed window, a cross on the gable; arms across the north end | Front: good. Google lists it as temporarily closed, so its card says "Check it's open" |

Also built the same way, as the first of the everyday storefronts: **Razzle Dazzle Laundromat**, 501 Main St (a low building with glass all round under a slate-blue roof skirt; seen sharply from Main Street).

How it is put together:
- `downtown.js` hands its kit to `civic.js` (`KIT`), and claims the map outline under each building (`CIVIC_AT`), so the town builds no block or house there. The town's dice are not touched: the rest of town is the same as before, to the last tree, except two trees taken out (one stood in the Methodist church's steps, one in front of the Baptist church's great window; `OPEN` in `town.js`).
- A building is a few `hall()` boxes (four kit walls, a pitched or flat roof, what goes on each wall) and `tower()`s. Roofs are laid in courses with the clapboard texture. New window and door pictures (pointed windows, pointed and arched doors, an engine-house door, belfry slats, a round window) share the downtown sheet: it is now full.
- Signs: the town services carry a board on the wall, like a shop. The library and the churches have a board on a post on the lawn, as the real ones do (`nosign`, `turn`, and `board`, the widest the board may be). Long names are shortened on the board only (`sign`); the pin and the card keep the full name.
- The sheet of lettering is nearly full: 80 signs make 2,122 rows and the sheet has 2,048. Up to a tenth too many rows are now pressed onto the one sheet (here 3.5%, nothing you can see) so that it does not double in memory. The street-by-street storefronts will need a new plan for lettering before they go in.
- Cost: about 3,900 more triangles in the downtown meshes, 2,600 more in the whole scene (the blocks and houses they replace are gone). No new draw calls.

Not done yet, and why:
- The churches west of the tracks (Bethel AME, St. Stephen AME Zion, Second Baptist, Our Lady of Mount Carmel, St. Augustine's and more): the map has streets there but no buildings yet. Friendship Baptist and the Deliverance Evangelistic Center are on the edge of what is built.
- Schools (Thurgood Marshall Elementary, Hope Academy Charter), the State Office Building, the parking garage: on the map as plain buildings, not marked.
- The Great Auditorium is in Ocean Grove, across the lake: a plain block for now.
- Hours, phone numbers and service times are left off every card. Each card says to check.

Test: `tools/q_civic.js` walks straight at each of the fourteen buildings from eight sides (94 walks: nobody ends up inside a wall, nobody is held). `tools/s_civic.js` (with `play.js`) checks the two filters on the map (6 and 9 pins), a card, and that GO THERE sets you down in the open by each sign. `tools/q_pins.js` has five new spots.

## Main Street storefronts, first pass, and Art Alive Studios (1 Dec 2026)

The start of "every storefront, street by street".

- **Art Alive Studios**, 415 Bond St (the Blind Canvas Project gallery): a place in Art & galleries with its own front in `downtown.js` (pale two-storey front, three wide windows upstairs, pictures in the shop window). Seen once in a street picture, not sharply. It has no Google Maps listing yet; the pin is the street address.
- **30 Main Street businesses**, from Lake Avenue north to Sunset Avenue. Names, kinds and pins were read from Google Maps searches on 1 Dec 2026 (restaurants, shops, salons, bars, cafés, groceries, banks, pharmacies and more, about 260 businesses town-wide; the Main Street ones are in). Every one is marked "Check it's open": nobody has called.
- They are a lighter kind of place: `lite: true` in `places.js`. A lite place is a small dot on the far map (like the games) and opens into a full tag with its name when you zoom in (closer than 520 m) or pick its filter. Walking, it follows the same rules as every pin. Its sign uses smaller lettering (three quarters of the pixels).
- **Fronts made to match (later the same day):** the east side of Main Street from Mattison to Monroe, seen in street pictures of Sep 2025 (unsharp: shapes and colours, not details). 300 block: the low grey taqueria with its red awning, the white classical bank front, a plain white neighbour. 400 block: the long buff-brick row with eight bay windows under a green tiled eave (PATRIAE, Funky Donkey, Multi Express), the narrow tall white front, the cream Hardware Store. 500 block: the low white row with a flat canopy (Kimchi Mama) and a one-storey brown-brick shop. Recipes are in `downtown.js` under "Main Street, east side, 300 to 500 blocks".
- **600 to 800 blocks (later again):** seen in street pictures of Aug 2018 to Oct 2025. 600 block east: the big brown-brick block with arched windows at Monroe, then the cream two-storey row (601 to 617). West: Family Dollar as a low plain box. 700 block east: four fronts cut by eye from one map outline (gabled brick, red brick, charcoal Los Barbaros, grey Celebrations). 700 block west: four fronts (701 is a guess, Plaza Tapatia with its stepped top, a white front with a curved top, Lucky Super Store). 800 block: El Guacamole and the lavender Frost Bitez. Home Drug Store is left out: the map has no building at its spot. The nine map outlines are claimed through `OUT`. Recipes are in `downtown.js` under "Main Street, 600 to 800 blocks". The map then held 110 places.
- **Downtown side streets (later again):** 43 more storefronts on Cookman, Bangs, Mattison, Bond, Emory, Lake and Summerfield, as `lite` places with a sign and a pin (names, kinds and pins from Google Maps, 1 Dec 2026; all marked "Check it's open"). Signs take the nearest free bay, so in a full building (550 Cookman, the Steinbach Building) a sign can sit a few doors from the real shop. Left out: upstairs offices, the stalls inside the Arcade (658 Cookman), and shops west of the tracks. The map then held 153 places.
- **Lake Avenue, 600 block (later again):** the fronts that face Wesley Lake, from street pictures of Oct 2025. West to east: the olive lake end of the Shoppes at the Arcade; a dark two-storey front with purple awnings (the back of 646-650 Cookman); the new dark three-storey building with balconies (621 Lake: Boho Hair Salon, Swagger & Blade); the red-brick Lake House with its grey stair tower (619 Lake: Lakehouse Music Academy, added as a place); the old three-storey brick block with a tower, boarded up for rebuilding in the pictures; the beige front with a green sign band (607: Ghost Town) and a narrow dark one (605: Lock & Shade); the new four-storey flats with balconies; a tan brick building toward Emory, seen only at an angle. How it is made: three long Cookman outlines are cut in two with `poly` (Cookman part, lake part), two get a `rearLook` with shopfronts, and the two outlines by Emory are replaced by three buildings placed by eye. Depths of the lake parts are a guess (about 25 m). New kit pieces in `downtown.js`: `riser` (a tower on a roof), `boards`, `balconies`, `stairEnd`.
- **Signs prefer shopfronts:** a building now tells `signs.js` which of its walls got shopfronts (`ob.fronts`), and a sign goes on one of those before any other wall. This moved one old sign (Kimchi Mama, whose pin was moved to its Main Street front). The map then held 154 places.
- **The boardwalk and the avenues (later again):** 42 more places as `lite`: the shops in the four boardwalk pavilions, the round pavilion, the Berkeley and Empress hotels and what is in them, The Counter, Asbury Diner, Kim Marie's, Asbury Inn, El Rey, and five just west of Main Street (Georgies among them). Names, kinds and pins from Google Maps, 1 Dec 2026; all "Check it's open". Kiosks and the shops inside Convention Hall's Grand Arcade are `nosign` (a pin, no board). A pavilion now offers all four walls for signs (`fronts` in `landmarks.js`), so an Ocean Avenue shop gets its sign on that side. The order in the 2nd Avenue pavilion was wrong and is now Palmetto, Low Dive, Silverball from south to north, as Google pins them. Left out: a hotel lounge upstairs, a dispensary listing, and places only OpenStreetMap still lists. The map now holds 196 places.
- **Two hotels made to match (later again):** the Berkeley Oceanfront Hotel (eight storeys of red-brown brick around an entrance court, a low stone porch of three arches, a blue awning on the north wing; street picture of Sep 2025) and the Empress Hotel (four white storeys of balconies, a turquoise tile wall and glass doors at the street; Oct 2025). Both are recipes in `downtown.js`, claimed through `OUT`. Heights are read from the pictures. No hedge or garden wall at the Berkeley, no pool at the Empress.
- **Main Street, 900 to 1200 blocks (later again):** fronts made to match street pictures of Sep 2019 to Sep 2025, lots cut by eye. East side: 900 Main (Pizza Plus, added as a place), the narrow tan front and the three-storey one with a green cornice at 922, a low cream row, the twin red-brick buildings with red tile eaves and curved gables (1006-1016), the small white Mercy Center. West side: tan brick and a grey two-storey at 1001, two low shops, tan brick with green trim at 3rd Avenue, the tall cream store with a green band (1105, Exito Freshmarket today; the picture is from Dec 2022), the navy building with a white two-storey porch, the cream classical front at 4th Avenue, a dark mansard row, the long pink building, and white, low brick and three-storey brick up to 5th Avenue. **R Bar now stands at its real spot** (v about 322, read from the street picture): the map has no outline there, so its recipe carries its own `rect`; the old stand-in 60 m south went back to a plain building. Not looked at yet: both sides north of 5th Avenue, and a few outlines in between (they keep their plain look). The map then held 197 places.
- **Schools and places that serve the public (later again):** Thurgood Marshall Elementary School (600 Monroe Ave), Hope Academy Charter School (601 Grand Ave) and the Salvation Army (605 Asbury Ave) are built to match street pictures of Oct 2025 (the Salvation Army was seen only through trees, unsharp) and have a board on a post. Four more are places with a wall sign or a pin: Interfaith Neighbors, Acelero Learning (Head Start), Alphabets Preschool Center, College Achieve Public Charter School (in the same building as La Senda). Names, addresses and pins from Google Maps. Left out on purpose: entries that only OpenStreetMap has and that look out of date (St. George Greek Orthodox at 700 Grand moved away; an Islamic centre and a synagogue pinned on Cookman and Mattison could not be confirmed). **The train station is still a guess:** the street pictures do not reach it and the one distant view would not load sharp. Schools west of the tracks (the high school, Bradley Elementary) are outside the map. The map now holds 204 places.
- **Main Street, 1400 and 1500 blocks (later again):** street pictures of Sep 2025. West side: a small dark building behind its car park, and the charcoal two-storey box of The Dead Letter Press (1406). East side: a small restaurant with a blue front, three pale storeys of flats over glass shopfronts (the map has no outline there: the recipe carries its own `rect`, placed by the picture), and Mak on Main Liquors (1500) as a low row under a brown shingle roof. Not looked at: the park blocks between 5th Avenue and Sunset Avenue, and the west side at 1500.
- **West of the tracks, first pass (later again):** what was learned: OpenStreetMap itself has few building outlines there (168 in the strip the map covers, u from -800 to -560, and the map already holds most of them), so the houses cannot simply be brought in; they would have to be drawn from the air picture, lot by lot. Built: Bethel AME Church (1001 Cookman Ave; buff brick under one gable; the map had no outline, it stands on OpenStreetMap's) and Friendship Baptist Church (929 Mattison Ave; white, gabled, steps to the door), both in `civic.js`, both seen only unsharp in street pictures, both with a board on a post. The long building beside the tracks (100 Memorial Drive) is now the row of shops it really is: one storey, brown shingle roof, a tan fin between shops (street picture of Dec 2022); OpenStreetMap names this building "Asbury Park Train Station", so the platform is behind it, and the building east of the tracks that the map calls the station (Google labels it Social Services) is still unconfirmed. Places added with a wall sign: Community Affairs & Resource Center, Board of Education, The Center in Asbury Park, Culinary Education Center, Deliverance Evangelistic Center, Islander Caribbean Restaurant. Still missing west of the tracks: St. Stephen AME Zion (at the map's south edge), Second Baptist, Our Lady of Mount Carmel, St. Augustine's, the high school and Bradley Elementary (all beyond the map's west edge at u = -800). The map then held 212 places.
- **The train station, checked (later again):** the building east of the tracks IS the station (the James J. Howard Transportation Center, 1985; Google also labels it Social Services). Rebuilt in `civic.js` from an air picture and a written description with photographs (subwaynut.com, seen 1 Dec 2026): brick walls, a band of high windows carrying a flat roof that sails out over them, a short covered walk to the New York-bound platform, two high side platforms with yellow edges (the east one roofed along its southern half), a small shelter on each over the tunnel stairs. Not seen from the street, so the colours of the steel and the roof are a guess; the plaza trees, benches and bus loop are not made. You cannot walk up onto the platforms. Asbury Park No. 1 Kitchen added in the shop row. The map now holds 213 places.
- **Second pass: houses that had been drawn as shops, and Bond Street (later again):** (1) West of the tracks, the house-sized outlines inside the downtown box (u < -598, area under 420 m²) are now houses again: `claimFootprint` in `downtown.js` no longer claims them, and `town.js` builds them as houses on dice of their own (`putUp(f, 2)`) after first working them through the old way into the throw-away piles (`putUp(f, 1)`), so every other building in town keeps its look (the tree checksum is unchanged). They get porches from `houses.js` like any other house. (2) Bond Street: nine small buildings that still had a made-up look now have recipes from street pictures (some unsharp): 206 (new four-storey infill), 208 (Bond Street Bar, buff brick; its pin was on the wrong side of the street), 311, 419 (Pasta Volo), 421, a dark box across the street, and three houses in the 500 block (one is blurred in the street picture and got a neutral look). A building made by `autoLook` now carries `auto: 1`, so a tool can list what still has no recipe: 31 of 208 (mostly on Bangs, Summerfield, Emory and the south end of Main).
- **Second pass, Bangs Avenue and Emory Street (later again):** eleven more buildings from street pictures (most of them unsharp). Bangs: a blue-grey house and the new three-storey brick building at 711 (north side, 700 block); four white storeys (north side, 600 block); the new four-storey building on the south side of the 700 block, white at one end, charcoal and tan at the other; 601 Bangs, the office with brick piers, a buff stone base and a wall of green glass (`glassFront`); white flats with balconies set back from the street. Emory: 408 (red brick, dark at the street; Chop Chop Bang Bang and Nails by Ginny moved onto it), its slate blue neighbour, and two houses in the 500 block. Still with a made-up look: 20 of 208 (Summerfield and the mid-blocks, the Grand Avenue end, the south end of Main, three big buildings west of the tracks).
- **The last made-up fronts (1 Dec 2026):** the 20 remaining buildings now have a recipe from street pictures (2013 to 2025, several unsharp), so no downtown building has a made-up look any more (`auto` is 0 of 208). The fire building on Memorial Drive (red brick, five red engine doors, a pale stone block at the north end: `fireBays`); the flats at 105 Memorial Dr (four storeys, a gable on each wing); the long tan row of shops at 401 Memorial Dr; the petrol station at 20 Main St (`gasCanopy`, its own `make`) and its small shop; the blue-grey building with boarded windows across Main; 630 and 726 Mattison; Moonstruck at 517 Lake Ave and a grey house on Summerfield, both with open porches on every floor (`verandas`); 521 Cookman with its narrow glass neighbour; the dark brick building, the pale windowless box and the garage on Bangs; the loft at 503 Summerfield; 705 and 807 Summerfield; 500 Grand Ave; a tall cream stone front; a small white building with a hipped roof (`hip`). New recipe option `only: true`: with `face`, only the walls that look that way get a front and the others are plain sides (for buildings set back from the street whose side walls must stay blank). Three places added, all marked to check: Moonstruck, the fire building, the thrift store at 705 Summerfield. Guesses: colours where the picture was unsharp; which of the two fronts at 521 Cookman is on the left; the backs of everything.
- **Paths, lamps and benches in the parks (1 Dec 2026):** the map data has footpaths in Founder's Park and by Deal Lake but none in the downtown parks, so `PARK_PATHS` and `PARK_ROUNDS` in `town.js` lay them out from the air view (Google Maps, Dec 2026; reference only): Library Square (corner to corner both ways, and straight across; six paths meet at a small circle), Kennedy Park (the paved circle; paths to Grand Avenue, to Lake Avenue and to the walk down its west side), Atlantic Square (corner to corner both ways), Bradley Park (corner to corner both ways, one in from Kingsley Street), Sunset Park between Main and Bond (six ways out from a circle). Guesses: the Kennedy Park path to the corner of Cookman and Grand and the north-west path in Sunset Park (both under the trees in the air view); what stands in the middle of each circle (nothing is drawn there). `props.js` then sets a lamp every 30 m and a bench across from every second lamp along these paths and along the map's own footpaths wherever they run through a park (not on bridges or sidewalks). How it keeps the rest of town the same: the trees are placed first, with the dice they always had; a tree that would stand on a new path is then left out (22 of them), and only at the very end do the paths join the list of ways. **New baseline for the checking tool: 2732 tree obstacles, checksum 3411856.3** (it was 2754 and 3427342.4). Furniture test: 499 pieces, 0 caught.
- **West of the tracks, second pass (1 Dec 2026):** two faults in the baked map were found and mended in `town.js`, without changing the baked file. (1) Langford Street was missing altogether: `FRESH` adds it (u = -735, from Prospect Avenue up to 5th Avenue), with Prospect Avenue at the south-west corner and the two lanes off Langford (Cuba Lane, Fisch's Lane); lines from OpenStreetMap. (2) Where an avenue ran off the west or south edge of the map, the bake had bent it along the edge, which drew a street that does not exist down the whole west side: `trimEdge` takes those pieces off. Then `WEST`: 98 buildings the map lacked, most of them west of Langford Street, read off Google Maps' air view lot by lot with the town's grid laid over it (reference only, no outline is traced: each is a plain box placed and sized by eye, to about 2 m). 81 houses, 9 blocks of flats (the garden flats behind Bethel AME, The Lofts), 8 shops and works (Juquilita Grocery, Rololoe Garage, Latin Diner, the Culinary Education Center and others). Asbury Park Stadium and the Little League field north of 6th Avenue are flat ground you can walk on (`STAD`: the track, the field with its yard lines, the diamond) with a grandstand of blue seats. St. Stephen AME Zion Church is built in `civic.js` (a steep brown roof and a low brick wing; seen only unsharp; it stands just outside the walking limit, its board inside). 25 places added, all marked to check; names and pins from the air view's labels: 4 to eat, 1 cat café, 16 shops and services (among them HCSC Laundry, City Supermarket, the ReStore), 2 churches, the stadium and the ball field. The Culinary Education Center's pin moved onto its own building. How the rest of town stays the same: the old trees are still placed with the old streets (`s.dice`, `diceRoad`), and the new streets and houses count for nothing until `settled`; then a tree that stands on a new street, in a new house, on the stadium or beside a street that is gone is left out (100 of them), and the new streets get trees on dice of their own (116). Checked by comparing the list of trees before and after: every tree that went had a reason, none moved. **New baseline for the checking tool: 2748 tree obstacles, checksum 2887056.9.** Guesses: every house's height, colour and roof (the dice); the sizes to a metre or two; which houses stand behind the trees in the air view (a few may be missing or one too many). Not done: what is beyond u = -800 (the high school, Bradley Elementary, Second Baptist, Our Lady of Mount Carmel, St. Augustine's); garages and sheds; the stadium's fence, lights and scoreboard; the contractors' yards (no storefront).
- **The small open items (1 Dec 2026):** all from Google Maps' air view with the town's grid laid over it, plus four street pictures (reference only). The train station: the bus drive from Main Street past the station's door round to Lake Avenue (a `FRESH` street with no name and no trees), the two car parks as paved ground, a round with benches and a walk from the Main Street sidewalk to a bus shelter (`civic.js`; the shelter's shape is a guess), and twelve more trees in the green between the drive and Main Street. The Berkeley hotel: its real entrance court on Sunset Avenue (a drive round a circle of lawn), two front lawns with clipped hedges, and the pool behind the north-east wing (`pool`, `hedge` in `downtown.js`). The Empress Hotel: its outline is now the U it really is (`poly`), with the pool in the court between the wings. Main Street's west side: Fireman's Park between 5th and Sunset (a board, a short walk in, a round with benches, nine more trees; the memorial itself is NOT drawn: it was not seen), PNC Bank, McDonald's at 6th and 7-Eleven at 7th as plain low buildings with plain lettering (no logos, no trade colours). Five places added, all to check. 246 places now. **New baseline for the checking tool: 2767 tree obstacles, checksum 2837944.8** (21 trees added on dice of their own, 2 left out where the Culinary Education Center now stands). Still open: parking bays are not painted; the Berkeley's east garden; what the Fireman's memorial looks like.
- **What is NOT done:** the rest of the buildings. North of Monroe Avenue the map joins a whole block into one outline (the 700 block is one box each side), so those fronts need their outlines cut into lots by hand first. Each sign hangs on whatever front the map already had there: a recipe downtown, a made-up front or a plain block north of Bangs Avenue. Matching each front to the real one is the next pass, block by block. Signs sit on the nearest wall to Google's pin, which is sometimes one door off.
- Left out: Country Farm (1116 Main) and the true spot of R Bar (1114 Main): the map data has no building outline there. R Bar still stands about 60 m too far south. La Tapatia Grocery (701 Main) is next door to Plaza Tapatia and was not added twice.
- **Lettering:** with 110 signs the sheet is 2,472 rows, more than one sheet holds, so it is now two sheets tall (2048 x 4096). That doubles the memory the lettering takes. It should be fine on phones of the last several years but has not been tried on a real one. If it is a problem, the fix is a leaner way to store the lettering.
- A trap met twice today, written down so it is not met a third time: a `//` comment in the middle of one of these long lines swallows the code after it without any error, and `classList.toggle(name, undefined)` flips the class on every call (use `!!`).

## The storefront sweep (1 Dec 2026)

Ben's ask again: every business with a storefront, with a sign. This pass searched Google Maps for every kind of business (restaurants, cafés, bars, shops, salons, tattoo, fitness, services, offices open to the public, churches, parks and more) across the whole map and kept every result that stands inside it and was not on the map yet. Names and pins are Google's; nothing was copied but the name, the kind and the address, and photos were looked at for reference only.

- **126 new places**, at the end of `places.js`, all `status: 'check'`. Most are everyday storefronts (`lite: true`): a sign on their wall and a small dot on the far map. Town services, parks and a few landmarks are full places. Food 21, cafés 2, bars 3, fun 2, art 4, music 1, shops 52, salons, tattoo and fitness 21, town services 10, worship 3, parks 6, the Steam Plant.
- **Left out on purpose:** upstairs suites and offices, single agents and designers, virtual offices, flats, cash machines, anything in Ocean Grove, and results that sat on Google's fallback pin for "Asbury Park" (in Main Street near Bangs Avenue). Tenants of a place already on the map went into its card instead of a pin of their own (the shops inside the Shoppes at the Arcade, for one). A few unclear listings were skipped and can be added when someone knows them.
- **Fixed on the way:** Mutiny BBQ moved to its real spot (see the sources table). The grey box on Bangs Avenue was really the public parking garage: it is now drawn as five open decks with cars on the roof (`garageDeck` in `downtown.js`). 413-415 Bond Street is one building with two shops: A Year and a Day to the south, Art Alive Studios to the north, each with its own sign (`shops: 2`). The corner of Main and Springwood: Second Life Bikes, Cowerks and Meat & More on the Main Street front, Over the Moon on the Springwood side; Ebb and Flow Yoga, just past the map's south edge, is a pin only. Home Drug Store (814 Main Street) had no building on the map: it is drawn from a street picture (red brick over a blue shop, at the end of `RECIPES` so no other building changes). Asbury Splash Park is drawn on its plaza between Ocean Avenue and the boardwalk: the blue pad and rings, a yellow mushroom in the middle, spray posts and two hoops (`landmarks.js`), with its board on a post at the Ocean Avenue edge.
- **Springwood Avenue:** the map's data runs Lake Avenue on past Main Street. West of Main Street the road is Springwood Avenue: the name painted on the road and the name in the corner box now say so (`town.nameAt` in `town.js`). The road itself was not touched.
- **Signs never sit on top of each other now** (`signs.js`). A wall that is full sends the next board up a row (at most two rows up; a row is 1.07 m, the tallest board and a gap). Every board is also checked against the boards already hung on any wall in line with it, so two buildings side by side cannot put one board over another; and a board is first slid along its wall to the nearest spot where all of it fits. The check found and mended a few old overlaps on Cookman Avenue and Lake Avenue.
- **Lettering:** 416 signs make 4,844 rows. The sheet now grows 256 rows at a time, up to three sheets tall (6,144 rows), before anything is pressed smaller; today it is 2048 x 4864 and nothing is pressed.
- **Checks:** the tree count and checksum are unchanged (2,767). `q_walk.js` changed in one line only: the walk to the vacant lot at 715 Cookman now ends 1.5 m from its mark instead of 2.6 m, because a café table there moved with its sign. Its new fingerprint is `7f1ae8fbc05366491cb015ed6eb8b56f` (the first 75 characters of each "went" line, run through md5).

## The look, next pass (1 Dec 2026, late)

- **The Steam Plant** beside the Casino is no longer a plain block. Its plan comes from Google Maps' air view: a buff brick hall of tall arched windows under a flat roof, a chevron of red-tiled wings round a small court, and the tall tower at the chevron's point, with arched openings near the top and moss on its flat top. Shown in its prime, like the other closed landmarks; its name is a plaque at eye height on the boardwalk side. It is built by `steamPlant` in `downtown.js`: the map's outline is claimed through `OUT`, so the town's dice are untouched (the plain block's random choices still run, into the throw-away pile).
- **Driveways and garages** (`houses.js`): a house with a front yard gets a driveway down one side to the back, concrete or blacktop, where there is room for it (no other building, tree, lamp, street or front yard in the way). At its end, where there is room again, a small gabled garage with a white panelled door, behind the house or over the driveway's far end beside it. 341 driveways and 242 garages. They are put in after every porch, so no porch is lost to a garage. No dice: spot() decides the side, the paving and the garage.
- **Parked cars** (`cars.js`): every street with room for a parking lane (half the roadway 4.4 m or more) gets one on each side, spaces 6.4 m apart, about half of them taken: 3,868 cars of three kinds (sedan, hatchback, SUV) in nine common colours. No car near a corner, in front of a driveway, at the firehouse doors, in the way into the vacant lot at 715 Cookman, where GO THERE sets you down, or within a metre of a tree, lamp, bench or planter (so nobody is ever wedged between a car and the sidewalk). Cars are solid: you walk round them. Only the cars within 280 m of the camera are drawn (170 m on a phone, 130 m with "Shadows and fine detail" off). No dice.
- **Cars in the car park too:** the painted stalls of the Municipal Complex car park (`lot` in `civic.js` lists them in `town.stalls`) are about 70% taken, nose in one way or the other.
- **Things move in the wind:** the flags (City Hall, the Post Office, the firehouse, the station), the banners on the boardwalk lamp posts and the pennants on the pavilion turrets ripple. `windy(material)` in `town.js` does it in the shader, from one clock (`WIND`, set by `town.tick`): each cloth moves along its own face, more toward its free edge (its texture's x runs from 0 at the pole to 1 at the free edge). Their shadows stay still.
- **Utility poles and wires** (`poles.js`): along the house streets, on one side of each street, a wooden pole with a crossarm about every 38 m at the edge of the sidewalk, three wires sagging to the next pole. None downtown (u -600 to -100, v -700 to -380), none along Ocean Avenue and the boardwalk, none in a corner or in front of a driveway, and each 1.3 m from anything else (a tree or a lamp in the way: the pole moves up to 7.5 m along the street). 570 poles, 441 spans of wire. Built before the cars, so the cars leave room beside them. `q_props.js` walks at every pole too.
- **Front fences and hedges** (`houses.js`): about one house in three with a front yard at least 4.2 m deep gets a white picket fence, a black iron railing or a clipped hedge along the property line, with a gap at the front walk, stopping short of the driveway and never closer than a metre to its own shrubs. The fences are see-through pictures on one sheet each (they take shadows but cast none); all of them are walls you walk round. 107 fences and 42 hedges. No dice.
- **Crosswalks across both streets** where two streets cross and both carry on through: downtown (u -600 to -100, v -700 to -380), on Main Street and on the other big roads (`s`/`t` streets). Before, only a street that ended at another had its stripes. Same stripes, same layer (`town.js`).
- **Over the Moon has a shopfront:** the corner building at Main Street and Springwood Avenue now has shopfronts round the corner on Springwood too (`face2` in a recipe: a corner building's second street front, `downtown.js`).
- **Street signs at the corners** (`cornerSigns` in `main.js`): where two named streets cross or meet, a grey pole on one corner with a green blade for each street ("COOKMAN AVE", "BOND ST"), lettered on both sides, each blade lying along its own street. 166 corners. A pole stands only where it is at least 1.3 m from anything else, so nobody is caught between it and a bench or a tree; `q_props.js` walks at every pole as well.
- **Checks:** `q_houses.js` now also checks the driveways and garages (none on a street or sidewalk, none on a tree or lamp). Trees unchanged (2,767). `q_walk.js` unchanged (`7f1ae8fb…`). `q_props.js`: 0 caught. Build time: houses 160 ms, cars 70 ms on the test machine.

## The sea and the gulls (2 Dec 2026)

- **The ocean was missing, and is back.** In `town.js` the line that puts the sea in place (`sea.position.set(…); group.add(sea)`) had lost its line break and sat behind a `//` comment, so it never ran: the beach ran on to the horizon under no water. It runs again; the sea, its waves and its foam show from the boardwalk, from the air and on the map.
- **The water's edge:** the beach is nearly flat dry sand (1.0 to 1.05 m below the boardwalk), then its last 6 m dip to the sea (`beachY`). Before, the sand met the water at so gentle a slope that the screen could not tell them apart, and the edge flickered in a jagged line. The foam now moves up and down the sand with the sea (it moved the wrong way). The sand darkens along the water's edge where the waves wet it, in the sand's own colours, instead of a see-through strip laid over it.
- **Gulls** (`life.js`): 20 gulls wheel over the beach and the sea, gliding, with now and then a few wing beats; five of them keep near you while you are on the boardwalk or the sand. 20 more stand about in small groups near the water: walk up to one and it turns and waddles off; left alone they look about and now and then bend to peck. Their dice come after the strollers' and the clouds', so nothing else moved.
- **Fences far off:** the picket fences and iron railings are blended now, not just cut out, so far off their thin bars fade to a see-through band instead of vanishing and leaving the rails as black dashes.
- **Roofs from the air:** a downtown building whose recipe gives its flat roof no colour gets one from where it stands: light or mid grey, white, black tar or gravel, as roofs look from the air (`downtown.js`). Before, every one was the same grey.
- **The map no longer flickers far out:** high up (the map) the camera's near plane moves out with its height, so the layers on the ground (the sea under the beach, the paint on the roads) stay apart when zoomed out (`pose` in `main.js`).
- **The houses the map lacked** (`fill.js`): the map data had only some of the houses between Main Street and Bergh Street, from Asbury Avenue to Deal Lake; whole blocks were lawn. The air view shows a house on nearly every lot there. Now both sides of every street in that part of town get a house on each clear lot, 12.5 m of street front each: set back 4 to 7 m from the sidewalk, 7.4 to 10 m wide, 10.5 to 15 m deep, gable end to the street, sizes from where each stands. A lot stays empty if anything stands there already (with 1.6 m round it), or a tree, a park, a lake or a path. `NOT_HERE` keeps three places open that the air view shows are not houses (the field and car park south of 1st Avenue between Heck and Bergh, the lawn by 3rd Avenue there, and Main to Bond between 2nd and 3rd). They are built by `town.lateHouses` exactly like the other houses, on dice of their own, after the trees, so no tree moved; houses.js gives them porches, driveways, garages and fences. 429 houses: the town now has 1,092. Build time about 60 ms for these, and houses.js about 60 ms more.
- **People downtown** (`life.js`): 48 people walk the downtown sidewalks (Main, Cookman, Bangs, Mattison, Lake, Bond, Emory and Grand between Lake and Summerfield), each up and down a stretch of sidewalk that is clear of tables, benches, lamps and trees, turning round at its ends; they step round you as the boardwalk strollers do. `life.addWalkers()` runs once the furniture stands (in `main.js`, after the parked cars), on dice of its own.
- **People on the beach** (`life.js`): about three of every four beach towels (by the umbrellas) have someone on them: lying in the sun on the towel, or sitting under the umbrella. Which, and the colours, come from where each towel lies (`town.umbrellas` lists the towels; their dice are unchanged). 143 people; only those within 230 m of the camera are drawn.
- **Sailboats** (`life.js`): six sailboats, white or navy hulls, 140 to 500 m out, drift slowly up or down the coast and rock on the swell; they come round again far past the ends of the map.
- **Cars on the move** (`traffic.js`): Main Street, Ocean Avenue, Grand Avenue, Memorial Drive, Kingsley Street, Asbury, Bangs, Sunset, Cookman, Monroe, 1st and 4th Avenues and Deal Lake Drive carry about 150 cars, one for every 200 m of lane, in the lane on the right between the parked cars and the middle of the road. A car keeps 7.5 m behind the car ahead, stops about 6 m short of you if you stand in its lane, and waits at a crossing while a car on the other road goes through (the first to come within 13 m holds the crossing for its road). The pieces of a street that meet end to end are joined into one road; a lane stops where something stands in it, where its road runs into another, and where another lane already drives the same stretch (the map has some streets twice, and loops). At the end of its road a car goes back to the start, but only when both ends are at least 150 m from the camera; otherwise it waits there. Kinds and colours as the parked cars, from where each starts. Checked by running five minutes of traffic in the page: no two cars ever closer than 4.95 m, none stuck.
- **Traffic lights** (`traffic.js`): 29 of the crossings between the main roads have a traffic light: a dark pole at one corner (on the sidewalk, 1.3 m clear of anything else, never where the corner's street sign already stands) with a head along each road, red, yellow and green lamps on both faces. The two roads take turns: green 10 s, yellow 2.5 s, then red while the other road has its turn, with half a second of red both ways between; each crossing starts its cycle at its own moment. The cars stop at the line on red, and on yellow when there is room to; and no car drives into a crossing unless there is room for it on the far side (so a queue never blocks the crossing). The same crossing found twice (where it falls on a corner of either road's line) is now counted once: two copies had each been held by a different road, and the cars of both roads waited for ever. The lights are put up after the corner signs, so those stayed where they were, and before the people downtown, who keep clear of the poles. Checked: five minutes of traffic, no two cars closer than 4.65 m, none stopped for more than 100 s; `q_props.js` walks at the 29 new poles too: 0 caught.
- **Near Me tells you about the traffic light:** within about 150 ft of a crossing with a light, Near Me lists it too, and reads it out: "Traffic light at Main Street and 1st Avenue, 60 feet, at 7 o'clock: green for Main Street, red for 1st Avenue." (`traffic.lightNear`).
- **Offshore Coffee Co. in the Grand Arcade:** Asbury Park Roastery closed its Convention Hall shop on 29 December 2024 and Offshore Coffee Co. opened in the same space in 2025 (Asbury Park Press, via 105.7 The Hawk, WJRZ and What Now). The arcade shopfront's sign and the place now say Offshore Coffee Co.; the second copy of it that the storefront sweep had added (with no sign) is gone. The Roastery's own shop at 803 2nd Avenue is kept, now simply "Asbury Park Roastery". 371 places.
- **More to hear** (`sound.js`): gulls call near the beach (two to four rising-and-falling calls every few seconds, off to one side, louder nearer the water), and a moving car going by is heard as the hiss of its tyres, louder as it comes near and on the side it is on (`traffic.nearest`, `carHeard` in `main.js`): you can hear the traffic on Main Street before you step off the curb. Measured, not yet listened to: beside Main Street's traffic the level is about two and a half times that of a quiet street; at the water the gull calls rise above the waves.
- **Recorded sounds** (`sound.js`, `asbury/sounds/`): Ben asked what in the FOXgate8 sound inventory fits the map. Seven recordings from that library are now in it, made smaller (96 kbps; the loops cut so their end flows into their start; the footsteps cut out of their files into one sheet, each step faded in and out and brought to the same loudness): 530 KB in all, fetched only once the sound has started. Until they arrive, or if they cannot be fetched, the sounds made in the browser play as before.
  - **Your footsteps**, one every 0.78 m you walk, on what is underfoot: boards on the boardwalk, sand on the beach, water in the last 3 m before the sea, stone on streets, sidewalks and paved floors (downtown everywhere), grass on park lawns and in yards, stone again on the park paths (`groundAt` in `main.js`; a GO THERE jump plays no step).
  - **Real waves** in place of the made-up wash (its deep rumble stays, low, for headphones), still on the side the water is on and louder nearer it; **real gulls** in place of the made-up calls.
  - **People about**: a crowd's murmur that grows with how many people are within 30 m (the boardwalk strollers, the people downtown, the people on the beach: `life.peopleNear`), and downtown always at least half of it, fading over 40 m outside.
  - **Birds** in the parks (and, more softly, within 28 m of one); **the lap of a lake's edge** within 28 m of Wesley, Sunset, Deal or Fletcher Lake, on the side the water is on (`placeHeard`).
  - **A car's engine** for the nearest moving car, with a little tyre hiss under it.
  - A limiter now sits before the speakers, so everything at once never clips (the water's edge peaked at 1.26 before, 0.81 now). Checked (`s_sound.js`, `s_hush.js`, and a new walk-about measure): every recording arrives; the ocean is still on its side; the sound still sleeps when the map is not on the screen. Not yet listened to on a phone.
  - Also in the library: bowling, an arcade floor and a prize jingle, espresso steam, a grill and a church bell are now in (see "What you hear as you pass" below). Kept for later: a ship's bell, a far-off ferry horn and a shop door's bell (the fountain is now the splash park's water).
- **Trains** (`train.js`): a train of a locomotive and three double-deck coaches (plain silver with a blue band and a thin orange line, no railway's name or logo) comes in along the tracks, slows down, stands at the station's platform for half a minute and pulls away out of town. New York-bound trains run north on the east track and stop at the platform beside the station; trains for the shore's south run on the west track. One each way every four minutes, two minutes apart; they come in and go out past the ends of the map. Heard (recorded, from the same library): the rumble of the train, louder and higher the faster it goes and on the side it is on, a low hum while it stands; the brakes as it slows for the station (from 400 m); a chime at the doors as they open and before they close (from 70 m).
- **Quicker questions:** once the streets are settled, `town.onWay` and `town.onRoad` look only at the pieces of street near the point (a grid, rebuilt if a way is added). The answers are the same as before; the build is quicker where many questions are asked (the walkers' sidewalks took 160 ms, now about 35 ms).
- **Checks:** trees unchanged (2,767), `q_walk.js` unchanged (`7f1ae8fb…`), `q_props.js` 0 caught (1,314 pieces: four fewer, where a new house or its driveway now stands), `q_houses.js` all 0 (904 porches, 672 driveways, 450 garages), `q_pins.js`, `q_civic.js`, `q_dock.js` all OK. `s_play.js`: 500,176 triangles with the people downtown, the moving cars, the traffic lights and the beach.

## What you hear as you pass (2 Dec 2026)

More recordings from Ben's FOXgate8 library, each heard from where it is on the map (louder as you come near, on the side it is on). For a visitor who cannot see the map, they say what is here.

- **Church bells on the hour** (`bells` in `main.js`): by the visitor's own clock, the bell towers of Trinity Church, First United Methodist and First Baptist strike the hour (one stroke for each hour) and once at half past. Each tower rings from where it stands, a moment after the one before, and each bell has its own pitch. Loud below a tower, faint and duller across town (heard on the boardwalk too, under the sea). A caption says it: "Church bells: 3 o'clock." (`ASBURY.ring(n)` rings n strokes, for testing.)
- **The arcade** (Silverball Retro Arcade): the machines' bleeps and jingles through the open door, and now and then somebody wins a game.
- **The bowling alley** (Asbury Lanes): every 7 to 17 seconds a ball rolls down a lane into the pins.
- **Cafés**: the hiss of the espresso machine's steam now and then, at the 15 places whose name or description says coffee or café (Cafe Volan, Offshore Coffee Co., Booskerdoo, The Counter and the others).
- **Grills and diners**: a sizzle at the door of the six whose name or description says grill, diner, burgers or barbecue (Mayfair Boardwalk Grill, Asbury Diner, Little Andy's Burgers, Latin Diner, Mutiny BBQ, Shoreline Social Club & Grille).
- **The splash park** (Asbury Splash Park, on the plaza north of 2nd Avenue): its three spray posts now shoot arcs of water toward the middle and the mushroom rains drops off its rim (300 drops, each on its own clock in a shader, `landmarks.js`), and you hear the water within about 25 m (`fountain.mp3`). For someone whose device asks for less motion, the water stands still.
- **Cicadas**: a summer afternoon on the shady streets. Now and then a cicada calls from a tree somewhere near, rising and falling, wherever there are many trees about (counted in 25 m squares); none within 130 m of the beach, fewer where it is busy downtown.
- **Crossing signals you can hear** (`apsHeard` in `main.js`, the ticks in `sound.js`, `walk` from `traffic.lightNear`): at a corner with a traffic light a soft tick sounds once a second, as accessible pedestrian signals do; while the walk sign is on for the street you face along (the first 6 seconds of its green), the ticks come fast, so you know you may cross the street ahead. Heard within about 20 m of the middle of the crossing, loudest on its corners, from the side the crossing is on. Not checked: which real crossings in Asbury Park have such signals. Checked (`tools/s_aps.js`): one tick a second, fast ticks for six seconds in every 24.
- **The echo of a big hall:** under the roofs of Convention Hall, its Grand Arcade, the Casino breezeway and the Carousel House your footsteps ring back, and so does the carousel's waltz (a made-up room in `sound.js`, two seconds of fading echo; `hall` from the landmark zones in `placeHeard`). Measured (`tools/s_hall.js`): just after you stop walking in the Casino the level stays 1.3 to 2.3 times above the hall's own sound; outside on the boardwalk it falls straight back.
- Each sound comes from the place's shop front, where its sign hangs (`p.face`), so it is loudest at the door. The bowling, espresso, prize jingle and cicadas come every so often while you are near (the first a moment after you arrive); the arcade and the grill play all the time and only their volume changes.
- **Fixed:** a passing car is now really heard on the side it is on. A `//` note in the middle of a line in `sound.js` had hidden the line that turns the car's sound left or right, so every car was heard in the middle. The script that looks for such lines now also catches this kind.
- **Checked** (`tools/s_spots.js`): at each place the right sound plays at the right loudness, and on the right side (at Trinity Church, facing the ocean, the Methodist and Baptist bells come from the left, which is north). `s_hush.js` now reads the master volume before the limiter (it read the limiter itself, which has no volume, and stopped): all OK. Not yet listened to on a phone.

## Stop signs and fire hydrants (2 Dec 2026)

- Every street corner without a traffic light now has stop signs (`stopSigns` in `main.js`): the plain red STOP sign with a white rim (no maker's mark), on the right of each way in, at the corner, facing the cars that come. Where a side street meets a street the cars run on (Main Street, Ocean Avenue, Grand Avenue and the others in `traffic.js`), only the side street stops, so the moving cars never drive past a stop sign of their own. Where two quiet streets cross, the narrower one stops; when they are the same size, all four ways in stop. A street that ends at a corner gets one sign, for the one way in.
- Where the street-name sign stands at that corner, the stop sign hangs on its pole under the names (as on most American corners); elsewhere it has a post of its own, kept 1.3 m clear of anything else so nobody is caught beside it. 206 signs at 166 corners, 161 new posts.
- **Fire hydrants:** the plain red post hydrant with white caps (`hydrantGeo` in `props.js`), one near each corner: at the curb, 2.6 m back from the corner along one of the two streets, its big outlet toward the street, on the first corner that is clear (1.3 m from anything else). 173 of them. Like the benches and bins they are drawn only near the camera (`props.more`), and "Shadows and fine detail" off draws them only close by.
- Not surveyed: which corners really have stop signs, which way they face, and where the hydrants stand follow the rules above, not a count on the street. The real hydrants' colour in Asbury Park was not checked (red is the usual one).
- Checked: trees unchanged (2,767), `q_walk.js` unchanged (`7f1ae8fb…`), `q_props.js` 0 caught (1,677 pieces with the new posts and hydrants), `q_pins.js`, `q_civic.js`, `q_dock.js`, `q_houses.js` all OK. `s_play.js`: 504,864 triangles, 126 draw calls (two more: the posts and the signs).

## A swan boat you can ride (2 Dec 2026)

- Walk out on the swan boat dock on Wesley Lake and the button says **RIDE A SWAN BOAT**. You sit in a yellow swan just off the end of the dock and pedal it round the lake with the same stick or keys as walking: push the way you want to go. Like a real pedal boat it turns slowly, goes only the way it points (at most 1.7 m/s, about a pedal boat's pace) and drifts to a stop when you let go. **BACK TO THE DOCK** puts you back on the dock, facing the shore, from anywhere on the lake (`pedal`, `boatOK`, `endRide` in `main.js`; the boat and where the other swans are come from `props.swan`).
- It keeps a metre of water round its hull (it cannot run up the bank), stays out from under the footbridges, keeps clear of the dock and the swans tied to it, and keeps 2.8 m from the swans going round the lake.
- Heard: the lap of the lake (as at any lake's edge) and a paddle wheel that beats faster the harder you pedal (made in the browser, `sound.js`). The visitor sits on the swan's bench in the riding pose of the carousel; the camera follows behind as when walking.
- The place card of Asbury Park Pedal Boats now ends: "On this map, walk out on the dock to ride one." The voice says "You are in a swan boat on Wesley Lake. Push the way you want to go."
- **Fixed:** a GO THERE while riding the carousel used to put you straight back on your horse. Any GO THERE now ends a ride (on a horse or in a boat).
- Checked (`tools/s_swan.js`): the carousel ride still starts and ends; on the dock the button offers the boat; after boarding, eight seconds of pedalling take it 12 m out; a minute of pedalling and turning into whatever is ahead never leaves the water; BACK TO THE DOCK puts you on the dock.

## Beach umbrellas in the wind (2 Dec 2026)

- The beach umbrellas' canopies flutter in the sea wind, their rims most, each a little out of step with its neighbours (the same wind clock as the flags: `windy(material, 0.045, 3.4, '1.0 - uv.y')` in `town.js`; `windy` now takes what says how far a point is from where the cloth is held). A few centimetres at the rim: seen up close, not from the boardwalk.

## Surfers by the 8th Avenue jetty (2 Dec 2026)

- Five surfers in black wetsuits on the water either side of the 8th Avenue jetty (`life.js`). Each waits on a board 34 to 50 m out, sitting and facing the sea; now and then (every half minute to a minute and a half) paddles in, stands and rides a wave toward the beach for six seconds, angled along the wave, sits in the white water, and paddles back out. Their places, timing and board colours come from where each one is, never the town's dice. They are drawn only when the camera looks that way.
- Not checked: on which Asbury Park beaches surfing is allowed. The 8th Avenue jetty was chosen because it is the town's best-known surf spot.

## A round joystick (2 Dec 2026)

- On a phone the walking stick is now round, its knob too (Ben asked, 2 Dec 2026). The knob moves inside the ring, at most 0.55 of its radius from the middle (`asbury.html` styles `#stick`; `sset` in `main.js`).

## Two addresses (1 Dec 2026)

The map is published in two places, from the same files:

- `blindbenfilms.github.io/FOXgate8/3D/asbury.html` (this folder, in the FOXgate8 repo), where the games and the 3D gallery also live.
- `artalivestudio.com/asburypark` (the `asburypark` folder of the artalivestudio repo): a copy of the page as `index.html`, `asbury/*.js`, `vendor/` and two pictures. Its page sets `window.ASBURY_GAMES` to the FOXgate8 address, so its games are played from there; stamps are kept per address.

After any change here, the copy must be made again (Claude does this with its own `pack_site.py`, then saves the folder), and both repos pushed. COPY LINK on a card always gives a link at the address the visitor is on.

Since 1 Dec 2026 the page no longer calls itself a prototype, and search engines may list artalivestudio.com/asburypark (its copy of the page has no `noindex`, and names itself the canonical address). The FOXgate8 copy keeps `noindex`, so that there is one address to find.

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
`asbury/tools/play.js` opens the page in headless Chromium and runs a script: `s_ui.js` (phone walkthrough), `s_play.js` (walking, walls, carousel, idea board), `s_map.js` (filters, list, Near Me), `s_pass.js` (stamps), `s_views.js` (named camera views), `s_desk.js` (desktop), `s_here.js` (phone location), `s_sound.js` (measures the sound level and which side the ocean is on), `s_hush.js` (the sound stops when the map is not on the screen and comes back when it is), `s_spots.js` (the places you hear as you pass, and the church bells), `s_swan.js` (the swan boat ride, and the carousel's), `s_hall.js` (the echo in a big hall), `s_aps.js` (the crossing signal's ticks), `s_civic.js` (the public places: filters, a card, GO THERE to each). Paths inside them point at the build machine and need adjusting.
For downtown: `shoot.js` takes pictures from a list of camera views (`views_downtown.json`, `views_around_town.json`) or of a link as it opens. `evalpage.js` runs a check inside the page and prints the answer: `q_walk.js` walks every downtown street and sidewalk and tries to walk into the fronts, `q_signs.js` lists which building each sign landed on, `q_dock.js` walks out along the swan boat dock and at every edge of it, `q_pins.js` checks that no pin shows through a building or from too far, `q_tris.js` counts triangles, `q_load.js` measures what the trees cost at 300 places across town, `q_props.js` walks straight at every piece of street furniture to make sure nobody is held by one, `q_houses.js` checks that no porch stands on a sidewalk or over a tree, `q_civic.js` walks straight at every public building from eight sides. `MOBILE=1` before `node evalpage.js …` runs a check as a phone.
`pack.py` builds the private preview (the map plus 7 games in one folder, no path starting with "_"); `serve.py` is a small server that fills in files from the public repo.
Syntax check a module with `node --input-type=module --check < file.js` (plain `node --check` misses errors in these files).
Never put a `//` comment in the middle of a line: whatever follows it on that line is lost (that is how the sea went missing). A short script that finds such lines is kept with the private notes.
Filming: `ASBURY.held = true` stops the page's clock; `ASBURY.film(1 / 30)` then moves everything on by a thirtieth of a second and draws one picture, so a clip comes out smooth however slow the machine is.

## Known limits (1 Dec 2026)

- Downtown fronts are only as right as their sources: see the table under "Downtown and the listed places". The ones marked Fair or Low want a look from someone who knows the street. Unlisted downtown outlines carry made-up fronts.
- Away from downtown and the boardwalk, buildings without a listed place are still simple blocks at real outlines with generic fronts; heights are estimates.
- The look has only been checked in a simulated phone. Speed on a real phone, with shadows on, is not yet known, and the scene is now 25% to 50% heavier than on 29 Nov (263,000 triangles then; 329,000 to 396,000 now, depending on how many trees stand near you). If a real phone is slow, the first things to turn down are the tree distances (`R0` in `trees.js`) and the furniture distance (`R0` in `props.js`); "Shadows and fine detail" off already does both.
- The houses follow one pattern (see "The houses"): porches, roofs and door colours are not the real ones. Between Main Street and Bergh Street (Asbury Avenue to Deal Lake) many houses are put up by `fill.js` on clear lots, at a regular spacing: the streets look as full as they are, but each house is not where its real one stands, and a lot that is really empty may have a house (three such places are kept open). Other parts of town (east of Bergh Street, south of Asbury Avenue) still show only the houses the map data has.
- The kind of tree on each street is a guess from the street's name (see "The trees"). Tree places are still the map's own scatter, not surveyed.
- Café tables and benches follow rules, not a survey (see "Street furniture"). A business that has no tables outside in real life may have them here, and the other way round.
- The 126 places of the storefront sweep come from Google Maps and are all marked "check": each wants a look (is it open, is the sign on the right door). 23 of the earlier places are placed from their street address (`est: true` in `places.js`) and should be walked and checked. Catbird is off the west edge of the map and has no building. 50 are marked "check it's open" and need a call (the 30 Main Street storefronts among them).
- The city buildings and churches were each seen once or twice in street pictures, not surveyed: see the "Sure of" column under "City buildings and places of worship". The train station is the weakest.
- On the far map the everyday storefronts are small dots. There are now 277 of them; the next step is grouping them by block.
- Strollers and the people downtown are stand-ins (they pass through one another). The moving cars keep to their own road: they do not turn at corners, and they pass through you if you walk into one from the side. Gulls are simple shapes.
- The sound has been measured (level, left and right, the off switch) but not listened to. Someone should say how the ocean, the gulls, the passing cars, the carousel waltz, the trains, the bells and the places you pass actually sound on a phone. The church bells follow the visitor's own clock, so they are only heard on the hour and at half past.
- The games are separate pages with their own sound. If one is left open in a hidden tab it may keep playing: that needs a change in each game, not in the map.
- Games not yet added from the FOXGATE download: skee-ball, cornhole and the newer pizza and breakfast shifts (they need extra files).
- Prizes and discount codes are not wired to anything real.

## Next

1. Walk it on a real phone; collect what looks wrong. The trees and furniture make this more pressing: speed is still unmeasured.
2. Every storefront, street by street (Ben's goal). Main Street has its signs and pins (1 Dec 2026); next make its fronts look like the real ones, block by block, then Cookman, Bangs, Mattison, Bond and Lake, the boardwalk, the avenues. Then the west side across the tracks: its buildings, churches and schools.
3. Walk downtown with the sources table in hand and correct the Fair and Low buildings: first 516 Cookman (Toast), Mutiny BBQ, R Bar. Walk past the city buildings and churches with their table too; the train station first.
4. More for the houses: a second kind of house (bungalows on the west side, brick apartment houses). (Driveways, garages, fences and hedges: done, 1 Dec 2026.)
5. (A swan boat you can ride: done, 2 Dec 2026. Paths, lamps and benches in the parks: done, 1 Dec 2026. Still open there: what stands in the middle of each circle, and the paths round Sunset Lake east of Bond Street.)
6. Things that move in the wind: flags, banners and pennants done (1 Dec 2026), the beach umbrellas done (2 Dec 2026); next the awnings and the café parasols.
7. A short list of featured places; real logos from businesses that want them.
8. Avatars, then cars that turn at corners (parked cars: done, 1 Dec 2026; cars that drive along the main roads and stop at traffic lights: done, 2 Dec 2026).
9. A sample table card with a QR code that opens the map at that restaurant.
