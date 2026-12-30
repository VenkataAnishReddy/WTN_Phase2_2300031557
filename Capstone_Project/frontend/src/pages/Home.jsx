import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, CreditCard, RefreshCw, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { products, categories } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="container">
      {/* Hero Banner */}
      <section className="hero">
        <div>
          <span className="hero-tag">
            <Sparkles size={14} /> Spring Boot Microservices + React JS
          </span>
          <h1>Shop Smarter. Track Every Step.</h1>
          <p>
            Discover curated electronics, fashion, home essentials, and books. Enjoy seamless
            shopping cart, instant payments, and live multi-stage delivery tracking.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-lg" style={{ background: '#fff', color: '#312e81' }}>
              Explore Products <ArrowRight size={18} />
            </Link>
            <Link to="/orders" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}>
              Track Orders
            </Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-card">
            <strong>7+</strong>
            <span>Spring Boot Microservices</span>
          </div>
          <div className="hero-stat-card">
            <strong>6</strong>
            <span>Live Delivery Stages</span>
          </div>
          <div className="hero-stat-card">
            <strong>JWT</strong>
            <span>Secured API Gateway</span>
          </div>
          <div className="hero-stat-card">
            <strong>Kafka</strong>
            <span>Async Event Streaming</span>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon"><Truck size={22} /></div>
          <div>
            <h4>Live Order Tracking</h4>
            <p>From confirmed to delivered</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><CreditCard size={22} /></div>
          <div>
            <h4>Fast Payments</h4>
            <p>UPI, Card, Net Banking &amp; COD</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><ShieldCheck size={22} /></div>
          <div>
            <h4>Secure Auth</h4>
            <p>Spring Security &amp; JWT RBAC</p>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><RefreshCw size={22} /></div>
          <div>
            <h4>Real-time Inventory</h4>
            <p>Auto stock sync via Kafka</p>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section style={{ marginBottom: 42 }}>
        <div className="section-header">
          <div>
            <h2>Shop by Category</h2>
            <p>Find exactly what you need across our curated departments</p>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">View All</Link>
        </div>
        <div className="category-strip">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/products?category=${cat.id}`} className="category-chip">
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ marginBottom: 48 }}>
        <div className="section-header">
          <div>
            <h2>Featured Products</h2>
            <p>Handpicked customer favorites ready to ship</p>
          </div>
          <Link to="/products" className="btn btn-primary btn-sm">
            Shop All <ArrowRight size={15} />
          </Link>
        </div>
        <div className="products-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
