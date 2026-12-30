import { useState } from 'react';
import EventsAndRefDemo from './components/EventsAndRefDemo.jsx';
import ClassLifecycleDemo from './components/ClassLifecycleDemo.jsx';
import EffectLifecycleDemo from './components/EffectLifecycleDemo.jsx';

export default function App() {
  const [show, setShow] = useState(true);
  return (
    <div className="container">
      <h1>React Events, Refs & Lifecycle</h1>
      <EventsAndRefDemo />
      <button className="secondary" onClick={() => setShow((s) => !s)}>
        {show ? 'Unmount Lifecycle Components' : 'Mount Lifecycle Components'}
      </button>
      {show && (
        <>
          <ClassLifecycleDemo />
          <EffectLifecycleDemo />
        </>
      )}
    </div>
  );
}