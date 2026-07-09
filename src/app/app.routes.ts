import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./connexion/connexion.component')
        .then(m => m.ConnexionComponent)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./connexion/connexion.component')
        .then(m => m.ConnexionComponent)
  },

  {
    path: 'client',
    loadComponent: () =>
      import('./client/client.component')
        .then(m => m.ClientComponent)
  }

];