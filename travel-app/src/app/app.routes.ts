import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CityDetails } from './pages/city-details/city-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'city/:id', component: CityDetails },
  { path: 'about', component: About },
];
import { About } from './pages/about/about';

