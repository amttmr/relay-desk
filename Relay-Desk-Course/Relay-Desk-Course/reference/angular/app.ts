import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<main class="container py-4"><h1>{{ name }}</h1></main>`
})
export class App {
  readonly name = 'Relay Desk';
}
