import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  template: `
    <div class="card">
      <h3>Child Lifecycle Component</h3>
      <p>Tracked Input Student: <strong>{{ selectedName }}</strong></p>
      <p>Loaded Records: {{ records.join(', ') }}</p>
      <p><small>Open browser DevTools console to observe all 8 lifecycle hooks.</small></p>
    </div>
  `,
})
export class LifecycleDemoComponent
  implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy
{
  @Input() selectedName = '';
  records: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    console.log('1. ngOnChanges()', changes);
  }
  ngOnInit(): void {
    console.log('2. ngOnInit() - loading student records');
    this.records = ['Anish', 'Priya', 'Rahul'];
  }
  ngDoCheck(): void {
    console.log('3. ngDoCheck()');
  }
  ngAfterContentInit(): void {
    console.log('4. ngAfterContentInit()');
  }
  ngAfterContentChecked(): void {
    console.log('5. ngAfterContentChecked()');
  }
  ngAfterViewInit(): void {
    console.log('6. ngAfterViewInit()');
  }
  ngAfterViewChecked(): void {
    console.log('7. ngAfterViewChecked()');
  }
  ngOnDestroy(): void {
    console.log('8. ngOnDestroy() - cleanup completed');
  }
}