import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Product } from '../models/product.model';
import { CatalogService } from '../services/catalog.service';
import { ProductCardComponent } from '../components/product-card.component';

@Component({
  selector: 'app-home', standalone: true, imports: [FormsModule, ProductCardComponent, RouterLink],
  template: `
    <section class="hero py-5 mb-5">
      <div class="container py-3">
        <div class="row align-items-center g-4">
          <div class="col-lg-7">
            <span class="badge bg-light text-dark mb-3">MODA · ESTILO · ACTITUD</span>
            <h1 class="display-4">Tu estilo empieza aquí</h1>
            <p class="lead">Explora Luna Urbana Boutique, selecciona una prenda y registra tu pedido de forma rápida.</p>
            <a routerLink="/registro" class="btn btn-light btn-lg">Crear un pedido</a>
          </div>
          <div class="col-lg-5 text-center"><div class="display-1">🌙✨👗</div></div>
        </div>
      </div>
    </section>

    <div class="container pb-4">
      <div class="row g-3 mb-4">
        <div class="col-md-4"><div class="stat"><strong>6</strong><div class="text-muted">Prendas disponibles</div></div></div>
        <div class="col-md-4"><div class="stat"><strong>Moda urbana</strong><div class="text-muted">Colección actual</div></div></div>
        <div class="col-md-4"><div class="stat"><strong>24/7</strong><div class="text-muted">Consulta de pedidos</div></div></div>
      </div>

      <h2 class="page-title mb-3">Catálogo</h2>
      <div class="card p-3 mb-4">
        <div class="row g-3">
          <div class="col-md-8">
            <label class="form-label">Buscar por nombre</label>
            <input class="form-control" [(ngModel)]="search" placeholder="Ej.: vestido, top, chaqueta...">
          </div>
          <div class="col-md-4">
            <label class="form-label">Filtrar por categoría</label>
            <select class="form-select" [(ngModel)]="category">
              <option value="Todas">Todas</option>
              @for (cat of categories; track cat) { <option [value]="cat">{{ cat }}</option> }
            </select>
          </div>
        </div>
      </div>

      @if (filteredProducts.length > 0) {
        <div class="row g-4">
          @for (product of filteredProducts; track product.id) {
            <div class="col-sm-6 col-lg-4"><app-product-card [product]="product" (selectProduct)="goToRegister($event)" /></div>
          }
        </div>
      } @else {
        <div class="alert alert-warning">No encontramos productos con esos criterios.</div>
      }
    </div>
  `
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  search = '';
  category = 'Todas';
  categories: string[] = [];

  constructor(private catalog: CatalogService, private router: Router) {}
  ngOnInit(): void { this.products = this.catalog.getProducts(); this.categories = [...new Set(this.products.map(p => p.categoria))]; }
  get filteredProducts(): Product[] {
    const term = this.search.trim().toLowerCase();
    return this.products.filter(p => p.nombre.toLowerCase().includes(term) && (this.category === 'Todas' || p.categoria === this.category));
  }
  goToRegister(product: Product): void { this.router.navigate(['/registro'], { queryParams: { productId: product.id } }); }
}
