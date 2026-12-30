import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface StudentInfo {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="card">
      <h3>{{ student.name }}</h3>
      <p>ID: {{ student.id }} | Dept: {{ student.department }} | Marks: {{ student.marks }}</p>
      <button (click)="select.emit(student)">Select Student</button>
    </div>
  `,
})
export class StudentCardComponent {
  @Input({ required: true }) student!: StudentInfo;
  @Output() select = new EventEmitter<StudentInfo>();
}