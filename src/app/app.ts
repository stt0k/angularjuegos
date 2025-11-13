import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./components/home/home";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home],
  template: `
  <div class="container mx-auto mt-10">
    <app-home/>
    <router-outlet />
  </div>
  `,
  styles: [],
})
export class App {
}
