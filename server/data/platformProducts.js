/**
 * platformProducts.js
 * Central mock product catalogue used by all platform services.
 *
 * Each entry defines the canonical product. Platform services clone entries,
 * override platform/price/rating/delivery_time/product_url, and return them.
 *
 * ADD NEW PRODUCTS HERE — all 15 platform services pick them up automatically.
 */

const PRODUCTS = [
  // ── Grocery & FMCG ────────────────────────────────────────────────────────
  { id: 'amul-butter-500g',        name: 'Amul Butter 500g',                  brand: 'Amul',        image: 'https://placehold.co/80x80/fff7ed/c2410c?text=Butter',    category: 'grocery'    },
  { id: 'tata-salt-1kg',           name: 'Tata Salt 1kg',                     brand: 'Tata',        image: 'https://placehold.co/80x80/eff6ff/1d4ed8?text=Salt',       category: 'grocery'    },
  { id: 'aashirvaad-atta-5kg',     name: 'Aashirvaad Atta 5kg',              brand: 'Aashirvaad',  image: 'https://placehold.co/80x80/fef9c3/854d0e?text=Atta',       category: 'grocery'    },
  { id: 'tropicana-oj-1l',         name: 'Tropicana Orange Juice 1L',         brand: 'Tropicana',   image: 'https://placehold.co/80x80/fff7ed/ea580c?text=Juice',      category: 'grocery'    },
  { id: 'maggi-noodles-70g',       name: 'Maggi Noodles 70g',                 brand: 'Nestle',      image: 'https://placehold.co/80x80/fef2f2/b91c1c?text=Maggi',      category: 'grocery'    },
  { id: 'nestle-milk-1l',          name: 'Nestle Milk 1L',                    brand: 'Nestle',      image: 'https://placehold.co/80x80/f0fdf4/15803d?text=Milk',       category: 'grocery'    },
  { id: 'dove-soap-75g',           name: 'Dove Soap 75g',                     brand: 'Dove',        image: 'https://placehold.co/80x80/f0f9ff/0369a1?text=Dove',       category: 'personal'   },
  { id: 'red-bull-250ml',          name: 'Red Bull 250ml',                    brand: 'Red Bull',    image: 'https://placehold.co/80x80/fef2f2/991b1b?text=RedBull',    category: 'grocery'    },
  { id: 'surf-excel-1kg',          name: 'Surf Excel Detergent 1kg',          brand: 'Surf Excel',  image: 'https://placehold.co/80x80/eff6ff/1e40af?text=SurfXL',     category: 'personal'   },
  { id: 'colgate-maxfresh-150g',   name: 'Colgate MaxFresh 150g',             brand: 'Colgate',     image: 'https://placehold.co/80x80/ecfdf5/065f46?text=Colgate',    category: 'personal'   },
  { id: 'britannia-goodday-200g',  name: 'Britannia Good Day Cookies 200g',   brand: 'Britannia',   image: 'https://placehold.co/80x80/fffbeb/92400e?text=GoodDay',    category: 'grocery'    },
  { id: 'fortune-rice-5kg',        name: 'Fortune Basmati Rice 5kg',          brand: 'Fortune',     image: 'https://placehold.co/80x80/f7fee7/3f6212?text=Rice',       category: 'grocery'    },
  { id: 'lays-chips-26g',          name: "Lay's Classic Salted Chips 26g",    brand: "Lay's",       image: 'https://placehold.co/80x80/fefce8/713f12?text=Lays',       category: 'grocery'    },
  { id: 'amul-milk-1l',            name: 'Amul Fresh Milk 1L',                brand: 'Amul',        image: 'https://placehold.co/80x80/f0fdf4/166534?text=AmulMilk',   category: 'grocery'    },
  { id: 'tata-tea-500g',           name: 'Tata Tea Premium 500g',             brand: 'Tata Tea',    image: 'https://placehold.co/80x80/fdf4ff/7e22ce?text=TataTea',    category: 'grocery'    },
  { id: 'nescafe-100g',            name: 'Nescafe Classic Coffee 100g',       brand: 'Nescafe',     image: 'https://placehold.co/80x80/431407/fdba74?text=Nescafe',    category: 'grocery'    },
  // ── Electronics ────────────────────────────────────────────────────────────
  { id: 'iphone-15-128gb',         name: 'Apple iPhone 15 128GB',             brand: 'Apple',       image: 'https://placehold.co/80x80/1c1c1e/ffffff?text=iPhone15',   category: 'electronics'},
  { id: 'samsung-s24-256gb',       name: 'Samsung Galaxy S24 256GB',          brand: 'Samsung',     image: 'https://placehold.co/80x80/1a1a2e/c7d2fe?text=S24',        category: 'electronics'},
  { id: 'sony-wh1000xm5',          name: 'Sony WH-1000XM5 Headphones',        brand: 'Sony',        image: 'https://placehold.co/80x80/0f172a/94a3b8?text=SonyWH',     category: 'electronics'},
  { id: 'boat-rockerz-255',        name: 'boAt Rockerz 255 Pro Earphones',    brand: 'boAt',        image: 'https://placehold.co/80x80/030712/6ee7b7?text=boAt',       category: 'electronics'},
  { id: 'mi-powerbank-20000',      name: 'Mi Power Bank 20000mAh',            brand: 'Xiaomi',      image: 'https://placehold.co/80x80/fff1f2/e11d48?text=MiPB',       category: 'electronics'},
  { id: 'realme-narzo-50',         name: 'Realme Narzo 50 128GB',             brand: 'Realme',      image: 'https://placehold.co/80x80/14532d/86efac?text=Narzo50',    category: 'electronics'},
  // ── Fashion ────────────────────────────────────────────────────────────────
  { id: 'levis-511-slim',          name: "Levi's 511 Slim Fit Jeans",         brand: "Levi's",      image: 'https://placehold.co/80x80/1e3a5f/93c5fd?text=Levis511',  category: 'fashion'    },
  { id: 'nike-airmax-270',         name: 'Nike Air Max 270',                  brand: 'Nike',        image: 'https://placehold.co/80x80/0f172a/facc15?text=AirMax',     category: 'fashion'    },
  { id: 'hm-tshirt',              name: 'H&M Regular Fit Crew-Neck T-shirt', brand: 'H&M',         image: 'https://placehold.co/80x80/fafafa/374151?text=H%26M',      category: 'fashion'    },
  { id: 'puma-sneakers',           name: 'Puma Smash v2 Sneakers',            brand: 'Puma',        image: 'https://placehold.co/80x80/1c1917/d4d4d4?text=Puma',       category: 'fashion'    },
  // ── Baby & Kids ────────────────────────────────────────────────────────────
  { id: 'pampers-diapers-m32',     name: 'Pampers Baby-Dry Diapers M 32pcs',  brand: 'Pampers',     image: 'https://placehold.co/80x80/fdf2f8/db2777?text=Pampers',    category: 'baby'       },
  { id: 'johnsons-baby-oil-200ml', name: "Johnson's Baby Oil 200ml",          brand: "Johnson's",   image: 'https://placehold.co/80x80/fffbeb/d97706?text=BabyOil',    category: 'baby'       },
];

/**
 * Platform-specific overrides.
 * Keys match platform names used in compare.js PLATFORM_FETCHERS.
 *
 * Format per platform:
 *   { productId: { price, rating, delivery_time, product_url, available } }
 *
 * If a product has no entry for a platform, it won't appear on that platform.
 */
const PLATFORM_OVERRIDES = {
  Amazon: {
    'amul-butter-500g':        { price: 274,   rating: 4.5, delivery_time: '1-2 days',  product_url: 'https://www.amazon.in/s?k=amul+butter+500g' },
    'tata-salt-1kg':           { price: 26,    rating: 4.3, delivery_time: '1-2 days',  product_url: 'https://www.amazon.in/s?k=tata+salt+1kg' },
    'aashirvaad-atta-5kg':     { price: 277,   rating: 4.4, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=aashirvaad+atta+5kg' },
    'tropicana-oj-1l':         { price: 117,   rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=tropicana+orange+juice' },
    'maggi-noodles-70g':       { price: 13,    rating: 4.6, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=maggi+noodles' },
    'nestle-milk-1l':          { price: 61,    rating: 4.1, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=nestle+milk+1l' },
    'dove-soap-75g':           { price: 44,    rating: 4.5, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=dove+soap+75g' },
    'red-bull-250ml':          { price: 115,   rating: 4.4, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=red+bull+250ml' },
    'surf-excel-1kg':          { price: 212,   rating: 4.3, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=surf+excel+1kg' },
    'colgate-maxfresh-150g':   { price: 89,    rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=colgate+maxfresh+150g' },
    'britannia-goodday-200g':  { price: 37,    rating: 4.4, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=britannia+good+day+cookies' },
    'fortune-rice-5kg':        { price: 370,   rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=fortune+basmati+rice+5kg' },
    'lays-chips-26g':          { price: 19,    rating: 4.0, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=lays+chips' },
    'amul-milk-1l':            { price: 58,    rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=amul+milk' },
    'tata-tea-500g':           { price: 245,   rating: 4.3, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=tata+tea+premium+500g' },
    'nescafe-100g':            { price: 310,   rating: 4.5, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=nescafe+classic+100g' },
    'iphone-15-128gb':         { price: 69999, rating: 4.7, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 74999, rating: 4.5, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=samsung+galaxy+s24' },
    'sony-wh1000xm5':          { price: 24990, rating: 4.8, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=sony+wh1000xm5' },
    'boat-rockerz-255':        { price: 1299,  rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=boat+rockerz+255' },
    'mi-powerbank-20000':      { price: 1499,  rating: 4.4, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=mi+power+bank+20000' },
    'realme-narzo-50':         { price: 12999, rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=realme+narzo+50' },
    'levis-511-slim':          { price: 2799,  rating: 4.3, delivery_time: '3 days',    product_url: 'https://www.amazon.in/s?k=levis+511+slim+jeans' },
    'nike-airmax-270':         { price: 9995,  rating: 4.4, delivery_time: '3 days',    product_url: 'https://www.amazon.in/s?k=nike+air+max+270' },
    'pampers-diapers-m32':     { price: 699,   rating: 4.6, delivery_time: '1 day',     product_url: 'https://www.amazon.in/s?k=pampers+baby+dry+diapers+medium' },
    'johnsons-baby-oil-200ml': { price: 159,   rating: 4.5, delivery_time: '2 days',    product_url: 'https://www.amazon.in/s?k=johnsons+baby+oil+200ml' },
  },

  Flipkart: {
    'amul-butter-500g':        { price: 268,   rating: 4.4, delivery_time: '2-3 days',  product_url: 'https://www.flipkart.com/search?q=amul+butter+500g' },
    'tata-salt-1kg':           { price: 24,    rating: 4.2, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=tata+salt+1kg' },
    'aashirvaad-atta-5kg':     { price: 269,   rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=aashirvaad+atta+5kg' },
    'tropicana-oj-1l':         { price: 112,   rating: 4.1, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=tropicana+orange+juice' },
    'maggi-noodles-70g':       { price: 14,    rating: 4.5, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=maggi+noodles' },
    'nestle-milk-1l':          { price: 59,    rating: 4.0, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=nestle+milk+1l' },
    'dove-soap-75g':           { price: 41,    rating: 4.4, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=dove+soap+75g' },
    'red-bull-250ml':          { price: 112,   rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=red+bull+250ml' },
    'surf-excel-1kg':          { price: 208,   rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=surf+excel+1kg' },
    'colgate-maxfresh-150g':   { price: 86,    rating: 4.1, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=colgate+maxfresh' },
    'britannia-goodday-200g':  { price: 35,    rating: 4.3, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=britannia+good+day' },
    'fortune-rice-5kg':        { price: 362,   rating: 4.2, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=fortune+basmati+rice+5kg' },
    'lays-chips-26g':          { price: 20,    rating: 4.0, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=lays+chips' },
    'amul-milk-1l':            { price: 55,    rating: 4.1, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=amul+milk' },
    'tata-tea-500g':           { price: 238,   rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=tata+tea+premium+500g' },
    'nescafe-100g':            { price: 299,   rating: 4.4, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=nescafe+classic+100g' },
    'iphone-15-128gb':         { price: 68999, rating: 4.6, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 72999, rating: 4.5, delivery_time: '1 day',     product_url: 'https://www.flipkart.com/search?q=samsung+galaxy+s24' },
    'sony-wh1000xm5':          { price: 23990, rating: 4.7, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=sony+wh1000xm5' },
    'boat-rockerz-255':        { price: 1199,  rating: 4.4, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=boat+rockerz+255' },
    'mi-powerbank-20000':      { price: 1449,  rating: 4.5, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=mi+powerbank+20000' },
    'realme-narzo-50':         { price: 12499, rating: 4.3, delivery_time: '1 day',     product_url: 'https://www.flipkart.com/search?q=realme+narzo+50' },
    'levis-511-slim':          { price: 2599,  rating: 4.2, delivery_time: '4 days',    product_url: 'https://www.flipkart.com/search?q=levis+511+slim+jeans' },
    'nike-airmax-270':         { price: 9499,  rating: 4.3, delivery_time: '4 days',    product_url: 'https://www.flipkart.com/search?q=nike+air+max+270' },
    'pampers-diapers-m32':     { price: 679,   rating: 4.5, delivery_time: '2 days',    product_url: 'https://www.flipkart.com/search?q=pampers+diapers+medium' },
    'johnsons-baby-oil-200ml': { price: 149,   rating: 4.4, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=johnsons+baby+oil' },
    'hm-tshirt':               { price: 799,   rating: 4.1, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=hm+tshirt' },
    'puma-sneakers':           { price: 2799,  rating: 4.3, delivery_time: '3 days',    product_url: 'https://www.flipkart.com/search?q=puma+smash+v2' },
  },

  Blinkit: {
    'amul-butter-500g':        { price: 275,   rating: 4.6, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=amul+butter' },
    'tata-salt-1kg':           { price: 30,    rating: 4.4, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=tata+salt' },
    'aashirvaad-atta-5kg':     { price: 285,   rating: 4.5, delivery_time: '12 mins',   product_url: 'https://blinkit.com/search?q=aashirvaad+atta' },
    'tropicana-oj-1l':         { price: 118,   rating: 4.3, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=tropicana+orange+juice' },
    'maggi-noodles-70g':       { price: 14,    rating: 4.6, delivery_time: '8 mins',    product_url: 'https://blinkit.com/search?q=maggi+noodles' },
    'nestle-milk-1l':          { price: 62,    rating: 4.2, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=nestle+milk' },
    'amul-milk-1l':            { price: 60,    rating: 4.4, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=amul+milk' },
    'dove-soap-75g':           { price: 45,    rating: 4.5, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=dove+soap' },
    'red-bull-250ml':          { price: 120,   rating: 4.4, delivery_time: '12 mins',   product_url: 'https://blinkit.com/search?q=red+bull' },
    'surf-excel-1kg':          { price: 215,   rating: 4.4, delivery_time: '15 mins',   product_url: 'https://blinkit.com/search?q=surf+excel' },
    'colgate-maxfresh-150g':   { price: 92,    rating: 4.2, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=colgate+maxfresh' },
    'britannia-goodday-200g':  { price: 38,    rating: 4.4, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=britannia+good+day' },
    'fortune-rice-5kg':        { price: 375,   rating: 4.4, delivery_time: '15 mins',   product_url: 'https://blinkit.com/search?q=fortune+basmati+rice' },
    'lays-chips-26g':          { price: 20,    rating: 4.1, delivery_time: '10 mins',   product_url: 'https://blinkit.com/search?q=lays+chips' },
    'tata-tea-500g':           { price: 252,   rating: 4.2, delivery_time: '12 mins',   product_url: 'https://blinkit.com/search?q=tata+tea+premium' },
    'nescafe-100g':            { price: 318,   rating: 4.4, delivery_time: '12 mins',   product_url: 'https://blinkit.com/search?q=nescafe+classic' },
    'pampers-diapers-m32':     { price: 710,   rating: 4.5, delivery_time: '15 mins',   product_url: 'https://blinkit.com/search?q=pampers+diapers+medium' },
    'johnsons-baby-oil-200ml': { price: 162,   rating: 4.4, delivery_time: '12 mins',   product_url: 'https://blinkit.com/search?q=johnsons+baby+oil' },
  },

  BigBasket: {
    'amul-butter-500g':        { price: 280,   rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=amul+butter+500g' },
    'tata-salt-1kg':           { price: 28,    rating: 4.4, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=tata+salt+1kg' },
    'aashirvaad-atta-5kg':     { price: 280,   rating: 4.4, delivery_time: '4 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=aashirvaad+atta+5kg' },
    'tropicana-oj-1l':         { price: 120,   rating: 4.4, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=tropicana+orange+juice' },
    'maggi-noodles-70g':       { price: 14,    rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=maggi+noodles' },
    'nestle-milk-1l':          { price: 64,    rating: 4.3, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=nestle+milk' },
    'amul-milk-1l':            { price: 62,    rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=amul+milk' },
    'dove-soap-75g':           { price: 48,    rating: 4.5, delivery_time: '4 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=dove+soap' },
    'red-bull-250ml':          { price: 125,   rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=red+bull' },
    'surf-excel-1kg':          { price: 220,   rating: 4.4, delivery_time: '4 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=surf+excel' },
    'colgate-maxfresh-150g':   { price: 95,    rating: 4.3, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=colgate+maxfresh' },
    'britannia-goodday-200g':  { price: 40,    rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=britannia+good+day' },
    'fortune-rice-5kg':        { price: 380,   rating: 4.4, delivery_time: '4 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=fortune+basmati+rice' },
    'lays-chips-26g':          { price: 20,    rating: 4.1, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=lays+chips' },
    'tata-tea-500g':           { price: 242,   rating: 4.4, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=tata+tea+premium+500g' },
    'nescafe-100g':            { price: 305,   rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=nescafe+classic+100g' },
    'pampers-diapers-m32':     { price: 695,   rating: 4.6, delivery_time: '4 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=pampers+diapers' },
    'johnsons-baby-oil-200ml': { price: 155,   rating: 4.5, delivery_time: '2 hrs',     product_url: 'https://www.bigbasket.com/ps/?q=johnsons+baby+oil' },
  },

  Meesho: {
    'dove-soap-75g':           { price: 39,    rating: 4.1, delivery_time: '5-7 days',  product_url: 'https://meesho.com/search?q=dove+soap' },
    'colgate-maxfresh-150g':   { price: 82,    rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://meesho.com/search?q=colgate+toothpaste' },
    'surf-excel-1kg':          { price: 199,   rating: 4.1, delivery_time: '6-8 days',  product_url: 'https://meesho.com/search?q=surf+excel+1kg' },
    'levis-511-slim':          { price: 2199,  rating: 3.9, delivery_time: '7 days',    product_url: 'https://meesho.com/search?q=slim+fit+jeans' },
    'nike-airmax-270':         { price: 7999,  rating: 3.8, delivery_time: '7 days',    product_url: 'https://meesho.com/search?q=nike+air+max' },
    'britannia-goodday-200g':  { price: 34,    rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://meesho.com/search?q=britannia+good+day' },
    'hm-tshirt':               { price: 599,   rating: 4.0, delivery_time: '6 days',    product_url: 'https://meesho.com/search?q=crew+neck+tshirt' },
    'puma-sneakers':           { price: 2299,  rating: 3.9, delivery_time: '7 days',    product_url: 'https://meesho.com/search?q=puma+sneakers' },
    'pampers-diapers-m32':     { price: 649,   rating: 4.0, delivery_time: '6 days',    product_url: 'https://meesho.com/search?q=baby+diapers+medium' },
    'boat-rockerz-255':        { price: 999,   rating: 3.9, delivery_time: '5 days',    product_url: 'https://meesho.com/search?q=boat+earphones' },
  },

  Myntra: {
    'levis-511-slim':          { price: 2499,  rating: 4.4, delivery_time: '3-4 days',  product_url: 'https://www.myntra.com/jeans?rawQuery=levis+511+slim' },
    'nike-airmax-270':         { price: 9295,  rating: 4.5, delivery_time: '3 days',    product_url: 'https://www.myntra.com/shoes?rawQuery=nike+air+max+270' },
    'hm-tshirt':               { price: 699,   rating: 4.2, delivery_time: '3 days',    product_url: 'https://www.myntra.com/tshirts?rawQuery=hm+tshirt' },
    'puma-sneakers':           { price: 2699,  rating: 4.4, delivery_time: '3 days',    product_url: 'https://www.myntra.com/shoes?rawQuery=puma+smash+v2' },
    'dove-soap-75g':           { price: 42,    rating: 4.3, delivery_time: '4 days',    product_url: 'https://www.myntra.com/body-care?rawQuery=dove+soap' },
  },

  Snapdeal: {
    'amul-butter-500g':        { price: 285,   rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=amul+butter+500g' },
    'tata-salt-1kg':           { price: 27,    rating: 3.9, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=tata+salt+1kg' },
    'dove-soap-75g':           { price: 43,    rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=dove+soap+75g' },
    'surf-excel-1kg':          { price: 205,   rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=surf+excel+1kg' },
    'levis-511-slim':          { price: 2399,  rating: 4.0, delivery_time: '6 days',    product_url: 'https://www.snapdeal.com/search?keyword=levis+511+slim+jeans' },
    'boat-rockerz-255':        { price: 1099,  rating: 4.0, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=boat+rockerz+255' },
    'mi-powerbank-20000':      { price: 1399,  rating: 4.2, delivery_time: '5-7 days',  product_url: 'https://www.snapdeal.com/search?keyword=mi+powerbank+20000' },
    'maggi-noodles-70g':       { price: 15,    rating: 4.0, delivery_time: '5 days',    product_url: 'https://www.snapdeal.com/search?keyword=maggi+noodles' },
  },

  AJIO: {
    'levis-511-slim':          { price: 2349,  rating: 4.5, delivery_time: '4-5 days',  product_url: 'https://www.ajio.com/search/?text=levis+511+slim+jeans' },
    'nike-airmax-270':         { price: 8999,  rating: 4.6, delivery_time: '3-4 days',  product_url: 'https://www.ajio.com/search/?text=nike+air+max+270' },
    'hm-tshirt':               { price: 649,   rating: 4.3, delivery_time: '4 days',    product_url: 'https://www.ajio.com/search/?text=hm+crew+neck+tshirt' },
    'puma-sneakers':           { price: 2599,  rating: 4.5, delivery_time: '3 days',    product_url: 'https://www.ajio.com/search/?text=puma+smash+v2' },
  },

  IndiaMart: {
    'aashirvaad-atta-5kg':     { price: 260,   rating: 4.0, delivery_time: '3-5 days',  product_url: 'https://www.indiamart.com/search.mp?ss=aashirvaad+atta+5kg' },
    'fortune-rice-5kg':        { price: 355,   rating: 4.1, delivery_time: '3-5 days',  product_url: 'https://www.indiamart.com/search.mp?ss=fortune+basmati+rice+5kg' },
    'surf-excel-1kg':          { price: 195,   rating: 4.0, delivery_time: '4-6 days',  product_url: 'https://www.indiamart.com/search.mp?ss=surf+excel+detergent' },
    'tata-salt-1kg':           { price: 22,    rating: 4.0, delivery_time: '3-5 days',  product_url: 'https://www.indiamart.com/search.mp?ss=tata+salt+1kg' },
    'nescafe-100g':            { price: 290,   rating: 4.3, delivery_time: '4 days',    product_url: 'https://www.indiamart.com/search.mp?ss=nescafe+classic+100g' },
    'tata-tea-500g':           { price: 230,   rating: 4.1, delivery_time: '4 days',    product_url: 'https://www.indiamart.com/search.mp?ss=tata+tea+premium+500g' },
  },

  eBay: {
    'sony-wh1000xm5':          { price: 22500, rating: 4.6, delivery_time: '5-7 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=sony+wh-1000xm5' },
    'iphone-15-128gb':         { price: 66500, rating: 4.5, delivery_time: '5-7 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=apple+iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 71000, rating: 4.4, delivery_time: '5-7 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=samsung+galaxy+s24+256gb' },
    'mi-powerbank-20000':      { price: 1350,  rating: 4.3, delivery_time: '5-7 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=mi+power+bank+20000' },
    'boat-rockerz-255':        { price: 1150,  rating: 4.1, delivery_time: '6-8 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=boat+rockerz+255' },
    'levis-511-slim':          { price: 2250,  rating: 4.2, delivery_time: '6-8 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=levis+511+slim+jeans' },
    'nike-airmax-270':         { price: 8750,  rating: 4.3, delivery_time: '6-8 days',  product_url: 'https://www.ebay.in/sch/i.html?_nkw=nike+air+max+270' },
  },

  'TATA CLiQ': {
    'iphone-15-128gb':         { price: 68499, rating: 4.6, delivery_time: '2-3 days',  product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 72500, rating: 4.4, delivery_time: '2-3 days',  product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=samsung+galaxy+s24' },
    'sony-wh1000xm5':          { price: 24500, rating: 4.7, delivery_time: '2-3 days',  product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=sony+wh1000xm5' },
    'levis-511-slim':          { price: 2699,  rating: 4.3, delivery_time: '3-4 days',  product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=levis+511+slim' },
    'tata-tea-500g':           { price: 235,   rating: 4.4, delivery_time: '2-3 days',  product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=tata+tea+premium' },
    'nike-airmax-270':         { price: 9199,  rating: 4.4, delivery_time: '3 days',    product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=nike+air+max+270' },
    'puma-sneakers':           { price: 2649,  rating: 4.3, delivery_time: '3 days',    product_url: 'https://www.tatacliq.com/search/?searchCategory=all&text=puma+smash+v2' },
  },

  ShopClues: {
    'dove-soap-75g':           { price: 40,    rating: 3.8, delivery_time: '6-8 days',  product_url: 'https://www.shopclues.com/search?q=dove+soap+75g' },
    'surf-excel-1kg':          { price: 200,   rating: 3.9, delivery_time: '6-8 days',  product_url: 'https://www.shopclues.com/search?q=surf+excel+1kg' },
    'boat-rockerz-255':        { price: 1049,  rating: 3.8, delivery_time: '7-9 days',  product_url: 'https://www.shopclues.com/search?q=boat+rockerz+255' },
    'mi-powerbank-20000':      { price: 1299,  rating: 3.9, delivery_time: '6-8 days',  product_url: 'https://www.shopclues.com/search?q=mi+powerbank+20000' },
    'levis-511-slim':          { price: 2099,  rating: 3.7, delivery_time: '7 days',    product_url: 'https://www.shopclues.com/search?q=levis+511+jeans' },
    'colgate-maxfresh-150g':   { price: 80,    rating: 3.8, delivery_time: '6 days',    product_url: 'https://www.shopclues.com/search?q=colgate+maxfresh' },
  },

  FirstCry: {
    'pampers-diapers-m32':     { price: 689,   rating: 4.6, delivery_time: '2-3 days',  product_url: 'https://www.firstcry.com/search/?q=pampers+baby+dry+diapers+medium' },
    'johnsons-baby-oil-200ml': { price: 152,   rating: 4.6, delivery_time: '2-3 days',  product_url: 'https://www.firstcry.com/search/?q=johnsons+baby+oil+200ml' },
    'dove-soap-75g':           { price: 46,    rating: 4.3, delivery_time: '3 days',    product_url: 'https://www.firstcry.com/search/?q=dove+soap' },
    'hm-tshirt':               { price: 750,   rating: 4.2, delivery_time: '3 days',    product_url: 'https://www.firstcry.com/search/?q=kids+tshirt' },
  },

  'Reliance Digital': {
    'iphone-15-128gb':         { price: 69499, rating: 4.6, delivery_time: '1-2 days',  product_url: 'https://www.reliancedigital.in/search?q=iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 73499, rating: 4.5, delivery_time: '1-2 days',  product_url: 'https://www.reliancedigital.in/search?q=samsung+galaxy+s24' },
    'sony-wh1000xm5':          { price: 24990, rating: 4.8, delivery_time: '1-2 days',  product_url: 'https://www.reliancedigital.in/search?q=sony+wh1000xm5' },
    'realme-narzo-50':         { price: 12999, rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.reliancedigital.in/search?q=realme+narzo+50' },
    'mi-powerbank-20000':      { price: 1499,  rating: 4.4, delivery_time: '2 days',    product_url: 'https://www.reliancedigital.in/search?q=mi+powerbank+20000' },
    'boat-rockerz-255':        { price: 1249,  rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.reliancedigital.in/search?q=boat+rockerz+255' },
  },

  Croma: {
    'iphone-15-128gb':         { price: 69999, rating: 4.7, delivery_time: '1-2 days',  product_url: 'https://www.croma.com/searchB?q=apple+iphone+15+128gb' },
    'samsung-s24-256gb':       { price: 74499, rating: 4.6, delivery_time: '1-2 days',  product_url: 'https://www.croma.com/searchB?q=samsung+galaxy+s24' },
    'sony-wh1000xm5':          { price: 25490, rating: 4.8, delivery_time: '1-2 days',  product_url: 'https://www.croma.com/searchB?q=sony+wh-1000xm5' },
    'realme-narzo-50':         { price: 13499, rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.croma.com/searchB?q=realme+narzo+50' },
    'mi-powerbank-20000':      { price: 1549,  rating: 4.3, delivery_time: '2 days',    product_url: 'https://www.croma.com/searchB?q=mi+power+bank+20000' },
    'boat-rockerz-255':        { price: 1349,  rating: 4.2, delivery_time: '2 days',    product_url: 'https://www.croma.com/searchB?q=boat+rockerz+255' },
  },
};

/**
 * Build the flat product list for a given platform, filtering by query tokens.
 * This is the single function called by every platform service.
 *
 * @param {string} platformName  — must match a key in PLATFORM_OVERRIDES
 * @param {string} query         — raw user search string
 * @param {'all'|'any'} mode    — token match mode; 'any' for broader results
 * @returns {Array} flat product listings
 */
function buildPlatformProducts(platformName, query, mode = 'all') {
  const { matchesQuery } = require('../utils/serviceHelper');
  const overrides = PLATFORM_OVERRIDES[platformName] || {};
  const q = query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim();

  // Start with AND mode; fall back to OR if nothing found
  let results = PRODUCTS
    .filter(p => overrides[p.id])
    .filter(p => matchesQuery(p, q, mode))
    .map(p => ({
      ...p,
      ...overrides[p.id],
      platform: platformName,   // always injected here
    }));

  if (results.length === 0 && mode === 'all') {
    results = buildPlatformProducts(platformName, query, 'any');
  }

  return results;
}

module.exports = { PRODUCTS, PLATFORM_OVERRIDES, buildPlatformProducts };
