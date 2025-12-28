import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Entete } from './entete/entete';
import { Competences } from './competences/competences';
import { Experiences } from './experiences/experiences';
import { Formations } from './formations/formations';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Entete, Competences, Experiences, Formations],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cv_bootstrap2');
}
