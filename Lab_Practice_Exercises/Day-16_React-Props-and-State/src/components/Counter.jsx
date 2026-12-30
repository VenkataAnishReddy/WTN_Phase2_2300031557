import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <h2>Exercise 2: Counter (useState)</h2>
      <p style={{ fontSize: '1.5rem' }}>Count: <strong>{count}</strong></p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button className="secondary" onClick={() => setCount((c) => c - 1)}>Decrement</button>
      <button className="danger" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}