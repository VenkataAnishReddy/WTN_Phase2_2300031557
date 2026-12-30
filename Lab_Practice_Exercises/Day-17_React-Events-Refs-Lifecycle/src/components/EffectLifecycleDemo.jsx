import { useEffect, useState } from 'react';

export default function EffectLifecycleDemo() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('[useEffect] Mounted (equivalent to componentDidMount)');
    return () => console.log('[useEffect] Cleanup (equivalent to componentWillUnmount)');
  }, []);

  useEffect(() => {
    if (count > 0) {
      console.log('[useEffect] Updated count (equivalent to componentDidUpdate):', count);
    }
  }, [count]);

  return (
    <div className="card">
      <h3>Exercise 4: Functional Lifecycle with useEffect</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Update Effect State</button>
    </div>
  );
}