/**
 * FoodieHub — Main Application Orchestrator & Router
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global common initialization
  Theme.init();
  Cart.syncBadge();
  UI.renderNavbarAuth();
  UI.highlightActiveNav();

  // Page-specific routing
  const path = window.location.pathname.split('/').pop() || 'index.html';

  if (path === 'index.html' || path === '') {
    initHomePage();
  } else if (path === 'menu.html') {
    initMenuPage();
  } else if (path === 'details.html') {
    initDetailsPage();
  } else if (path === 'cart.html') {
    initCartPage();
  } else if (path === 'login.html') {
    initLoginPage();
  } else if (path === 'signup.html') {
    initSignupPage();
  } else if (path === 'dashboard.html') {
    initDashboardPage();
  } else if (path === 'orders.html') {
    initOrdersPage();
  }
});

/* ==========================================================================
   1. Home Page Initialization
   ========================================================================== */
function initHomePage() {
  const featuredGrid = document.querySelector('#featured-dishes-grid');
  if (featuredGrid) {
    const featuredItems = getFeaturedFoodItems().slice(0, 6);
    UI.renderFoodGrid(featuredItems, featuredGrid);
  }

  // Hero search form redirect to menu
  const heroSearchForm = document.querySelector('#hero-search-form');
  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = heroSearchForm.querySelector('input');
      const query = input ? input.value.trim() : '';
      window.location.href = query ? `menu.html?q=${encodeURIComponent(query)}` : 'menu.html';
    });
  }
}

/* ==========================================================================
   2. Menu Page Initialization
   ========================================================================== */
function initMenuPage() {
  const menuGrid = document.querySelector('#menu-grid');
  const searchInput = document.querySelector('#menu-search-input');
  const categoryContainer = document.querySelector('#category-pills');
  const dietToggleBtn = document.querySelector('#diet-toggle-btn');
  const sortSelect = document.querySelector('#sort-select');

  // Check URL params
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category') || 'all';
  const initialQuery = urlParams.get('q') || '';

  // Render category pills
  if (categoryContainer) {
    const categories = getCategories();
    categoryContainer.innerHTML = categories.map(cat => `
      <button class="category-pill ${cat.id === initialCategory ? 'active' : ''}" data-cat="${cat.id}">
        <span class="pill-icon">${cat.icon}</span>
        <span>${cat.name}</span>
      </button>
    `).join('');

    categoryContainer.querySelectorAll('.category-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        categoryContainer.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const catId = pill.getAttribute('data-cat');
        const filtered = FilterManager.setCategory(catId);
        UI.renderFoodGrid(filtered, menuGrid);
      });
    });
  }

  // Live search input
  if (searchInput) {
    if (initialQuery) {
      searchInput.value = initialQuery;
      FilterManager.setSearchQuery(initialQuery);
    }

    searchInput.addEventListener('input', (e) => {
      const filtered = FilterManager.setSearchQuery(e.target.value);
      UI.renderFoodGrid(filtered, menuGrid);
    });
  }

  // Diet toggle (Veg only)
  if (dietToggleBtn) {
    dietToggleBtn.addEventListener('click', () => {
      dietToggleBtn.classList.toggle('active');
      const isVeg = dietToggleBtn.classList.contains('active');
      const filtered = FilterManager.setVegOnly(isVeg);
      UI.renderFoodGrid(filtered, menuGrid);
    });
  }

  // Sort select
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const filtered = FilterManager.setSortBy(e.target.value);
      UI.renderFoodGrid(filtered, menuGrid);
    });
  }

  // Initial Filter Application
  FilterManager.setCategory(initialCategory);
  if (initialQuery) FilterManager.setSearchQuery(initialQuery);
  const initialItems = FilterManager.applyFilters();
  UI.renderFoodGrid(initialItems, menuGrid);

  // Global reset handler
  window.onResetFilters = () => {
    if (searchInput) searchInput.value = '';
    if (dietToggleBtn) dietToggleBtn.classList.remove('active');
    if (sortSelect) sortSelect.value = 'popular';
    if (categoryContainer) {
      categoryContainer.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
      const allPill = categoryContainer.querySelector('[data-cat="all"]');
      if (allPill) allPill.classList.add('active');
    }
    const resetItems = FilterManager.reset();
    UI.renderFoodGrid(resetItems, menuGrid);
  };
}

/* ==========================================================================
   3. Food Details Page Initialization
   ========================================================================== */
function initDetailsPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const foodId = urlParams.get('id') || 'f_001';
  const food = getFoodItemById(foodId);

  const container = document.querySelector('#food-details-container');
  if (!food) {
    if (container) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🍽️</div>
          <h2 class="empty-state-title">Dish Not Found</h2>
          <p class="empty-state-desc">The requested food item does not exist or has been removed.</p>
          <a href="menu.html" class="btn btn-primary">Browse Full Menu</a>
        </div>
      `;
    }
    return;
  }

  // Set Page Title
  document.title = `${food.name} — FoodieHub`;

  if (container) {
    const dietBadge = food.isVeg
      ? `<span class="diet-badge veg" title="Vegetarian"></span> <span style="font-weight:600; color:var(--veg-color)">Vegetarian</span>`
      : `<span class="diet-badge non-veg" title="Non-Vegetarian"></span> <span style="font-weight:600; color:var(--nonveg-color)">Non-Vegetarian</span>`;

    container.innerHTML = `
      <div style="margin-bottom: 24px;">
        <a href="menu.html" class="btn btn-sm btn-secondary" style="gap:6px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Menu
        </a>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 40px; align-items: start; background: var(--bg-surface); padding: 32px; border-radius: var(--radius-xl); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
        <div style="position: relative; border-radius: var(--radius-lg); overflow: hidden; background: var(--bg-surface-alt);">
          <img src="${food.image}" alt="${food.name}" style="width: 100%; height: 380px; object-fit: cover;" />
          <div style="position: absolute; top: 16px; left: 16px; display: flex; gap: 8px;">
            <span class="category-tag">${food.categoryName}</span>
          </div>
        </div>

        <div>
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            ${dietBadge}
            <span class="rating-badge">
              <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              ${food.rating} (${food.reviewsCount} reviews)
            </span>
          </div>

          <h1 style="font-size: 2.2rem; margin-bottom: 14px;">${food.name}</h1>
          <div style="font-size: 1.8rem; font-weight: 800; color: var(--primary); margin-bottom: 20px; font-family: 'Poppins', sans-serif;">
            $<span id="details-item-price">${food.price.toFixed(2)}</span>
          </div>

          <p style="color: var(--text-muted); font-size: 1.05rem; line-height: 1.7; margin-bottom: 24px;">
            ${food.longDescription || food.description}
          </p>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 28px; background: var(--bg-surface-alt); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); text-align: center;">
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">Prep Time</div>
              <div style="font-weight: 700; color: var(--text-main);">${food.prepTime}</div>
            </div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">Calories</div>
              <div style="font-weight: 700; color: var(--text-main);">${food.calories}</div>
            </div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">Protein</div>
              <div style="font-weight: 700; color: var(--text-main);">${food.nutrition ? food.nutrition.protein : '20g'}</div>
            </div>
          </div>

          ${food.ingredients ? `
            <div style="margin-bottom: 28px;">
              <h4 style="font-size: 0.95rem; margin-bottom: 10px;">Key Ingredients</h4>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${food.ingredients.map(ing => `<span style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); padding: 4px 10px; border-radius: var(--radius-full); font-size: 0.82rem; font-weight: 500;">${ing}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 20px; border-top: 1px solid var(--border-color);">
            <div class="qty-stepper">
              <button class="qty-btn" id="details-qty-minus">-</button>
              <span class="qty-val" id="details-qty-val">1</span>
              <button class="qty-btn" id="details-qty-plus">+</button>
            </div>

            <button class="btn btn-primary btn-lg" id="details-add-cart-btn" style="flex: 1; min-width: 200px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              Add to Cart • $<span id="details-total-price">${food.price.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Related Items Section -->
      <div style="margin-top: 60px;">
        <div class="section-header">
          <div>
            <h2 class="section-title">You Might Also Like</h2>
            <p class="section-subtitle">Complementary dishes from ${food.categoryName}</p>
          </div>
        </div>
        <div class="food-grid" id="related-dishes-grid"></div>
      </div>
    `;

    // Quantity Stepper Logic
    let currentQty = 1;
    const qtyValEl = container.querySelector('#details-qty-val');
    const totalPriceEl = container.querySelector('#details-total-price');
    const minusBtn = container.querySelector('#details-qty-minus');
    const plusBtn = container.querySelector('#details-qty-plus');
    const addBtn = container.querySelector('#details-add-cart-btn');

    const updatePrice = () => {
      qtyValEl.textContent = currentQty;
      totalPriceEl.textContent = (food.price * currentQty).toFixed(2);
    };

    minusBtn.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        updatePrice();
      }
    });

    plusBtn.addEventListener('click', () => {
      currentQty++;
      updatePrice();
    });

    addBtn.addEventListener('click', () => {
      Cart.addToCart(food.id, currentQty);
      UI.showToast('Added to Cart!', `${currentQty}x ${food.name} added to your cart.`, 'success');
    });

    // Render Related Dishes
    const relatedGrid = container.querySelector('#related-dishes-grid');
    if (relatedGrid) {
      const related = getAllFoodItems()
        .filter(item => item.category === food.category && item.id !== food.id)
        .slice(0, 3);
      UI.renderFoodGrid(related.length ? related : getFeaturedFoodItems().slice(0, 3), relatedGrid);
    }
  }
}

/* ==========================================================================
   4. Cart Page Initialization
   ========================================================================== */
function initCartPage() {
  const container = document.querySelector('#cart-page-content');
  if (!container) return;

  function renderCart() {
    const items = Cart.getCartItems();
    const totals = Cart.calculateTotals();

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="background: var(--bg-surface); padding: 60px 24px; border-radius: var(--radius-xl); border: 1px solid var(--border-color);">
          <div class="empty-state-icon">🛒</div>
          <h2 class="empty-state-title">Your Cart is Empty</h2>
          <p class="empty-state-desc">Looks like you haven't added any mouth-watering dishes to your cart yet.</p>
          <a href="menu.html" class="btn btn-primary btn-lg">Explore Menu</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="cart-layout">
        <!-- Cart Items List -->
        <div>
          <div class="cart-items-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid var(--border-color);">
              <h2 style="font-size: 1.4rem;">Order Items (${totals.itemCount})</h2>
              <button id="btn-clear-cart" style="font-size: 0.85rem; color: var(--danger); font-weight: 600; cursor: pointer;">Clear Cart</button>
            </div>

            <div id="cart-items-list">
              ${items.map(item => `
                <div class="cart-item-row" data-food-id="${item.foodId}">
                  <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
                  <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price-unit">$${item.price.toFixed(2)} each</div>
                  </div>
                  <div class="qty-stepper">
                    <button class="qty-btn btn-qty-minus" data-id="${item.foodId}">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn btn-qty-plus" data-id="${item.foodId}">+</button>
                  </div>
                  <div class="cart-item-subtotal">$${(item.price * item.quantity).toFixed(2)}</div>
                  <button class="cart-item-remove btn-item-remove" data-id="${item.foodId}" title="Remove Item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Delivery Address & Notes -->
          <div class="cart-items-card" style="margin-top: 24px;">
            <h3 style="font-size: 1.15rem; margin-bottom: 16px;">Delivery Details</h3>
            <div class="form-group">
              <label class="form-label">Delivery Address</label>
              <input type="text" class="form-input" id="delivery-address" value="142 Market Street, Suite 4B" placeholder="Enter your full street address" />
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="tel" class="form-input" id="delivery-phone" value="+1 (555) 234-5678" placeholder="Contact number for driver" />
            </div>
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label">Cooking / Delivery Instructions (Optional)</label>
              <input type="text" class="form-input" id="delivery-notes" placeholder="e.g. Please leave at door, extra napkins" />
            </div>
          </div>
        </div>

        <!-- Summary & Checkout Box -->
        <div>
          <div class="order-summary-card">
            <h3 class="summary-title">Bill Details</h3>

            <div class="summary-row">
              <span>Item Subtotal</span>
              <span>$${totals.subtotal.toFixed(2)}</span>
            </div>

            <div class="summary-row">
              <span>Delivery Fee ${totals.subtotal >= 35 ? '(Free over $35)' : ''}</span>
              <span>${totals.deliveryFee === 0 ? '<span style="color: var(--success); font-weight:700;">FREE</span>' : `$${totals.deliveryFee.toFixed(2)}`}</span>
            </div>

            <div class="summary-row">
              <span>Taxes & GST (5%)</span>
              <span>$${totals.tax.toFixed(2)}</span>
            </div>

            ${totals.discount > 0 ? `
              <div class="summary-row discount-row">
                <span>Discount (${totals.activeCoupon})</span>
                <span>-$${totals.discount.toFixed(2)}</span>
              </div>
            ` : ''}

            <!-- Promo Code Section -->
            <div style="margin: 18px 0;">
              <div style="font-size: 0.85rem; font-weight: 600; margin-bottom: 6px;">Have a Promo Code?</div>
              <div class="coupon-box">
                <input type="text" class="coupon-input" id="coupon-input" placeholder="e.g. FOODIE50" value="${totals.activeCoupon || ''}" />
                <button class="btn btn-secondary btn-sm" id="btn-apply-coupon">${totals.activeCoupon ? 'Applied' : 'Apply'}</button>
              </div>
              <div class="promo-tag-list">
                <span class="promo-chip" data-code="FOODIE50">🎁 FOODIE50 (50% OFF)</span>
                <span class="promo-chip" data-code="WELCOME20">🏷️ WELCOME20 (20% OFF)</span>
                <span class="promo-chip" data-code="FREEDEL">🛵 FREEDEL (Free Delivery)</span>
              </div>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-total-row">
              <span>To Pay</span>
              <span style="color: var(--primary);">$${totals.grandTotal.toFixed(2)}</span>
            </div>

            <button class="btn btn-primary btn-block btn-lg" id="btn-place-order">
              Place Order • $${totals.grandTotal.toFixed(2)}
            </button>

            <div style="text-align: center; margin-top: 14px; font-size: 0.8rem; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 6px;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              Safe & Secure In-Browser Checkout
            </div>
          </div>
        </div>
      </div>
    `;

    // Event Bindings
    // Quantity Plus
    container.querySelectorAll('.btn-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(i => i.foodId === id);
        if (item) {
          Cart.updateQuantity(id, item.quantity + 1);
          renderCart();
        }
      });
    });

    // Quantity Minus
    container.querySelectorAll('.btn-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(i => i.foodId === id);
        if (item) {
          Cart.updateQuantity(id, item.quantity - 1);
          renderCart();
        }
      });
    });

    // Remove Item
    container.querySelectorAll('.btn-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        Cart.removeFromCart(id);
        UI.showToast('Item Removed', 'Dish was removed from your cart.', 'info');
        renderCart();
      });
    });

    // Clear Cart
    const clearBtn = container.querySelector('#btn-clear-cart');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your cart?')) {
          Cart.clearCart();
          renderCart();
          UI.showToast('Cart Cleared', 'All items removed.', 'info');
        }
      });
    }

    // Apply Coupon
    const couponInput = container.querySelector('#coupon-input');
    const applyCouponBtn = container.querySelector('#btn-apply-coupon');
    if (applyCouponBtn && couponInput) {
      applyCouponBtn.addEventListener('click', () => {
        const code = couponInput.value;
        const res = Cart.applyCoupon(code);
        if (res.success) {
          UI.showToast('Coupon Applied!', res.message, 'success');
          renderCart();
        } else {
          UI.showToast('Coupon Error', res.message, 'error');
        }
      });
    }

    // Coupon chips click
    container.querySelectorAll('.promo-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const code = chip.getAttribute('data-code');
        if (couponInput) couponInput.value = code;
        const res = Cart.applyCoupon(code);
        if (res.success) {
          UI.showToast('Coupon Applied!', res.message, 'success');
          renderCart();
        }
      });
    });

    // Place Order
    const placeOrderBtn = container.querySelector('#btn-place-order');
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener('click', () => {
        if (!Auth.isLoggedIn()) {
          UI.showToast('Please Sign In', 'Redirecting to login to complete your order...', 'info');
          setTimeout(() => {
            window.location.href = 'login.html?redirect=cart.html';
          }, 800);
          return;
        }

        const address = container.querySelector('#delivery-address').value;
        const phone = container.querySelector('#delivery-phone').value;
        const notes = container.querySelector('#delivery-notes').value;

        const res = Orders.createOrder({ address, phone, notes });
        if (res.success) {
          UI.showToast('Order Placed Successfully! 🎉', `Order #${res.order.id} is being prepared!`, 'success');
          setTimeout(() => {
            window.location.href = 'orders.html';
          }, 1000);
        } else {
          UI.showToast('Order Error', res.message, 'error');
        }
      });
    }
  }

  renderCart();
}

/* ==========================================================================
   5. Login Page Initialization
   ========================================================================== */
function initLoginPage() {
  const form = document.querySelector('#login-form');
  const demoBtn = document.querySelector('#btn-demo-login');
  const emailInput = document.querySelector('#login-email');
  const passwordInput = document.querySelector('#login-password');
  const errorEl = document.querySelector('#login-error');

  const urlParams = new URLSearchParams(window.location.search);
  const redirect = urlParams.get('redirect') || 'dashboard.html';

  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      Auth.loginDemoUser();
      UI.showToast('Demo Login Active', 'Logged in as Aarav Sharma.', 'success');
      setTimeout(() => {
        window.location.href = redirect;
      }, 500);
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      const res = Auth.loginUser(email, password);
      if (res.success) {
        UI.showToast('Welcome back!', `Signed in as ${res.user.name}`, 'success');
        setTimeout(() => {
          window.location.href = redirect;
        }, 500);
      } else {
        if (errorEl) {
          errorEl.textContent = res.message;
          errorEl.classList.add('show');
        } else {
          UI.showToast('Login Failed', res.message, 'error');
        }
      }
    });
  }
}

/* ==========================================================================
   6. Signup Page Initialization
   ========================================================================== */
function initSignupPage() {
  const form = document.querySelector('#signup-form');
  const nameInput = document.querySelector('#signup-name');
  const emailInput = document.querySelector('#signup-email');
  const passwordInput = document.querySelector('#signup-password');
  const confirmPasswordInput = document.querySelector('#signup-confirm-password');
  const errorEl = document.querySelector('#signup-error');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;

      if (password !== confirmPassword) {
        if (errorEl) {
          errorEl.textContent = 'Passwords do not match.';
          errorEl.classList.add('show');
        }
        return;
      }

      if (password.length < 6) {
        if (errorEl) {
          errorEl.textContent = 'Password must be at least 6 characters.';
          errorEl.classList.add('show');
        }
        return;
      }

      const res = Auth.registerUser(name, email, password);
      if (res.success) {
        UI.showToast('Account Created! 🎉', `Welcome to FoodieHub, ${res.user.name}!`, 'success');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 600);
      } else {
        if (errorEl) {
          errorEl.textContent = res.message;
          errorEl.classList.add('show');
        }
      }
    });
  }
}

/* ==========================================================================
   7. Dashboard Page Initialization
   ========================================================================== */
function initDashboardPage() {
  const user = Auth.getCurrentUser();
  if (!user) {
    window.location.href = 'login.html?redirect=dashboard.html';
    return;
  }

  const container = document.querySelector('#dashboard-content');
  if (!container) return;

  const orders = Orders.getUserOrders(user.id);
  const totalSpent = orders.reduce((acc, o) => acc + o.total, 0);
  const points = Math.floor(totalSpent * 10);
  const latestOrder = orders.length > 0 ? orders[0] : null;

  container.innerHTML = `
    <div style="background: linear-gradient(135deg, var(--bg-surface), var(--bg-surface-alt)); padding: 36px; border-radius: var(--radius-xl); border: 1px solid var(--border-color); margin-bottom: 32px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
      <div style="display: flex; align-items: center; gap: 20px;">
        <div style="width: 72px; height: 72px; border-radius: var(--radius-full); background: linear-gradient(135deg, var(--primary), #FF8552); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800; box-shadow: 0 4px 14px var(--primary-glow);">
          ${user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
        </div>
        <div>
          <h1 style="font-size: 1.8rem; margin-bottom: 4px;">Welcome, ${user.name} 👋</h1>
          <p style="color: var(--text-muted); font-size: 0.95rem;">${user.email} • Member since ${new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
        </div>
      </div>

      <button id="btn-dash-logout" class="btn btn-outline btn-sm" style="color: var(--danger); border-color: var(--danger);">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
        Sign Out
      </button>
    </div>

    <!-- Quick Stats Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 36px;">
      <div style="background: var(--bg-surface); padding: 22px; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">Total Orders Placed</div>
        <div style="font-size: 2rem; font-weight: 800; color: var(--text-main); font-family: 'Poppins';">${orders.length}</div>
      </div>
      <div style="background: var(--bg-surface); padding: 22px; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">Total Amount Spent</div>
        <div style="font-size: 2rem; font-weight: 800; color: var(--primary); font-family: 'Poppins';">$${totalSpent.toFixed(2)}</div>
      </div>
      <div style="background: var(--bg-surface); padding: 22px; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 6px;">Foodie Rewards Points</div>
        <div style="font-size: 2rem; font-weight: 800; color: var(--success); font-family: 'Poppins';">⭐ ${points}</div>
      </div>
    </div>

    <!-- Latest Order Live Status Card -->
    ${latestOrder ? `
      <div style="background: var(--bg-surface); padding: 28px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); margin-bottom: 36px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div>
            <span class="badge-tag">Recent Order Status</span>
            <h3 style="font-size: 1.25rem;">Order #${latestOrder.id}</h3>
          </div>
          <a href="orders.html" class="btn btn-outline btn-sm">View All Orders</a>
        </div>
        <div id="latest-order-tracker"></div>
      </div>
    ` : ''}

    <!-- Quick Action Hub -->
    <div class="section-header">
      <h3 style="font-size: 1.3rem;">Quick Shortcuts</h3>
    </div>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px;">
      <a href="menu.html" style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); display: flex; align-items: center; gap: 16px; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="width: 48px; height: 48px; border-radius: var(--radius-md); background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">🍽️</div>
        <div>
          <div style="font-weight: 700; color: var(--text-main);">Browse Menu</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Explore 16+ delicious dishes</div>
        </div>
      </a>

      <a href="cart.html" style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); display: flex; align-items: center; gap: 16px; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="width: 48px; height: 48px; border-radius: var(--radius-md); background: var(--success-bg); color: var(--success); display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">🛒</div>
        <div>
          <div style="font-weight: 700; color: var(--text-main);">View Active Cart</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${Cart.getCartCount()} items ready for checkout</div>
        </div>
      </a>

      <a href="orders.html" style="background: var(--bg-surface); padding: 24px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); display: flex; align-items: center; gap: 16px; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
        <div style="width: 48px; height: 48px; border-radius: var(--radius-md); background: var(--info-bg); color: var(--info); display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">📜</div>
        <div>
          <div style="font-weight: 700; color: var(--text-main);">Order History</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Track & reorder your favorites</div>
        </div>
      </a>
    </div>
  `;

  // Render tracker for latest order
  if (latestOrder) {
    const trackerContainer = container.querySelector('#latest-order-tracker');
    if (trackerContainer) {
      renderTrackerElement(latestOrder, trackerContainer);
    }
  }

  // Dashboard Logout
  const dashLogoutBtn = container.querySelector('#btn-dash-logout');
  if (dashLogoutBtn) {
    dashLogoutBtn.addEventListener('click', () => {
      Auth.logoutUser();
      UI.showToast('Logged Out', 'Signed out from FoodieHub.', 'info');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 500);
    });
  }
}

/* ==========================================================================
   8. Orders Page Initialization
   ========================================================================== */
function initOrdersPage() {
  const user = Auth.getCurrentUser();
  if (!user) {
    window.location.href = 'login.html?redirect=orders.html';
    return;
  }

  const container = document.querySelector('#orders-list-container');
  if (!container) return;

  function renderOrdersList() {
    const orders = Orders.getUserOrders(user.id);

    if (!orders || orders.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="background: var(--bg-surface); padding: 60px 24px; border-radius: var(--radius-xl); border: 1px solid var(--border-color);">
          <div class="empty-state-icon">📦</div>
          <h2 class="empty-state-title">No Orders Yet</h2>
          <p class="empty-state-desc">You haven't placed any orders with FoodieHub yet.</p>
          <a href="menu.html" class="btn btn-primary btn-lg">Start Ordering Now</a>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map(order => {
      const orderDate = new Date(order.placedAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });

      return `
        <div class="cart-items-card" style="margin-bottom: 24px;" data-order-id="${order.id}">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color);">
            <div>
              <div style="font-size: 1.25rem; font-weight: 700; font-family: 'Poppins';">Order #${order.id}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted);">Placed on ${orderDate}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 14px;">
              <div style="font-size: 1.3rem; font-weight: 800; color: var(--primary); font-family: 'Poppins';">$${order.total.toFixed(2)}</div>
              <button class="btn btn-primary btn-sm btn-reorder" data-reorder-id="${order.id}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>
                Reorder
              </button>
            </div>
          </div>

          <!-- Live Status Timeline -->
          <div class="order-tracker-slot" data-tracker-id="${order.id}"></div>

          <!-- Item list breakdown -->
          <div style="margin-top: 20px; background: var(--bg-surface-alt); padding: 16px; border-radius: var(--radius-md);">
            <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 10px; color: var(--text-muted);">ITEMS ORDERED</div>
            ${order.items.map(item => `
              <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.92rem; padding: 6px 0;">
                <span>${item.quantity}x ${item.name}</span>
                <span style="font-weight: 600;">$${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            `).join('')}
            
            <div style="border-top: 1px solid var(--border-color); margin-top: 10px; padding-top: 10px; font-size: 0.85rem; color: var(--text-muted); display: flex; justify-content: space-between;">
              <span>Delivering to: ${order.deliveryAddress}</span>
              <span>Paid via ${order.paymentMethod}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Render tracker for each order
    orders.forEach(order => {
      const slot = container.querySelector(`[data-tracker-id="${order.id}"]`);
      if (slot) renderTrackerElement(order, slot);
    });

    // Bind Reorder Buttons
    container.querySelectorAll('.btn-reorder').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderId = btn.getAttribute('data-reorder-id');
        const res = Orders.reorder(orderId);
        if (res.success) {
          UI.showToast('Added to Cart! 🛒', `${res.count} items from Order #${orderId} loaded into your cart.`, 'success');
          setTimeout(() => {
            window.location.href = 'cart.html';
          }, 600);
        }
      });
    });
  }

  renderOrdersList();

  // Periodically refresh order status every 15 seconds to simulate live progression
  setInterval(() => {
    const orders = Orders.getUserOrders(user.id);
    orders.forEach(order => {
      const slot = container.querySelector(`[data-tracker-id="${order.id}"]`);
      if (slot) renderTrackerElement(order, slot);
    });
  }, 15000);
}

// Helper: Render Status Tracker Timeline
function renderTrackerElement(order, containerEl) {
  const currentStatus = Orders.getOrderCurrentStatus(order);
  const steps = Orders.STATUSES;

  containerEl.innerHTML = `
    <div class="order-tracker">
      <div class="tracker-progress-bar" style="width: ${currentStatus.progressPercent}%;"></div>
      ${steps.map((step, idx) => {
        const isCompleted = idx < currentStatus.stepIndex;
        const isActive = idx === currentStatus.stepIndex;
        return `
          <div class="tracker-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}">
            <div class="tracker-dot">
              ${isCompleted ? '✓' : step.icon}
            </div>
            <div class="tracker-label">${step.label}</div>
          </div>
        `;
      }).join('')}
    </div>
    <div style="text-align: center; font-size: 0.88rem; color: var(--text-muted);">
      <strong>Current Status:</strong> ${currentStatus.description}
    </div>
  `;
}
