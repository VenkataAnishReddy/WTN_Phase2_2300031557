import { useState } from 'react';

export default function DataProvider({ items, render }) {
  const [filter, setFilter] = useState('');
  const filtered = items.filter((item) => item.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className="card">
      <h3>Render Props Example</h3>
      <input placeholder="Filter items..." value={filter} onChange={(e) => setFilter(e.target.value)} />
      {render(filtered)}
    </div>
  );
}