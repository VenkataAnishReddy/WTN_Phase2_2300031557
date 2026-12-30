import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Login() {
  const { login, showToast, backendOnline } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('customer@shopease.com');
  const [password, setPassword] = useState('customer123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'ROLE_ADMIN' ? '/admin' : '/');
    } catch (err) {
      showToast(err.response?.data?.error || 'Invalid email or password', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p className="subtitle">
          Sign in to your ShopEase account {!backendOnline && '(Demo Preview Mode)'}
        </p>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
          <LogIn size={18} /> {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="demo-creds">
          <strong>Default Accounts:</strong>
          <div>Customer: customer@shopease.com / customer123</div>
          <div>Admin: admin@shopease.com / admin123</div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: '#64748b' }}>
          New to ShopEase?{' '}
          <Link to="/register" style={{ color: '#4f46e5', fontWeight: 600 }}>Create Account</Link>
        </p>
      </form>
    </div>
  );
}
