import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Heart, ShoppingCart } from 'lucide-react';
import { formatINR } from '../data/demoData';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const liked = isInWishlist(product.id);
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/600x400/eef2ff/4f46e5?text=ShopEase';
            }}
          />
        </Link>
        {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}
        <button
          className={`wishlist-btn ${liked ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <Heart size={18} fill={liked ? '#ef4444' : 'none'} />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span>{product.category?.name || product.brand || 'General'}</span>
          <span className="rating-pill">
            <Star size={12} fill="#f59e0b" color="#f59e0b" /> {product.rating || 4.5}
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="product-title">
          {product.name}
        </Link>

        <div className="product-price-row">
          <span className="price">{formatINR(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">{formatINR(product.originalPrice)}</span>
          )}
        </div>

        <button
          className="btn btn-primary btn-sm"
          style={{ width: '100%' }}
          onClick={() => addToCart(product, 1)}
          disabled={product.stockQuantity === 0}
        >
          {product.stockQuantity === 0 ? (
            'Out of Stock'
          ) : (
            <>
              <ShoppingCart size={15} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
