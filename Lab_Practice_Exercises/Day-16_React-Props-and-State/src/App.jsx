import Counter from './components/Counter.jsx';
import MarksCalculator from './components/MarksCalculator.jsx';
import StudentSearch from './components/StudentSearch.jsx';

export default function App() {
  return (
    <div className="container">
      <h1>React Props and State</h1>
      <Counter />
      <MarksCalculator />
      <StudentSearch />
    </div>
  );
}