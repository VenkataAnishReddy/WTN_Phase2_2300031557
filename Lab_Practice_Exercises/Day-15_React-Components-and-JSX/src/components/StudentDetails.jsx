export default function StudentDetails({ student }) {
  if (!student) {
    return <div className="card"><p>Select a student card to view full details.</p></div>;
  }
  return (
    <div className="card">
      <h2>Selected Student Details</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
    </div>
  );
}