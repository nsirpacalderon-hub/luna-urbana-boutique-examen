import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CatalogService } from '../services/catalog.service';
import { OrderService } from '../services/order.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-register', standalone: true, imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card p-4 p-md-5">
            <h1 class="page-title">Registrar pedido</h1>
            <p class="text-muted">Completa los datos y selecciona una prenda.</p>

            @if (successId) {
              <div class="alert alert-success">
                <strong>¡Pedido registrado!</strong> Tu pedido #{{ successId }} fue guardado correctamente en IndexedDB.
                <div class="mt-3"><a class="btn btn-success" [routerLink]="['/detalle', successId]">Ver detalle</a></div>
              </div>
            }

            <form [formGroup]="form" (ngSubmit)="save()" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Nombre completo *</label>
                  <input class="form-control" formControlName="cliente" [class.is-invalid]="invalid('cliente')">
                  @if (invalid('cliente')) { <div class="invalid-feedback">Ingresa tu nombre completo.</div> }
                </div>
                <div class="col-md-6">
                  <label class="form-label">Teléfono *</label>
                  <input class="form-control" formControlName="telefono" [class.is-invalid]="invalid('telefono')" placeholder="70000000">
                  @if (invalid('telefono')) { <div class="invalid-feedback">Ingresa un teléfono válido de 7 a 8 dígitos.</div> }
                </div>
                <div class="col-12">
                  <label class="form-label">Producto *</label>
                  <select class="form-select" formControlName="productId" [class.is-invalid]="invalid('productId')">
                    <option value="">Selecciona una prenda</option>
                    @for (product of products; track product.id) {
                      <option [value]="product.id" [disabled]="product.stock === 0">{{ product.nombre }} · {{ product.precio | currency:'BOB':'symbol':'1.2-2' }} · stock {{ product.stock }}</option>
                    }
                  </select>
                  @if (invalid('productId')) { <div class="invalid-feedback">Selecciona un producto.</div> }
                </div>
                <div class="col-md-6">
                  <label class="form-label">Cantidad *</label>
                  <input type="number" min="1" class="form-control" formControlName="cantidad" [class.is-invalid]="invalid('cantidad')">
                  @if (invalid('cantidad')) { <div class="invalid-feedback">La cantidad debe ser mayor que 0 y no superar el stock.</div> }
                </div>
                <div class="col-md-6">
                  <label class="form-label">Total</label>
                  <div class="form-control bg-light fw-bold">{{ total | currency:'BOB':'symbol':'1.2-2' }}</div>
                </div>
              </div>

              @if (errorMessage) { <div class="alert alert-danger mt-4">{{ errorMessage }}</div> }
              <div class="d-flex gap-2 mt-4">
                <button class="btn btn-luna" type="submit" [disabled]="saving">{{ saving ? 'Guardando...' : 'Guardar pedido' }}</button>
                <a class="btn btn-outline-secondary" routerLink="/">Cancelar</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent implements OnInit {
  products: Product[] = [];
  successId: number | null = null;
  errorMessage = '';
  saving = false;
  form = this.fb.group({
    cliente: ['', [Validators.required, Validators.minLength(3)]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{7,8}$/)]],
    productId: ['', Validators.required],
    cantidad: [1, [Validators.required, Validators.min(1)]]
  });

  constructor(private fb: FormBuilder, private catalog: CatalogService, private orders: OrderService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit(): void {
    this.products = this.catalog.getProducts();
    this.route.queryParamMap.subscribe(params => { const id = params.get('productId'); if (id) this.form.patchValue({ productId: id }); });
  }
  invalid(name: string): boolean { const c = this.form.get(name); return !!c && c.invalid && (c.dirty || c.touched); }
  get selectedProduct(): Product | undefined { return this.catalog.getProduct(Number(this.form.value.productId)); }
  get total(): number { return (this.selectedProduct?.precio ?? 0) * Number(this.form.value.cantidad ?? 0); }
  async save(): Promise<void> {
    this.errorMessage = ''; this.form.markAllAsTouched();
    const product = this.selectedProduct; const quantity = Number(this.form.value.cantidad ?? 0);
    if (this.form.invalid || !product) return;
    if (quantity > product.stock) { this.form.get('cantidad')?.setErrors({ stock: true }); this.errorMessage = `No hay suficiente stock. Disponible: ${product.stock}.`; return; }
    this.saving = true;
    try {
      const order = await this.orders.createOrder(this.form.value.cliente!, this.form.value.telefono!, product, quantity);
      this.successId = order.id;
      this.form.reset({ cantidad: 1, cliente: '', telefono: '', productId: '' });
    } catch { this.errorMessage = 'No fue posible guardar el pedido en IndexedDB.'; }
    finally { this.saving = false; }
  }
}
