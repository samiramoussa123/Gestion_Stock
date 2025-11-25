import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { ProduitComponent } from './produit/produit.component';
import { ProduitRoutingModule } from './produit-routing.module';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    ProduitComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule, 
    ProduitRoutingModule,    
    FormsModule
  ]
})
export class ProduitModule { }
