import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="card product-card h-100">
      <img class="product-image" [src]="product().imagen" [alt]="product().nombre">
      <div class="card-body d-flex flex-column">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <h5 class="card-title mb-1">{{ product().nombre }}</h5>
          <span class="badge text-bg-light">{{ product().categoria }}</span>
        </div>
        <p class="text-muted small flex-grow-1">{{ product().descripcion }}</p>
        <div class="d-flex justify-content-between align-items-center mb-3">
          <strong class="fs-5">{{ product().precio | currency:'BOB':'symbol':'1.2-2' }}</strong>
          <span class="small" [class.text-danger]="product().stock <= 2">Stock: {{ product().stock }}</span>
        </div>
        <button class="btn btn-luna w-100" (click)="selectProduct.emit(product())" [disabled]="product().stock === 0">
          Seleccionar
        </button>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  product = input.required<Product>();
  selectProduct = output<Product>();
}
