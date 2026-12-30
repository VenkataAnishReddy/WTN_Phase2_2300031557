export default function Welcome() {
  const student = {
    studentId: 101,
    studentName: 'Anish Kumar',
    department: 'Computer Science (CSE)',
    email: 'anish@example.com',
    marks: 91.5,
  };

  return (
    <div className="card">
      <h2>Welcome, {student.studentName}!</h2>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
    </div>
  );
}