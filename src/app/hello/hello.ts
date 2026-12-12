import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hello',
  imports: [FormsModule],
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  // Value passed in from the parent: <app-hello name="World" />
  name = input('World');

  // Local state
  userName = signal('');
  clicks = signal(0);

  sayHello() {
    this.clicks.update((n) => n + 1);
  }
}
