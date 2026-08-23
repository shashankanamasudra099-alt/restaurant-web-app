/**
 * FoodieHub — Cart Management Layer
 */

const COUPONS = {
  'FOODIE50': { type: 'percent', value: 50, maxDiscount: 10, description: '50% OFF (Up to $10)' },
  'WELCOME20': { type: 'percent', value: 20, maxDiscount: 5, description: '20% OFF (Up to $5)' },
  'FREEDEL': { type: 'delivery', value: 0, description: 'Free Delivery' }
};

const Cart = {
  activeCoupon: null,

  getCartItems() {
    const userId = Auth.getCurrentUserId();
    return Storage.getCart(userId);
  },

  saveCartItems(items) {
    const userId = Auth.getCurrentUserId();
    Storage.saveCart(userId, items);
    this.syncBadge();
  },

  addToCart(foodId, quantity = 1) {
    const food = getFoodItemById(foodId);
    if (!food) return false;

    const items = this.getCartItems();
    const existingIndex = items.findIndex(item => item.foodId === foodId);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        foodId: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        category: food.category,
        isVeg: food.isVeg,
        quantity: quantity
      });
    }

    this.saveCartItems(items);
    return true;
  },

  updateQuantity(foodId, newQty) {
    let items = this.getCartItems();
    if (newQty <= 0) {
      items = items.filter(item => item.foodId !== foodId);
    } else {
      const item = items.find(item => item.foodId === foodId);
      if (item) {
        item.quantity = newQty;
      }
    }
    this.saveCartItems(items);
    return items;
  },

  removeFromCart(foodId) {
    let items = this.getCartItems();
    items = items.filter(item => item.foodId !== foodId);
    this.saveCartItems(items);
    return items;
  },

  clearCart() {
    const userId = Auth.getCurrentUserId();
    Storage.clearCart(userId);
    this.activeCoupon = null;
    this.syncBadge();
  },

  getCartCount() {
    const items = this.getCartItems();
    return items.reduce((total, item) => total + (item.quantity || 1), 0);
  },

  applyCoupon(code) {
    if (!code) {
      this.activeCoupon = null;
      return { success: false, message: 'Please enter a promo code.' };
    }

    const upperCode = code.trim().toUpperCase();
    if (COUPONS[upperCode]) {
      this.activeCoupon = upperCode;
      return { success: true, coupon: COUPONS[upperCode], code: upperCode, message: `Promo code ${upperCode} applied successfully!` };
    } else {
      return { success: false, message: 'Invalid promo code. Try FOODIE50 or WELCOME20' };
    }
  },

  removeCoupon() {
    this.activeCoupon = null;
  },

  calculateTotals() {
    const items = this.getCartItems();
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    let deliveryFee = subtotal > 0 ? (subtotal >= 35 ? 0 : 2.99) : 0;
    let discount = 0;

    if (this.activeCoupon && subtotal > 0) {
      const coupon = COUPONS[this.activeCoupon];
      if (coupon.type === 'percent') {
        const rawDiscount = (subtotal * coupon.value) / 100;
        discount = coupon.maxDiscount ? Math.min(rawDiscount, coupon.maxDiscount) : rawDiscount;
      } else if (coupon.type === 'delivery') {
        discount = deliveryFee;
        deliveryFee = 0;
      }
    }

    const tax = subtotal > 0 ? subtotal * 0.05 : 0; // 5% GST/Tax
    const grandTotal = Math.max(0, subtotal - discount + deliveryFee + tax);

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      deliveryFee: parseFloat(deliveryFee.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      grandTotal: parseFloat(grandTotal.toFixed(2)),
      activeCoupon: this.activeCoupon,
      itemCount: this.getCartCount()
    };
  },

  syncBadge() {
    const count = this.getCartCount();
    const badges = document.querySelectorAll('.cart-badge, .bottom-cart-badge');
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
      badge.classList.remove('pop');
      void badge.offsetWidth; // trigger reflow
      if (count > 0) badge.classList.add('pop');
    });
  }
};
