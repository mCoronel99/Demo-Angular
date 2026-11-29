import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Utenti } from './utenti/utenti';

@Component({
  imports: [ Utenti],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('demo-angular');
}
