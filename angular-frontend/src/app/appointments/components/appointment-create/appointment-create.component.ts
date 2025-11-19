import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppointmentService, Appointment } from '../../../services/appointment.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-appointment-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="appointment-create">
      <h2>Create Appointment</h2>
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Doctor ID</label>
          <input type="number" [(ngModel)]="appointment.doctorId" name="doctorId" required>
        </div>
        <div class="form-group">
          <label>Appointment Date & Time</label>
          <input type="datetime-local" [(ngModel)]="appointmentDateTime" name="appointmentDateTime" required>
        </div>
        <div class="form-group">
          <label>End Date & Time</label>
          <input type="datetime-local" [(ngModel)]="endDateTime" name="endDateTime" required>
        </div>
        <div class="form-group">
          <label>Reason</label>
          <textarea [(ngModel)]="appointment.reason" name="reason"></textarea>
        </div>
        <button type="submit">Create Appointment</button>
      </form>
    </div>
  `,
  styles: [`
    .appointment-create {
      max-width: 600px;
      margin: 0 auto;
      padding: 2rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
    }
    input, textarea {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    button {
      background: #007bff;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class AppointmentCreateComponent {
  appointment: Appointment = {
    patientId: 0,
    doctorId: 0,
    appointmentDateTime: '',
    endDateTime: ''
  };
  appointmentDateTime = '';
  endDateTime = '';

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private router: Router
  ) {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.appointment.patientId = user.userId;
    }
  }

  onSubmit() {
    this.appointment.appointmentDateTime = new Date(this.appointmentDateTime).toISOString();
    this.appointment.endDateTime = new Date(this.endDateTime).toISOString();
    
    this.appointmentService.createAppointment(this.appointment)
      .subscribe({
        next: () => this.router.navigate(['/appointments']),
        error: (err) => console.error(err)
      });
  }
}

