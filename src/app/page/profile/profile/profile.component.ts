import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth-service.service';
import { catchError, of } from 'rxjs';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, AfterViewInit {
  user: any = null;

  @ViewChild('myChart') myChart!: ElementRef<HTMLCanvasElement>;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.getProfile()
      .pipe(
        catchError(() => {
          this.router.navigate(['/login']);
          return of(null);
        })
      )
      .subscribe(res => {
        if (res) this.user = res;
      });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.createChart();
    }, 100);
  }

  createChart(): void {
    if (!this.myChart?.nativeElement) return;

    const ctx = this.myChart.nativeElement.getContext('2d');
    if (!ctx) return;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        datasets: [{
          label: 'Activités',
          data: [12, 19, 8, 15, 22, 18, 25],
          borderColor: '#4361ee',
          backgroundColor: 'rgba(67, 97, 238, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          }
        }
      }
    });
  }

  logout(): void {
    this.authService.logout()
      .pipe(catchError(() => of(null)))
      .subscribe(() => {
        this.authService.removeToken();
        this.router.navigate(['/login']);
      });
  }

  editProfile(): void {
    // Logique pour éditer le profil
    console.log('Édition du profil');
  }
}