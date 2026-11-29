import { Component } from '@angular/core';
import { utenteService } from './utenti.service';

@Component({
  imports: [],
  selector: 'app-utenti',
  styleUrl: './utenti.css',
  templateUrl: './utenti.html',
})
export class Utenti {

  private utenteService:utenteService;
  constructor(utenteService:utenteService){
    this.utenteService = utenteService;
  }
}
