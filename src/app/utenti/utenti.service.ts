import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Utente } from "./utenti.model";



@Injectable({
    providedIn: 'root'
})
export class UtenteService{

    constructor(private http:HttpClient){}
    
    private baseUrl = "http://localhost:8080/api/utente";

    httpGet(id:number){
        return this.http.get<Utente>(`${this.baseUrl}/${id}`)//puoi anche concatenare così
    }

    httpPost(utente:{nome:string, cognome: string}){
        return this.http.post<Utente>(this.baseUrl, utente);
    }

    httpPut(id:number, utente:{nome:string, cognome: string}){

        return this.http.put<Utente>(`${this.baseUrl}/${id}`, utente)
    }

    httpDelete(id:number){
        return this.http.delete(`${this.baseUrl}/${id}`,{
            responseType: 'text'
        })
    }

    httpPatch(id:number, utente:{nome?:string, cognome?:string}){
        return this.http.patch<Utente>(`${this.baseUrl}/${id}`, utente)
    }
}