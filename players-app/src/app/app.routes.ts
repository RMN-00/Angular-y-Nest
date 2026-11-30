import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./players/players.component').then((m) => m.PlayersComponent),
  },
  { path: '**', redirectTo: '' },
];
