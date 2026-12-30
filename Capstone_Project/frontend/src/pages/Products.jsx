import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const { products, categories } = useStore();
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState('');
  const [categoryId, setCategoryId] = useState(searchParams.get('category') || '');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('');

  const filtered = useMemo(() => {
    let list = [...products];
    if (keyword.trim()) {
      const k = keyword.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(k) ||
          (p.description || '').toLowerCase().includes(k) ||
          (p.brand || '').toLowerCase().includes(k)
      );
    }
    if (categoryId) {
      list = list.filter((p) => String(p.category?.id) === String(categoryId));
    }
    if (maxPrice) {
      list = list.filter((p) => Number(p.price) <= Number(maxPrice));
    }
    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [products, keyword, categoryId, maxPrice, sort]);

  const resetFilters = () => {
    setKeyword('');
    setCategoryId('');
    setMaxPrice('');
    setSort('');
  };

  return (
    <div className="container page">
      <div className="section-header">
        <div>
          <h2>All Products</h2>
          <p>Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="filters-bar">
        <div style={{ position: 'relative' }}>
          <Search size={17} style={{ position: 'absolute', left: 13, top: 12, color: '#94a3b8' }} />
          <input
            className="input"
            style={{ paddingLeft: 40 }}
            placeholder="Search by product name, brand, or description..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <select className="select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <input
          type="number"
          className="input"
          placeholder="Max Price (₹)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort: Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>

        <button className="btn btn-secondary" onClick={resetFilters}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No products match your filters</h3>
          <p>Try clearing your search keyword or selecting another category.</p>
          <button className="btn btn-primary" onClick={resetFilters}>Clear Filters</button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
