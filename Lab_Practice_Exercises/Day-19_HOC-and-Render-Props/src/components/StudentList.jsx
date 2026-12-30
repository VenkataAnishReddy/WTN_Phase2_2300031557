export default function StudentList({ items }) {
  return (
    <>
      <h3>Student List</h3>
      <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
    </>
  );
}