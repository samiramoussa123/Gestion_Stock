// src/app/page/utilisateur/utilisateur.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UtilisateurRoutingModule } from './utilisateur-routing.module';
import { UtilisateurComponent } from './utilisateur/utilisateur.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    UtilisateurComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule, 
    UtilisateurRoutingModule
  ]
})
export class UtilisateurModule { }
