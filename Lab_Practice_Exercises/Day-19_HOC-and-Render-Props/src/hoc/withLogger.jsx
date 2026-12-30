import { useEffect } from 'react';

export default function withLogger(WrappedComponent, label) {
  return function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[withLogger] ${label} mounted with props:`, props);
      return () => console.log(`[withLogger] ${label} unmounted`);
    }, [props]);

    return (
      <div className="card">
        <small style={{ color: '#2563eb' }}>Wrapped by withLogger({label})</small>
        <WrappedComponent {...props} />
      </div>
    );
  };
}