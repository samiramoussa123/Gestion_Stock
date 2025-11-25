import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment.prod';
import { User } from '../model/user';

// export interface User {
//   nom: string;
//   prenom: string;
//   email: string;
//   password: string;
//   password_confirmation: string;
//   adresse?: string;
//   telephone?: string;
// }

export interface LoginResponse {
  token: string;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.baseurl; 

  constructor(private http: HttpClient) { }

  // Inscription
  register(user: User): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/register`, user);
  }

  // Connexion
  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, { email, password });
  }

  // Récupération du profil
  getProfile(): Observable<any> {
    const token = this.getToken();
    if (!token) throw new Error('Token manquant');

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get(`${this.baseUrl}/profile`, { headers });
  }

  // Déconnexion
  logout(): Observable<any> {
    const token = this.getToken();
    if (!token) throw new Error('Token manquant');

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post(`${this.baseUrl}/logout`, {}, { headers });
  }

  // Gestion du token
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  removeToken(): void {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
