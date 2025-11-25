// src/app/page/utilisateur/utilisateur-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UtilisateurComponent } from './utilisateur/utilisateur.component';  // <-- corrigé le chemin

const routes: Routes = [
  { path: '', component: UtilisateurComponent }  // chemin vide pour le lazy loading
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UtilisateurRoutingModule { }
