import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_STAGES, STAGE_LABELS, formatINR } from '../data/demoData';
import api from '../api/api';

export default function AdminDashboard() {
  const {
    user,
    products,
    setProducts,
    categories,
    backendOnline,
    demoMode,
    demoOrders,
    advanceDemoDelivery,
    refreshCatalog,
    showToast,
  } = useStore();

  const [tab, setTab] = useState('products');
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    price: '',
    stockQuantity: 20,
    categoryId: categories[0]?.id || 1,
    imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
    description: '',
  });

  useEffect(() => {
    const loadOrders = async () => {
      if (backendOnline && !demoMode) {
        try {
          const res = await api.get('/orders');
          setOrders(res.data || []);
        } catch {
          setOrders([]);
        }
      } else {
        setOrders(demoOrders);
      }
    };
    loadOrders();
  }, [backendOnline, demoMode, demoOrders]);

  if (!user || user.role !== 'ROLE_ADMIN') {
    return (
      <div className="container page">
        <div className="empty-state">
          <h3>Admin Access Required</h3>
          <p>Sign in with admin@shopease.com / admin123 to manage products, stock, and deliveries.</p>
          <Link to="/login" className="btn btn-primary">Go to Login</Link>
        </div>
      </div>
    );
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (backendOnline && !demoMode) {
      try {
        await api.post(`/products?categoryId=${newProduct.categoryId}`, {
          name: newProduct.name,
          brand: newProduct.brand,
          price: Number(newProduct.price),
          originalPrice: Number(newProduct.price) + 500,
          stockQuantity: Number(newProduct.stockQuantity),
          imageUrl: newProduct.imageUrl,
          description: newProduct.description,
          rating: 4.5,
          featured: true,
        });
        await refreshCatalog();
        showToast('Product added!');
      } catch {
        showToast('Failed to add product', 'error');
      }
    } else {
      const cat = categories.find((c) => String(c.id) === String(newProduct.categoryId));
      setProducts((prev) => [
        {
          id: Date.now(),
          name: newProduct.name,
          brand: newProduct.brand,
          price: Number(newProduct.price),
          originalPrice: Number(newProduct.price) + 500,
          stockQuantity: Number(newProduct.stockQuantity),
          category: cat,
          imageUrl: newProduct.imageUrl,
          description: newProduct.description,
          rating: 4.5,
          reviewCount: 0,
          featured: true,
        },
        ...prev,
      ]);
      showToast('Product added (Demo Mode)!');
    }
    setNewProduct({ ...newProduct, name: '', brand: '', price: '', description: '' });
  };

  const handleDeleteProduct = async (id) => {
    if (backendOnline && !demoMode) {
      await api.delete(`/products/${id}`);
      await refreshCatalog();
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    showToast('Product deleted');
  };

  const handleUpdateStock = async (productId, stockQuantity) => {
    if (backendOnline && !demoMode) {
      try {
        await api.put(`/inventory/${productId}`, { stockQuantity: Number(stockQuantity) });
      } catch {
        // ignore
      }
    }
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stockQuantity: Number(stockQuantity) } : p))
    );
    showToast('Inventory updated');
  };

  const handleStageChange = async (orderId, stage) => {
    if (backendOnline && !demoMode) {
      try {
        await api.put(`/delivery/order/${orderId}/stage`, { stage });
        const res = await api.get('/orders');
        setOrders(res.data || []);
        showToast(`Order moved to ${STAGE_LABELS[stage]}`);
      } catch {
        showToast('Could not update delivery stage', 'error');
      }
    } else {
      advanceDemoDelivery(orderId, stage);
    }
  };

  const lowStockCount = products.filter((p) => p.stockQuantity <= 10).length;
  const totalRevenue = orders.reduce((s, o) => s + Number(o.totalAmount || 0), 0);

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage catalog, inventory stock, and customer order deliveries</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>Total Products</span><strong>{products.length}</strong></div>
        <div className="stat-card"><span>Total Orders</span><strong>{orders.length}</strong></div>
        <div className="stat-card"><span>Low Stock Alerts</span><strong>{lowStockCount}</strong></div>
        <div className="stat-card"><span>Total Revenue</span><strong>{formatINR(totalRevenue)}</strong></div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>Products</button>
        <button className={`tab-btn ${tab === 'inventory' ? 'active' : ''}`} onClick={() => setTab('inventory')}>Inventory</button>
        <button className={`tab-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>Orders &amp; Delivery</button>
      </div>

      {tab === 'products' && (
        <div className="split-layout">
          <div className="card table-wrap">
            <table>
              <thead>
                <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{p.category?.name || '-'}</td>
                    <td>{formatINR(p.price)}</td>
                    <td>{p.stockQuantity}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p.id)}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form className="card" onSubmit={handleAddProduct}>
            <h3 style={{ marginBottom: 14 }}>Add New Product</h3>
            <div className="form-group"><label>Name</label><input className="input" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required /></div>
            <div className="form-group"><label>Brand</label><input className="input" value={newProduct.brand} onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })} /></div>
            <div className="form-group">
              <label>Category</label>
              <select className="select" value={newProduct.categoryId} onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Price (₹)</label><input type="number" className="input" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required /></div>
            <div className="form-group"><label>Stock Quantity</label><input type="number" className="input" value={newProduct.stockQuantity} onChange={(e) => setNewProduct({ ...newProduct, stockQuantity: e.target.value })} required /></div>
            <div className="form-group"><label>Image URL</label><input className="input" value={newProduct.imageUrl} onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })} /></div>
            <div className="form-group"><label>Description</label><textarea className="textarea" rows={2} value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} /></div>
            <button className="btn btn-primary" style={{ width: '100%' }}><Plus size={16} /> Add Product</button>
          </form>
        </div>
      )}

      {tab === 'inventory' && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr><th>Product</th><th>Stock Level</th><th>Status</th><th>Update Stock</th></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.stockQuantity} units</td>
                  <td>
                    <span className={`status-badge ${p.stockQuantity <= 10 ? 'status-ORDER_PLACED' : 'status-DELIVERED'}`}>
                      {p.stockQuantity <= 10 ? 'Low Stock' : 'Healthy'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleUpdateStock(p.id, p.stockQuantity + 10)}>+10</button>
                      <button className="btn btn-secondary btn-sm" onClick={() => handleUpdateStock(p.id, Math.max(0, p.stockQuantity - 5))}>-5</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'orders' && (
        <div className="card table-wrap">
          {orders.length === 0 ? (
            <p style={{ color: '#64748b' }}>No customer orders placed yet.</p>
          ) : (
            <table>
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Total</th><th>Stage</th><th>Update Delivery</th></tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.orderNumber}</strong></td>
                    <td>{o.customerEmail || 'Customer'}</td>
                    <td>{formatINR(o.totalAmount)}</td>
                    <td><span className={`status-badge status-${o.status}`}>{STAGE_LABELS[o.status] || o.status}</span></td>
                    <td>
                      <select
                        className="select"
                        style={{ minWidth: 165 }}
                        value={o.status}
                        onChange={(e) => handleStageChange(o.id, e.target.value)}
                      >
                        {DELIVERY_STAGES.map((st) => (
                          <option key={st} value={st}>{STAGE_LABELS[st]}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
