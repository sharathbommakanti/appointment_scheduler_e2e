import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-brand">Appointment Scheduler</div>
      <div class="nav-links" *ngIf="authService.isAuthenticated()">
        <a routerLink="/dashboard">Dashboard</a>
        <a routerLink="/appointments">Appointments</a>
        <a routerLink="/patient/appointments" *ngIf="authService.hasRole('PATIENT')">My Appointments</a>
        <a routerLink="/doctor/schedule" *ngIf="authService.hasRole('DOCTOR')">Schedule</a>
        <a routerLink="/admin" *ngIf="authService.hasRole('ADMIN')">Admin</a>
        <button (click)="logout()">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #007bff;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-brand {
      font-size: 1.5rem;
      font-weight: bold;
    }
    .nav-links {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
    }
    .nav-links a:hover {
      background: rgba(255,255,255,0.1);
    }
    button {
      background: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
    window.location.href = '/login';
  }
}

