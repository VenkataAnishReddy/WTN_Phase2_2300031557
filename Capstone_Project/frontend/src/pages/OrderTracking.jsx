import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Truck, MapPin, Calendar, FastForward } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_STAGES, STAGE_LABELS, formatINR } from '../data/demoData';
import DeliveryTracker from '../components/DeliveryTracker';
import api from '../api/api';

export default function OrderTracking() {
  const { id } = useParams();
  const { user, backendOnline, demoMode, demoOrders, demoDeliveries, advanceDemoDelivery, showToast } = useStore();
  const [order, setOrder] = useState(null);
  const [delivery, setDelivery] = useState(null);

  const loadData = async () => {
    if (backendOnline && !demoMode) {
      try {
        const [orderRes, delRes] = await Promise.all([
          api.get(`/orders/${id}`),
          api.get(`/delivery/order/${id}`),
        ]);
        setOrder(orderRes.data);
        setDelivery(delRes.data);
        return;
      } catch {
        // try order only if delivery still initializing
        try {
          const orderRes = await api.get(`/orders/${id}`);
          setOrder(orderRes.data);
        } catch {
          // ignore
        }
      }
      return;
    }

    const foundOrder = demoOrders.find((o) => String(o.id) === String(id));
    setOrder(foundOrder || null);
    setDelivery(demoDeliveries[id] || null);
  };

  useEffect(() => {
    loadData();
  }, [id, backendOnline, demoMode, demoOrders, demoDeliveries]);

  const currentStage = delivery?.currentStage || order?.status || 'ORDER_PLACED';
  const currentIdx = DELIVERY_STAGES.indexOf(currentStage);
  const nextStage = currentIdx >= 0 && currentIdx < DELIVERY_STAGES.length - 1 ? DELIVERY_STAGES[currentIdx + 1] : null;

  const handleAdvance = async () => {
    if (!nextStage) return;
    if (backendOnline && !demoMode) {
      try {
        const res = await api.put(`/delivery/order/${id}/stage`, {
          stage: nextStage,
          location: '',
          message: '',
        });
        setDelivery(res.data);
        showToast(`Order moved to ${STAGE_LABELS[nextStage]}`);
      } catch {
        showToast('Only Admin can update live delivery stages', 'error');
      }
    } else {
      advanceDemoDelivery(id, nextStage);
    }
  };

  if (!order && !delivery) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h3>Order not found</h3>
          <Link to="/orders" className="btn btn-primary">Back to Orders</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <Link to="/orders" className="btn btn-secondary btn-sm" style={{ marginBottom: 20 }}>
        <ArrowLeft size={16} /> Back to My Orders
      </Link>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <span className={`status-badge status-${currentStage}`} style={{ marginBottom: 8 }}>
              <Truck size={13} /> {STAGE_LABELS[currentStage] || currentStage}
            </span>
            <h2 style={{ fontSize: '1.7rem', fontWeight: 800 }}>
              Order {order?.orderNumber || delivery?.orderNumber}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.92rem' }}>
              Tracking ID: <strong>{delivery?.trackingNumber || 'Pending Assignment'}</strong> · Courier:{' '}
              <strong>{delivery?.courierPartner || 'ShopEase Express'}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {nextStage && (demoMode || user?.role === 'ROLE_ADMIN') && (
              <button className="btn btn-primary btn-sm" onClick={handleAdvance}>
                <FastForward size={15} /> Advance to {STAGE_LABELS[nextStage]}
              </button>
            )}
          </div>
        </div>

        {/* Multi-Stage Stepper */}
        <DeliveryTracker currentStage={currentStage} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, background: '#f8fafc', padding: 18, borderRadius: 12 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <MapPin size={19} color="#4f46e5" />
            <div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>SHIPPING ADDRESS</div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{delivery?.shippingAddress || order?.shippingAddress}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Calendar size={19} color="#4f46e5" />
            <div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>ESTIMATED DELIVERY</div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{delivery?.estimatedDelivery || 'In 4 business days'}</div>
            </div>
          </div>
          {order && (
            <div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>PAYMENT SUMMARY</div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {formatINR(order.totalAmount)}{' '}
                <span className="status-badge status-PAID" style={{ marginLeft: 6 }}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="split-layout">
        {/* Timeline History */}
        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Shipment Timeline</h3>
          {delivery?.history?.length > 0 ? (
            <div className="timeline">
              {[...delivery.history].reverse().map((h, i) => (
                <div key={h.id || i} className="timeline-item">
                  <div>
                    <div style={{ fontWeight: 700 }}>{STAGE_LABELS[h.stage] || h.stage}</div>
                    <div style={{ color: '#475569', fontSize: '0.9rem' }}>{h.message}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                      {h.location} · {new Date(h.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#64748b' }}>Delivery updates will appear here shortly.</p>
          )}
        </div>

        {/* Ordered Items */}
        {order && (
          <div className="card">
            <h3 style={{ marginBottom: 14 }}>Items in Order ({order.items?.length || 0})</h3>
            {(order.items || []).map((item, idx) => (
              <div key={idx} className="summary-row" style={{ borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#0f172a', fontWeight: 600 }}>
                  {item.productName} × {item.quantity}
                </span>
                <strong>{formatINR(item.price * item.quantity)}</strong>
              </div>
            ))}
            <div className="summary-row total">
              <span>Order Total</span>
              <span>{formatINR(order.totalAmount)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
