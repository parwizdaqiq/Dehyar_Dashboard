import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Users } from './pages/users/users';
import { Reels } from './pages/reels/reels';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'users',
    component: Users
  },
  {
    path: 'reels',
    component: Reels
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];