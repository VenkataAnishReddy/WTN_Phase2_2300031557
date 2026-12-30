import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/demoData';
import api from '../api/api';

export default function ProductDetail() {
  const { id } = useParams();
  const {
    products,
    addToCart,
    toggleWishlist,
    isInWishlist,
    user,
    backendOnline,
    demoMode,
    demoReviews,
    setDemoReviews,
    showToast,
  } = useStore();

  const product = products.find((p) => String(p.id) === String(id));
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const loadReviews = async () => {
      if (backendOnline && !demoMode) {
        try {
          const res = await api.get(`/products/${id}/reviews`);
          setReviews(res.data || []);
          return;
        } catch {
          // fallback below
        }
      }
      setReviews(demoReviews[id] || []);
    };
    loadReviews();
  }, [id, backendOnline, demoMode, demoReviews]);

  if (!product) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h3>Product not found</h3>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    );
  }

  const liked = isInWishlist(product.id);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please login to submit a review', 'error');
      return;
    }
    if (!comment.trim()) return;

    if (backendOnline && !demoMode) {
      try {
        const res = await api.post(`/products/${id}/reviews`, {
          rating,
          comment,
          userName: user.name,
        });
        setReviews((prev) => [res.data, ...prev]);
        setComment('');
        showToast('Thank you for your review!');
        return;
      } catch {
        showToast('Could not submit review', 'error');
        return;
      }
    }

    const newRev = {
      id: Date.now(),
      userName: user.name,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };
    setDemoReviews((prev) => ({ ...prev, [id]: [newRev, ...(prev[id] || [])] }));
    setComment('');
    showToast('Review added!');
  };

  return (
    <div className="container page">
      <Link to="/products" className="btn btn-secondary btn-sm" style={{ marginBottom: 24 }}>
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="detail-grid" style={{ marginBottom: 40 }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="detail-img"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x400/eef2ff/4f46e5?text=ShopEase';
          }}
        />

        <div className="card">
          <span className="status-badge status-CONFIRMED" style={{ marginBottom: 12 }}>
            {product.category?.name || 'General'}
          </span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <span className="rating-pill">
              <Star size={14} fill="#f59e0b" color="#f59e0b" /> {product.rating || 4.5}
            </span>
            <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
              {reviews.length || product.reviewCount || 0} Reviews · Brand: <strong>{product.brand || 'ShopEase'}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 18 }}>
            <span style={{ fontSize: '2rem', fontWeight: 800 }}>{formatINR(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="original-price" style={{ fontSize: '1.1rem' }}>
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <p style={{ color: '#475569', marginBottom: 20, lineHeight: 1.65 }}>{product.description}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#059669', fontWeight: 600, marginBottom: 22 }}>
            <CheckCircle2 size={18} />
            {product.stockQuantity > 0 ? `In Stock (${product.stockQuantity} available)` : 'Out of Stock'}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="qty-control">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stockQuantity || 10, q + 1))}>+</button>
            </div>

            <button
              className="btn btn-primary btn-lg"
              style={{ flex: 1 }}
              onClick={() => addToCart(product, qty)}
              disabled={product.stockQuantity === 0}
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>

            <button className="btn btn-secondary btn-lg" onClick={() => toggleWishlist(product)}>
              <Heart size={18} fill={liked ? '#ef4444' : 'none'} color={liked ? '#ef4444' : 'currentColor'} />
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="split-layout">
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <MessageSquare size={20} /> Customer Reviews ({reviews.length})
          </h3>
          {reviews.length === 0 ? (
            <p style={{ color: '#64748b' }}>No reviews yet. Be the first to review this product!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {reviews.map((rev) => (
                <div key={rev.id} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong>{rev.userName}</strong>
                    <span className="rating-pill">
                      <Star size={12} fill="#f59e0b" color="#f59e0b" /> {rev.rating}/5
                    </span>
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.93rem' }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <form className="card" onSubmit={submitReview}>
          <h3 style={{ marginBottom: 14 }}>Write a Review</h3>
          <div className="form-group">
            <label>Rating</label>
            <select className="select" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
              <option value={2}>2 Stars — Fair</option>
              <option value={1}>1 Star — Poor</option>
            </select>
          </div>
          <div className="form-group">
            <label>Your Feedback</label>
            <textarea
              className="textarea"
              rows={3}
              placeholder="Share what you liked about this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}
