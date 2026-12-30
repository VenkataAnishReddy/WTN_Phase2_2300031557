import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ShoppingCart,
  Heart,
  Package,
  LayoutDashboard,
  LogOut,
  User,
  Grid,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { user, cartCount, wishlist, logout, backendOnline } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">
            <ShoppingBag size={20} />
          </span>
          ShopEase
        </Link>

        <nav className="nav-links">
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Grid size={17} /> Products
          </NavLink>
          <NavLink to="/wishlist" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Heart size={17} /> Wishlist
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <ShoppingCart size={17} /> Cart
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </NavLink>
          {user && (
            <NavLink to="/orders" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Package size={17} /> Orders
            </NavLink>
          )}
          {user?.role === 'ROLE_ADMIN' && (
            <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={17} /> Admin
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <span className={`mode-pill ${backendOnline ? 'live' : ''}`} title="Backend API Gateway connection status">
            <Sparkles size={13} />
            {backendOnline ? 'Live API' : 'Demo Mode'}
          </span>

          {user ? (
            <>
              <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#334155', display: 'flex', alignItems: 'center', gap: 6 }}>
                <User size={16} /> {user.name.split(' ')[0]}
              </span>
              <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
