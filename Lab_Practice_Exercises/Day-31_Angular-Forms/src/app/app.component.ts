import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <h1>Angular Forms (Template-Driven & Reactive)</h1>

      <!-- Exercise 1: Template-Driven Form -->
      <form class="card" #tdForm="ngForm" (ngSubmit)="submitTemplate(tdForm.valid)">
        <h2>Template-Driven Registration Form</h2>
        <input name="studentName" [(ngModel)]="tdModel.studentName" required minlength="3" #tdName="ngModel" placeholder="Name (min 3)" />
        @if (tdName.invalid && tdName.touched) { <span class="error">Name must be at least 3 characters.</span> }<br />
        <input name="email" [(ngModel)]="tdModel.email" required email #tdEmail="ngModel" placeholder="Email" />
        @if (tdEmail.invalid && tdEmail.touched) { <span class="error">Valid email required.</span> }<br />
        <button type="submit" [disabled]="tdForm.invalid">Submit Template Form</button>
        @if (tdMsg) { <p class="pass">{{ tdMsg }}</p> }
      </form>

      <!-- Exercises 2-5: Reactive Form with full validation + API submit -->
      <form class="card" [formGroup]="reactiveForm" (ngSubmit)="submitReactive()">
        <h2>Reactive Registration Form (All Validators + REST Submit)</h2>
        <div>
          <input formControlName="studentName" placeholder="Student Name" />
          @if (f['studentName'].touched && f['studentName'].errors?.['required']) { <span class="error">Name is required.</span> }
          @if (f['studentName'].touched && f['studentName'].errors?.['minlength']) { <span class="error">Minimum 3 characters.</span> }
        </div>
        <div>
          <input formControlName="rollNumber" placeholder="Roll Number (e.g. CS1001)" />
          @if (f['rollNumber'].touched && f['rollNumber'].errors?.['pattern']) { <span class="error">Format must be 2 uppercase letters followed by 4 digits (e.g. CS1001).</span> }
        </div>
        <div>
          <input formControlName="email" placeholder="Email" />
          @if (f['email'].touched && f['email'].errors?.['email']) { <span class="error">Enter a valid email.</span> }
        </div>
        <div>
          <input type="number" formControlName="marks" placeholder="Marks (0-100)" />
          @if (f['marks'].touched && (f['marks'].errors?.['min'] || f['marks'].errors?.['max'])) { <span class="error">Marks must be between 0 and 100.</span> }
        </div>
        <button type="submit" [disabled]="reactiveForm.invalid">Submit to Spring Boot API</button>
        @if (apiMsg) { <p>{{ apiMsg }}</p> }
      </form>
    </div>
  `,
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  tdModel = { studentName: '', email: '' };
  tdMsg = '';
  apiMsg = '';

  reactiveForm = this.fb.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    rollNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{2}\d{4}$/)]],
    email: ['', [Validators.required, Validators.email]],
    marks: [80, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  get f() { return this.reactiveForm.controls; }

  submitTemplate(valid: boolean | null): void {
    if (valid) this.tdMsg = `Template form submitted for ${this.tdModel.studentName}`;
  }

  submitReactive(): void {
    if (this.reactiveForm.invalid) return;
    this.http.post('http://localhost:8080/students', this.reactiveForm.value).subscribe({
      next: () => (this.apiMsg = 'Student submitted to Spring Boot REST API successfully!'),
      error: (err) => (this.apiMsg = `API unavailable (${err.message}). Valid payload ready.`),
    });
  }
}