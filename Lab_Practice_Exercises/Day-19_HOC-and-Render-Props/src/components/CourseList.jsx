export default function CourseList({ items }) {
  return (
    <>
      <h3>Course List</h3>
      <ul>{items.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}