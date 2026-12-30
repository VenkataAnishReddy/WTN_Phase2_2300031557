// Exercise 6: Array of Student objects and displaying details
import { Student } from './02_student_class';

const students: Student[] = [
  new Student(1, 'Anish Kumar', 'CSE', 'anish@example.com', 91.5),
  new Student(2, 'Priya Sharma', 'ECE', 'priya@example.com', 87.0),
  new Student(3, 'Rahul Verma', 'IT', 'rahul@example.com', 74.5),
  new Student(4, 'Sneha Patel', 'CSE', 'sneha@example.com', 95.0),
  new Student(5, 'Kiran Rao', 'ME', 'kiran@example.com', 38.0),
];

console.log('=== All Student Records ===');
students.forEach((student) => student.display());

const avg = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
console.log(`Average Marks: ${avg.toFixed(2)}`);