import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Dashboard',
    loadComponent: () => import('./dashboard/pages/dashboard-page/dashboard-page'),
    children: [
      {
        path: 'inicio',
        title: 'Inicio',
        loadComponent: () => import('./dashboard/pages/prueba-page/prueba-page'),
      },
      {
        path: '**',
        redirectTo: 'inicio'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
