import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', fontWeight: 800, fontSize: '1.25rem', marginBottom: 10 }}>
              <ShoppingBag size={22} /> ShopEase
            </div>
            <p style={{ fontSize: '0.9rem', maxWidth: 360 }}>
              Online Shopping &amp; E-Commerce Platform built with React JS, Spring Boot Microservices,
              Spring Security + JWT, MySQL, API Gateway, Eureka Discovery &amp; Apache Kafka.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: '0.9rem' }}>
              <Link to="/products">Browse Products</Link>
              <Link to="/cart">Shopping Cart</Link>
              <Link to="/wishlist">My Wishlist</Link>
              <Link to="/orders">Track Orders</Link>
            </div>
          </div>
          <div>
            <h4>Microservices</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: '0.84rem' }}>
              <span>AuthService · ProductService</span>
              <span>CartService · OrderService</span>
              <span>PaymentService · InventoryService</span>
              <span>DeliveryService · API Gateway · Eureka</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} ShopEase Capstone Project 7 — Online Shopping &amp; E-Commerce Platform
        </div>
      </div>
    </footer>
  );
}
