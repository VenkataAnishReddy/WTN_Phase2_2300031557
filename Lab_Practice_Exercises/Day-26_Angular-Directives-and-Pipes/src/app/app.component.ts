import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, UpperCasePipe, LowerCasePipe, DatePipe, CurrencyPipe, DecimalPipe],
  template: `
    <div class="container">
      <h1>Angular Directives & Pipes</h1>
      <div class="card">
        <label>Filter by Department: </label>
        <select [(ngModel)]="selectedDept">
          <option value="ALL">ALL</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>

        <table>
          <thead><tr><th>Name (UPPER)</th><th>Email (lower)</th><th>Dept</th><th>Marks</th><th>Fee</th><th>Joined</th><th>Status (&#64;switch)</th></tr></thead>
          <tbody>
            @for (s of filteredStudents; track s.id) {
              <tr>
                <td>{{ s.name | uppercase }}</td>
                <td>{{ s.email | lowercase }}</td>
                <td>{{ s.dept }}</td>
                <td [ngStyle]="{ 'font-weight': 'bold' }" [ngClass]="s.marks >= 40 ? 'pass' : 'fail'">
                  {{ s.marks | number:'1.1-2' }}
                </td>
                <td>{{ s.fee | currency:'INR' }}</td>
                <td>{{ s.joined | date:'mediumDate' }}</td>
                <td>
                  @switch (true) {
                    @case (s.marks >= 85) { <span>Distinction</span> }
                    @case (s.marks >= 40) { <span>Pass</span> }
                    @default { <span class="fail">Needs Review</span> }
                  }
                </td>
              </tr>
            } @empty {
              <tr><td colspan="7">No students found in {{ selectedDept }}.</td></tr>
            }
          </tbody>
        </table>

        @if (filteredStudents.length > 0) {
          <p>Showing {{ filteredStudents.length }} record(s).</p>
        }
      </div>
      <div class="card">
        <h3>Legacy Structural Directives Reference (*ngIf, *ngFor, *ngSwitch)</h3>
        <pre ngNonBindable><code>&lt;div *ngIf="students.length"&gt;...&lt;/div&gt;
&lt;li *ngFor="let s of students"&gt;{{ s.name }}&lt;/li&gt;
&lt;div [ngSwitch]="grade"&gt;&lt;span *ngSwitchCase="'A'"&gt;Top&lt;/span&gt;&lt;/div&gt;</code></pre>
      </div>
    </div>
  `,
})
export class AppComponent {
  selectedDept = 'ALL';
  students = [
    { id: 1, name: 'Anish Kumar', email: 'ANISH@EXAMPLE.COM', dept: 'CSE', marks: 91.5, fee: 45000, joined: new Date(2026, 6, 1) },
    { id: 2, name: 'Priya Sharma', email: 'PRIYA@EXAMPLE.COM', dept: 'ECE', marks: 78.25, fee: 42000, joined: new Date(2026, 6, 5) },
    { id: 3, name: 'Rahul Verma', email: 'RAHUL@EXAMPLE.COM', dept: 'IT', marks: 36.0, fee: 40000, joined: new Date(2026, 6, 10) },
    { id: 4, name: 'Sneha Patel', email: 'SNEHA@EXAMPLE.COM', dept: 'CSE', marks: 95.0, fee: 45000, joined: new Date(2026, 6, 12) },
  ];

  get filteredStudents() {
    return this.selectedDept === 'ALL'
      ? this.students
      : this.students.filter((s) => s.dept === this.selectedDept);
  }
}