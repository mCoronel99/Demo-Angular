import { Component , signal } from '@angular/core';
import { UtenteService } from './utenti.service';
import { Utente } from './utenti.model';
import { FormsModule, NgForm } from '@angular/forms';
import { error } from 'console';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [FormsModule],
  selector: 'app-utenti',
  styleUrl: './utenti.css',
  templateUrl: './utenti.html',
})
export class Utenti {
  constructor(private utenteService:UtenteService,
  ){}
  idGet:number = 0;
  idPut:number = 0;
  idDelete:number = 0;
  idPatch:number = 0;
  eliminato = signal(false);
  erroreDelete = signal('');
  errorissimo = signal('')
  utenteSelezionato = signal<Utente | null>(null);
  utenteCreato = signal<Utente | null>(null)
  erroreDiPut = signal('');
  utenteVuoto ={
    nome: '',
    cognome: ''
  }
  insUtentePut ={
    nome: '',
    cognome: ''
  }
  insUtentePatch ={
    nome: '',
    cognome: '',
  }
  messaggio = signal('');
  utentePut = signal<Utente|null>(null);
  utenteCercato = signal<Utente|null>(null)
  utentePatch = signal<Utente|null>(null)
  errorediPatch = signal('');

  getUtente(id:number, form:NgForm) {
      this.utenteSelezionato.set(null)
      this.errorissimo.set('');
      this.erroreDiPut.set('');
      this.utenteCreato.set(null);
      this.utentePut.set(null)
      this.utenteService.httpGet(id).subscribe({next: utente =>{
      console.log(utente),
      this.utenteSelezionato.set(utente);
      form.resetForm({
        idGet:0
      })
      
    },
    error: (errore: HttpErrorResponse) =>{
      if(errore.status === 404) {
        this.errorissimo.set('utente non trovato');
      } else {
        this.errorissimo.set('Errore durante la ricerca')
      }
    }
  })
  }

  postUtente(utente:{nome: string, cognome:string}, form:NgForm){
    this.errorissimo.set('');
    this.erroreDiPut.set('');
    this.utenteSelezionato.set(null)
    this.utentePut.set(null)
    this.utenteService.httpPost(utente).subscribe({
      next: risposta =>{
        this.utenteCreato.set(risposta);
        form.resetForm({
          nome:'',
          cognome: ''
        })
      }, error: (error:HttpErrorResponse) =>{
        if(error.status === 400) {
          this.errorissimo.set('utente non creato')
        } else{
          this.errorissimo.set('errore generico')
        }
      }
    }) 
  }

  PutUtente(id:number, utente:{nome:string, cognome: string}, form:NgForm){
    this.idPut = 0;
    this.errorissimo.set('')
    this.utenteSelezionato.set(null);
    this.utenteCreato.set(null);
    this.erroreDiPut.set('');
    this.utentePut.set(null);
    this.utenteService.httpPut(id, utente).subscribe({next: nuovoCampo => {
      this.utentePut.set(nuovoCampo);
      form.resetForm({
        nome: '',
        cognome: '',
      })
    },
    error: (error:HttpErrorResponse) =>{
      if(error.status === 404){
        this.erroreDiPut.set('L\'utente che stai cercando di modificare non esiste')
      } else{
        this.erroreDiPut.set('Errore nella modifica dell\'utente')
      }
    }
    })
  }

  DeleteUtente(id:number, deleteForm:NgForm){
    this.erroreDelete.set('');
    this.eliminato.set(false);
    this.utenteService.httpDelete(id).subscribe({
      next: (risposta: string) =>{
        this.eliminato.set(true);
        this.messaggio.set(risposta);
        deleteForm.resetForm({
          idDelete: 0
        });
      },
      error: (error:HttpErrorResponse) =>{
        if(error.status === 404){
          this.erroreDelete.set('L\'utente che stai cercando di eliminare non esiste')
        } else{
          this.erroreDelete.set('Errore nella cancellazione dell\'utente')
        }
      }
    });
  }

  patchUtente(id:number, utente: {nome?:string, cognome?:string}, form: NgForm){
    this.utentePatch.set(null);
    this.errorediPatch.set('');
    
    if(!utente.nome && !utente.cognome){
      this.errorediPatch.set('Devi inserire almeno un campo da modificare')
      return;
    }

    const datiDaInviare: { nome?: string, cognome?: string } = {};
    
    if (utente.nome) {
      datiDaInviare.nome = utente.nome;
    }
    
    if (utente.cognome) {
      datiDaInviare.cognome = utente.cognome;
    }

    this.utenteService.httpPatch(id, datiDaInviare).subscribe({
      next: (risposta: Utente) => {
        this.utentePatch.set(risposta);
        form.resetForm({
          idPatch: 0,
          nome: '',
          cognome: ''
        })
      },
      error:(error: HttpErrorResponse) =>{
        if(error.status === 404){
          this.errorediPatch.set('L\'utente che stai cercando di modificare non esiste')
        } else{
          this.errorediPatch.set('Errore nella modifica dell\'utente')
        }
      }
        })
      }
    }  
  