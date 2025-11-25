import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.prod';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Categorie } from '../model/categorie';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
private baseUrl = `${environment.baseurl}/categorie`;

  constructor(private router: Router, private http: HttpClient) { }

  getCategorie(): Observable<Categorie[]> {
      return this.http.get<Categorie[]>(`${this.baseUrl}`);
    }

    addCategorie(categorie:Categorie): Observable<Categorie> {
      return this.http.post<Categorie>(`${this.baseUrl}`, categorie);
    }

    updateCategorie(categorie:Categorie): Observable<Categorie> {
      return this.http.put<Categorie>(`${this.baseUrl}/${categorie.id}`, categorie);
    }
    deleteCategorie(id:number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);}




}
