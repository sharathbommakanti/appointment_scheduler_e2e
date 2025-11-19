import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentService, Appointment } from '../../../services/appointment.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-doctor-schedule',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="doctor-schedule">
      <h2>My Schedule</h2>
      <div *ngFor="let appointment of appointments" class="appointment-card">
        <h3>Appointment #{{ appointment.id }}</h3>
        <p><strong>Patient ID:</strong> {{ appointment.patientId }}</p>
        <p><strong>Date:</strong> {{ appointment.appointmentDateTime | date }}</p>
        <p><strong>Status:</strong> {{ appointment.status }}</p>
        <p><strong>Reason:</strong> {{ appointment.reason }}</p>
      </div>
    </div>
  `,
  styles: [`
    .doctor-schedule {
      padding: 2rem;
    }
    .appointment-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 1rem;
    }
  `]
})
export class DoctorScheduleComponent implements OnInit {
  appointments: Appointment[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.appointmentService.getAppointmentsByDoctor(user.userId)
        .subscribe(apps => this.appointments = apps);
    }
  }
}

