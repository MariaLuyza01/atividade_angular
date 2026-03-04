import { Routes } from '@angular/router';
import { UsersList } from './pages/users-list/users-list';
import { UserDetail } from './pages/user-detail/user-detail';

export const routes: Routes = [

// Rota para a tela principal que mostra a lista de todos os contatos da API  
  { path: 'users', component: UsersList },

  //Rota que abre a página de um usuário específico usando o seu número de identificação
  { path: 'users/:id', component: UserDetail },

  //Se o usuário entrar no site sem digitar nada, ele é levado direto para a lista
  { path: '', redirectTo: '/users', pathMatch: 'full' },

  //Se o usuário digitar um link que não existe, ele volta para a lista (Regra de Fallback)
  { path: '**', redirectTo: '/users' }
];