/**
 * FoodieHub — Seed Food Catalogue & Categories
 */

const CATEGORIES = [
  { id: 'all', name: 'All Dishes', icon: '🍽️' },
  { id: 'starters', name: 'Starters', icon: '🥟' },
  { id: 'main-course', name: 'Main Course', icon: '🍛' },
  { id: 'burgers-pizza', name: 'Burgers & Pizza', icon: '🍕' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'beverages', name: 'Beverages', icon: '🍹' }
];

const FOOD_ITEMS = [
  {
    id: 'f_001',
    name: 'Artisan Margherita Pizza',
    category: 'burgers-pizza',
    categoryName: 'Burgers & Pizza',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy wood-fired sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, fragrant sweet basil, and extra virgin olive oil.',
    longDescription: 'Hand-stretched sourdough aged for 48 hours, baked in our 800°F stone oven. Finished with imported Italian Fior di Latte mozzarella, organic San Marzano tomatoes, freshly picked Genovese basil leaves, and a drizzle of cold-pressed Sicilian olive oil.',
    rating: 4.8,
    reviewsCount: 142,
    prepTime: '20-25 mins',
    calories: '780 kcal',
    isVeg: true,
    isPopular: true,
    ingredients: ['Sourdough Crust', 'Buffalo Mozzarella', 'San Marzano Tomatoes', 'Fresh Basil', 'EVOO'],
    nutrition: { carbs: '84g', protein: '32g', fat: '24g' }
  },
  {
    id: 'f_002',
    name: 'Truffle Smash Cheeseburger',
    category: 'burgers-pizza',
    categoryName: 'Burgers & Pizza',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    description: 'Double Angus beef smash patties, melted aged cheddar, caramelized balsamic onions, and black truffle garlic aioli on a toasted brioche bun.',
    longDescription: 'Two 100% prime Angus beef patties smashed crispy on our cast-iron griddle, layered with double thick-cut Wisconsin cheddar, sweet slow-caramelized onions, and house-whipped black summer truffle aioli tucked inside a golden toasted brioche bun.',
    rating: 4.9,
    reviewsCount: 230,
    prepTime: '15-20 mins',
    calories: '920 kcal',
    isVeg: false,
    isPopular: true,
    ingredients: ['Angus Beef', 'Aged Cheddar', 'Truffle Aioli', 'Caramelized Onions', 'Brioche Bun'],
    nutrition: { carbs: '52g', protein: '46g', fat: '58g' }
  },
  {
    id: 'f_003',
    name: 'Crispy Paneer Tikka Skewers',
    category: 'starters',
    categoryName: 'Starters',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    description: 'Tender cottage cheese cubes marinated in spiced yogurt and Kashmiri chili, char-grilled with bell peppers and served with mint chutney.',
    longDescription: 'Farm-fresh cottage cheese steeped in a robust marinade of hung curd, crushed coriander seeds, aromatic garam masala, and smoked paprika. Char-grilled to perfection in a clay oven alongside crisp bell peppers and Spanish onions.',
    rating: 4.7,
    reviewsCount: 88,
    prepTime: '15-18 mins',
    calories: '420 kcal',
    isVeg: true,
    isPopular: true,
    ingredients: ['Fresh Paneer', 'Spiced Yogurt', 'Bell Peppers', 'Mint Chutney', 'Chaat Masala'],
    nutrition: { carbs: '18g', protein: '22g', fat: '28g' }
  },
  {
    id: 'f_004',
    name: 'Spicy Buffalo Chicken Wings',
    category: 'starters',
    categoryName: 'Starters',
    price: 11.25,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy fried jumbo wings tossed in signature fiery cayenne pepper glaze, served with celery batons and creamy blue cheese dip.',
    longDescription: 'Jumbo chicken wings brined overnight for maximum juiciness, crisped to a golden crunch, and vigorously tossed in our signature buttery aged cayenne pepper sauce. Accompanied by chilled celery spears and made-from-scratch blue cheese dip.',
    rating: 4.6,
    reviewsCount: 165,
    prepTime: '15-20 mins',
    calories: '650 kcal',
    isVeg: false,
    isPopular: false,
    ingredients: ['Chicken Wings', 'Cayenne Hot Sauce', 'Blue Cheese Dip', 'Celery', 'Herbs'],
    nutrition: { carbs: '8g', protein: '42g', fat: '36g' }
  },
  {
    id: 'f_005',
    name: 'Creamy Butter Chicken Bowl',
    category: 'main-course',
    categoryName: 'Main Course',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    description: 'Succulent tandoori chicken simmered in a velvety tomato, cashew nut, and fenugreek cream gravy. Served with saffron basmati rice.',
    longDescription: 'An iconic culinary masterpiece featuring smoky charred chicken tikka pieces gently simmered in a velvety sauce crafted from sun-ripened tomatoes, roasted cashews, fresh dairy butter, and dried Kasuri methi leaves. Served with steaming fragrant saffron rice.',
    rating: 4.9,
    reviewsCount: 310,
    prepTime: '20-25 mins',
    calories: '860 kcal',
    isVeg: false,
    isPopular: true,
    ingredients: ['Tandoori Chicken', 'Tomato Gravy', 'Cashew Cream', 'Fenugreek', 'Saffron Rice'],
    nutrition: { carbs: '64g', protein: '38g', fat: '44g' }
  },
  {
    id: 'f_006',
    name: 'Wild Mushroom Truffle Pasta',
    category: 'main-course',
    categoryName: 'Main Course',
    price: 14.75,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    description: 'Fresh fettuccine pasta tossed with sauteed cremini and shiitake mushrooms, white wine parmesan cream, and freshly cracked peppercorn.',
    longDescription: 'Handmade bronze-cut fettuccine noodles sautéed with an earthy medley of pan-seared cremini, porcini, and shiitake mushrooms in a decadent Parmigiano-Reggiano cream sauce, elevated with white truffle oil and fresh garden herbs.',
    rating: 4.7,
    reviewsCount: 94,
    prepTime: '18-22 mins',
    calories: '710 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Fettuccine', 'Shiitake Mushrooms', 'Parmigiano-Reggiano', 'White Truffle Oil', 'Garlic'],
    nutrition: { carbs: '78g', protein: '20g', fat: '32g' }
  },
  {
    id: 'f_007',
    name: 'Pepperoni Supreme Pizza',
    category: 'burgers-pizza',
    categoryName: 'Burgers & Pizza',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    description: 'Crispy artisanal crust generously layered with spiced beef pepperoni, stretchy mozzarella, and hot honey drizzle.',
    longDescription: 'Packed with crispy, cupped beef pepperoni slices layered across bubbling whole-milk mozzarella cheese and savory herb marinara, finished straight out of the hearth with a drizzle of spicy clover honey.',
    rating: 4.8,
    reviewsCount: 188,
    prepTime: '20-25 mins',
    calories: '890 kcal',
    isVeg: false,
    isPopular: true,
    ingredients: ['Pepperoni', 'Mozzarella', 'Hot Honey', 'Marinara Sauce', 'Crust'],
    nutrition: { carbs: '82g', protein: '36g', fat: '38g' }
  },
  {
    id: 'f_008',
    name: 'Avocado & Halloumi Gourmet Burger',
    category: 'burgers-pizza',
    categoryName: 'Burgers & Pizza',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=800&q=80',
    description: 'Seared Cypriot halloumi cheese, sliced Haas avocado, roasted bell peppers, baby arugula, and chipotle lime mayo on sesame brioche.',
    longDescription: 'Thick slabs of golden seared salty Halloumi cheese stacked with creamy California Haas avocado, char-roasted red peppers, peppery wild baby arugula, and smoky chipotle mayo on a toasted bakery sesame bun.',
    rating: 4.6,
    reviewsCount: 76,
    prepTime: '15-20 mins',
    calories: '680 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Halloumi Cheese', 'Haas Avocado', 'Roasted Peppers', 'Chipotle Mayo', 'Arugula'],
    nutrition: { carbs: '46g', protein: '26g', fat: '42g' }
  },
  {
    id: 'f_009',
    name: 'Crispy Calamari Rings',
    category: 'starters',
    categoryName: 'Starters',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    description: 'Tender calamari rings dusted in seasoned sea-salt cornstarch, flash-fried golden and served with garlic lemon aioli.',
    longDescription: 'Fresh squid rings lightly coated in our seasoned gluten-free starch blend, flash fried for 90 seconds to achieve the ultimate tender crunch. Served with grilled lemon wedges and house-whipped roasted garlic dip.',
    rating: 4.5,
    reviewsCount: 52,
    prepTime: '12-15 mins',
    calories: '380 kcal',
    isVeg: false,
    isPopular: false,
    ingredients: ['Squid Rings', 'Sea Salt', 'Lemon Wedge', 'Garlic Aioli', 'Paprika'],
    nutrition: { carbs: '24g', protein: '28g', fat: '16g' }
  },
  {
    id: 'f_010',
    name: 'Royal Shahi Paneer with Naan',
    category: 'main-course',
    categoryName: 'Main Course',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    description: 'Melt-in-mouth cottage cheese simmered in a fragrant almond and saffron gravy, accompanied by 2 garlic butter naans.',
    longDescription: 'Silken cubes of malai paneer cooked in a rich, mild gravy prepared with crushed green cardamom, saffron strands, blanched almonds, and sweet cream. Paired with blistered garlic cilantro flatbread.',
    rating: 4.8,
    reviewsCount: 112,
    prepTime: '20-25 mins',
    calories: '750 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Malai Paneer', 'Almond Gravy', 'Saffron', 'Garlic Naan', 'Cream'],
    nutrition: { carbs: '68g', protein: '24g', fat: '38g' }
  },
  {
    id: 'f_011',
    name: 'Molten Belgian Choco Lava Cake',
    category: 'desserts',
    categoryName: 'Desserts',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    description: 'Warm dark chocolate sponge cake with a flowing molten chocolate center, served with Madagascan vanilla bean gelato.',
    longDescription: 'Baked with 70% Single-Origin Belgian dark chocolate, this warm individual cake releases a rich river of warm ganache upon the first fork touch. Paired with a scoop of slow-churned Madagascar bourbon vanilla gelato.',
    rating: 4.9,
    reviewsCount: 290,
    prepTime: '10-12 mins',
    calories: '540 kcal',
    isVeg: true,
    isPopular: true,
    ingredients: ['70% Belgian Chocolate', 'Vanilla Gelato', 'Butter', 'Organic Cocoa', 'Berries'],
    nutrition: { carbs: '62g', protein: '8g', fat: '30g' }
  },
  {
    id: 'f_012',
    name: 'Classic Venetian Tiramisu',
    category: 'desserts',
    categoryName: 'Desserts',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    description: 'Layers of espresso-soaked Italian savoiardi ladyfingers, whipped mascarpone cream, and Dutch processed cocoa powder.',
    longDescription: 'An authentic recipe made daily with crisp ladyfinger biscuits dipped in fresh dark roast espresso and Amaretto essence, layered between cloud-like whipped mascarpone zabaglione and dusted heavily with unsweetened Valrhona cocoa.',
    rating: 4.8,
    reviewsCount: 145,
    prepTime: '5 mins',
    calories: '430 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Savoiardi Biscuits', 'Mascarpone Cheese', 'Espresso', 'Valrhona Cocoa', 'Cream'],
    nutrition: { carbs: '44g', protein: '7g', fat: '22g' }
  },
  {
    id: 'f_013',
    name: 'Mango Passionfruit Cheesecake',
    category: 'desserts',
    categoryName: 'Desserts',
    price: 8.25,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    description: 'New York style baked cheesecake layered with Alphonso mango curd and tart passionfruit glaze over graham cracker crust.',
    longDescription: 'Velvety Philadelphia cream cheese filling baked slow and low on a buttery honey-graham crust, crowned with vibrant Alphonso mango puree and tangy crunchy passionfruit seeds.',
    rating: 4.7,
    reviewsCount: 68,
    prepTime: '5 mins',
    calories: '490 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Cream Cheese', 'Alphonso Mango', 'Passionfruit Glaze', 'Graham Crust', 'Butter'],
    nutrition: { carbs: '54g', protein: '8g', fat: '26g' }
  },
  {
    id: 'f_014',
    name: 'Berry Mojito Mocktail',
    category: 'beverages',
    categoryName: 'Beverages',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    description: 'Muddled fresh wild berries, crushed spearmint leaves, tangy lime juice, and sparkling mineral water over crushed ice.',
    longDescription: 'Refreshing blend of crushed blackberries, raspberries, fresh garden mint, pure cane syrup, and freshly squeezed key limes, charged with effervescent sparkling soda water.',
    rating: 4.8,
    reviewsCount: 95,
    prepTime: '5 mins',
    calories: '120 kcal',
    isVeg: true,
    isPopular: true,
    ingredients: ['Wild Berries', 'Garden Mint', 'Key Lime Juice', 'Sparkling Soda', 'Cane Sugar'],
    nutrition: { carbs: '28g', protein: '0g', fat: '0g' }
  },
  {
    id: 'f_015',
    name: 'Iced Caramel Macchiato',
    category: 'beverages',
    categoryName: 'Beverages',
    price: 5.95,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    description: 'Double shot of rich espresso layered over chilled whole milk and sweet vanilla, crowned with buttery caramel drizzle.',
    longDescription: 'Freshly pulled double shot of Arabica espresso gently poured over cold textured milk and Madagascar vanilla syrup, finished with crisscrossed ribbons of handcrafted salted caramel.',
    rating: 4.9,
    reviewsCount: 180,
    prepTime: '5 mins',
    calories: '220 kcal',
    isVeg: true,
    isPopular: true,
    ingredients: ['Arabica Espresso', 'Steamed Milk', 'Caramel Drizzle', 'Vanilla Syrup', 'Ice'],
    nutrition: { carbs: '32g', protein: '7g', fat: '6g' }
  },
  {
    id: 'f_016',
    name: 'Fresh Dragonfruit Lemonade',
    category: 'beverages',
    categoryName: 'Beverages',
    price: 4.95,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
    description: 'Vibrant pink dragonfruit juice shaken with fresh squeezed lemons, raw agave nectar, and crushed ice.',
    longDescription: 'An exotic thirst-quencher featuring pureed ruby dragonfruit shaken vigorously with cold-pressed Meyer lemon juice and organic agave, garnished with dehydrated citrus wheels.',
    rating: 4.6,
    reviewsCount: 54,
    prepTime: '5 mins',
    calories: '110 kcal',
    isVeg: true,
    isPopular: false,
    ingredients: ['Ruby Dragonfruit', 'Meyer Lemon', 'Organic Agave', 'Filtered Ice', 'Mint'],
    nutrition: { carbs: '26g', protein: '1g', fat: '0g' }
  }
];

// Helper functions for data access
function getAllFoodItems() {
  return FOOD_ITEMS;
}

function getFoodItemById(id) {
  return FOOD_ITEMS.find(item => item.id === id) || null;
}

function getFeaturedFoodItems() {
  return FOOD_ITEMS.filter(item => item.isPopular);
}

function getFoodItemsByCategory(catId) {
  if (!catId || catId === 'all') return FOOD_ITEMS;
  return FOOD_ITEMS.filter(item => item.category === catId);
}

function getCategories() {
  return CATEGORIES;
}
