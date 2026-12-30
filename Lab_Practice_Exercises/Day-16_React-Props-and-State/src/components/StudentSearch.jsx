import { useState } from 'react';
import StudentCard from './StudentCard.jsx';

const DATA = [
  { studentId: 1, studentName: 'Anish Kumar', department: 'CSE', marks: 91 },
  { studentId: 2, studentName: 'Priya Sharma', department: 'ECE', marks: 87 },
  { studentId: 3, studentName: 'Rahul Verma', department: 'IT', marks: 79 },
  { studentId: 4, studentName: 'Sneha Patel', department: 'CSE', marks: 95 },
];

export default function StudentSearch() {
  const [query, setQuery] = useState('');
  const filtered = DATA.filter(
    (s) =>
      s.studentName.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h2>Exercise 4: Student Search</h2>
      <input
        type="text"
        placeholder="Search by name or department..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '280px' }}
      />
      <div className="grid">
        {filtered.map((s) => (
          <StudentCard key={s.studentId} {...s} />
        ))}
      </div>
    </div>
  );
}