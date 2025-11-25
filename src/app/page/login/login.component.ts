import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/service/user.service';
import { User } from 'src/app/model/user';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  loggedUser: User | null = null;

  constructor(private userService: UserService, private router: Router) {}

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  login(): void {
    this.userService.login(this.email, this.password).subscribe({
      next: (res) => {
        // Sauvegarde de l'utilisateur dans le localStorage (ou sessionStorage)
        this.loggedUser = res.user;
        localStorage.setItem('loggedUser', JSON.stringify(this.loggedUser));

        // Redirection vers le profil
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Erreur de connexion';
      }
    });
  }
}
