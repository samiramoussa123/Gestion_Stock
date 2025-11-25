import { Injectable } from '@angular/core';
import { User } from '../model/user';
import { environment } from '../environments/environment.prod';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = `${environment.baseurl}/users`;

  constructor(private router: Router, private http: HttpClient) { }

  // Inscription
  register(user: User): Observable<{ message: string; user: User }> {
    return this.http.post<{ message: string; user: User }>(`${environment.baseurl}/register`, user);
  }

  // Connexion
  login(email: string, password: string): Observable<{ message: string; user: User }> {
    return this.http.post<{ message: string; user: User }>(`${environment.baseurl}/login`, { email, password });
  }

  // Liste des utilisateurs
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}`);
  }

  // Obtenir un utilisateur par ID
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  // Ajouter un utilisateur
  addUser(user: User): Observable<{ message: string; user: User }> {
    return this.http.post<{ message: string; user: User }>(`${this.baseUrl}`, user);
  }

  // Mettre à jour un utilisateur
  updateUser(user: User): Observable<{ message: string; user: User }> {
    return this.http.put<{ message: string; user: User }>(`${this.baseUrl}/${user.id}`, user);
  }

  // Supprimer un utilisateur
  deleteUser(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${id}`);
  }
}
