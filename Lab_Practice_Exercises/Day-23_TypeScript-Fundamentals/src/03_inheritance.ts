// Exercise 4: Inheritance
import { Student } from './02_student_class';

export class GraduateStudent extends Student {
  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number,
    public thesisTopic: string
  ) {
    super(studentId, studentName, department, email, marks);
  }

  override display(): void {
    super.display();
    console.log(`   Thesis Topic: ${this.thesisTopic}`);
  }
}

const grad = new GraduateStudent(
  101,
  'Priya Sharma',
  'CSE',
  'priya@example.com',
  94,
  'Event-Driven Microservices'
);
grad.display();