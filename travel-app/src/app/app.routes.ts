import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'city/:id',
    loadComponent: () =>
      import('./pages/city-details/city-details').then(
        m => m.CityDetails
      )
  },
  {
    path: 'about',
    component: About
  }
];