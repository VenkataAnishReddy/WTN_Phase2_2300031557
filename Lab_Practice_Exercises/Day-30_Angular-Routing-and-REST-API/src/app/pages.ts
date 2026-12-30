import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentApiService, StudentDto } from './services/student-api.service';

@Component({
  standalone: true,
  template: `<div class="card"><h2>Home</h2><p>Navigate to Students or Add Student to interact with Spring Boot REST APIs.</p></div>`,
})
export class HomePageComponent {}

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      <h2>Students (from Spring Boot API)</h2>
      @if (loading) { <p>Loading...</p> }
      @if (error) { <p class="error">{{ error }}</p> }
      <ul>
        @for (s of students; track s.studentId) {
          <li><a [routerLink]="['/students', s.studentId]">{{ s.studentName }} ({{ s.department }}) — {{ s.marks }}</a></li>
        }
      </ul>
    </div>
  `,
})
export class StudentsPageComponent implements OnInit {
  private readonly api = inject(StudentApiService);
  students: StudentDto[] = [];
  loading = false;
  error = '';

  ngOnInit(): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: (data) => { this.students = data; this.loading = false; },
      error: (err) => { this.error = `Failed to load API: ${err.message}`; this.loading = false; },
    });
  }
}

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      <h2>Student Detail (Dynamic Route /students/:id)</h2>
      @if (loading) { <p>Loading...</p> }
      @if (error) { <p class="error">{{ error }}</p> }
      @if (student) {
        <p><strong>ID:</strong> {{ student.studentId }}</p>
        <p><strong>Name:</strong> {{ student.studentName }}</p>
        <p><strong>Department:</strong> {{ student.department }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Marks:</strong> {{ student.marks }}</p>
      }
      <a routerLink="/students">Back to list</a>
    </div>
  `,
})
export class StudentDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(StudentApiService);
  student: StudentDto | null = null;
  loading = false;
  error = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;
    this.api.getById(id).subscribe({
      next: (s) => { this.student = s; this.loading = false; },
      error: (err) => { this.error = `Student not found: ${err.message}`; this.loading = false; },
    });
  }
}

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="card" (ngSubmit)="save()">
      <h2>Add Student</h2>
      <input required name="name" [(ngModel)]="model.studentName" placeholder="Name" />
      <input required name="dept" [(ngModel)]="model.department" placeholder="Department" />
      <input required name="email" type="email" [(ngModel)]="model.email" placeholder="Email" />
      <input required name="marks" type="number" [(ngModel)]="model.marks" placeholder="Marks" />
      <button type="submit">Save</button>
      @if (error) { <p class="error">{{ error }}</p> }
    </form>
  `,
})
export class AddStudentPageComponent {
  private readonly api = inject(StudentApiService);
  private readonly router = inject(Router);
  model: StudentDto = { studentName: '', department: 'CSE', email: '', marks: 80 };
  error = '';

  save(): void {
    this.api.create(this.model).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (err) => (this.error = `Save failed: ${err.message}`),
    });
  }
}