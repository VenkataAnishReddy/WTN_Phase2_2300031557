import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/demoData';

export default function Cart() {
  const { cart, cartTotal, updateCartQty, removeFromCart } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container page">
        <div className="empty-state">
          <ShoppingCart size={44} color="#94a3b8" />
          <h3>Your shopping cart is empty</h3>
          <p>Browse products and add your favorite items to get started.</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>Shopping Cart</h2>
          <p>{cart.length} unique item{cart.length !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="split-layout">
        <div className="card">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.imageUrl}
                alt={item.productName}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/100x100/eef2ff/4f46e5?text=Item';
                }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: 4 }}>{item.productName}</h4>
                <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  {formatINR(item.price)} each
                </span>
              </div>

              <div className="qty-control">
                <button onClick={() => updateCartQty(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateCartQty(item.id, item.quantity + 1)}>+</button>
              </div>

              <div style={{ minWidth: 95, textAlign: 'right', fontWeight: 700 }}>
                {formatINR(item.price * item.quantity)}
              </div>

              <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 14 }}>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatINR(cartTotal)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Charges</span>
            <span style={{ color: '#10b981', fontWeight: 600 }}>FREE</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(cartTotal)}</span>
          </div>
          <button
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: 18 }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
