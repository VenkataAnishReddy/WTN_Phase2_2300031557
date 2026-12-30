import { useRef, useState } from 'react';

export default function UncontrolledForm() {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const [output, setOutput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(`Uncontrolled values -> Name: ${nameRef.current.value}, Roll: ${rollRef.current.value}`);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Uncontrolled Component Example (useRef)</h2>
      <input ref={nameRef} placeholder="Name" />
      <input ref={rollRef} placeholder="Roll Number" />
      <button type="submit" className="secondary">Read Values</button>
      {output && <p>{output}</p>}
    </form>
  );
}