import { useState } from 'react';

export default function MarksCalculator() {
  const [subjects, setSubjects] = useState({ java: '', react: '', sql: '' });
  const vals = Object.values(subjects).map((v) => Number(v) || 0);
  const total = vals.reduce((a, b) => a + b, 0);
  const average = (total / vals.length).toFixed(2);
  const hasAll = Object.values(subjects).every((v) => v !== '');
  const passed = hasAll && vals.every((v) => v >= 40) && average >= 40;

  return (
    <div className="card">
      <h2>Exercise 3: Marks Calculator</h2>
      {['java', 'react', 'sql'].map((key) => (
        <input
          key={key}
          type="number"
          min="0"
          max="100"
          placeholder={key.toUpperCase()}
          value={subjects[key]}
          onChange={(e) => setSubjects({ ...subjects, [key]: e.target.value })}
        />
      ))}
      <p><strong>Total:</strong> {total} / 300 | <strong>Average:</strong> {average}%</p>
      {hasAll && (
        <p className={passed ? 'success' : 'error'}>
          Result: {passed ? 'PASS' : 'FAIL'}
        </p>
      )}
    </div>
  );
}