import { HttpClient } from "@angular/common/http";

export class utenteService{
    http:HttpClient;
    constructor(http:HttpClient){
        this.http = http;
    }
    private baseUrl = "http://localhost:8080/api/utenti/";

    httpGet(id:number){
        return this.http.get(this.baseUrl + id);
    }
}