import { Routes } from '@angular/router';
import { PatientRegistrationComponent } from './patient-registration/patient-registration';

export const routes: Routes = [
  { path: '', component: PatientRegistrationComponent },
  { path: '**', redirectTo: '' },
];