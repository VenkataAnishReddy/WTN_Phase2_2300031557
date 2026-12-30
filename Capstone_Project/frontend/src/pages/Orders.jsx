import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Truck, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR, STAGE_LABELS } from '../data/demoData';
import api from '../api/api';

export default function Orders() {
  const { user, backendOnline, demoMode, demoOrders } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      if (backendOnline && !demoMode) {
        try {
          const res = await api.get('/orders/my');
          setOrders(res.data || []);
        } catch {
          setOrders([]);
        }
      } else {
        setOrders(demoOrders);
      }
      setLoading(false);
    };
    load();
  }, [user, backendOnline, demoMode, demoOrders]);

  if (!user) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h3>Please login to view your orders</h3>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>My Orders</h2>
          <p>View your order history and track live deliveries</p>
        </div>
      </div>

      {loading ? (
        <div className="card">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <Package size={44} color="#94a3b8" />
          <h3>No orders yet</h3>
          <p>Place an order to track its journey from warehouse to doorstep.</p>
          <Link to="/products" className="btn btn-primary">Shop Now</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                <div>
                  <strong style={{ fontSize: '1.1rem' }}>{order.orderNumber}</strong>
                  <span style={{ color: '#64748b', fontSize: '0.88rem', marginLeft: 12 }}>
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span className={`status-badge status-${order.paymentStatus}`}>{order.paymentStatus}</span>
                  <span className={`status-badge status-${order.status}`}>
                    {STAGE_LABELS[order.status] || order.status}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
                {(order.items || []).map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', padding: '8px 12px', borderRadius: 10 }}>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.productName}</span>
                    <span style={{ color: '#64748b', fontSize: '0.82rem' }}>× {item.quantity}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: 14 }}>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>
                  Total: {formatINR(order.totalAmount)}
                </div>
                <Link to={`/orders/${order.id}/track`} className="btn btn-primary btn-sm">
                  <Truck size={15} /> Track Delivery <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
