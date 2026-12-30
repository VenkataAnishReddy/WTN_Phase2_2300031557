import { useEffect, useState } from 'react';
import { createStudent, deleteStudent, getStudents, updateStudent } from './services/studentApi.js';

const EMPTY = { studentName: '', department: 'CSE', email: '', marks: '' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(`Backend unreachable (${err.message}). Start Day-01 Spring Boot API on port 8080.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, marks: Number(form.marks) };
      if (editingId != null) {
        await updateStudent(editingId, payload);
      } else {
        await createStudent(payload);
      }
      setForm(EMPTY);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(`Save failed: ${err.message}`);
    }
  };

  const handleEdit = (s) => {
    setEditingId(s.studentId);
    setForm({ studentName: s.studentName, department: s.department, email: s.email, marks: s.marks });
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      await load();
    } catch (err) {
      setError(`Delete failed: ${err.message}`);
    }
  };

  const filtered = students.filter(
    (s) =>
      s.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      s.department?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management — Full React + Spring Boot Integration</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId ? `Update Student #${editingId}` : 'Register New Student'}</h2>
        <input required placeholder="Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} />
        <input required placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required type="number" min="0" max="100" placeholder="Marks" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} />
        <button type="submit">{editingId ? 'Update' : 'Register'}</button>
        {editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(EMPTY); }}>Cancel</button>}
      </form>

      <div className="card">
        <input placeholder="Search students..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260 }} />
        <button className="secondary" onClick={load}>Refresh</button>
        {loading && <p>Loading students...</p>}
        {error && <p className="error">{error}</p>}
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.studentId}>
                <td>{s.studentId}</td>
                <td>{s.studentName}</td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td>{s.marks}</td>
                <td>
                  <button className="secondary" onClick={() => handleEdit(s)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(s.studentId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}