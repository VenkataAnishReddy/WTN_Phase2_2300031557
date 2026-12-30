import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>My Wishlist</h2>
          <p>{wishlist.length} saved product{wishlist.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <Heart size={44} color="#94a3b8" />
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any product to save it for later.</p>
          <Link to="/products" className="btn btn-primary">Explore Products</Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
