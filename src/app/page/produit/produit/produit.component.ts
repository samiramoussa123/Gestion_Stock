import { Component, OnInit } from '@angular/core';
import { Produit } from 'src/app/model/produit';
import { ProduitService } from 'src/app/service/produit.service';
import { Categorie } from 'src/app/model/categorie';
import { CategorieService } from 'src/app/service/categorie.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent implements OnInit {

  products: Produit[] = [];
  categories: Categorie[] = [];
  product: Produit = this.getEmptyProduct();
  showAddEditModal = false;
  isEditMode = false;

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadCategories() {
    this.categorieService.getCategorie().subscribe(
      (res: Categorie[]) => this.categories = res,
      (err: HttpErrorResponse) => console.error('Erreur chargement catégories:', err)
    );
  }

  loadProducts() {
    this.produitService.getProduit().subscribe(
      (res: Produit[]) => this.products = res,
      (err: HttpErrorResponse) => console.error('Erreur chargement produits:', err)
    );
  }

  getEmptyProduct(): Produit {
    return { id: 0, nom: '', description: '', prix: '', categorie: null };
  }

  openModalForAdd() {
    this.product = this.getEmptyProduct();
    this.isEditMode = true;
    this.showAddEditModal = true;
  }

  openModalForEdit(product: Produit) {
    this.product = { ...product };
    this.isEditMode = true;
    this.showAddEditModal = true;
  }

  openModalForDetails(product: Produit) {
    this.product = { ...product };
    this.isEditMode = false;
    this.showAddEditModal = true;
  }

  saveProduct() {
    if (!this.product) return;

    if (this.product.id === 0) {
      // Création
      this.produitService.createProduit(this.product).subscribe(
        (res: Produit) => {
          this.products.push(res);
          this.closeModal();
        },
        (err: HttpErrorResponse) => console.error('Erreur création produit:', err)
      );
    } else {
      // Mise à jour
      this.produitService.updateProduit(this.product).subscribe(
        (res: Produit) => {
          const index = this.products.findIndex(p => p.id === res.id);
          if (index > -1) this.products[index] = res;
          this.closeModal();
        },
        (err: HttpErrorResponse) => console.error('Erreur mise à jour produit:', err)
      );
    }
  }

  deleteProduct(product: Produit) {
    if (confirm(`Voulez-vous vraiment supprimer le produit ${product.nom} ?`)) {
      this.produitService.deleteProduit(product.id).subscribe(
        () => this.products = this.products.filter(p => p.id !== product.id),
        (err: HttpErrorResponse) => console.error('Erreur suppression produit:', err)
      );
    }
  }

  closeModal() {
    this.showAddEditModal = false;
    this.product = this.getEmptyProduct();
  }
}
