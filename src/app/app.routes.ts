import { Routes } from '@angular/router';
import { GraciasComponent } from './pages/gracias/gracias';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'VocesToons | Voice Acting profesional para animación y medios',
  },
  {
    path: 'gracias',
    component: GraciasComponent,
    title: '¡Gracias por tu mensaje! | VocesToons',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
