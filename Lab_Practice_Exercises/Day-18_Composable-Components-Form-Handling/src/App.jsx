import { useState } from 'react';
import StudentRegistrationForm from './components/StudentRegistrationForm.jsx';
import UncontrolledForm from './components/UncontrolledForm.jsx';

export default function App() {
  const [students, setStudents] = useState([]);

  return (
    <div className="container">
      <h1>Composable Components & Form Handling</h1>
      <StudentRegistrationForm onRegister={(s) => setStudents((prev) => [...prev, s])} />
      <UncontrolledForm />
      {students.length > 0 && (
        <div className="card">
          <h2>Submitted Student Details</h2>
          <table>
            <thead>
              <tr><th>Name</th><th>Roll No</th><th>Email</th><th>Department</th><th>Gender</th></tr>
            </thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={idx}>
                  <td>{s.name}</td><td>{s.rollNumber}</td><td>{s.email}</td><td>{s.department}</td><td>{s.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}