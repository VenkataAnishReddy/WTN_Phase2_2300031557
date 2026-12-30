import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `<section class="card"><h2>Student Overview</h2><p>Name: Anish Kumar | Department: CSE | Marks: 91.5</p></section>`,
})
export class StudentComponent {}