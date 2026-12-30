import { AfterViewInit, Component, ViewChild, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { StudentDialogComponent, StudentRow } from './student-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule, MatSidenavModule, MatTableModule, MatPaginatorModule,
    MatSortModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDialogModule,
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Student Management Dashboard (Angular Material)</span>
      <span class="spacer"></span>
      <button mat-raised-button (click)="openDialog()">+ Add Student</button>
    </mat-toolbar>

    <mat-sidenav-container style="height: calc(100vh - 64px)">
      <mat-sidenav mode="side" opened style="width: 200px; padding: 16px">
        <p><strong>Navigation</strong></p>
        <p>Dashboard</p>
        <p>Students</p>
        <p>API: :8080/students</p>
      </mat-sidenav>
      <mat-sidenav-content class="content">
        <mat-form-field class="full-width">
          <mat-label>Search Students</mat-label>
          <input matInput (keyup)="applyFilter($event)" placeholder="Name or department" />
        </mat-form-field>

        <table mat-table [dataSource]="dataSource" matSort class="full-width">
          <ng-container matColumnDef="studentId"><th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th><td mat-cell *matCellDef="let s">{{ s.studentId }}</td></ng-container>
          <ng-container matColumnDef="studentName"><th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th><td mat-cell *matCellDef="let s">{{ s.studentName }}</td></ng-container>
          <ng-container matColumnDef="department"><th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th><td mat-cell *matCellDef="let s">{{ s.department }}</td></ng-container>
          <ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef>Email</th><td mat-cell *matCellDef="let s">{{ s.email }}</td></ng-container>
          <ng-container matColumnDef="marks"><th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th><td mat-cell *matCellDef="let s">{{ s.marks }}</td></ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let s">
              <button mat-button color="primary" (click)="openDialog(s)">Edit</button>
              <button mat-button color="warn" (click)="deleteStudent(s.studentId)">Delete</button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
        </table>
        <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
})
export class AppComponent implements AfterViewInit {
  private readonly dialog = inject(MatDialog);
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/students';

  displayedColumns = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  dataSource = new MatTableDataSource<StudentRow>([
    { studentId: 1, studentName: 'Anish Kumar', department: 'CSE', email: 'anish@example.com', marks: 91.5 },
    { studentId: 2, studentName: 'Priya Sharma', department: 'ECE', email: 'priya@example.com', marks: 87.0 },
    { studentId: 3, studentName: 'Rahul Verma', department: 'IT', email: 'rahul@example.com', marks: 79.5 },
  ]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.http.get<StudentRow[]>(this.apiUrl).subscribe({
      next: (rows) => (this.dataSource.data = rows),
      error: () => { /* Fallback to sample rows when backend is offline */ },
    });
  }

  applyFilter(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.dataSource.filter = val.trim().toLowerCase();
  }

  openDialog(row?: StudentRow): void {
    const data: StudentRow = row ? { ...row } : { studentId: 0, studentName: '', department: 'CSE', email: '', marks: 0 };
    this.dialog.open(StudentDialogComponent, { width: '420px', data }).afterClosed().subscribe((res) => {
      if (!res) return;
      if (res.studentId) {
        this.dataSource.data = this.dataSource.data.map((r) => (r.studentId === res.studentId ? res : r));
        this.http.put(`${this.apiUrl}/${res.studentId}`, res).subscribe({ error: () => {} });
      } else {
        const nextId = Math.max(0, ...this.dataSource.data.map((r) => r.studentId)) + 1;
        const created = { ...res, studentId: nextId };
        this.dataSource.data = [...this.dataSource.data, created];
        this.http.post(this.apiUrl, res).subscribe({ error: () => {} });
      }
    });
  }

  deleteStudent(id: number): void {
    this.dataSource.data = this.dataSource.data.filter((r) => r.studentId !== id);
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({ error: () => {} });
  }
}