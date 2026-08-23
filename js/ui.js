/**
 * FoodieHub — Shared UI Helpers & Component Renderers
 */

const UI = {
  // Toast Notification System
  showToast(title, message = '', type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = '✅';
    if (type === 'error') icon = '⚠️';
    if (type === 'info') icon = 'ℹ️';

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        ${message ? `<div class="toast-message">${message}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      toast.remove();
    });

    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.animation = 'slideInRight 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
      }
    }, 3500);
  },

  // Food Card HTML Generator
  renderFoodCard(item) {
    const dietBadge = item.isVeg
      ? `<span class="diet-badge veg" title="Vegetarian"></span>`
      : `<span class="diet-badge non-veg" title="Non-Vegetarian"></span>`;

    return `
      <div class="food-card" data-id="${item.id}">
        <div class="food-card-img-wrap">
          <img src="${item.image}" alt="${item.name}" class="food-card-img" loading="lazy" />
          <div class="card-top-badges">
            <span class="category-tag">${item.categoryName}</span>
            <span class="rating-badge">
              <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              ${item.rating}
            </span>
          </div>
        </div>
        <div class="food-card-content">
          <div class="food-card-header">
            <a href="details.html?id=${item.id}" class="food-card-title" title="${item.name}">${item.name}</a>
            ${dietBadge}
          </div>
          <p class="food-card-desc">${item.description}</p>
          <div class="food-card-meta">
            <span>⏱️ ${item.prepTime}</span>
            <span>🔥 ${item.calories}</span>
          </div>
          <div class="food-card-footer">
            <div class="food-card-price">$${item.price.toFixed(2)}</div>
            <button class="btn-card-add" data-add-id="${item.id}" aria-label="Add ${item.name} to cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Add
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // Food Grid Renderer
  renderFoodGrid(items, containerEl) {
    if (!containerEl) return;
    if (!items || items.length === 0) {
      containerEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">🔍</div>
          <h3 class="empty-state-title">No Dishes Found</h3>
          <p class="empty-state-desc">We couldn't find any dishes matching your filters or search query.</p>
          <button class="btn btn-outline" id="btn-reset-filters">Clear All Filters</button>
        </div>
      `;
      const resetBtn = containerEl.querySelector('#btn-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (typeof onResetFilters === 'function') onResetFilters();
        });
      }
      return;
    }

    containerEl.innerHTML = items.map(item => this.renderFoodCard(item)).join('');
    this.bindCardAddButtons(containerEl);
  },

  // Attach add-to-cart handlers
  bindCardAddButtons(containerEl) {
    const addBtns = containerEl.querySelectorAll('[data-add-id]');
    addBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const foodId = btn.getAttribute('data-add-id');
        const food = getFoodItemById(foodId);
        if (food && Cart.addToCart(foodId, 1)) {
          this.showToast(`Added to Cart!`, `${food.name} is in your cart`, 'success');
        }
      });
    });
  },

  // Header & Mobile Nav Auth State Update
  renderNavbarAuth() {
    const user = Auth.getCurrentUser();
    const authContainers = document.querySelectorAll('.header-auth-slot');
    const mobileProfileLink = document.querySelector('#mobile-profile-link');

    authContainers.forEach(container => {
      if (user) {
        const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'U';
        container.innerHTML = `
          <div class="user-menu-wrap">
            <button class="user-pill-btn" id="user-menu-trigger" aria-expanded="false">
              <div class="user-avatar-sm">${initials}</div>
              <span>${user.name.split(' ')[0]}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="dropdown-menu" id="user-dropdown">
              <a href="dashboard.html" class="dropdown-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                Dashboard
              </a>
              <a href="orders.html" class="dropdown-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                Order History
              </a>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" id="btn-logout" style="color: var(--danger); width: 100%;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                Log Out
              </button>
            </div>
          </div>
        `;

        const trigger = container.querySelector('#user-menu-trigger');
        const dropdown = container.querySelector('#user-dropdown');
        const logoutBtn = container.querySelector('#btn-logout');

        if (trigger && dropdown) {
          trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
          });

          document.addEventListener('click', () => {
            dropdown.classList.remove('show');
          });
        }

        if (logoutBtn) {
          logoutBtn.addEventListener('click', () => {
            Auth.logoutUser();
            UI.showToast('Logged Out', 'You have been successfully logged out.', 'info');
            setTimeout(() => {
              window.location.reload();
            }, 500);
          });
        }
      } else {
        container.innerHTML = `
          <a href="login.html" class="btn btn-sm btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
            Sign In
          </a>
        `;
      }
    });

    if (mobileProfileLink) {
      mobileProfileLink.href = user ? 'dashboard.html' : 'login.html';
    }
  },

  // Highlight active link in navigation
  highlightActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .bottom-nav-item');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
};
