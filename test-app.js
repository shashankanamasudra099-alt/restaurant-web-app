/**
 * FoodieHub — Comprehensive Automated Test Suite
 * Validates data integrity, storage, auth, cart, orders, search/filter, and HTML pages.
 */

const fs = require('fs');
const path = require('path');

// Mock localStorage for Node environment
class LocalStorageMock {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return this.store[key] || null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

global.localStorage = new LocalStorageMock();
global.document = {
  querySelectorAll: () => [],
  querySelector: () => null,
  documentElement: {
    setAttribute: () => {},
    getAttribute: () => 'light'
  },
  addEventListener: () => {}
};
global.window = {
  location: { pathname: '/index.html', search: '' }
};

// Load modules in order
const dataCode = fs.readFileSync(path.join(__dirname, 'js', 'data.js'), 'utf8');
const storageCode = fs.readFileSync(path.join(__dirname, 'js', 'storage.js'), 'utf8');
const authCode = fs.readFileSync(path.join(__dirname, 'js', 'auth.js'), 'utf8');
const cartCode = fs.readFileSync(path.join(__dirname, 'js', 'cart.js'), 'utf8');
const ordersCode = fs.readFileSync(path.join(__dirname, 'js', 'orders.js'), 'utf8');
const filterCode = fs.readFileSync(path.join(__dirname, 'js', 'search-filter.js'), 'utf8');

eval(dataCode);
eval(storageCode);
eval(authCode);
eval(cartCode);
eval(ordersCode);
eval(filterCode);

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failedTests++;
  }
}

console.log('\n==================================================');
console.log('  🍔 RUNNING FOODIEHUB TEST SUITE');
console.log('==================================================\n');

// 1. Data Integrity Tests
console.log('--- [1] Testing Food Catalogue & Categories ---');
const items = getAllFoodItems();
const categories = getCategories();
assert(items.length >= 16, `Found ${items.length} items (expected >= 16)`);
assert(categories.length >= 5, `Found ${categories.length} categories (expected >= 5)`);

const firstItem = getFoodItemById('f_001');
assert(firstItem && firstItem.name.includes('Margherita'), 'Item f_001 is Artisan Margherita Pizza');
assert(firstItem.price > 0, 'Item price is a valid positive number');
assert(firstItem.rating >= 4.0, 'Item rating is valid');
assert(Array.isArray(firstItem.ingredients), 'Item ingredients array is present');
assert(typeof firstItem.isVeg === 'boolean', 'Item isVeg flag is boolean');

// 2. Storage Tests
console.log('\n--- [2] Testing Storage Module ---');
Storage.set('test_key', { hello: 'world' });
assert(Storage.get('test_key').hello === 'world', 'Storage reads and writes JSON objects correctly');
Storage.remove('test_key');
assert(Storage.get('test_key') === null, 'Storage removes keys cleanly');

// 3. Authentication Tests
console.log('\n--- [3] Testing Authentication Flow ---');
localStorage.clear();
assert(!Auth.isLoggedIn(), 'Initially not logged in');

const regRes = Auth.registerUser('Test User', 'test@example.com', 'password123');
assert(regRes.success === true, 'Successfully registered new user');
assert(Auth.isLoggedIn() === true, 'User session is active after registration');
assert(Auth.getCurrentUser().email === 'test@example.com', 'Current user session has correct email');

const dupRes = Auth.registerUser('Another User', 'test@example.com', 'password123');
assert(dupRes.success === false, 'Duplicate email registration is blocked');

Auth.logoutUser();
assert(!Auth.isLoggedIn(), 'User successfully logged out');

const loginFail = Auth.loginUser('test@example.com', 'wrongpassword');
assert(loginFail.success === false, 'Incorrect password login is rejected');

const loginPass = Auth.loginUser('test@example.com', 'password123');
assert(loginPass.success === true, 'Correct credentials login succeeds');

Auth.logoutUser();
const demoRes = Auth.loginDemoUser();
assert(demoRes.success === true && demoRes.user.email === 'aarav@example.com', 'Demo 1-Click Login works');

// 4. Cart Tests
console.log('\n--- [4] Testing Cart Operations & Calculations ---');
Cart.clearCart();
assert(Cart.getCartCount() === 0, 'Cart is initially empty');

Cart.addToCart('f_001', 2);
Cart.addToCart('f_002', 1);
assert(Cart.getCartCount() === 3, 'Cart count is 3 (2 pizzas + 1 burger)');

let totals = Cart.calculateTotals();
const expectedSubtotal = parseFloat((12.99 * 2 + 14.50).toFixed(2));
assert(totals.subtotal === expectedSubtotal, `Subtotal is correct: $${totals.subtotal} (expected $${expectedSubtotal})`);
assert(totals.tax === parseFloat((expectedSubtotal * 0.05).toFixed(2)), 'Tax is calculated at 5%');

// Test Promo Code
const couponRes = Cart.applyCoupon('FOODIE50');
assert(couponRes.success === true, 'Applied promo code FOODIE50');
totals = Cart.calculateTotals();
assert(totals.discount === 10.00, `FOODIE50 applied max $10 discount ($${totals.discount})`);

Cart.updateQuantity('f_001', 1);
assert(Cart.getCartCount() === 2, 'Updating quantity modified cart items');

Cart.removeFromCart('f_002');
assert(Cart.getCartItems().length === 1, 'Removing item decreased item types in cart');

// 5. Order Placement & Status Progression Tests
console.log('\n--- [5] Testing Order Placement & Live Status Tracking ---');
const orderRes = Orders.createOrder({
  address: '742 Evergreen Terrace',
  phone: '+1 (555) 987-6543'
});
assert(orderRes.success === true, 'Successfully placed order');
assert(orderRes.order.id.startsWith('FH-'), 'Generated valid FoodieHub Order ID');
assert(Cart.getCartCount() === 0, 'Cart was cleared after placing order');

const userOrders = Orders.getUserOrders(Auth.getCurrentUserId());
assert(userOrders.length === 1, 'User orders list contains 1 placed order');
assert(userOrders[0].deliveryAddress === '742 Evergreen Terrace', 'Order details persisted correctly');

const initialStatus = Orders.getOrderCurrentStatus(orderRes.order);
assert(initialStatus.key === 'placed', 'Fresh order starts at status "Order Placed"');

// Test Reorder
const reorderRes = Orders.reorder(orderRes.order.id);
assert(reorderRes.success === true, 'Successfully reordered past order');
assert(Cart.getCartCount() === 1, 'Reorder populated items back into active cart');

// 6. Search & Filter Multi-Facet Engine Tests
console.log('\n--- [6] Testing Search & Filter Engine ---');
FilterManager.reset();
let filtered = FilterManager.applyFilters();
assert(filtered.length === items.length, 'Reset filter returns full catalogue');

filtered = FilterManager.setSearchQuery('pizza');
assert(filtered.every(i => i.name.toLowerCase().includes('pizza') || i.categoryName.toLowerCase().includes('pizza')), 'Search "pizza" matched pizza items');

FilterManager.reset();
filtered = FilterManager.setCategory('beverages');
assert(filtered.every(i => i.category === 'beverages'), 'Category filter "beverages" matched beverages only');

FilterManager.reset();
filtered = FilterManager.setVegOnly(true);
assert(filtered.every(i => i.isVeg === true), 'Veg-Only filter matches vegetarian dishes only');

FilterManager.setSortBy('price-low');
filtered = FilterManager.applyFilters();
let isSortedAsc = true;
for (let i = 0; i < filtered.length - 1; i++) {
  if (filtered[i].price > filtered[i+1].price) isSortedAsc = false;
}
assert(isSortedAsc, 'Sort by Price: Low to High sorted items correctly');

// 7. HTML File Structural Verification
console.log('\n--- [7] Testing HTML Files & Asset Links ---');
const htmlFiles = [
  'index.html',
  'menu.html',
  'details.html',
  'cart.html',
  'login.html',
  'signup.html',
  'dashboard.html',
  'orders.html'
];

htmlFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  const exists = fs.existsSync(filePath);
  assert(exists, `Page ${file} exists on disk`);
  if (exists) {
    const content = fs.readFileSync(filePath, 'utf8');
    assert(content.includes('css/style.css'), `${file} links css/style.css`);
    assert(content.includes('css/components.css'), `${file} links css/components.css`);
    assert(content.includes('js/main.js'), `${file} links js/main.js`);
  }
});

// Final Summary
console.log('\n==================================================');
console.log(`  🏁 TEST SUITE COMPLETE`);
console.log(`  Passed: ${passedTests} | Failed: ${failedTests}`);
console.log('==================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
