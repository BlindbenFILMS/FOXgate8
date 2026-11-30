// ASBURY PARK · the places on the map. Source: the "Asbury Park Map Places" sheet (63 places, checked 28 Nov 2026).
// u = metres toward the ocean, v = metres up the boardwalk (the town frame, see town.js). Positions come from OpenStreetMap
// where it has the place, otherwise from the street address; a place the map data did not have is marked est: true (check it).
//   s: 'open' | 'check' (check it's open) | 'closed' (a landmark you look at; here you can walk in and dream)
//   at: [u, v] where GO THERE drops you (otherwise worked out from the nearest storefront)
export const CATS = {
  landmark: { name: 'Landmarks', one: 'Landmark', color: '#ec3013', glyph: 'M8 1.5l2 4.3 4.6.6-3.4 3.2.9 4.6L8 11.9l-4.1 2.3.9-4.6L1.4 6.4 6 5.8z' },
  music: { name: 'Music venues', one: 'Music venue', color: '#7a3ff2', glyph: 'M6 2.5v8.2a2.3 2.3 0 1 1-1.4-2.1V2.5h6.9v6.7a2.3 2.3 0 1 1-1.4-2.1V4H6z' },
  art: { name: 'Art & galleries', one: 'Art & galleries', color: '#d6218f', glyph: 'M2 2h12v12H2zM4 4v8h8V4zM5 11l2.2-3 1.6 2 1.2-1.4L11 11z' },
  fun: { name: 'Arcade & fun', one: 'Arcade & fun', color: '#f28c0f', glyph: 'M8 1.5a3 3 0 0 1 1 5.8V9h3.5a1.5 1.5 0 0 1 1.5 1.5V14H2v-3.5A1.5 1.5 0 0 1 3.5 9H7V7.3a3 3 0 0 1 1-5.8z' },
  food: { name: 'Restaurants', one: 'Restaurant', color: '#c9780a', glyph: 'M4 1.5v5a1.5 1.5 0 0 0 1 1.4V14.5h1.5V7.9a1.5 1.5 0 0 0 1-1.4v-5H6.4v4H5.6v-4zM10 1.5c-1 1-1.5 2.6-1.5 4.5v2.5H10v6h1.5v-13z' },
  cafe: { name: 'Cafés & sweets', one: 'Café & sweets', color: '#a8552a', glyph: 'M2.5 5h9v4.5a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4zM11.5 6h1a2 2 0 0 1 0 4h-1V8.6h1a.6.6 0 0 0 0-1.2h-1zM5 1.5h1.3v2.3H5zM7.5 1.5h1.3v2.3H7.5z' },
  bar: { name: 'Bars & drinks', one: 'Bar & drinks', color: '#0f8f86', glyph: 'M2.5 2h11L8.7 8v4.5h2.8V14h-7v-1.5h2.8V8z' },
  shop: { name: 'Shops', one: 'Shop', color: '#1f6fd6', glyph: 'M3 5h10l.8 9.5H2.2zM5.5 5V4a2.5 2.5 0 0 1 5 0v1H9V4a1 1 0 0 0-2 0v1z' },
  hotel: { name: 'Hotels', one: 'Hotel', color: '#5b6470', glyph: 'M1.5 3H3v6h10.5a1 1 0 0 1 1 1v3.5H13V12H3v1.5H1.5zM4.2 8V6.2A1.2 1.2 0 0 1 5.4 5H7a1.2 1.2 0 0 1 1.2 1.2V8z' },
  park: { name: 'Beach & parks', one: 'Beach & parks', color: '#2f9a48', glyph: 'M8 1.5c2.6 0 4.5 1.9 4.5 4.3 0 2-1.4 3.6-3.6 4v2.2h2.6v1.5h-7V12h2.9V9.8c-2.2-.4-3.9-2-3.9-4 0-2.4 1.900-4.3 4.500-4.3z' },
};
export const STATUS = { open: 'Open', check: "Check it's open", closed: 'Closed — a landmark to look at' };
const P = (id, n, c, a, ad, w, s, u, v, x = {}) => ({ id, n, c, a, ad, w, s, u, v, ...x });
export const PLACES = [
  // ---- landmarks ----
  P('convention-hall', 'Convention Hall', 'landmark', 'Boardwalk', '1300 Ocean Ave', '1930 hall at the north end of the boardwalk, the classic Asbury postcard view', 'closed', 550, 545, { note: 'Main hall closed since 2021 for structural repairs; restoration funding planned', enter: 'conv', at: [509, 492], look: 0, top: 1 }),
  P('paramount-theatre', 'Paramount Theatre', 'landmark', 'Boardwalk', 'Attached to Convention Hall', 'Historic theatre joined to Convention Hall', 'closed', 481, 544, { note: 'Restoration under way; setbacks reported April 2026', at: [450, 544], look: 90, top: 1 }),
  P('casino', 'Casino and breezeway', 'landmark', 'Boardwalk', 'South end of the boardwalk', 'What remains of the 1930 Casino, a symbol of Asbury', 'closed', 497, -168, { note: 'Closed since May 2023; in Feb 2026 the owner pledged to repair and keep the breezeway', enter: 'casino', at: [509, -122], look: 180, top: 1 }),
  P('carousel-house', 'Carousel House', 'landmark', 'Boardwalk', '700 Ocean Ave', 'Round 1930s carousel building beside the Casino', 'closed', 457, -168, { note: 'Declared unsafe Jan 2026; the walkway round to Ocean Grove closed too', enter: 'carousel', at: [457, -128], look: 180, top: 1 }),
  P('madam-maries', "Madam Marie's", 'landmark', 'Boardwalk', 'Boardwalk at 4th Ave', 'Fortune-teller booth since 1932, made famous by Springsteen', 'check', 497.5, 386, { note: 'The booth and its painted eye mural are a photo stop', top: 1 }),
  P('bandshell', 'Arthur Pryor Bandshell', 'landmark', 'Boardwalk', 'Fifth Ave at the boardwalk', 'Outdoor bandshell with free summer concerts', 'open', 487, 492, { note: 'Thursday evening series in summer', est: true }),
  P('sunset-pavilion', 'Sunset Pavilion', 'landmark', 'Boardwalk', 'North end of the boardwalk', "Pavilion with Porkchop's 20-foot mermaid mural", 'check', 479, 672, { note: 'Structural repairs were reported; the mural is part of Wooden Walls' }),
  // ---- music ----
  P('stone-pony', 'The Stone Pony', 'music', 'Boardwalk', '913 Ocean Ave', 'Legendary rock club tied to Springsteen and Bon Jovi', 'open', 427, 79, { top: 1, at: [455, 76], look: 270 }),
  P('summer-stage', 'Stone Pony Summer Stage', 'music', 'Boardwalk', '913 Ocean Ave', 'Outdoor stage for 3,000, May to October', 'open', 396, 50, { note: 'Seasonal' }),
  P('wonder-bar', 'Wonder Bar', 'music', 'Boardwalk', '1213 Ocean Ave', 'Bar and venue with the Tillie face and a dog-friendly Yappy Hour', 'open', 427, 462, { top: 1 }),
  P('asbury-lanes', 'Asbury Lanes', 'music', 'Downtown', '209 4th Ave', "Retro bowling alley that's also a concert venue", 'open', 247, 404, { top: 1 }),
  P('house-of-independents', 'House of Independents', 'music', 'Downtown', '572 Cookman Ave', 'Venue for about 500: bands, comedy and DJ nights', 'open', -185, -551),
  // ---- art ----
  P('wooden-walls', 'Wooden Walls murals', 'art', 'Boardwalk', 'Around the Carousel House', 'Open-air mural project by well-known street artists', 'check', 482, -130, { note: 'The area round the Carousel closed Jan 2026; check which murals can still be seen', est: true }),
  P('parlor-gallery', 'Parlor Gallery', 'art', 'Downtown', '717 Cookman Ave', 'Contemporary art gallery, open since 2009', 'open', -416, -605, { note: 'Shows listed into 2026' }),
  P('art629', 'Art629 Gallery', 'art', 'Downtown', '631 Cookman Ave', 'Contemporary gallery with classes and a yearly Asbury-themed show', 'open', -308, -576),
  P('clinch-gallery', 'Transparent Clinch Gallery', 'art', 'Downtown', '210 5th Ave (The Asbury hotel)', "Glass-walled gallery of Danny Clinch's rock photography", 'check', 296, 452, { est: true }),
  P('whitepoint', 'WHITEPOINT Gallery', 'art', 'Downtown', '550 Cookman Ave, Unit 102', 'Paintings, prints and photography, plus framing', 'check', -146, -510, { est: true }),
  P('hot-sand', 'Hot Sand', 'art', 'Downtown', '550 Cookman Ave, #103', 'Walk-in glassblowing studio and shop', 'check', -155, -519, { est: true }),
  P('art-club', 'Asbury Park Art Club', 'art', 'Boardwalk', '1100 Ocean Ave N', 'Hands-on art projects and local art for sale', 'check', 497, 322, { est: true }),
  P('blind-canvas', 'Blind Canvas Project Gallery', 'art', 'Online', 'Online — step in from the boardwalk', '3D gallery of art by blind and visually impaired artists, as a building you can walk into', 'open', 501, 250, { link: 'https://blindbenfilms.github.io/FOXgate8/3D/gallery.html', linkText: 'ENTER THE GALLERY', top: 1, own: 1 }),
  // ---- arcade & fun ----
  P('silverball', 'Silverball Retro Arcade', 'fun', 'Boardwalk', '1000 Ocean Ave', 'Pinball and classic arcade games back to the 1930s', 'open', 497, 160, { top: 1, est: true }),
  // ---- restaurants, cafés, bars ----
  P('lili', 'Lili Oceanfront', 'food', 'Boardwalk', '800 Ocean Ave N', 'Coastal Mediterranean on the ocean', 'open', 492, -96, { est: true }),
  P('palmetto', 'Palmetto Kitchen + Bar', 'food', 'Boardwalk', '1000 Ocean Ave', 'Lowcountry Southern food', 'open', 497, 180, { est: true }),
  P('low-dive', 'Low Dive', 'bar', 'Boardwalk', '1000 Ocean Ave', 'Boardwalk bar with free local live music', 'check', 497, 199, { note: 'Latest source is from 2023', est: true }),
  P('roastery', 'Asbury Park Roastery', 'cafe', 'Boardwalk', '1300 Ocean Ave (Convention Hall)', "Coffee inside Convention Hall's arcade", 'check', 499, 566, { note: 'Most of Convention Hall is closed', at: [506, 560] }),
  P('talulas', "Talula's", 'food', 'Downtown', '550 Cookman Ave #108', 'Sourdough pizza with local ingredients', 'open', -175, -539),
  P('taka', 'Taka', 'food', 'Downtown', '660 Cookman Ave', 'Japanese: sushi and karaage', 'open', -354, -639),
  P('cross-and-orange', 'Cross & Orange', 'food', 'Downtown', '508 Cookman Ave', 'American gastropub', 'open', -106, -473),
  P('brickwall', 'Brickwall', 'food', 'Downtown', '522 Cookman Ave', 'Gastropub', 'open', -130, -491),
  P('pascal-and-sabine', 'Pascal & Sabine', 'food', 'Downtown', '601 Bangs Ave', 'French brasserie', 'open', -249, -436),
  P('barrio-costero', 'Barrio Costero', 'food', 'Downtown', '610 Bangs Ave', 'Modern Mexican', 'open', -265, -479),
  P('cardinal', 'Cardinal Provisions', 'cafe', 'Downtown', '513 Bangs Ave', 'Breakfast, lunch and brunch', 'open', -176, -441),
  P('cafe-volan', 'Cafe Volan', 'cafe', 'Downtown', '510 Bangs Ave', 'Coffee shop that roasts its own beans', 'open', -189, -479),
  P('reyla', 'Reyla', 'food', 'Downtown', '603 Mattison Ave', 'Middle Eastern, with an upstairs bar', 'open', -262, -527, { est: true }),
  P('laylow', 'Laylow', 'bar', 'Downtown', '603 Mattison Ave (below Reyla)', 'Tropical speakeasy under Reyla', 'check', -272, -527, { est: true }),
  P('black-swan', 'The Black Swan Public House', 'bar', 'Downtown', '601 Mattison Ave', 'British pub', 'open', -248, -527, { est: true }),
  P('judy-and-harrys', "Judy & Harry's", 'food', 'Downtown', '408 7th Ave (St. Laurent hotel)', 'Jewish and Italian fine dining', 'open', -48, 842),
  P('porta', 'Porta', 'food', 'Downtown', '911 Kingsley St', 'Neapolitan pizza', 'open', 300, 76),
  P('mutiny-bbq', 'Mutiny BBQ', 'food', 'Downtown', '808 5th Ave', 'Barbecue', 'open', -386, 466, { note: 'Its Convention Hall spot closed in fall 2026; this one stays open', est: true }),
  P('distilling', 'Asbury Park Distilling Co.', 'bar', 'Downtown', '527 Lake Ave', 'Distillery and cocktail bar', 'check', -159, -572, { note: 'Latest source is from 2023' }),
  P('milk-sugar-love', 'Milk Sugar Love', 'cafe', 'Main St & west', '1319 Memorial Dr', 'Ice cream and bakeshop', 'open', -607, 514, { est: true }),
  P('adas-gojjo', "Ada's Gojjo", 'food', 'Main St & west', '1301 Memorial Dr', 'Ethiopian and Dominican', 'open', -607, 492, { est: true }),
  P('r-bar', 'R Bar', 'food', 'Main St & west', '1114 Main St', 'New Orleans-inspired', 'open', -458, 258, { est: true }),
  P('plaza-tapatia', 'Plaza Tapatia', 'food', 'Main St & west', '707 Main St', 'Puebla-style Mexican', 'open', -496, -198, { est: true }),
  P('franks-deli', "Frank's Deli", 'food', 'Main St & west', '1406 Main St', 'Classic deli', 'open', -458, 643, { est: true }),
  P('catbird', 'Catbird', 'food', 'Main St & west', '1215 Sunset Ave', 'Pizza', 'open', -760, 640, { off: 'A few blocks west of this map, along Sunset Ave' }),
  // ---- shops ----
  P('antique-emporium', 'Antique Emporium of Asbury Park', 'shop', 'Downtown', '646 Cookman Ave', 'Huge vintage and antiques market', 'open', -319, -640),
  P('shoppes-at-the-arcade', 'Shoppes at the Arcade', 'shop', 'Downtown', '658 Cookman Ave', "Indoor arcade of small shops: Ghost Town, Luxe + Shadows, Bettie's Bombshells", 'check', -340, -634, { est: true }),
  P('book-coop', 'Asbury Book Cooperative', 'shop', 'Downtown', '644A Cookman Ave', 'Community-run nonprofit bookstore', 'open', -303, -622, { note: 'Events listed into 2026', est: true }),
  P('rebel-supply', 'Rebel Supply Co.', 'shop', 'Downtown', '550 Cookman Ave #107', 'Consignment, vintage and Asbury merch', 'check', -165, -528),
  P('interwoven', 'Interwoven', 'shop', 'Downtown', '722 Cookman Ave', 'Clothing, gifts and local merch', 'check', -440, -640, { est: true }),
  P('foolish-ginger', 'Foolish Ginger', 'shop', 'Downtown', '608 Cookman Ave', 'Gift shop of quirky finds', 'check', -253, -590),
  P('fun-house', 'Fun House Downtown', 'shop', 'Downtown', '704 Cookman Ave', 'Asbury and Tillie souvenirs and toys', 'check', -394, -640, { est: true }),
  P('style-rocket', 'Style Rocket', 'shop', 'Boardwalk', '800 Ocean Ave N', 'Clothing, art and decor', 'check', 487, -78),
  // ---- hotels ----
  P('the-asbury', 'The Asbury', 'hotel', 'Downtown', '210 5th Ave', 'Hotel with rooftop bars and the Clinch gallery', 'open', 257, 450),
  P('st-laurent', 'St. Laurent', 'hotel', 'Downtown', '408 7th Ave', "Boutique hotel, home of Judy & Harry's", 'open', -62, 842),
  P('ocean-club', 'Asbury Ocean Club', 'hotel', 'Boardwalk', 'Ocean Ave at 3rd Ave', 'Oceanfront luxury hotel', 'open', 392, 302, { note: 'Street number to confirm' }),
  // ---- beach & parks ----
  P('beach', 'Asbury Park Beach', 'park', 'Boardwalk', 'Along Ocean Ave', 'The beach and the mile-long boardwalk', 'open', 562, 318, { note: 'Beach badges in summer', at: [545, 318], top: 1 }),
  P('jetty', '8th Avenue Jetty', 'park', 'Boardwalk', '8th Ave at the beach', 'Jetty for photos and walks; a dog beach October to May', 'open', 596, 996, { at: [545, 996] }),
  P('wesley-lake', 'Wesley Lake', 'park', 'Lakes & parks', 'Between Asbury Park and Ocean Grove', 'Lake along the south edge of town', 'open', 132, -414, { at: [149, -449] }),
  P('sunset-lake', 'Sunset Lake', 'park', 'Lakes & parks', 'Sunset Ave', 'Lake with a walking path, north of downtown', 'open', 30, 560, { at: [-89, 592] }),
  P('deal-lake', 'Deal Lake', 'park', 'Lakes & parks', 'North edge of town', "The town's largest lake, along its northern edge", 'open', 150, 1158, { at: [130, 1118] }),
  P('sunset-park', 'Sunset Park', 'park', 'Main St & west', 'Main St at Sunset Ave', 'Park that hosts the Asbury Park Jazz Fest', 'open', -178, 555),
];
export const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
