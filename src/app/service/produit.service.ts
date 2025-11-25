import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.prod';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Produit } from '../model/produit';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  // ✅ Corrigé l'URL pour correspondre à ton backend Laravel
  private baseUrl = `${environment.baseurl}/produits`;

  constructor(private router: Router, private http: HttpClient) { }

  // Lister tous les produits
  getProduit(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.baseUrl}`);
  }

  // Ajouter un produit
  createProduit(produit: Produit): Observable<Produit> {
    // ✅ on envoie l'objet produit, pas la classe Produit
    return this.http.post<Produit>(`${this.baseUrl}`, produit);
  }

  // Mettre à jour un produit
  updateProduit(produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.baseUrl}/${produit.id}`, produit);
  }

  // Supprimer un produit
  deleteProduit(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
