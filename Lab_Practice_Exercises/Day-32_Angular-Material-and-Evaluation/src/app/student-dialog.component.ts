import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface StudentRow {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  standalone: true,
  imports: [FormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data.studentId ? 'Edit Student' : 'Add Student' }}</h2>
    <mat-dialog-content>
      <mat-form-field class="full-width"><mat-label>Name</mat-label><input matInput [(ngModel)]="data.studentName" /></mat-form-field>
      <mat-form-field class="full-width"><mat-label>Department</mat-label><input matInput [(ngModel)]="data.department" /></mat-form-field>
      <mat-form-field class="full-width"><mat-label>Email</mat-label><input matInput [(ngModel)]="data.email" /></mat-form-field>
      <mat-form-field class="full-width"><mat-label>Marks</mat-label><input matInput type="number" [(ngModel)]="data.marks" /></mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" (click)="dialogRef.close(data)">Save</button>
    </mat-dialog-actions>
  `,
})
export class StudentDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StudentRow
  ) {}
}