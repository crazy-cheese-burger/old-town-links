import { Routes } from '@angular/router';
// Temporarily commented out until Firebase is configured
// import { LoginComponent } from './components/login/login.component';
// import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ScorecardComponent } from './components/scorecard/scorecard.component';
// import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/scorecard', pathMatch: 'full' },
  // { path: 'login', component: LoginComponent },
  // { path: 'dashboard', component: DashboardComponent }, // canActivate: [authGuard]
  { path: 'scorecard', component: ScorecardComponent }
];
