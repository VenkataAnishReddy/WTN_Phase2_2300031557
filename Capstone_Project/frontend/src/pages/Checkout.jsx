import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Landmark, Banknote, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/demoData';

const METHODS = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe)', icon: Smartphone },
  { id: 'CARD', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'NET_BANKING', label: 'Net Banking', icon: Landmark },
  { id: 'COD', label: 'Cash on Delivery', icon: Banknote },
];

export default function Checkout() {
  const { cart, cartTotal, user, placeOrderAndPay, showToast } = useStore();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState(user?.address || '42 MG Road, Vijayawada, AP');
  const [phone, setPhone] = useState(user?.phone || '9123456780');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h3>Nothing to checkout</h3>
          <p>Add products to your cart before proceeding to payment.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please login to place your order', 'error');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      const { order } = await placeOrderAndPay({ shippingAddress, phone, paymentMethod });
      navigate(`/orders/${order.id}/track`);
    } catch (err) {
      showToast(err.response?.data?.error || 'Payment failed, please try again', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>Checkout &amp; Payment</h2>
          <p>Complete your delivery details and choose a payment method</p>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="split-layout">
        <div className="card">
          <h3 style={{ marginBottom: 16 }}>1. Shipping Details</h3>
          <div className="form-group">
            <label>Delivery Address</label>
            <textarea
              className="textarea"
              rows={3}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              className="input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <h3 style={{ marginTop: 26, marginBottom: 8 }}>2. Select Payment Method</h3>
          <div className="payment-options">
            {METHODS.map(({ id, label, icon: Icon }) => (
              <div
                key={id}
                className={`payment-option ${paymentMethod === id ? 'selected' : ''}`}
                onClick={() => setPaymentMethod(id)}
              >
                <Icon size={20} /> {label}
              </div>
            ))}
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
            <ShieldCheck size={19} />
            {submitting ? 'Processing Payment...' : `Pay ${formatINR(cartTotal)} & Place Order`}
          </button>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Order Items ({cart.length})</h3>
          {cart.map((item) => (
            <div key={item.id} className="summary-row" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <span style={{ color: '#0f172a', fontWeight: 500 }}>
                {item.productName} × {item.quantity}
              </span>
              <strong>{formatINR(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: '#10b981', fontWeight: 600 }}>FREE</span>
          </div>
          <div className="summary-row total">
            <span>Amount Payable</span>
            <span>{formatINR(cartTotal)}</span>
          </div>
        </div>
      </form>
    </div>
  );
}
