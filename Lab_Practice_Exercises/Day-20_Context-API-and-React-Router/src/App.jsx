import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { About, Courses, Dashboard, Home, Login, Students } from './pages/Pages.jsx';

function NavBar() {
  const { user } = useAuth();
  return (
    <nav className="card">
      <Link to="/">Home</Link>
      <Link to="/student">Student</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/about">About</Link>
      <Link to="/dashboard">Dashboard (Protected)</Link>
      {!user && <Link to="/login">Login</Link>}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="container">
          <h1>Context API & React Router</h1>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/student" element={<Students />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}