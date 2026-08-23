# 🍔 FoodieHub — Restaurant Ordering Web Application

> **Web App Development Competition Entry**  
> *Stack: Pure HTML5, Vanilla CSS3, Modern ES6+ JavaScript, LocalStorage (Zero Backend / Serverless Client-Side Application)*

---

## 🌟 1. Executive Summary & Vision

**FoodieHub** is a high-performance, responsive, client-side digital ordering web application crafted for small restaurants, cloud kitchens, and gourmet eateries. It delivers an app-like experience with zero installation hurdles, lightning-fast interactions, and persistent state management entirely in the browser using `LocalStorage`.

---

## 🚀 2. Key Features

- 🎨 **Sleek Light & Dark Mode**: Instant, flicker-free theme switching with persistent user preference.
- 🔍 **Live Search & Multi-Facet Filtering**: Real-time name/ingredient search combined with category pills, veg-only toggling, and multi-criteria sorting (Popularity, Rating, Price).
- 🍕 **Rich Food Details**: Complete nutritional profiles, allergen/ingredient breakdowns, dynamic price multipliers, and smart related dish suggestions.
- 🛒 **Full Cart Management**: Add from multiple entry points, live quantity adjustments, item removals, animated badges, and automatic guest-to-user cart migration upon login.
- 🏷️ **Promo Code Discount Engine**:
  - `FOODIE50`: 50% discount up to $10.00
  - `WELCOME20`: 20% discount up to $5.00
  - `FREEDEL`: Free delivery fee
- 📦 **Live Order Tracking Simulation**:
  - Dynamic status timeline: `Order Placed` ➔ `In Kitchen` ➔ `Out for Delivery` ➔ `Delivered`
  - Real-time progression based on order timestamp.
- 📜 **Order History & 1-Click Reorder**: Review complete receipts and instantly replenish your cart from any past order.
- 👤 **Frictionless Authentication**: Includes a **1-Click Demo Login button** for instant judge evaluations.
- 📱 **Mobile-First UX**: Native-feeling mobile bottom tab bar (Home, Menu, Cart, Orders, Profile).

---

## 📂 3. Application Architecture

```
foodiehub/
├── index.html              # Landing Page (Hero, Category Shortcuts, Featured Items, Value Props)
├── menu.html               # Menu Page (Search, Category Pills, Dietary Filters, Sort, Food Grid)
├── details.html            # Food Details Page (Ingredients, Nutrition, Qty Stepper, Related Dishes)
├── cart.html               # Cart Page (Item List, Qty Modifiers, Coupons, Summary Box, Checkout)
├── login.html              # Login Page (Validation, 1-Click Demo Login, Redirect Memory)
├── signup.html             # Signup Page (Registration with validation, Instant session start)
├── dashboard.html          # User Dashboard (Profile overview, Order metrics, Shortcuts)
├── orders.html             # Order History & Tracking (Expandable orders, Status tracker timeline, Reorder)
├── css/
│   ├── style.css           # Design tokens, reset, typography, responsive layout, nav & footer
│   ├── components.css      # Reusable components: cards, buttons, badges, steppers, toasts, tracker
│   └── themes.css          # Light and Dark theme variable mappings
├── js/
│   ├── data.js             # 16+ rich seed food items across 5 categories with HD imagery & details
│   ├── storage.js          # LocalStorage CRUD abstraction layer
│   ├── auth.js             # Authentication engine (signup, login, demo account, logout)
│   ├── cart.js             # Cart state management, calculations, coupon discounts, badge sync
│   ├── orders.js           # Order creation, live status progression simulator, reorder logic
│   ├── search-filter.js    # Multi-facet filter engine (search query, category pills, veg, sort)
│   ├── theme.js            # Light/Dark mode manager with instant pre-render theme application
│   ├── ui.js               # Shared DOM UI component renderers (cards, toasts, modals, badges)
│   └── main.js             # Page dispatcher and event binders
└── README.md
```

---

## 💾 4. LocalStorage Data Models

### Users (`foodiehub_users`)
```json
[
  {
    "id": "u_demo",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "password": "password123",
    "createdAt": "2026-08-22T18:00:00.000Z"
  }
]
```

### Active Session (`foodiehub_session`)
```json
{
  "id": "u_demo",
  "name": "Aarav Sharma",
  "email": "aarav@example.com"
}
```

### Cart (`foodiehub_cart_<userId>`)
```json
[
  {
    "foodId": "f_001",
    "name": "Artisan Margherita Pizza",
    "price": 12.99,
    "image": "https://images.unsplash.com/...",
    "quantity": 2
  }
]
```

### Orders (`foodiehub_orders`)
```json
[
  {
    "id": "FH-491823",
    "userId": "u_demo",
    "userName": "Aarav Sharma",
    "items": [...],
    "subtotal": 25.98,
    "discount": 10.00,
    "couponCode": "FOODIE50",
    "deliveryFee": 0.00,
    "tax": 1.30,
    "total": 17.28,
    "placedAt": "2026-08-22T18:30:00.000Z",
    "deliveryAddress": "142 Market Street, Suite 4B",
    "paymentMethod": "Credit / Debit Card"
  }
]
```

---

## ⏱️ 5. Competition 2-Minute Demo Script

1. **(0:00 – 0:15) Landing Page & Dark Mode:**  
   Open `index.html`. Click the 🌙 / ☀️ toggle in the header. Point out the smooth dark theme palette and typography.
2. **(0:15 – 0:45) Menu, Search & Filter:**  
   Click **Menu**. Type "Pizza" in the search box, click the **Veg Only** filter, and change sort to **Price: Low to High**.
3. **(0:45 – 1:10) Dish Inspection & Cart Addition:**  
   Click **Artisan Margherita Pizza** to open `details.html`. Increase quantity to 2, check the calories & ingredients, and click **Add to Cart**. Observe the animated cart badge pop.
4. **(1:10 – 1:40) Cart & Promo Codes:**  
   Navigate to **Cart**. Click the `FOODIE50` chip to apply a 50% discount. Adjust quantities using the `+` / `-` stepper and watch the live financial breakdown update in real time.
5. **(1:40 – 2:00) Checkout, Live Tracking & Persistence:**  
   Click **Place Order**. Use the **1-Click Demo Login** button if prompted. Order is placed! Jump to **Orders** to see the live step-by-step progress tracker timeline. Refresh the page to demonstrate 100% LocalStorage persistence. Click **Reorder** to show instant cart replenishment!

---

## 🔒 6. Browser Compatibility & Testing

- Fully functional on all modern browsers (Chrome, Edge, Safari, Firefox).
- 100% responsive across Mobile (375px), Tablet (768px), and Desktop (1440px+).
- Zero build tools or npm installations needed — simply open `index.html` in any browser or launch with any local static HTTP server.
