import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <h1>Angular Services & Dependency Injection</h1>
      <div class="card">
        <input placeholder="Name" [(ngModel)]="name" />
        <input placeholder="Department" [(ngModel)]="department" />
        <input type="number" placeholder="Marks" [(ngModel)]="marks" />
        <button (click)="add()">Add Student</button>
      </div>
      <div class="card">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Dept</th><th>Marks</th><th>Action</th></tr></thead>
          <tbody>
            @for (s of students; track s.id) {
              <tr>
                <td>{{ s.id }}</td><td>{{ s.name }}</td><td>{{ s.department }}</td><td>{{ s.marks }}</td>
                <td><button class="danger" (click)="remove(s.id)">Delete</button></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class AppComponent {
  private readonly studentService = inject(StudentService);
  students: Student[] = this.studentService.getStudents();
  name = '';
  department = 'CSE';
  marks = 80;

  add(): void {
    if (!this.name.trim()) return;
    this.studentService.addStudent({ name: this.name, department: this.department, marks: this.marks });
    this.students = this.studentService.getStudents();
    this.name = '';
  }

  remove(id: number): void {
    this.studentService.deleteStudent(id);
    this.students = this.studentService.getStudents();
  }
}