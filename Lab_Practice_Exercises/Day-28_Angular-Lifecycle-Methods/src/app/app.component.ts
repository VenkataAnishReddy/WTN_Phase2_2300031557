import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LifecycleDemoComponent } from './lifecycle-demo/lifecycle-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, LifecycleDemoComponent],
  template: `
    <div class="container">
      <h1>Angular Lifecycle Methods</h1>
      <div class="card">
        <input [(ngModel)]="studentName" placeholder="Change input to trigger ngOnChanges" />
        <button class="secondary" (click)="showChild = !showChild">
          {{ showChild ? 'Destroy Component' : 'Recreate Component' }}
        </button>
      </div>
      @if (showChild) {
        <app-lifecycle-demo [selectedName]="studentName"></app-lifecycle-demo>
      }
    </div>
  `,
})
export class AppComponent {
  studentName = 'Anish Kumar';
  showChild = true;
}