import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export const Home = () => <div className="card"><h2>Home</h2><p>Welcome to the Student Management Portal.</p></div>;
export const Students = () => <div className="card"><h2>Students</h2><ul><li>Anish Kumar (CSE)</li><li>Priya Sharma (ECE)</li></ul></div>;
export const Courses = () => <div className="card"><h2>Courses</h2><ul><li>Spring Boot</li><li>React JS</li><li>Angular</li></ul></div>;
export const About = () => <div className="card"><h2>About</h2><p>Built with React Router v6 and Context API.</p></div>;

export function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="card">
      <h2>Protected Student Dashboard</h2>
      <p>Signed in as: <strong>{user?.name}</strong> ({user?.role})</p>
      <button className="danger" onClick={logout}>Logout</button>
    </div>
  );
}

export function Login() {
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(name);
    navigate('/dashboard');
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Login Required</h2>
      <input placeholder="Enter student name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Sign In</button>
    </form>
  );
}