import withLogger from './hoc/withLogger.jsx';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import DataProvider from './components/DataProvider.jsx';

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

export default function App() {
  const students = ['Anish Kumar', 'Priya Sharma', 'Rahul Verma'];
  const courses = ['Spring Boot', 'React JS', 'Angular', 'Kafka'];

  return (
    <div className="container">
      <h1>Higher Order Components & Render Props</h1>
      <LoggedStudentList items={students} />
      <LoggedCourseList items={courses} />
      <DataProvider
        items={students}
        render={(filtered) => <ul>{filtered.map((s) => <li key={s}>{s}</li>)}</ul>}
      />
      <div className="card">
        <h3>Comparison</h3>
        <table>
          <thead><tr><th>Pattern</th><th>Strength</th><th>Tradeoff</th></tr></thead>
          <tbody>
            <tr><td>Normal Component</td><td>Simple and direct</td><td>Logic can be duplicated across components</td></tr>
            <tr><td>HOC (withLogger)</td><td>Reuses cross-cutting behavior cleanly</td><td>Wrapper nesting & prop collision risks</td></tr>
            <tr><td>Render Props</td><td>Explicit, dynamic rendering control</td><td>Can lead to nested JSX callbacks</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}