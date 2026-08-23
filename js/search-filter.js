/**
 * FoodieHub — Multi-Facet Search & Filter Logic
 */

const FilterManager = {
  activeCategory: 'all',
  searchQuery: '',
  vegOnly: false,
  sortBy: 'popular',

  setCategory(category) {
    this.activeCategory = category || 'all';
    return this.applyFilters();
  },

  setSearchQuery(query) {
    this.searchQuery = (query || '').trim().toLowerCase();
    return this.applyFilters();
  },

  setVegOnly(isVeg) {
    this.vegOnly = !!isVeg;
    return this.applyFilters();
  },

  setSortBy(sort) {
    this.sortBy = sort || 'popular';
    return this.applyFilters();
  },

  reset() {
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.vegOnly = false;
    this.sortBy = 'popular';
    return this.applyFilters();
  },

  applyFilters() {
    let items = [...getAllFoodItems()];

    // 1. Category Filter
    if (this.activeCategory && this.activeCategory !== 'all') {
      items = items.filter(item => item.category === this.activeCategory);
    }

    // 2. Veg Only Filter
    if (this.vegOnly) {
      items = items.filter(item => item.isVeg === true);
    }

    // 3. Search Query Filter (name, description, ingredients)
    if (this.searchQuery) {
      items = items.filter(item => {
        const matchName = item.name.toLowerCase().includes(this.searchQuery);
        const matchDesc = item.description.toLowerCase().includes(this.searchQuery);
        const matchCat = item.categoryName.toLowerCase().includes(this.searchQuery);
        const matchIngr = item.ingredients && item.ingredients.some(ing => ing.toLowerCase().includes(this.searchQuery));
        return matchName || matchDesc || matchCat || matchIngr;
      });
    }

    // 4. Sorting
    switch (this.sortBy) {
      case 'rating':
        items.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
      default:
        items.sort((a, b) => {
          if (a.isPopular === b.isPopular) return b.rating - a.rating;
          return a.isPopular ? -1 : 1;
        });
        break;
    }

    return items;
  }
};
