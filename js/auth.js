/**
 * FoodieHub — Authentication Layer
 */

const Auth = {
  getCurrentUser() {
    return Storage.getSession();
  },

  isLoggedIn() {
    return !!this.getCurrentUser();
  },

  getCurrentUserId() {
    const user = this.getCurrentUser();
    return user ? user.id : 'guest';
  },

  registerUser(name, email, password) {
    if (!name || !email || !password) {
      return { success: false, message: 'All fields are required.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = Storage.getUsers();

    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: 'u_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 4),
      name: name.trim(),
      email: cleanEmail,
      password: password, // Note: In pure client demo, stored as string
      createdAt: new Date().toISOString()
    };

    Storage.addUser(newUser);
    this.startSession(newUser);
    return { success: true, user: newUser };
  },

  loginUser(email, password) {
    if (!email || !password) {
      return { success: false, message: 'Please enter both email and password.' };
    }

    const cleanEmail = email.trim().toLowerCase();
    const users = Storage.getUsers();
    const user = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!user) {
      return { success: false, message: 'No account found with this email address.' };
    }

    if (user.password !== password) {
      return { success: false, message: 'Incorrect password. Please try again.' };
    }

    this.startSession(user);
    return { success: true, user };
  },

  loginDemoUser() {
    const demoUser = {
      id: 'u_demo',
      name: 'Aarav Sharma',
      email: 'aarav@example.com',
      password: 'password123',
      createdAt: new Date().toISOString()
    };

    const users = Storage.getUsers();
    if (!users.some(u => u.email === demoUser.email)) {
      Storage.addUser(demoUser);
    }

    this.startSession(demoUser);
    return { success: true, user: demoUser };
  },

  startSession(user) {
    Storage.setSession(user);
    // Merge guest cart into user cart
    this.mergeGuestCart(user.id);
  },

  mergeGuestCart(userId) {
    const guestCart = Storage.getCart('guest');
    if (guestCart && guestCart.length > 0) {
      const userCart = Storage.getCart(userId) || [];
      guestCart.forEach(gItem => {
        const existing = userCart.find(uItem => uItem.foodId === gItem.foodId);
        if (existing) {
          existing.quantity += gItem.quantity;
        } else {
          userCart.push(gItem);
        }
      });
      Storage.saveCart(userId, userCart);
      Storage.clearCart('guest');
    }
  },

  logoutUser() {
    Storage.clearSession();
  }
};
