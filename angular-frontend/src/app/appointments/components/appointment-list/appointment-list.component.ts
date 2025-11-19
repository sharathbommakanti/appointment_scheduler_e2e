import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppointmentService, Appointment } from '../../../services/appointment.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="appointment-list">
      <div class="header">
        <h2>Appointments</h2>
        <a routerLink="/appointments/create" class="btn-primary">Create Appointment</a>
      </div>
      <div class="appointments">
        <div *ngFor="let appointment of appointments" class="appointment-card">
          <h3>Appointment #{{ appointment.id }}</h3>
          <p><strong>Date:</strong> {{ appointment.appointmentDateTime | date }}</p>
          <p><strong>Status:</strong> {{ appointment.status }}</p>
          <p><strong>Reason:</strong> {{ appointment.reason }}</p>
          <div class="actions">
            <button (click)="cancelAppointment(appointment.id!)" *ngIf="appointment.status !== 'CANCELLED'">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .appointment-list {
      padding: 2rem;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .btn-primary {
      background: #007bff;
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: 4px;
      text-decoration: none;
    }
    .appointments {
      display: grid;
      gap: 1rem;
    }
    .appointment-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .actions button {
      background: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class AppointmentListComponent implements OnInit {
  appointments: Appointment[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    const user = this.authService.getCurrentUser();
    if (!user) return;

    if (user.role === 'PATIENT') {
      this.appointmentService.getAppointmentsByPatient(user.userId)
        .subscribe(apps => this.appointments = apps);
    } else if (user.role === 'DOCTOR') {
      this.appointmentService.getAppointmentsByDoctor(user.userId)
        .subscribe(apps => this.appointments = apps);
    } else {
      this.appointmentService.getAppointments()
        .subscribe(apps => this.appointments = apps);
    }
  }

  cancelAppointment(id: number) {
    this.appointmentService.cancelAppointment(id)
      .subscribe(() => this.loadAppointments());
  }
}

