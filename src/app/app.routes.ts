
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'equipamentos',
    loadComponent: () =>
      import('./features/equipamentos/pages/equipamentos-list/equipamentos-list')
        .then(m => m.EquipamentosList)
  },
  {
    path: 'manutencoes',
    loadComponent: () =>
      import('./features/manutencoes/pages/manutencoes-list/manutencoes-list')
        .then(m => m.ManutencoesList)
  },
  {
    path: 'usuarios',
    loadComponent: () =>
      import('./features/usuarios/pages/usuarios-list/usuarios-list')
        .then(m => m.UsuariosList)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
