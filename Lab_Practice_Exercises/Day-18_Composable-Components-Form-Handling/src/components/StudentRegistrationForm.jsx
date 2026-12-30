import { useState } from 'react';

export default function StudentRegistrationForm({ onRegister }) {
  const [form, setForm] = useState({ name: '', rollNumber: '', email: '', department: 'CSE', gender: 'Male' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Student name is required';
    if (!/^[A-Z]{2}\d{4}$/.test(form.rollNumber)) e.rollNumber = 'Roll number format must be like CS1001';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.department) e.department = 'Department is required';
    if (!form.gender) e.gender = 'Gender is required';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onRegister(form);
      setForm({ name: '', rollNumber: '', email: '', department: 'CSE', gender: 'Male' });
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>Controlled Student Registration Form</h2>
      <div>
        <input placeholder="Student Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div>
        <input placeholder="Roll Number (e.g. CS1001)" value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value.toUpperCase() })} />
        {errors.rollNumber && <span className="error">{errors.rollNumber}</span>}
      </div>
      <div>
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div>
        <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
          <option>CSE</option><option>ECE</option><option>IT</option><option>ME</option>
        </select>
        <label><input type="radio" name="gender" value="Male" checked={form.gender === 'Male'} onChange={(e) => setForm({ ...form, gender: e.target.value })} /> Male</label>
        <label style={{ marginLeft: 8 }}><input type="radio" name="gender" value="Female" checked={form.gender === 'Female'} onChange={(e) => setForm({ ...form, gender: e.target.value })} /> Female</label>
      </div>
      <button type="submit" style={{ marginTop: 8 }}>Register Student</button>
    </form>
  );
}