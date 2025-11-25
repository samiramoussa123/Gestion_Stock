import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/model/user';
import { UserService } from 'src/app/service/user.service';
import { HttpErrorResponse } from '@angular/common/http';

interface UserResponse {
  message: string;
  user: User;
}

@Component({
  selector: 'app-utilisateur',
  templateUrl: './utilisateur.component.html',
  styleUrls: ['./utilisateur.component.css']
})
export class UtilisateurComponent implements OnInit {

  users: User[] = [];
  user: User = this.getEmptyUser();

  showAddEditModal = false;
  isEditMode = false;
  isDetailsMode = false;
  errorMessage: string = '';

  constructor(private userservice: UserService) {}

  ngOnInit(): void {
    this.getUserList();
  }

  getUserList(): void {
    this.userservice.getUsers().subscribe({
      next: (response: User[]) => {
        this.users = response;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = "Erreur lors de la récupération des utilisateurs: " + error.message;
      }
    });
  }

  getEmptyUser(): User {
    return { id: 0, nom: '', prenom: '', email: '', adresse: '', telephone: '', password: '', password_confirmation: '' };
  }

  openModalForAdd() {
    this.user = this.getEmptyUser();
    this.isEditMode = false;
    this.isDetailsMode = false;
    this.showAddEditModal = true;
  }

  openModalForEdit(user: User) {
    this.user = { ...user };
    this.isEditMode = true;
    this.isDetailsMode = false;
    this.showAddEditModal = true;
  }

  openModalForDetails(user: User) {
    this.user = { ...user };
    this.isEditMode = false;
    this.isDetailsMode = true;
    this.showAddEditModal = true;
  }

  deleteUser(user: User) {
    if (confirm(`Voulez-vous vraiment supprimer ${user.nom} ${user.prenom} ?`)) {
      this.userservice.deleteUser(user.id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== user.id);
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = "Erreur lors de la suppression de l'utilisateur: " + error.message;
        }
      });
    }
  }

  saveUser() {
    if (!this.user.nom || !this.user.prenom || !this.user.email || (!this.isEditMode && !this.user.password)) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    if (this.isEditMode) {
      // Mode édition
      this.userservice.updateUser(this.user).subscribe({
        next: (response: UserResponse) => {
          const updatedUser = response.user;
          const index = this.users.findIndex(u => u.id === updatedUser.id);
          if (index > -1) this.users[index] = updatedUser;
          this.closeModal();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = "Erreur lors de la modification de l'utilisateur: " + error.error?.message || error.message;
        }
      });
    } else {
      // Mode ajout
      this.userservice.addUser(this.user).subscribe({
        next: (response: UserResponse) => {
          const newUser = response.user;
          this.users.push(newUser);
          this.closeModal();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = "Erreur lors de l'ajout de l'utilisateur: " + error.error?.message || error.message;
        }
      });
    }
  }

  closeModal() {
    this.showAddEditModal = false;
    this.user = this.getEmptyUser();
    this.isEditMode = false;
    this.isDetailsMode = false;
    this.errorMessage = '';
  }
}
