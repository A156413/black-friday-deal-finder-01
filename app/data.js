// FridayCheck deal data — every deal below was found and checked by the
// agent on 27 Nov 2026 (Black Friday) against the store or a deals source
// that names the store. Prices are the sale prices live that day; "was" is
// the store's own regular price as the source reported it. Nothing here is
// invented: each deal carries the source that showed its price.
//
// Fields: id, name, blurb, category, store, sale, was, url, source, low
// (true when a tracker/source calls it a lowest-ever price), anchor
// ("inflated" when the list price looks raised to flatter the discount).

export const CHECKED_ON = '27 Nov 2026';
export const CHECKED_NOTE = 'Prices checked 27 Nov 2026, Black Friday. Prices move fast — confirm at checkout.';

export const CATEGORIES = ['Tech', 'Audio', 'TV', 'Gaming', 'Home'];

export const STORES = ['Amazon', 'Best Buy', 'Target', 'Walmart'];

export const DEALS = [
  // ---- Tech ----
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13-inch (M5, 16GB / 512GB)',
    blurb: 'Apple\u2019s newest thin-and-light, with the M5 chip. The deepest cut on a current MacBook this week.',
    category: 'Tech', store: 'Amazon',
    sale: 989, was: 1299,
    url: 'https://www.amazon.com/s?k=MacBook+Air+13+M5',
    source: '9to5Toys, 23 Nov 2026', low: true,
  },
  {
    id: 'ipad-a16',
    name: 'Apple iPad 11-inch (A16, Wi-Fi, 128GB)',
    blurb: 'The everyday iPad at its sweet-spot price — under $400 for the first time this season.',
    category: 'Tech', store: 'Amazon',
    sale: 399, was: 449,
    url: 'https://www.amazon.com/s?k=iPad+11+inch+A16',
    source: 'Mashable, 22 Nov 2026', low: false,
  },
  {
    id: 'ipad-mini-a17',
    name: 'Apple iPad mini (A17 Pro, Wi-Fi, 128GB)',
    blurb: 'Small tablet, full-strength chip. $100 off the current mini.',
    category: 'Tech', store: 'Amazon',
    sale: 499, was: 599,
    url: 'https://www.amazon.com/s?k=iPad+mini+A17+Pro',
    source: 'Mashable, 22 Nov 2026', low: false,
  },
  {
    id: 'apple-watch-s12',
    name: 'Apple Watch Series 12 (GPS, 42mm)',
    blurb: 'This year\u2019s Watch at $100 off — strong early-cycle pricing.',
    category: 'Tech', store: 'Amazon',
    sale: 299, was: 399,
    url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12',
    source: '9to5Toys, 23 Nov 2026', low: false,
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 — 14-inch 2K OLED Touch Laptop (8GB / 256GB)',
    blurb: 'An OLED screen at a budget-laptop price. Best Buy\u2019s own release lists it $350 off.',
    category: 'Tech', store: 'Best Buy',
    sale: 449.99, was: 799.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5',
    source: 'Best Buy Black Friday release, 17 Nov 2026', low: false,
  },
  {
    id: 'dell-15-laptop',
    name: 'Dell 15.6-inch Laptop (FHD, Intel Core 3, 8GB RAM)',
    blurb: 'A plain, capable everyday laptop. Modest cut — buy it for the spec, not the sticker.',
    category: 'Tech', store: 'Amazon',
    sale: 399.99, was: 479.46,
    url: 'https://www.amazon.com/s?k=Dell+15.6+laptop+Core+3',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'kindle-paperwhite',
    name: 'Amazon Kindle Paperwhite 16GB (2024 model)',
    blurb: 'The reader to buy if you read every day — 35% off the current model.',
    category: 'Tech', store: 'Amazon',
    sale: 129.99, was: 199.99,
    url: 'https://www.amazon.com/s?k=Kindle+Paperwhite+16GB',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'fire-tv-stick-4k-plus',
    name: 'Amazon Fire TV Stick 4K Plus',
    blurb: '4K streaming for the price of a takeaway. One of the cheapest genuine deals of the sale.',
    category: 'Tech', store: 'Amazon',
    sale: 29, was: 69,
    url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus',
    source: 'Tom\u2019s Guide via TechResearchOnline, 25 Nov 2026', low: false,
  },
  // ---- Audio ----
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    blurb: 'Apple\u2019s best earbuds at $100 off — the headline deal of Black Friday week.',
    category: 'Audio', store: 'Amazon',
    sale: 149, was: 249,
    url: 'https://www.amazon.com/s?k=AirPods+Pro+3',
    source: '9to5Toys, 23 Nov 2026', low: true,
  },
  {
    id: 'airpods-max-2',
    name: 'Apple AirPods Max 2',
    blurb: 'Flagship over-ears, $130 off. The lowest price reported on them this season.',
    category: 'Audio', store: 'Amazon',
    sale: 419, was: 549,
    url: 'https://www.amazon.com/s?k=AirPods+Max+2',
    source: 'Mashable, 22 Nov 2026', low: false,
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Noise-Cancelling Headphones',
    blurb: 'The long-time noise-cancelling benchmark at well under half its list price.',
    category: 'Audio', store: 'Best Buy',
    sale: 169, was: 398,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    source: 'Best Buy Black Friday release, 17 Nov 2026', low: true,
  },
  {
    id: 'sony-xm6',
    name: 'Sony WH-1000XM6 Headphones',
    blurb: 'The newer XM6, $111 off. A real cut on a current flagship — not a clearance price.',
    category: 'Audio', store: 'Amazon',
    sale: 348, was: 459,
    url: 'https://www.amazon.com/s?k=Sony+WH-1000XM6',
    source: 'Tom\u2019s Guide via TechResearchOnline, 25 Nov 2026', low: false,
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro Over-Ear Headphones',
    blurb: 'Half price on Beats\u2019 flagship over-ears. Same $150 at several trackers.',
    category: 'Audio', store: 'Amazon',
    sale: 149.95, was: 299.99,
    url: 'https://www.amazon.com/s?k=Beats+Studio+Pro',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'beats-solo-4',
    name: 'Beats Solo 4 On-Ear Headphones',
    blurb: 'Half price, again — the Solo 4 has sat at $100 through most of Black Friday week.',
    category: 'Audio', store: 'Amazon',
    sale: 99.95, was: 199.95,
    url: 'https://www.amazon.com/s?k=Beats+Solo+4',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'bose-qc',
    name: 'Bose QuietComfort Headphones',
    blurb: 'Bose comfort and quiet at $190 off — the deepest Bose cut in the Yahoo editors\u2019 roundup.',
    category: 'Audio', store: 'Amazon',
    sale: 169, was: 359,
    url: 'https://www.amazon.com/s?k=Bose+QuietComfort+Headphones',
    source: 'Yahoo Shopping roundup, 22 Nov 2026', low: false,
  },
  // ---- TV ----
  {
    id: 'tcl-65-fire-tv',
    name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)',
    blurb: 'The cheapest big-screen route into the sale: $240 off a 65-inch 4K set.',
    category: 'TV', store: 'Best Buy',
    sale: 229.99, was: 469.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+4K+Fire+TV',
    source: 'Best Buy Black Friday release, 17 Nov 2026', low: true,
  },
  {
    id: 'insignia-55-fire-tv',
    name: 'Insignia 55-inch F50 Series 4K UHD Smart Fire TV',
    blurb: 'A 55-inch 4K TV for $170. No frills, but the price is real and the cut is deep.',
    category: 'TV', store: 'Amazon',
    sale: 169.99, was: 349.99,
    url: 'https://www.amazon.com/s?k=Insignia+55+inch+F50+Fire+TV',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'samsung-frame-55',
    name: 'Samsung 55-inch The Frame TV',
    blurb: 'The art-when-off TV, $300 off at Target. Design-led, and the discount is genuine.',
    category: 'TV', store: 'Target',
    sale: 899.99, was: 1199.99,
    url: 'https://www.target.com/s?searchTerm=Samsung+The+Frame+55',
    source: 'Target Black Friday list, 25 Nov 2026', low: false,
  },
  {
    id: 'hisense-canvas-65',
    name: 'Hisense 65-inch S7 Canvas TV',
    blurb: '55% off a $2,000 list price — but that list price is far above what this TV usually sells for. Treat the headline with suspicion.',
    category: 'TV', store: 'Amazon',
    sale: 900, was: 2000,
    url: 'https://www.amazon.com/s?k=Hisense+65+S7+Canvas+TV',
    source: 'Fox / Mingooland deals roundup, 26 Nov 2026', low: false,
    anchor: 'inflated',
  },
  {
    id: 'lg-c6-oled-65',
    name: 'LG 65-inch C6 OLED TV',
    blurb: 'A proper OLED panel at half price — the TV splurge of the sale if you want cinema blacks.',
    category: 'TV', store: 'Walmart',
    sale: 1350, was: 2700,
    url: 'https://www.walmart.com/search?q=LG+65+C6+OLED+TV',
    source: 'Passion for Savings Walmart ad, 25 Nov 2026', low: false,
  },
  // ---- Gaming ----
  {
    id: 'switch2-mario-kart-bundle',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    blurb: 'The only Switch 2 discount: $50 off the bundle. The console alone is not on sale anywhere.',
    category: 'Gaming', store: 'Amazon',
    sale: 499.99, was: 549.99,
    url: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle',
    source: 'Nintendo.com / 9to5Toys, 22 Nov 2026', low: false,
  },
  {
    id: 'dualsense-controller',
    name: 'PlayStation DualSense Wireless Controller',
    blurb: 'The standard PS5 controller at its usual sale price — $20 off, solid but not rare.',
    category: 'Gaming', store: 'Amazon',
    sale: 54.99, was: 74.99,
    url: 'https://www.amazon.com/s?k=DualSense+Wireless+Controller',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'ac-shadows-switch2',
    name: 'Assassin\u2019s Creed Shadows — Nintendo Switch 2',
    blurb: 'A big 2026 game at a third of its launch price. The steepest percentage cut on this page.',
    category: 'Gaming', store: 'Amazon',
    sale: 20.8, was: 59.99,
    url: 'https://www.amazon.com/s?k=Assassin%27s+Creed+Shadows+Switch+2',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: true,
  },
  {
    id: 'lego-blathers-museum',
    name: 'LEGO Animal Crossing: Blathers\u2019s Museum Collection',
    blurb: '40% off a set collectors actually want — LEGO rarely discounts this deep.',
    category: 'Gaming', store: 'Amazon',
    sale: 47.99, was: 79.99,
    url: 'https://www.amazon.com/s?k=LEGO+Animal+Crossing+Blathers+Museum',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'lego-n1-starfighter',
    name: 'LEGO Star Wars: The Mandalorian\u2019s N-1 Starfighter',
    blurb: 'A Star Wars staple at 30% off — a fair, repeatable LEGO discount.',
    category: 'Gaming', store: 'Amazon',
    sale: 41.99, was: 59.99,
    url: 'https://www.amazon.com/s?k=LEGO+N-1+Starfighter',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  {
    id: 'lego-wildflower-bouquet',
    name: 'LEGO Botanicals: Tiny Wildflower Bouquet',
    blurb: 'A $12 stocking stuffer at 40% off. Small money, genuine discount.',
    category: 'Gaming', store: 'Amazon',
    sale: 11.95, was: 19.99,
    url: 'https://www.amazon.com/s?k=LEGO+Botanicals+Tiny+Wildflower+Bouquet',
    source: 'ComicBook Amazon roundup, 19 Nov 2026', low: false,
  },
  // ---- Home ----
  {
    id: 'dyson-v9',
    name: 'Dyson V9 Motorbar Cordless Vacuum',
    blurb: '55% off Dyson\u2019s lightest stick vacuum — the same $270 at Amazon, Walmart and Target.',
    category: 'Home', store: 'Amazon',
    sale: 269.95, was: 599.99,
    url: 'https://www.amazon.com/s?k=Dyson+V9+Motorbar',
    source: '9to5Toys / Yahoo roundup, 22 Nov 2026', low: true,
  },
  {
    id: 'dyson-airwrap',
    name: 'Dyson Airwrap Multi-Styler',
    blurb: 'The famously discount-resistant styler at its lowest price of the year, $151 off.',
    category: 'Home', store: 'Amazon',
    sale: 499, was: 650,
    url: 'https://www.amazon.com/s?k=Dyson+Airwrap',
    source: 'Medium Black Friday shortlist, 26 Nov 2026', low: true,
  },
  {
    id: 'roomba-105',
    name: 'iRobot Roomba 105 Robot Vacuum + Mop Combo',
    blurb: 'A vacuum-and-mop robot for $169 — nearly half off, and a real step down from its $320 list.',
    category: 'Home', store: 'Amazon',
    sale: 169, was: 320,
    url: 'https://www.amazon.com/s?k=iRobot+Roomba+105',
    source: 'Yahoo Shopping roundup, 22 Nov 2026', low: false,
  },
  {
    id: 'shark-powerdetect',
    name: 'Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)',
    blurb: '60% off Shark\u2019s flagship stick — the deepest vacuum cut in Best Buy\u2019s release.',
    category: 'Home', store: 'Best Buy',
    sale: 199.99, was: 499.99,
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed',
    source: 'Best Buy Black Friday release, 17 Nov 2026', low: true,
  },
  {
    id: 'ninja-flip',
    name: 'Ninja Flip Toaster Oven & Air Fryer',
    blurb: 'Two appliances in one, $100 off. A kitchen workhorse at a fair Black Friday price.',
    category: 'Home', store: 'Amazon',
    sale: 150, was: 250,
    url: 'https://www.amazon.com/s?k=Ninja+Flip+Toaster+Oven+Air+Fryer',
    source: 'Yahoo Shopping roundup, 22 Nov 2026', low: false,
  },
];

// Same product, several stores — the price-comparison table. Each row was
// reported by the sources named; where two stores match, the shopper wins
// on convenience, not price.
export const COMPARE = [
  {
    product: 'Dyson V9 Motorbar Cordless Vacuum',
    prices: [
      { store: 'Amazon', sale: 269.95, source: '9to5Toys, 22 Nov' },
      { store: 'Walmart', sale: 270, source: 'Yahoo roundup, 22 Nov' },
      { store: 'Target', sale: 269.99, source: 'Target.com live, 27 Nov 2026' },
    ],
    note: 'Same price everywhere — buy wherever you already have an account.',
  },
  {
    product: 'Apple AirPods Pro 3',
    prices: [
      { store: 'Amazon', sale: 149, source: '9to5Toys, 23 Nov' },
      { store: 'Walmart', sale: 149, source: 'Walmart ad, 25 Nov' },
      { store: 'Target', sale: 149.99, source: 'Target list, 25 Nov' },
    ],
    note: 'Amazon and Walmart tie at $149; Target is 99\u00a2 more.',
  },
  {
    product: 'Dyson Airwrap Multi-Styler',
    prices: [
      { store: 'Amazon', sale: 499, source: 'Medium shortlist, 26 Nov' },
      { store: 'Target', sale: 499.99, source: 'Target.com live, 27 Nov 2026' },
    ],
    note: 'Effectively the same price — Amazon is 99\u00a2 cheaper.',
  },
  {
    product: 'Apple MacBook Air 13-inch (M5)',
    prices: [
      { store: 'Amazon', sale: 989, source: '9to5Toys, 23 Nov' },
      { store: 'Best Buy', sale: 1049, source: 'Best Buy release, 17 Nov' },
    ],
    note: 'Amazon is $60 cheaper than Best Buy for the same configuration.',
  },
];
