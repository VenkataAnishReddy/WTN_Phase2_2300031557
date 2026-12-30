import { BrowserRouter, Link, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom';

const STUDENTS = [
  { id: '1', name: 'Anish Kumar', dept: 'CSE', marks: 91 },
  { id: '2', name: 'Priya Sharma', dept: 'ECE', marks: 87 },
  { id: '3', name: 'Rahul Verma', dept: 'IT', marks: 79 },
];

function StudentsLayout() {
  return (
    <div className="card">
      <h2>Nested Routing: Students Section</h2>
      <nav>
        {STUDENTS.map((s) => (
          <Link key={s.id} to={`/students/${s.id}`}>{s.name}</Link>
        ))}
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = STUDENTS.find((s) => s.id === id);
  if (!student) return <p className="error">Student {id} not found.</p>;
  return (
    <div>
      <h3>Dynamic Route Result — ID: {student.id}</h3>
      <p><strong>Name:</strong> {student.name} | <strong>Dept:</strong> {student.dept} | <strong>Marks:</strong> {student.marks}</p>
      <button onClick={() => navigate('/students')}>Back to Overview</button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>Routing Transitions & Node.js</h1>
        <nav className="card">
          <Link to="/">Home</Link>
          <Link to="/students">Students (Nested)</Link>
        </nav>
        <Routes>
          <Route path="/" element={<div className="card"><h2>Home</h2><p>Select Students to test nested and dynamic routing.</p></div>} />
          <Route path="/students" element={<StudentsLayout />}>
            <Route index element={<p>Pick a student above to load <code>/students/:id</code>.</p>} />
            <Route path=":id" element={<StudentDetail />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}