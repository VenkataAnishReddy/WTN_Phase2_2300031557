import { Component } from '@angular/core';
import { StudentCardComponent, StudentInfo } from '../student-card/student-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    <div class="container">
      <h1>Parent ↔ Child Communication (&#64;Input / &#64;Output)</h1>
      @if (selectedStudent) {
        <div class="card" style="background:#dbeafe">
          <strong>Selected in Child (emitted to Parent):</strong>
          {{ selectedStudent.name }} — {{ selectedStudent.department }} ({{ selectedStudent.marks }} marks)
        </div>
      }
      @for (s of students; track s.id) {
        <app-student-card [student]="s" (select)="onStudentSelected($event)"></app-student-card>
      }
    </div>
  `,
})
export class ParentComponent {
  selectedStudent: StudentInfo | null = null;
  students: StudentInfo[] = [
    { id: 1, name: 'Anish Kumar', department: 'CSE', marks: 91 },
    { id: 2, name: 'Priya Sharma', department: 'ECE', marks: 87 },
    { id: 3, name: 'Rahul Verma', department: 'IT', marks: 79 },
  ];

  onStudentSelected(student: StudentInfo): void {
    this.selectedStudent = student;
  }
}