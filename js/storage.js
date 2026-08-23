/**
 * FoodieHub — LocalStorage Wrapper Layer
 * Single point of contact for reading/writing persistent data.
 */

const STORAGE_KEYS = {
  USERS: 'foodiehub_users',
  SESSION: 'foodiehub_session',
  CART_PREFIX: 'foodiehub_cart_',
  ORDERS: 'foodiehub_orders',
  THEME: 'foodiehub_theme'
};

const Storage = {
  // Generic Read/Write
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`Error reading from localStorage key: ${key}`, e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Error writing to localStorage key: ${key}`, e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error(`Error removing localStorage key: ${key}`, e);
    }
  },

  // Users
  getUsers() {
    return this.get(STORAGE_KEYS.USERS, []);
  },

  saveUsers(users) {
    return this.set(STORAGE_KEYS.USERS, users);
  },

  addUser(user) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
    return user;
  },

  // Active Session
  getSession() {
    return this.get(STORAGE_KEYS.SESSION, null);
  },

  setSession(user) {
    return this.set(STORAGE_KEYS.SESSION, user);
  },

  clearSession() {
    return this.remove(STORAGE_KEYS.SESSION);
  },

  // Cart
  getCart(userId = 'guest') {
    const cartKey = `${STORAGE_KEYS.CART_PREFIX}${userId || 'guest'}`;
    return this.get(cartKey, []);
  },

  saveCart(userId = 'guest', cartItems) {
    const cartKey = `${STORAGE_KEYS.CART_PREFIX}${userId || 'guest'}`;
    return this.set(cartKey, cartItems);
  },

  clearCart(userId = 'guest') {
    const cartKey = `${STORAGE_KEYS.CART_PREFIX}${userId || 'guest'}`;
    return this.remove(cartKey);
  },

  // Orders
  getOrders() {
    return this.get(STORAGE_KEYS.ORDERS, []);
  },

  saveOrders(orders) {
    return this.set(STORAGE_KEYS.ORDERS, orders);
  },

  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order); // Newest first
    this.saveOrders(orders);
    return order;
  },

  // Theme
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  },

  setTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      return true;
    } catch (e) {
      return false;
    }
  }
};
