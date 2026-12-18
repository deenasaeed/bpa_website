/* =========================================================
   Marlowby site content
   City names are real places, used only to say where makers are.
   ========================================================= */

/* The 2027 route, in shipping order (January to December).
   lat/lon place each city on the hand-drawn US map. */
const CITIES = [
  { id: "austin", name: "Austin, TX", state: "Texas", region: "South", month: "January", hue: 18, lat: 30.27, lon: -97.74,
    tagline: "Coffee, chipotle salsa, a cedar candle and letterpress postcards.",
    blurb: "Four goods from East and South Austin makers, plus a listening card of songs picked by local venue owners.",
    experience: { title: "Live-music listening card", text: "A 20-song playlist picked by East Austin venue owners, plus a fold-out map of the city's best murals." },
    nonprofit: "an East Austin youth music program",
    makers: [
      { n: "Barton Springs Roasters", i: "Single-origin coffee, 8 oz", t: "Coffee" },
      { n: "Lone Star Salsa Co.", i: "Smoky chipotle salsa", t: "Pantry" },
      { n: "Bluebonnet Candle Works", i: "Soy candle, cedar & sage", t: "Home" },
      { n: "Eastside Print Shop", i: "Letterpress postcard set", t: "Paper" }
    ] },
  { id: "portland", name: "Portland, OR", state: "Oregon", region: "West", month: "February", hue: 160, lat: 45.52, lon: -122.68,
    tagline: "Lavender Earl Grey, a hand-thrown mug, dark chocolate and wool coasters.",
    blurb: "Four goods from Portland makers, plus a reading list from a neighborhood bookseller.",
    experience: { title: "Rainy-day reading list", text: "Six books chosen by a neighborhood bookseller, with a bookmark pressed from Portland rose petals." },
    nonprofit: "a Portland community garden network",
    makers: [
      { n: "Rosewater Tea Merchants", i: "Earl Grey lavender tea", t: "Tea" },
      { n: "Willamette Clayworks", i: "Hand-thrown mug", t: "Home" },
      { n: "Foggy Bottom Chocolate", i: "70% dark chocolate bar", t: "Sweet" },
      { n: "Alberta Street Stitch", i: "Wool coaster pair", t: "Home" }
    ] },
  { id: "nashville", name: "Nashville, TN", state: "Tennessee", region: "South", month: "March", hue: 35, lat: 36.16, lon: -86.78,
    tagline: "Hot sauce, cornbread mix, wildflower honey and a leather keychain.",
    blurb: "Four goods from Nashville makers, plus a recording of three local songwriters.",
    experience: { title: "Songwriter night, recorded", text: "A private recording of three local songwriters, plus a two-step dance card for your kitchen floor." },
    nonprofit: "a Nashville music-education fund",
    makers: [
      { n: "Music Row Hot Sauce", i: "Nashville hot sauce", t: "Pantry" },
      { n: "Cumberland Mill", i: "Stone-ground cornbread mix", t: "Pantry" },
      { n: "Pickin' Leather Goods", i: "Guitar-pick keychain", t: "Gear" },
      { n: "Honey & Hymn Apiary", i: "Wildflower honey jar", t: "Sweet" }
    ] },
  { id: "denver", name: "Denver, CO", state: "Colorado", region: "West", month: "April", hue: 205, lat: 39.74, lon: -104.99,
    tagline: "Granola, a cold-brew kit, juniper soap and a 5×7 mountain print.",
    blurb: "Four goods from Denver makers, plus a guide to five sunrise hikes near the city.",
    experience: { title: "Front Range sunrise guide", text: "Five easy sunrise hikes near the city, with a pocket trail map and a camp-coffee recipe." },
    nonprofit: "a Colorado trail-care crew",
    makers: [
      { n: "Front Range Granola", i: "Pine nut & cherry granola", t: "Pantry" },
      { n: "Summit Soap Co.", i: "Juniper & pine bar soap", t: "Home" },
      { n: "Five Points Brewing Supply", i: "Cold-brew coffee kit", t: "Coffee" },
      { n: "Alpenglow Art", i: "Mountain print, 5×7", t: "Paper" }
    ] },
  { id: "chicago", name: "Chicago, IL", state: "Illinois", region: "Midwest", month: "May", hue: 215, lat: 41.88, lon: -87.63,
    tagline: "Sea-salt caramels, chile-lime seasoning, a planter and a skyline notebook.",
    blurb: "Four goods from Chicago makers in Pilsen, Wicker Park and the Loop, plus a river architecture audio walk.",
    experience: { title: "River architecture audio tour", text: "A 30-minute audio walk along the river, narrated by a local architecture student." },
    nonprofit: "a South Side neighborhood arts center",
    makers: [
      { n: "Lakeshore Caramel", i: "Sea-salt caramel tin", t: "Sweet" },
      { n: "Wicker Park Pottery", i: "Mini planter + succulent", t: "Home" },
      { n: "Loop Letterpress", i: "Skyline notebook", t: "Paper" },
      { n: "Pilsen Spice Market", i: "Chile-lime seasoning", t: "Pantry" }
    ] },
  { id: "asheville", name: "Asheville, NC", state: "North Carolina", region: "South", month: "June", hue: 120, lat: 35.6, lon: -82.55,
    tagline: "A kombucha starter, apple butter, a maple spoon and an indigo bandana.",
    blurb: "Four goods from Asheville makers, plus a playlist of Blue Ridge fiddle music.",
    experience: { title: "Old-time fiddle session", text: "A porch-session playlist from Blue Ridge fiddlers and a wildflower-spotting card for your next walk." },
    nonprofit: "a Blue Ridge craft-school scholarship",
    makers: [
      { n: "Blue Ridge Brew Lab", i: "Kombucha starter kit", t: "Tea" },
      { n: "French Broad Woodturners", i: "Maple serving spoon", t: "Home" },
      { n: "Laurel Fields Farm", i: "Apple butter jar", t: "Pantry" },
      { n: "Riverbend Dyeworks", i: "Indigo bandana", t: "Gear" }
    ] },
  { id: "phoenix", name: "Phoenix, AZ", state: "Arizona", region: "West", month: "July", hue: 12, lat: 33.45, lon: -112.07,
    tagline: "Blood-orange marmalade, cold-brew concentrate, a sage candle and a tile coaster.",
    blurb: "Four goods from Phoenix and Mesa makers, plus a July star chart for desert skies.",
    experience: { title: "Desert night-sky chart", text: "A glow-in-the-dark star chart for July skies and a guide to the Sonoran Desert's night sounds." },
    nonprofit: "a Phoenix desert-restoration group",
    makers: [
      { n: "Sonoran Citrus Co.", i: "Blood-orange marmalade", t: "Sweet" },
      { n: "Saguaro Candle Co.", i: "Desert sage candle", t: "Home" },
      { n: "Camelback Coffee", i: "Cold-brew concentrate", t: "Coffee" },
      { n: "Mesa Mosaic", i: "Tile coaster", t: "Home" }
    ] },
  { id: "boston", name: "Boston, MA", state: "Massachusetts", region: "Northeast", month: "August", hue: 250, lat: 42.36, lon: -71.06,
    tagline: "Maple shortbread, cranberry relish, a candle and a hand-knit hat.",
    blurb: "Four goods from Boston makers, plus a 16-clue Freedom Trail history hunt.",
    experience: { title: "Freedom Trail scavenger hunt", text: "A 16-clue history hunt you can play on the real trail or at home with the included photo cards." },
    nonprofit: "a Boston harbor clean-up program",
    makers: [
      { n: "Beacon Hill Bakehouse", i: "Maple oat shortbread", t: "Sweet" },
      { n: "Harbor Light Candles", i: "Sea breeze candle", t: "Home" },
      { n: "Bog & Barrel Cranberry", i: "Cranberry relish", t: "Pantry" },
      { n: "Back Bay Knitworks", i: "Hand-knit hat", t: "Gear" }
    ] },
  { id: "newyork", name: "New York, NY", state: "New York", region: "Northeast", month: "September", hue: 280, lat: 40.71, lon: -74.0,
    tagline: "Pickles, za'atar, hot honey and a pocket notebook.",
    blurb: "Four goods from makers in Brooklyn, Queens, the Bronx and Harlem, plus a five-borough food map.",
    experience: { title: "Five-borough food crawl", text: "One must-try dish in each borough, mapped by subway stop, with a recipe to make the sixth at home." },
    nonprofit: "a Bronx community food pantry",
    makers: [
      { n: "Gowanus Pickle Works", i: "Dill pickle spears", t: "Pantry" },
      { n: "Queens Spice Collective", i: "Za'atar blend", t: "Pantry" },
      { n: "Bronx Bindery", i: "Pocket notebook", t: "Paper" },
      { n: "Harlem Honey Roasters", i: "Hot honey", t: "Sweet" }
    ] },
  { id: "minneapolis", name: "Minneapolis, MN", state: "Minnesota", region: "Midwest", month: "October", hue: 195, lat: 44.98, lon: -93.27,
    tagline: "Wild rice soup mix, cardamom bun mix, wool socks and a birch candle.",
    blurb: "Four goods from Minneapolis makers, plus a walking guide to the Chain of Lakes.",
    experience: { title: "Lake-loop autumn guide", text: "A walking guide to the Chain of Lakes in fall color, plus a cozy cardamom-bun baking video." },
    nonprofit: "a Minneapolis winter-coat drive",
    makers: [
      { n: "Northstar Wild Rice", i: "Wild rice soup mix", t: "Pantry" },
      { n: "Lake Harriet Woolens", i: "Wool socks", t: "Gear" },
      { n: "Nordeast Bakeshop", i: "Cardamom bun mix", t: "Sweet" },
      { n: "Mill City Candles", i: "Birch & smoke candle", t: "Home" }
    ] },
  { id: "miami", name: "Miami, FL", state: "Florida", region: "South", month: "November", hue: 330, lat: 25.76, lon: -80.19,
    tagline: "Cafecito grounds, key lime cookies, an Art Deco tea towel and a mango candle.",
    blurb: "Four goods from Miami makers, plus a cafecito how-to and a beginner salsa video from Little Havana.",
    experience: { title: "Cafecito ritual & salsa class", text: "How to make a proper cafecito, plus a beginner salsa-dance video from a Little Havana studio." },
    nonprofit: "a Miami coral-reef restoration project",
    makers: [
      { n: "Calle Ocho Coffee", i: "Cafecito grounds", t: "Coffee" },
      { n: "Key Lime Kitchen", i: "Key lime cookies", t: "Sweet" },
      { n: "Deco Drive Prints", i: "Art Deco tea towel", t: "Home" },
      { n: "Wynwood Wax", i: "Mango candle", t: "Home" }
    ] },
  { id: "seattle", name: "Seattle, WA", state: "Washington", region: "West", month: "December", hue: 185, lat: 47.61, lon: -122.33,
    tagline: "Smoked salmon jerky, cedar-smoked salt, cocoa and a ceramic ornament.",
    blurb: "Four goods from Seattle makers, plus a pocket sketchbook with ferry-ride drawing prompts.",
    experience: { title: "Ferry-ride sketchbook", text: "Twelve drawing prompts inspired by a ferry ride across Puget Sound, in a pocket-size sketchbook." },
    nonprofit: "a Seattle youth sailing program",
    makers: [
      { n: "Salmon Bay Smokehouse", i: "Smoked salmon jerky", t: "Pantry" },
      { n: "Emerald City Cocoa", i: "Hot cocoa bombs", t: "Sweet" },
      { n: "Puget Sound Salt Co.", i: "Cedar-smoked salt", t: "Pantry" },
      { n: "Ballard Ceramics", i: "Ceramic ornament", t: "Home" }
    ] }
];

/* Real photographs, all openly licensed on Wikimedia Commons.
   photoURL(key, width) builds a Commons thumbnail link; width must be
   one of Wikimedia's standard sizes (330, 500, 960, 1280).
   Every photo is credited on the Credits page. */
/* Product cut-outs in the home-page box (img/products). The team cut each product out of
   the original photo with macOS's subject cut-out and printed our makers' labels over
   the bag and jar, so no real brand shows. */
const PRODUCT_PHOTOS = [
  { alt: "Kraft coffee bag (cut out, label replaced)", by: "Infrogmation of New Orleans", lic: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Coffee_%26_Chicory_blend_package_from_Try-Me_Coffee,_New_Orleans.jpg" },
  { alt: "Jar of red peppers, used as the salsa jar (cut out, label added)", by: "fugzu (Flickr)", lic: "CC BY 2.0",
    url: "https://www.flickr.com/photos/70253321@N00/2822294001" },
  { alt: "White candle in a glass (cut out)", by: "Amicageniale01", lic: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Candle_With_Gold_Stand.jpg" },
  { alt: "Postcard of Iuka, Mississippi (Cooper Postcard Collection)", by: "Mississippi Department of Archives and History", lic: "No known copyright restrictions",
    url: "https://commons.wikimedia.org/wiki/File:Collection-_Cooper_Postcard_Collection_(15464365628).jpg" }
];

const PHOTOS = {
  austin: { path: "d/da/Austin_August_2019_19_%28skyline_and_Lady_Bird_Lake%29.jpg", alt: "Downtown Austin skyline across Lady Bird Lake on a sunny day", by: "Michael Barera", lic: "CC BY-SA 4.0", file: "File:Austin_August_2019_19_(skyline_and_Lady_Bird_Lake).jpg" },
  portland: { path: "5/50/Portland_panorama3.jpg", alt: "Downtown Portland and a Willamette River bridge under a blue sky", by: "Eric Baetscher", lic: "CC BY-SA 2.5", file: "File:Portland_panorama3.jpg" },
  nashville: { path: "8/8d/Nashville_Skyline_from_Ft_Negly_2024.jpg", alt: "Nashville skyline seen from Fort Negley", by: "Jschnake", lic: "CC BY-SA 4.0", file: "File:Nashville_Skyline_from_Ft_Negly_2024.jpg" },
  denver: { path: "5/59/Skyline_and_Sunflowers_%2815429055175%29.jpg", alt: "Wild sunflowers in front of the Denver skyline and the Rocky Mountains", by: "USFWS Mountain-Prairie", lic: "CC BY 2.0", file: "File:Skyline_and_Sunflowers_(15429055175).jpg" },
  chicago: { path: "6/6b/Chicago_River_and_Skyline_of_Chicago_%289960231563%29.jpg", alt: "Chicago River lined with downtown towers", by: "Wagner Tamanaha", lic: "CC BY-SA 2.0", file: "File:Chicago_River_and_Skyline_of_Chicago_(9960231563).jpg" },
  asheville: { path: "6/66/Downtown_Asheville%2C_North_Carolina_02.jpg", alt: "Downtown Asheville with the Blue Ridge Mountains behind it", by: "Harrison Keely", lic: "CC BY 4.0", file: "File:Downtown_Asheville,_North_Carolina_02.jpg" },
  phoenix: { path: "4/40/Saguaro_cactus_on_Camelback_Mountain.jpg", alt: "Saguaro cactus on Camelback Mountain above Phoenix at sunset", by: "Quintin Soloviev", lic: "CC BY 4.0", file: "File:Saguaro_cactus_on_Camelback_Mountain.jpg" },
  boston: { path: "0/06/Boston_skyline_from_Boston_Harbor.jpg", alt: "Boston skyline seen from the harbor", by: "Willem van Bergen", lic: "CC BY-SA 2.0", file: "File:Boston_skyline_from_Boston_Harbor.jpg" },
  newyork: { path: "4/41/Lower_Manhattan_from_Jersey_City_November_2014_panorama_2.jpg", alt: "Lower Manhattan skyline across the Hudson River", by: "King of Hearts", lic: "CC BY-SA 3.0", file: "File:Lower_Manhattan_from_Jersey_City_November_2014_panorama_2.jpg" },
  minneapolis: { path: "0/05/Minneapolis_Skyline_from_Stone_Arch_Bridge%2C_Mill_District%2C_Minneapolis%2C_MN_-_51781022013.jpg", alt: "Minneapolis skyline from the Stone Arch Bridge", by: "w_lemay", lic: "CC BY-SA 2.0", file: "File:Minneapolis_Skyline_from_Stone_Arch_Bridge,_Mill_District,_Minneapolis,_MN_-_51781022013.jpg" },
  miami: { path: "e/e2/Ocean_Drive_in_the_Miami_Beach_Art_Deco_Historic_District.jpg", alt: "Palm trees and Art Deco hotels on Ocean Drive, Miami Beach", by: "Robbschultz69", lic: "CC BY-SA 4.0", file: "File:Ocean_Drive_in_the_Miami_Beach_Art_Deco_Historic_District.jpg" },
  seattle: { path: "1/16/Seattle_4.jpg", alt: "Seattle skyline and the Space Needle with Mount Rainier behind", by: "Daniel Schwen", lic: "CC BY-SA 4.0", file: "File:Seattle_4.jpg" },
  coffee: { path: "0/0b/A_bag_of_coffee_J1.jpg", alt: "Roasted coffee beans in an open burlap sack", by: "Jamain", lic: "CC BY-SA 4.0", file: "File:A_bag_of_coffee_J1.jpg" },
  salsa: { path: "a/a1/Molcajete_con_salsa_roja_mexicana_-_3.jpg", alt: "Red salsa in a stone molcajete", by: "ProtoplasmaKid", lic: "CC BY-SA 4.0", file: "File:Molcajete_con_salsa_roja_mexicana_-_3.jpg" },
  candle: { path: "8/82/Jovi_Waqa_2016_%28Unsplash%29.jpg", alt: "Candles glowing in glass jars", by: "Jovi Waqa", lic: "CC0", file: "File:Jovi_Waqa_2016_(Unsplash).jpg" },
  postcards: { path: "3/39/Postcards_%28Unsplash%29.jpg", alt: "A spread of illustrated postcards", by: "Elena Ferrer", lic: "CC0", file: "File:Postcards_(Unsplash).jpg" },
  record: { path: "0/08/Playing_a_new_vinyl_%28Unsplash%29.jpg", alt: "A vinyl record spinning on a turntable", by: "Lee Campbell", lic: "CC0", file: "File:Playing_a_new_vinyl_(Unsplash).jpg" },
  guide: { path: "6/67/Planning_a_trip_over_coffee_%28Unsplash%29.jpg", alt: "Hands planning a trip on a paper map next to coffee", by: "rawpixel", lic: "CC0", file: "File:Planning_a_trip_over_coffee_(Unsplash).jpg" },
  flatlay: { path: "a/ae/Have_Camera%2C_Will_Travel_%28Unsplash%29.jpg", alt: "A camera, notebook and coffee laid out on a table", by: "Dmitri Popov", lic: "CC0", file: "File:Have_Camera,_Will_Travel_(Unsplash).jpg" },
  market: { path: "f/f0/Farmer%27s_Market_Produce_%28Unsplash%29.jpg", alt: "Fresh produce piled high at a farmers market stall", by: "Julian Hanslmaier", lic: "CC0", file: "File:Farmer%27s_Market_Produce_(Unsplash).jpg" },
  honey: { path: "e/e0/Bellingham_Farmers_Market_1_%28Unsplash%29.jpg", alt: "Jars of local honey for sale at a farmers market", by: "Amelia Bartlett", lic: "CC0", file: "File:Bellingham_Farmers_Market_1_(Unsplash).jpg" },
  roastery: { path: "c/c8/Baristas_at_work_%28Unsplash%29.jpg", alt: "Baristas at work in a small coffee roastery", by: "Tim Wright", lic: "CC0", file: "File:Baristas_at_work_(Unsplash).jpg" },
  pottery: { path: "b/b5/Making_pottery_%28Unsplash%29.jpg", alt: "Hands shaping a clay bowl on a potter's wheel", by: "Jared Sluyter", lic: "CC0", file: "File:Making_pottery_(Unsplash).jpg" }
};
const photoURL = (key, w = 960) => {
  const p = PHOTOS[key].path;
  return "https://thumb.wikimedia.org/wikipedia/commons/thumb/" + p + "/" + w + "px-" + p.split("/").pop();
};

/* What rises out of the January (Austin) box on the home page.
   "art" names a drawing in js/main.js (ITEM_ART). */
const UNBOX = [
  { art: "coffee", photo: "coffee", kind: "Small-batch good", name: "Single-origin coffee", maker: "Barton Springs Roasters",
    text: "Roasted in a converted garage two miles from Barton Springs. Bright, chocolatey and ground fresh for your box." },
  { art: "salsa", photo: "salsa", kind: "Local pantry", name: "Smoky chipotle salsa", maker: "Lone Star Salsa Co.",
    text: "A family recipe that started at a farmers market stall. Mild enough for breakfast tacos, smoky enough to stay interesting." },
  { art: "candle", photo: "candle", kind: "For the home", name: "Cedar & sage candle", maker: "Bluebonnet Candle Works",
    text: "Hand-poured soy wax that smells like a hill-country trail after rain. Burns for about 40 hours." },
  { art: "postcards", photo: "postcards", kind: "Paper goods", name: "Letterpress postcards", maker: "Eastside Print Shop",
    text: "Six postcards printed on a 1950s press, one for each Austin neighborhood. Send one, keep the rest." },
  { art: "record", photo: "record", kind: "Cultural experience", name: "Live-music listening card", maker: "Picked by East Austin venues",
    text: "Every box includes one non-food item about the city. Austin's is a venue-picked playlist and a mural walking map." },
  { art: "guide", photo: "guide", kind: "In every box", name: "Field guide & map", maker: "Written by Marlowby",
    text: "A pocket field guide with each maker's story, ingredient lists, and a fold-out map so you can visit them in person someday." }
];

const PLANS = [
  { id: "petite", name: "Petite", price: 29, tag: "Three goods from each city", size: "3 goods",
    give: 1,
    perks: ["3 local goods", "Field guide & map", "Cultural experience card", "Free shipping", "$1 to a local nonprofit"] },
  { id: "signature", name: "Signature", price: 44, tag: "Four or five goods, one full-size", featured: true, size: "4–5 goods", give: 1,
    perks: ["4–5 local goods", "One full-size item", "Field guide & map", "Cultural experience card", "Allergy-friendly swaps", "$1 to a local nonprofit"] },
  { id: "reserve", name: "Reserve", price: 69, tag: "Six to eight goods and a keepsake", size: "6–8 goods", give: 2,
    perks: ["6–8 local goods", "Two full-size items + a keepsake", "Field guide & map", "Cultural experience card", "Live online maker meet-up", "$2 to a local nonprofit"] }
];

const BILL_DISCOUNT = { 1: 0, 3: 0.08, 12: 0.15 };

/* Side-by-side plan comparison. true = included, false = not included, text = detail. */
const COMPARE = [
  { label: "Local goods per box", v: ["3", "4–5", "6–8"] },
  { label: "Field guide & fold-out map", v: [true, true, true] },
  { label: "Cultural experience card", v: [true, true, true] },
  { label: "Full-size items", v: [false, "1", "2"] },
  { label: "Allergy-friendly swaps", v: [false, true, true] },
  { label: "Collector's keepsake", v: [false, false, true] },
  { label: "Live online maker meet-up", v: [false, false, true] },
  { label: "Shipping in the lower 48", v: ["Free", "Free", "Free"] },
  { label: "Given to a local nonprofit", v: ["$1", "$1", "$2"] }
];

/* Prepaid gift plans: never renew on their own. */
const GIFTS = [
  { months: 3, off: 0.08, note: "A season of cities" },
  { months: 6, off: 0.10, note: "Half the 2027 route" },
  { months: 12, off: 0.15, note: "The whole year, Austin to Seattle" }
];

/* Where the money from one box goes. Shares are of the box price;
   the nonprofit gift is a fixed dollar amount per plan (PLANS[].give),
   and "Running Marlowby" is whatever is left. */
const SPLIT = [
  { label: "Paid to makers, up front", share: 0.52, color: "#7A2632" },
  { label: "Shipping to your door", share: 0.17, color: "#3D5A80" },
  { label: "Packaging & field guide", share: 0.12, color: "#C89B3C" },
  { label: "Running Marlowby", rest: true, color: "#8A9A6E" },
  { label: "Local nonprofit", give: true, color: "#2E2218" }
];

/* "Find your box" quiz on the Plans page. Each answer adds points to a plan. */
const QUIZ = [
  { q: "Who is the box for?", a: [
    { t: "Just me", s: { petite: 2, signature: 1 } },
    { t: "Me and a partner or roommate", s: { signature: 2 } },
    { t: "The whole household", s: { reserve: 2, signature: 1 } },
    { t: "Someone else, as a gift", s: { signature: 2, petite: 1 } } ] },
  { q: "How much do you like to try?", a: [
    { t: "A little taste is plenty", s: { petite: 2 } },
    { t: "A good mix of things", s: { signature: 2 } },
    { t: "Everything the city has", s: { reserve: 2 } } ] },
  { q: "What should a box cost each month?", a: [
    { t: "Under $35", s: { petite: 3 } },
    { t: "$35 to $55", s: { signature: 3 } },
    { t: "Over $55 is fine", s: { reserve: 3 } } ] }
];

/* FAQ, grouped by topic. */
const FAQ = [
  { topic: "Launch & billing", q: "When does Marlowby launch?",
    a: "Our first box, from Austin, Texas, ships Monday, January 4, 2027. Orders are open now, and founding members keep launch pricing for as long as they stay subscribed." },
  { topic: "Launch & billing", q: "When will I be charged?",
    a: "Only when your first box ships. Nothing is charged when you order, and you can cancel anytime before then." },
  { topic: "Launch & billing", q: "How do the 3- and 12-month plans work?",
    a: "You pay for the boxes up front when your first one ships and save 8% (3 months) or 15% (12 months) on every box. They renew at the same discount unless you switch to monthly." },
  { topic: "The box", q: "How does Marlowby pick each city?",
    a: "Our scouts visit farmers markets, studios and shops across the country. We pick cities with strong maker scenes and rotate regions, so over a year you travel everywhere from the Pacific Northwest to South Florida." },
  { topic: "The box", q: "What is a cultural experience card?",
    a: "Every box includes one non-food item about the city: a venue-picked playlist from Austin, an audio architecture walk in Chicago, a star chart for the Phoenix desert. Most use a QR code, and all work from home." },
  { topic: "The box", q: "Can I see what's inside before it ships?",
    a: "Yes. On the 10th of the month before, we email a first look at the city and its makers. If it's not for you, you can skip that month. For the launch box, the Austin first look goes out December 21, 2026, and orders for it close December 28." },
  { topic: "Shipping", q: "When do boxes ship?",
    a: "Starting January 4, 2027, boxes leave on the first Monday of each month and arrive in 3 to 5 business days anywhere in the lower 48 states." },
  { topic: "Shipping", q: "Do you ship to Alaska, Hawaii or outside the US?",
    a: "Not at launch. We plan to add Alaska and Hawaii in late 2027. Join the launch list and we'll tell you first." },
  { topic: "Shipping", q: "Is the packaging recyclable?",
    a: "All of it. Boxes are recycled kraft board, the padding is paper, and the tape is paper too. There is no plastic in any Marlowby box." },
  { topic: "Shipping", q: "What if something arrives damaged?",
    a: "Send us a photo through the contact form within 14 days. We'll replace the item, or refund its share of the box price if it's no longer available." },
  { topic: "Skip & cancel", q: "Can I get a refund?",
    a: "If you cancel before a box ships, you aren't charged for it. Shipped boxes can't be returned because most items are food, but damaged or missing items are replaced or refunded. See our terms of sale for details." },
  { topic: "Food & allergies", q: "What if I have a food allergy?",
    a: "Tell us when you sign up. Every product lists its ingredients, and Signature and Reserve boxes can swap out common allergens like nuts, dairy and gluten." },
  { topic: "Food & allergies", q: "Is everything in the box food?",
    a: "No. A typical box is about half food and half things to keep: candles, prints, ceramics, textiles and paper goods." },
  { topic: "Skip & cancel", q: "Can I skip a month or pause my plan?",
    a: "Yes. Skip any month up to the 15th of the month before it ships (December 28 for the launch box), pause for as long as you like, or cancel with one click." },
  { topic: "Skip & cancel", q: "What happens to my founder price if I pause?",
    a: "You keep it. Founder pricing stays with your account through pauses and skips. It only ends if you cancel completely." },
  { topic: "Gifts", q: "Can I send a Marlowby box as a gift?",
    a: "Absolutely. Gift plans of 3, 6 or 12 months are paid once and never renew on their own. We include a handwritten card and leave prices off the packing slip." },
  { topic: "Gifts", q: "Can I choose which city my gift starts with?",
    a: "Yes. Pick any month on the 2027 route as the first box. The gift continues along the route from there." },
  { topic: "Makers", q: "Do you really pay makers up front?",
    a: "Yes. Fair, fast payment is the heart of what we do. Makers are paid when we place the order, not 60 days after you open the box." },
  { topic: "Makers", q: "How can my business be in a box?",
    a: "Nominate a maker on our Makers page. We read every nomination, and our scouts visit each city about six months before its box ships." }
];

const STEPS = [
  { title: "Pick a plan that fits",
    text: "Choose Petite, Signature or Reserve, then decide whether to pay monthly or save with a 3- or 12-month plan. You can change it anytime." },
  { title: "We choose the city",
    text: "Our scouts pick a new US city every month and spend weeks with its independent makers. We buy their goods at fair prices, paid up front." },
  { title: "Your box ships",
    text: "On the first Monday of the month your box leaves our packing studio in plastic-free packaging, with tracking sent straight to your inbox." },
  { title: "Explore and share",
    text: "Open your box, read the maker stories in the field guide, try the city's cultural experience, and share your haul with #MarlowbyMonth." }
];

/* Site search index: pages and sections that are not cities, makers or FAQs. */
const PAGES = [
  { t: "Order your first box", d: "Nothing is charged until your first box ships on January 4, 2027.", u: "#order", k: "subscribe subscription sign up signup join order buy start checkout" },
  { t: "Home", d: "Explore a new city, one box at a time.", u: "index.html", k: "start welcome" },
  { t: "How it works", d: "From the maker's workshop to your doorstep, in four steps.", u: "how-it-works.html", k: "process steps delivery subscription" },
  { t: "What's in every box", d: "Local goods, a field guide, a map and a cultural experience.", u: "how-it-works.html#inside", k: "contents items products inside" },
  { t: "A month with Marlowby", d: "First look on the 10th, skip by the 15th, ships the first Monday.", u: "how-it-works.html#calendar", k: "calendar schedule dates deadline skip" },
  { t: "Plans & pricing", d: "Petite $29, Signature $44, Reserve $69 per box.", u: "plans.html", k: "price prices pricing cost costs plan subscription subscribe monthly annual billing" },
  { t: "Compare plans", d: "Every plan side by side.", u: "plans.html#compare", k: "comparison price cost features" },
  { t: "Find your box quiz", d: "Three questions to pick the right plan.", u: "plans.html#quiz", k: "quiz recommend which plan" },
  { t: "Gift plans", d: "3, 6 or 12 months, paid once, never renews.", u: "plans.html#gifts", k: "gift present birthday holiday" },
  { t: "The 2027 route", d: "Twelve cities, Austin to Seattle.", u: "route.html", k: "cities route schedule destinations" },
  { t: "Route map", d: "The year on a map of the United States.", u: "route.html#map", k: "map" },
  { t: "Makers directory", d: "All 48 independent businesses on the route.", u: "makers.html", k: "makers businesses shops brands local small business" },
  { t: "Nominate a maker", d: "Tell us about a local business we should visit.", u: "makers.html#nominate", k: "nominate apply partner sell wholesale" },
  { t: "About Marlowby", d: "Our mission, values and where your money goes.", u: "about.html", k: "mission values story company team founders" },
  { t: "Where your money goes", d: "How the price of a box is split.", u: "about.html#money", k: "money nonprofit charity donation give back" },
  { t: "FAQ", d: "Answers about billing, shipping, allergies and gifts.", u: "faq.html", k: "help questions support" },
  { t: "Contact us", d: "Send the Marlowby team a question.", u: "faq.html#contact", k: "contact email support help phone" },
  { t: "Credits & works cited", d: "Sources, photo credits, team roles and AI usage.", u: "credits.html", k: "credits sources citations team ai" }
];

/* Hand-traced outline of the contiguous United States, as [longitude, latitude] points.
   It is simplified on purpose, like a map sketched in a travel journal. */
const USA = [
  [-124.7,48.4],[-123.1,48.9],[-95.2,49.0],[-95.2,49.4],[-94.8,48.8],[-93.0,48.6],[-91.4,48.1],[-89.6,48.0],
  [-88.4,48.3],[-86.5,47.0],[-84.8,46.6],[-84.1,46.3],[-83.5,45.9],[-83.4,45.3],[-82.5,44.4],[-82.4,43.0],
  [-82.9,42.3],[-83.4,41.7],[-81.7,41.5],[-79.8,42.2],[-79.0,42.8],[-79.2,43.4],[-76.8,43.6],[-76.2,44.2],
  [-74.8,45.0],[-71.5,45.0],[-71.0,45.3],[-70.3,45.9],[-70.0,46.7],[-69.2,47.4],[-68.2,47.3],[-67.8,47.0],
  [-67.8,45.7],[-67.0,44.8],[-68.8,44.3],[-70.2,43.7],[-70.7,42.9],[-70.6,42.2],[-70.0,41.8],[-70.5,41.5],
  [-71.9,41.3],[-73.7,40.9],[-74.0,40.5],[-74.1,39.8],[-74.9,38.9],[-75.1,38.4],[-75.6,37.6],[-76.0,37.0],
  [-75.6,36.0],[-75.5,35.3],[-76.5,34.7],[-77.9,33.9],[-78.8,33.6],[-79.9,32.7],[-80.9,32.0],[-81.4,30.7],
  [-81.2,29.6],[-80.6,28.4],[-80.0,26.6],[-80.2,25.6],[-80.6,25.2],[-81.2,25.3],[-81.8,26.1],[-82.7,27.5],
  [-82.8,28.9],[-83.7,29.9],[-84.4,30.0],[-85.4,29.7],[-86.4,30.4],[-87.6,30.3],[-88.8,30.4],[-89.6,30.2],
  [-89.4,29.3],[-90.2,29.1],[-91.3,29.3],[-92.3,29.6],[-93.8,29.7],[-94.7,29.4],[-95.6,28.7],[-96.6,28.1],
  [-97.3,27.4],[-97.4,26.1],[-97.2,25.9],[-98.2,26.1],[-99.1,26.5],[-99.9,27.6],[-100.6,28.8],[-101.4,29.8],
  [-102.4,29.8],[-103.1,29.0],[-104.0,29.4],[-104.7,30.2],[-105.6,31.1],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],
  [-111.1,31.3],[-114.8,32.5],[-114.7,32.7],[-117.1,32.5],[-117.3,33.1],[-118.4,33.8],[-119.3,34.3],[-120.6,34.5],
  [-120.9,35.2],[-121.9,36.4],[-121.9,36.9],[-122.5,37.5],[-122.5,37.8],[-123.0,38.0],[-123.7,38.9],[-123.8,39.8],
  [-124.4,40.4],[-124.2,41.8],[-124.5,42.8],[-124.0,44.6],[-123.9,46.2],[-124.1,47.0],[-124.7,48.4]
];
/* Great Lakes cut out of the land so the outline reads as the US. */
const LAKES = [
  [[-87.5,41.7],[-86.5,42.2],[-86.2,43.6],[-86.5,44.5],[-85.6,45.2],[-85.0,45.8],[-86.6,45.9],[-87.6,45.0],[-87.9,44.0],[-87.8,42.6]],
  [[-92.1,46.7],[-90.4,46.6],[-88.4,47.3],[-87.5,46.8],[-85.0,46.7],[-84.8,46.6],[-86.5,47.0],[-88.4,48.3],[-89.6,48.0],[-91.4,47.4]]
];
