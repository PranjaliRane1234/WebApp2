import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Business } from './business/business';
import { BusinessElite } from './business-elite/business-elite';
import { Core } from './core/core';
import { Light } from './light/light';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BusinessElite, Business, Core, Light],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('WebApp2');
}
