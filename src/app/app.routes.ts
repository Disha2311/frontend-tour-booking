import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { TourListComponent } from './components/tour-list/tour-list';
import { TourDetailsComponent } from './components/tour-details/tour-details';
import { BookingsComponent } from './components/bookings/bookings';
import { CreateReviewComponent } from './components/create-review/create-review';

export const routes: Routes = [
  { path: '', redirectTo: '/tours', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'tours', component: TourListComponent },
  { path: 'tours/:id', component: TourDetailsComponent },
  { 
    path: 'bookings', 
    component: BookingsComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'bookings/:id/review', 
    component: CreateReviewComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/tours' }
];