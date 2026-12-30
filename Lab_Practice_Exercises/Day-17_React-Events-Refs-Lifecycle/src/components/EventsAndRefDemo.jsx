import { useRef, useState } from 'react';

export default function EventsAndRefDemo() {
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState('');
  const inputRef = useRef(null);
  const boxRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(`Submitted via onSubmit: ${name} (Ref value: ${inputRef.current?.value})`);
  };

  const focusInput = () => inputRef.current?.focus();
  const highlightBox = () => {
    if (boxRef.current) {
      boxRef.current.style.backgroundColor = '#dbeafe';
    }
  };

  return (
    <div className="card" ref={boxRef}>
      <h2>Exercises 1 & 2: Events (onClick, onChange, onSubmit) & useRef</h2>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
        <button type="button" className="secondary" onClick={focusInput}>Focus Input</button>
        <button type="button" className="secondary" onClick={highlightBox}>Highlight DOM Box</button>
      </form>
      {submitted && <p className="success">{submitted}</p>}
    </div>
  );
}