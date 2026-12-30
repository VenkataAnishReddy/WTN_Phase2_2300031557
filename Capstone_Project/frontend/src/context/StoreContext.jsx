import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/api';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../data/demoData';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('shopease_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [backendOnline, setBackendOnline] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [categories, setCategories] = useState(DEMO_CATEGORIES);
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shopease_demo_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('shopease_demo_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [demoOrders, setDemoOrders] = useState(() => {
    const saved = localStorage.getItem('shopease_demo_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [demoDeliveries, setDemoDeliveries] = useState(() => {
    const saved = localStorage.getItem('shopease_demo_deliveries');
    return saved ? JSON.parse(saved) : {};
  });
  const [demoReviews, setDemoReviews] = useState({
    1: [
      { id: 1, userName: 'Aarav Sharma', rating: 5, comment: 'Incredible sound clarity and noise cancellation. Worth every rupee!', createdAt: new Date().toISOString() },
      { id: 2, userName: 'Priya Patel', rating: 4, comment: 'Super comfortable for long study and work sessions.', createdAt: new Date().toISOString() },
    ],
  });
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Detect if API Gateway is reachable; fall back to clean demo preview mode if offline
  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([api.get('/products'), api.get('/categories')]);
        if (!active) return;
        setBackendOnline(true);
        setDemoMode(false);
        if (prodRes.data?.length) setProducts(prodRes.data);
        if (catRes.data?.length) setCategories(catRes.data);
      } catch {
        if (!active) return;
        setBackendOnline(false);
        setDemoMode(true);
      }
    };
    init();
    return () => { active = false; };
  }, []);

  // Persist demo state
  useEffect(() => {
    if (demoMode) {
      localStorage.setItem('shopease_demo_cart', JSON.stringify(cart));
      localStorage.setItem('shopease_demo_wishlist', JSON.stringify(wishlist));
      localStorage.setItem('shopease_demo_orders', JSON.stringify(demoOrders));
      localStorage.setItem('shopease_demo_deliveries', JSON.stringify(demoDeliveries));
    }
  }, [cart, wishlist, demoOrders, demoDeliveries, demoMode]);

  // Load user cart and wishlist when logged in against live backend
  useEffect(() => {
    if (user && backendOnline && !demoMode) {
      refreshCart();
      refreshWishlist();
    }
  }, [user, backendOnline, demoMode]);

  const refreshCatalog = async () => {
    if (!backendOnline || demoMode) return;
    try {
      const [prodRes, catRes] = await Promise.all([api.get('/products'), api.get('/categories')]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch {
      // keep existing
    }
  };

  const refreshCart = async () => {
    if (!user || !backendOnline || demoMode) return;
    try {
      const res = await api.get('/cart');
      setCart(res.data.items || []);
    } catch {
      // keep existing
    }
  };

  const refreshWishlist = async () => {
    if (!user || !backendOnline || demoMode) return;
    try {
      const res = await api.get('/wishlist');
      setWishlist((res.data || []).map((w) => w.product));
    } catch {
      // keep existing
    }
  };

  const login = async (email, password) => {
    if (backendOnline && !demoMode) {
      const res = await api.post('/auth/login', { email, password });
      const data = res.data;
      localStorage.setItem('shopease_token', data.token);
      localStorage.setItem('shopease_user', JSON.stringify(data));
      setUser(data);
      showToast(`Welcome back, ${data.name}!`);
      return data;
    }

    // Demo preview authentication
    const isAdmin = email.toLowerCase() === 'admin@shopease.com';
    const demoUser = {
      userId: isAdmin ? 1 : 2,
      name: isAdmin ? 'Store Admin' : 'Aarav Sharma',
      email,
      role: isAdmin ? 'ROLE_ADMIN' : 'ROLE_CUSTOMER',
      phone: isAdmin ? '9876543210' : '9123456780',
      address: isAdmin ? 'ShopEase HQ, Hyderabad' : '42 MG Road, Vijayawada',
      token: 'demo-jwt-token',
    };
    localStorage.setItem('shopease_user', JSON.stringify(demoUser));
    setUser(demoUser);
    showToast(`Logged in (${demoMode ? 'Demo Preview' : 'Live'}) as ${demoUser.name}`);
    return demoUser;
  };

  const register = async (form) => {
    if (backendOnline && !demoMode) {
      const res = await api.post('/auth/register', form);
      const data = res.data;
      localStorage.setItem('shopease_token', data.token);
      localStorage.setItem('shopease_user', JSON.stringify(data));
      setUser(data);
      showToast('Account created successfully!');
      return data;
    }

    const demoUser = {
      userId: Date.now(),
      name: form.name,
      email: form.email,
      role: 'ROLE_CUSTOMER',
      phone: form.phone,
      address: form.address,
      token: 'demo-jwt-token',
    };
    localStorage.setItem('shopease_user', JSON.stringify(demoUser));
    setUser(demoUser);
    showToast('Account created (Demo Preview)!');
    return demoUser;
  };

  const logout = () => {
    localStorage.removeItem('shopease_token');
    localStorage.removeItem('shopease_user');
    setUser(null);
    if (!demoMode) {
      setCart([]);
      setWishlist([]);
    }
    showToast('Logged out successfully');
  };

  const addToCart = async (product, quantity = 1) => {
    if (backendOnline && !demoMode && user) {
      await api.post('/cart/items', {
        productId: product.id,
        productName: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity,
      });
      await refreshCart();
      showToast(`Added "${product.name}" to cart`);
      return;
    }

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
        return copy;
      }
      return [
        ...prev,
        {
          id: Date.now() + Math.random(),
          productId: product.id,
          productName: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const updateCartQty = async (itemId, quantity) => {
    if (backendOnline && !demoMode && user) {
      await api.put(`/cart/items/${itemId}`, { quantity });
      await refreshCart();
      return;
    }
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
    } else {
      setCart((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)));
    }
  };

  const removeFromCart = async (itemId) => {
    if (backendOnline && !demoMode && user) {
      await api.delete(`/cart/items/${itemId}`);
      await refreshCart();
      showToast('Removed from cart');
      return;
    }
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    showToast('Removed from cart');
  };

  const clearCart = async () => {
    if (backendOnline && !demoMode && user) {
      await api.delete('/cart');
    }
    setCart([]);
  };

  const toggleWishlist = async (product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (backendOnline && !demoMode && user) {
      if (exists) {
        await api.delete(`/wishlist/${product.id}`);
        showToast('Removed from wishlist');
      } else {
        await api.post(`/wishlist/${product.id}`);
        showToast('Added to wishlist');
      }
      await refreshWishlist();
      return;
    }
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast('Removed from wishlist');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast('Added to wishlist');
    }
  };

  const isInWishlist = (productId) => wishlist.some((p) => p.id === productId);

  const placeOrderAndPay = async ({ shippingAddress, phone, paymentMethod }) => {
    const items = cart.map((i) => ({
      productId: i.productId,
      productName: i.productName,
      price: Number(i.price),
      quantity: i.quantity,
      imageUrl: i.imageUrl,
    }));
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    if (backendOnline && !demoMode && user) {
      const orderRes = await api.post('/orders', { shippingAddress, phone, items });
      const order = orderRes.data;
      const payRes = await api.post('/payments', {
        orderId: order.id,
        orderNumber: order.orderNumber,
        amount: order.totalAmount,
        method: paymentMethod,
        shippingAddress,
      });
      // Ensure delivery tracking record exists immediately
      try {
        await api.post('/delivery', {
          orderId: order.id,
          orderNumber: order.orderNumber,
          shippingAddress,
        });
      } catch {
        // Kafka consumer may already have created it
      }
      await clearCart();
      showToast(`Order ${order.orderNumber} placed & paid!`);
      return { order, payment: payRes.data };
    }

    // Demo order + payment + delivery creation
    const orderId = Date.now();
    const orderNumber = 'ORD-' + String(orderId).slice(-6);
    const trackingNumber = 'TRK-' + String(orderId).slice(-6);
    const newOrder = {
      id: orderId,
      orderNumber,
      userId: user?.userId || 2,
      customerEmail: user?.email || 'customer@shopease.com',
      shippingAddress,
      phone,
      totalAmount,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod,
      transactionRef: 'TXN-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
      createdAt: new Date().toISOString(),
      items,
    };
    const newDelivery = {
      orderId,
      orderNumber,
      trackingNumber,
      currentStage: 'CONFIRMED',
      shippingAddress,
      courierPartner: 'ShopEase Express',
      estimatedDelivery: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
      history: [
        {
          id: 1,
          stage: 'ORDER_PLACED',
          location: 'Online Store',
          message: 'Order placed successfully by customer',
          timestamp: new Date().toISOString(),
        },
        {
          id: 2,
          stage: 'CONFIRMED',
          location: 'Payment Hub',
          message: `Payment verified via ${paymentMethod} (${newOrder.transactionRef})`,
          timestamp: new Date().toISOString(),
        },
      ],
    };
    setDemoOrders((prev) => [newOrder, ...prev]);
    setDemoDeliveries((prev) => ({ ...prev, [orderId]: newDelivery }));
    // Deduct stock in demo mode
    setProducts((prev) =>
      prev.map((p) => {
        const bought = items.find((i) => i.productId === p.id);
        return bought ? { ...p, stockQuantity: Math.max(0, p.stockQuantity - bought.quantity) } : p;
      })
    );
    setCart([]);
    showToast(`Order ${orderNumber} placed & paid!`);
    return { order: newOrder, payment: { transactionRef: newOrder.transactionRef, status: 'SUCCESS' } };
  };

  const advanceDemoDelivery = (orderId, stage, location, message) => {
    setDemoDeliveries((prev) => {
      const existing = prev[orderId];
      if (!existing) return prev;
      return {
        ...prev,
        [orderId]: {
          ...existing,
          currentStage: stage,
          history: [
            ...existing.history,
            {
              id: Date.now(),
              stage,
              location: location || 'ShopEase Logistics Hub',
              message: message || `Order moved to ${stage.replaceAll('_', ' ')}`,
              timestamp: new Date().toISOString(),
            },
          ],
        },
      };
    });
    setDemoOrders((prev) => prev.map((o) => (o.id === Number(orderId) ? { ...o, status: stage } : o)));
    showToast(`Delivery stage updated to ${stage.replaceAll('_', ' ')}`);
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        user,
        backendOnline,
        demoMode,
        categories,
        products,
        setProducts,
        cart,
        cartCount,
        cartTotal,
        wishlist,
        demoOrders,
        demoDeliveries,
        demoReviews,
        setDemoReviews,
        toast,
        showToast,
        login,
        register,
        logout,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        placeOrderAndPay,
        advanceDemoDelivery,
        refreshCatalog,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
