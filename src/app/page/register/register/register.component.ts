import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/model/user';
import { UserService } from 'src/app/service/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  user: User = new User(); // ✅ parenthèses ajoutées
  message: string = '';   // message d’erreur ou de succès

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {}

  register(): void {
    if (!this.user.email || !this.user.password) {
      this.message = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    this.userService.register(this.user).subscribe({
      next: (response) => {
        console.log('Inscription réussie ✅', response);
        this.message = 'Inscription réussie ! Redirection...';
        // Redirection vers la page de connexion
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (error) => {
        console.error('Erreur lors de l’inscription ❌', error);
        this.message = 'Erreur : ' + (error.error?.message || 'Impossible de créer le compte');
      }
    });
  }
}
