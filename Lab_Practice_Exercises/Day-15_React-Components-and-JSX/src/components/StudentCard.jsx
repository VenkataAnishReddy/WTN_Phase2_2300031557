export default function StudentCard({ student, onSelect }) {
  return (
    <div className="card" style={{ cursor: 'pointer' }} onClick={() => onSelect(student)}>
      <h3>{student.name}</h3>
      <p>ID: {student.id} | Dept: {student.department}</p>
      <p>Marks: <strong>{student.marks}</strong></p>
    </div>
  );
}