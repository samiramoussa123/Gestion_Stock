import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './layout/admin/admin.component';
import { UserComponent } from './layout/user/user.component';
import { LoginComponent } from './page/login/login.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'profile', 
    loadChildren: () => import('./page/profile/profile.module').then(m => m.ProfileModule)
  },
  { 
    path: 'register', 
    loadChildren: () => import('./page/register/register.module').then(m => m.RegisterModule) 
  },
  { 
    path: 'user', 
    component: UserComponent 
  }, 
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { 
        path: 'produit', 
        loadChildren: () => import('./page/produit/produit.module').then(m => m.ProduitModule) 
      },
      { 
        path: 'utilisateur', 
        loadChildren: () => import('./page/utilisateur/utilisateur.module').then(m => m.UtilisateurModule) 
      },
      { 
        path: 'categorie', 
        loadChildren: () => import('./page/categorie/categorie.module').then(m => m.CategorieModule) 
      },
      { 
        path: '', 
        redirectTo: 'produit', 
        pathMatch: 'full' 
      }
    ]
  },
  { path: '**', redirectTo: 'login' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }