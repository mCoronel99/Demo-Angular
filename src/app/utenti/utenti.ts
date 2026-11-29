import { Component , signal } from '@angular/core';
import { UtenteService } from './utenti.service';
import { Utente } from './utenti.model';

@Component({
  imports: [],
  selector: 'app-utenti',
  styleUrl: './utenti.css',
  templateUrl: './utenti.html',
})
export class Utenti {
  constructor(private utenteService:UtenteService,
  ){}
  
  utenteSelezionato = signal<Utente | null>(null);
  getUtente(id:number){
    this.utenteService.httpGet(id).subscribe( utente =>{
      console.log(utente);
      this.utenteSelezionato.set(utente);
    })
  }
}
