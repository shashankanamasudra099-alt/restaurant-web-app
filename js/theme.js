/**
 * FoodieHub — Theme Management (Light / Dark Mode)
 */

const Theme = {
  init() {
    const savedTheme = Storage.getTheme();
    this.applyTheme(savedTheme);
    this.bindToggles();
  },

  applyTheme(theme) {
    const targetTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', targetTheme);
    Storage.setTheme(targetTheme);
    this.updateToggleIcons(targetTheme);
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
    if (typeof UI !== 'undefined' && UI.showToast) {
      UI.showToast(next === 'dark' ? 'Dark Mode Enabled' : 'Light Mode Enabled', 'Switched visual theme', 'info');
    }
  },

  updateToggleIcons(theme) {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      if (theme === 'dark') {
        btn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        `;
        btn.setAttribute('title', 'Switch to Light Mode');
      } else {
        btn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        `;
        btn.setAttribute('title', 'Switch to Dark Mode');
      }
    });
  },

  bindToggles() {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleTheme();
      });
    });
  }
};

// Immediate pre-paint execution
(function () {
  const saved = localStorage.getItem('foodiehub_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();
