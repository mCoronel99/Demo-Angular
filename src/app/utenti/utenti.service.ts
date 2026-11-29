import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Utente } from "./utenti.model";



@Injectable({
    providedIn: 'root'
})
export class UtenteService{

    constructor(private http:HttpClient){}
    
    private baseUrl = "http://localhost:8080/api/utente/";

    httpGet(id:number){
        return this.http.get<Utente>(this.baseUrl + id)
    }
}