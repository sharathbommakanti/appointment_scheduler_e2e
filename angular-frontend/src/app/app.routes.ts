import { Routes } from '@angular/router';
import { LoginComponent } from './auth/components/login/login.component';
import { RegisterComponent } from './auth/components/register/register.component';
import { DashboardComponent } from './dashboard/components/dashboard/dashboard.component';
import { AppointmentListComponent } from './appointments/components/appointment-list/appointment-list.component';
import { AppointmentCreateComponent } from './appointments/components/appointment-create/appointment-create.component';
import { DoctorScheduleComponent } from './doctor/components/doctor-schedule/doctor-schedule.component';
import { PatientAppointmentsComponent } from './patient/components/patient-appointments/patient-appointments.component';
import { AdminPanelComponent } from './admin/components/admin-panel/admin-panel.component';
import { authGuard } from './auth/guards/auth.guard';
import { roleGuard } from './auth/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'appointments',
    component: AppointmentListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'appointments/create',
    component: AppointmentCreateComponent,
    canActivate: [authGuard]
  },
  {
    path: 'doctor/schedule',
    component: DoctorScheduleComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['DOCTOR', 'ADMIN'] }
  },
  {
    path: 'patient/appointments',
    component: PatientAppointmentsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['PATIENT', 'ADMIN'] }
  },
  {
    path: 'admin',
    component: AdminPanelComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] }
  }
];

