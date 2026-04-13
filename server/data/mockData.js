const { v4: uuidv4 } = require('uuid');

const stores = [
  { id: 'bigbasket', name: 'BigBasket', logo: '🛒', color: '#84cc16', region: 'all' },
  { id: 'blinkit', name: 'Blinkit', logo: '⚡', color: '#facc15', region: 'all' },
  { id: 'zepto', name: 'Zepto', logo: '🚀', color: '#a855f7', region: 'all' },
  { id: 'jiomart', name: 'JioMart', logo: '🔵', color: '#3b82f6', region: 'all' },
  { id: 'swiggy', name: 'Swiggy Instamart', logo: '🟠', color: '#f97316', region: 'all' },
  { id: 'dmart', name: 'DMart Ready', logo: '🏪', color: '#ef4444', region: 'west' },
];

const categories = [
  'Fruits & Vegetables', 'Dairy & Eggs', 'Grains & Pulses',
  'Beverages', 'Snacks', 'Cooking Essentials', 'Personal Care'
];

const generatePriceHistory = (basePrice, days = 30) => {
  const history = [];
  const now = Date.now();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    const fluctuation = (Math.random() - 0.5) * 0.15 * basePrice;
    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.max(1, Math.round((basePrice + fluctuation) * 100) / 100)
    });
  }
  return history;
};

const rawProducts = [
  { name: 'Amul Butter 500g', category: 'Dairy & Eggs', unit: '500g', image: '🧈', basePrices: { bigbasket: 280, blinkit: 275, zepto: 282, jiomart: 270, swiggy: 285, dmart: 268 } },
  { name: 'Tata Salt 1kg', category: 'Cooking Essentials', unit: '1kg', image: '🧂', basePrices: { bigbasket: 28, blinkit: 30, zepto: 27, jiomart: 25, swiggy: 29, dmart: 24 } },
  { name: 'Aashirvaad Atta 5kg', category: 'Grains & Pulses', unit: '5kg', image: '🌾', basePrices: { bigbasket: 280, blinkit: 285, zepto: 278, jiomart: 272, swiggy: 290, dmart: 265 } },
  { name: 'Tropicana Orange Juice 1L', category: 'Beverages', unit: '1L', image: '🍊', basePrices: { bigbasket: 120, blinkit: 118, zepto: 122, jiomart: 115, swiggy: 125, dmart: 112 } },
  { name: 'Lays Classic Chips 26g', category: 'Snacks', unit: '26g', image: '🥔', basePrices: { bigbasket: 20, blinkit: 20, zepto: 20, jiomart: 18, swiggy: 20, dmart: 18 } },
  { name: 'Maggi Noodles 70g', category: 'Snacks', unit: '70g', image: '🍜', basePrices: { bigbasket: 14, blinkit: 14, zepto: 15, jiomart: 13, swiggy: 14, dmart: 12 } },
  { name: 'Nestle Milk 1L', category: 'Dairy & Eggs', unit: '1L', image: '🥛', basePrices: { bigbasket: 64, blinkit: 62, zepto: 65, jiomart: 60, swiggy: 66, dmart: 58 } },
  { name: 'Toor Dal 1kg', category: 'Grains & Pulses', unit: '1kg', image: '🫘', basePrices: { bigbasket: 145, blinkit: 148, zepto: 142, jiomart: 138, swiggy: 150, dmart: 135 } },
  { name: 'Sunflower Oil 1L', category: 'Cooking Essentials', unit: '1L', image: '🌻', basePrices: { bigbasket: 135, blinkit: 130, zepto: 138, jiomart: 128, swiggy: 140, dmart: 125 } },
  { name: 'Brooke Bond Taj Mahal Tea 500g', category: 'Beverages', unit: '500g', image: '☕', basePrices: { bigbasket: 285, blinkit: 280, zepto: 288, jiomart: 275, swiggy: 290, dmart: 270 } },
  { name: 'Onions 1kg', category: 'Fruits & Vegetables', unit: '1kg', image: '🧅', basePrices: { bigbasket: 45, blinkit: 42, zepto: 48, jiomart: 40, swiggy: 50, dmart: 38 } },
  { name: 'Tomatoes 1kg', category: 'Fruits & Vegetables', unit: '1kg', image: '🍅', basePrices: { bigbasket: 35, blinkit: 32, zepto: 38, jiomart: 30, swiggy: 40, dmart: 28 } },
  { name: 'Amul Dahi 400g', category: 'Dairy & Eggs', unit: '400g', image: '🥣', basePrices: { bigbasket: 50, blinkit: 48, zepto: 52, jiomart: 46, swiggy: 54, dmart: 44 } },
  { name: 'Fortune Basmati Rice 5kg', category: 'Grains & Pulses', unit: '5kg', image: '🍚', basePrices: { bigbasket: 380, blinkit: 375, zepto: 385, jiomart: 368, swiggy: 390, dmart: 360 } },
  { name: 'Colgate MaxFresh 150g', category: 'Personal Care', unit: '150g', image: '🦷', basePrices: { bigbasket: 95, blinkit: 92, zepto: 98, jiomart: 88, swiggy: 100, dmart: 85 } },
  { name: 'Dove Soap 75g', category: 'Personal Care', unit: '75g', image: '🧼', basePrices: { bigbasket: 48, blinkit: 45, zepto: 50, jiomart: 42, swiggy: 52, dmart: 40 } },
  { name: 'Bananas 6 pcs', category: 'Fruits & Vegetables', unit: '6 pcs', image: '🍌', basePrices: { bigbasket: 35, blinkit: 32, zepto: 38, jiomart: 30, swiggy: 36, dmart: 28 } },
  { name: 'Britannia Good Day Cookies 200g', category: 'Snacks', unit: '200g', image: '🍪', basePrices: { bigbasket: 40, blinkit: 38, zepto: 42, jiomart: 36, swiggy: 42, dmart: 34 } },
  { name: 'Red Bull 250ml', category: 'Beverages', unit: '250ml', image: '🐂', basePrices: { bigbasket: 125, blinkit: 120, zepto: 128, jiomart: 115, swiggy: 130, dmart: 110 } },
  { name: 'Surf Excel Detergent 1kg', category: 'Cooking Essentials', unit: '1kg', image: '🧺', basePrices: { bigbasket: 220, blinkit: 215, zepto: 225, jiomart: 210, swiggy: 228, dmart: 205 } },
];

const products = rawProducts.map(p => {
  const storePrices = Object.entries(p.basePrices).map(([storeId, price]) => ({
    storeId,
    price,
    inStock: Math.random() > 0.1,
    delivery: `${Math.floor(Math.random() * 50 + 10)} mins`,
    priceHistory: generatePriceHistory(price, 30)
  }));

  const prices = storePrices.filter(s => s.inStock).map(s => s.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return {
    id: uuidv4(),
    name: p.name,
    category: p.category,
    unit: p.unit,
    image: p.image,
    storePrices,
    minPrice,
    maxPrice,
    savings: Math.round(((maxPrice - minPrice) / maxPrice) * 100),
  };
});

// In-memory alerts and shopping list storage
let priceAlerts = [];
let shoppingList = [];

module.exports = { stores, categories, products, priceAlerts, shoppingList };
