import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `<section class="card"><h2>Home</h2><p>Key files: <code>src/</code>, <code>app/</code>, <code>angular.json</code>, <code>package.json</code>, <code>main.ts</code>.</p></section>`,
})
export class HomeComponent {}