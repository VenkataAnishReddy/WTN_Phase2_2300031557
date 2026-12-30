import StudentCard from './StudentCard.jsx';

export default function StudentList({ students, onSelect }) {
  return (
    <section>
      <h2>Student List ({students.length} Records)</h2>
      <div className="grid">
        {students.map((s) => (
          <StudentCard key={s.id} student={s} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}