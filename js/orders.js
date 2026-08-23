/**
 * FoodieHub — Orders Management & Live Status Progression
 */

const Orders = {
  STATUSES: [
    { key: 'placed', label: 'Order Placed', icon: '📝', description: 'Your order has been received by FoodieHub.' },
    { key: 'preparing', label: 'In Kitchen', icon: '👨‍🍳', description: 'Our chef is preparing your fresh meal.' },
    { key: 'delivery', label: 'Out for Delivery', icon: '🛵', description: 'Valet is on the way with your hot food.' },
    { key: 'delivered', label: 'Delivered', icon: '✨', description: 'Order delivered. Enjoy your meal!' }
  ],

  createOrder(deliveryDetails = {}) {
    const user = Auth.getCurrentUser();
    if (!user) {
      return { success: false, message: 'Please log in to place your order.' };
    }

    const cartItems = Cart.getCartItems();
    if (!cartItems || cartItems.length === 0) {
      return { success: false, message: 'Your cart is empty.' };
    }

    const totals = Cart.calculateTotals();
    const orderId = 'FH-' + Math.floor(100000 + Math.random() * 900000);
    const placedAt = new Date().toISOString();

    const order = {
      id: orderId,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: [...cartItems],
      subtotal: totals.subtotal,
      discount: totals.discount,
      couponCode: totals.activeCoupon,
      deliveryFee: totals.deliveryFee,
      tax: totals.tax,
      total: totals.grandTotal,
      placedAt: placedAt,
      deliveryAddress: deliveryDetails.address || '123 Baker Street, Downtown',
      phone: deliveryDetails.phone || '+1 (555) 234-5678',
      paymentMethod: deliveryDetails.paymentMethod || 'Credit / Debit Card',
      notes: deliveryDetails.notes || ''
    };

    Storage.addOrder(order);
    Cart.clearCart();

    return { success: true, order };
  },

  getUserOrders(userId) {
    const currentUserId = userId || Auth.getCurrentUserId();
    const allOrders = Storage.getOrders();
    return allOrders.filter(order => order.userId === currentUserId);
  },

  getOrderById(orderId) {
    const allOrders = Storage.getOrders();
    return allOrders.find(o => o.id === orderId) || null;
  },

  getOrderCurrentStatus(order) {
    if (!order || !order.placedAt) return this.STATUSES[0];

    const placedTime = new Date(order.placedAt).getTime();
    const now = Date.now();
    const elapsedSeconds = Math.floor((now - placedTime) / 1000);

    if (elapsedSeconds < 45) {
      return { ...this.STATUSES[0], stepIndex: 0, progressPercent: 15 };
    } else if (elapsedSeconds < 120) {
      return { ...this.STATUSES[1], stepIndex: 1, progressPercent: 50 };
    } else if (elapsedSeconds < 240) {
      return { ...this.STATUSES[2], stepIndex: 2, progressPercent: 80 };
    } else {
      return { ...this.STATUSES[3], stepIndex: 3, progressPercent: 100 };
    }
  },

  reorder(orderId) {
    const order = this.getOrderById(orderId);
    if (!order || !order.items || order.items.length === 0) {
      return { success: false, message: 'Order not found.' };
    }

    order.items.forEach(item => {
      Cart.addToCart(item.foodId, item.quantity);
    });

    return { success: true, count: order.items.length };
  }
};
