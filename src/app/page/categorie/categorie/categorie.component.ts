import { Component, OnInit } from '@angular/core';
import { Categorie } from 'src/app/model/categorie';
import { CategorieService } from 'src/app/service/categorie.service';

@Component({
  selector: 'app-categorie',
  templateUrl: './categorie.component.html',
  styleUrls: ['./categorie.component.css']
})
export class CategorieComponent implements OnInit {
  categories: Categorie[] = [];
  selectedCategorie: Categorie = { id: 0, nom: '' };
  newCategorie: Categorie = { id: 0, nom: '' };

  constructor(private categorieService: CategorieService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // Dans votre composant TypeScript

  // Charger toutes les catégories
  loadCategories(): void {
    this.categorieService.getCategorie().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error(err)
    });
  }


  getActiveCategories(): number {
  return this.categories.length; // Ou votre logique pour les catégories actives
}

  // Ajouter une catégorie
  addCategorie(): void {
    this.categorieService.addCategorie(this.newCategorie).subscribe({
      next: (data) => {
        this.categories.push(data);
        this.newCategorie = { id: 0, nom: '' };
        (document.getElementById('closeAddModal') as HTMLButtonElement).click();
      },
      error: (err) => console.error(err)
    });
  }

  // Préparer la modification
  openUpdateModal(categorie: Categorie): void {
    this.selectedCategorie = { ...categorie }; // clone pour ne pas modifier directement
  }

  // Modifier une catégorie
  updateCategorie(): void {
    this.categorieService.updateCategorie(this.selectedCategorie).subscribe({
      next: (data) => {
        const index = this.categories.findIndex(c => c.id === data.id);
        if (index !== -1) this.categories[index] = data;
        (document.getElementById('closeUpdateModal') as HTMLButtonElement).click();
      },
      error: (err) => console.error(err)
    });
  }

  // Supprimer une catégorie
  deleteCategorie(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
      this.categorieService.deleteCategorie(id).subscribe({
        next: () => this.categories = this.categories.filter(c => c.id !== id),
        error: (err) => console.error(err)
      });
    }
  }
}
