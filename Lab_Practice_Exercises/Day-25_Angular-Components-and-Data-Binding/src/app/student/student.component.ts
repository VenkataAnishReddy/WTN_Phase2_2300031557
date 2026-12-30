import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <h2>Student Profile — All Data Binding Types</h2>
      <!-- Interpolation -->
      <p><strong>Interpolation:</strong> {{ studentName }} ({{ department }})</p>
      <!-- Property Binding -->
      <img [src]="avatarUrl" [alt]="studentName" width="64" height="64" style="border-radius:50%" />
      <p><button [disabled]="isLocked" (click)="increaseMarks()">Event Binding: +5 Bonus Marks</button>
         <button class="secondary" (click)="isLocked = !isLocked">{{ isLocked ? 'Unlock' : 'Lock' }} Button</button></p>
      <!-- Two-way Binding -->
      <h3>Two-Way Binding (ngModel)</h3>
      <input [(ngModel)]="studentName" placeholder="Student Name" />
      <input [(ngModel)]="department" placeholder="Department" />
      <input type="number" [(ngModel)]="marks" min="0" max="100" />
      <p>Live Profile Preview: <strong>{{ studentName }}</strong> | {{ department }} | Marks: <strong>{{ marks }}</strong></p>
    </div>
  `,
})
export class StudentComponent {
  studentName = 'Anish Kumar';
  department = 'CSE';
  marks = 85;
  isLocked = false;
  avatarUrl = 'https://api.dicebear.com/9.x/initials/svg?seed=AK';

  increaseMarks(): void {
    this.marks = Math.min(100, this.marks + 5);
  }
}