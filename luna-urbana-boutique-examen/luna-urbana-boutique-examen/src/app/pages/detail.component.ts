import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, DatePipe, NgClass } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Order, OrderStatus } from '../models/order.model';
import { OrderService } from '../services/order.service';

@Component({ selector: 'app-detail', standalone: true, imports: [CurrencyPipe, DatePipe, NgClass, RouterLink], template: `
<div class="container py-5">
  @if (notFound) {
    <div class="alert alert-warning"><h4>Pedido no encontrado</h4><p>El identificador solicitado no existe.</p><a class="btn btn-outline-dark" routerLink="/historial">Volver al historial</a></div>
  } @else if (order) {
    <div class="d-flex justify-content-between align-items-center mb-4"><div><h1 class="page-title">Pedido #{{ order.id }}</h1><p class="text-muted mb-0">Detalle de la operación</p></div><span class="status-badge" [ngClass]="statusClass(order.estado)">{{ order.estado }}</span></div>
    @if (message) { <div class="alert alert-success">{{ message }}</div> }
    <div class="row g-4">
      <div class="col-lg-8"><div class="card p-4"><h5>Datos del pedido</h5><div class="row g-3 mt-1"><div class="col-md-6"><small class="text-muted">Cliente</small><div>{{ order.cliente }}</div></div><div class="col-md-6"><small class="text-muted">Teléfono</small><div>{{ order.telefono }}</div></div><div class="col-md-6"><small class="text-muted">Fecha</small><div>{{ order.fecha | date:'dd/MM/yyyy HH:mm' }}</div></div><div class="col-md-6"><small class="text-muted">Total</small><div class="fw-bold">{{ order.total | currency:'BOB':'symbol':'1.2-2' }}</div></div></div><hr><h5>Productos</h5>@for (item of order.items; track item.productId) {<div class="d-flex justify-content-between border-bottom py-2"><span>{{ item.nombre }} × {{ item.cantidad }}</span><strong>{{ item.subtotal | currency:'BOB':'symbol':'1.2-2' }}</strong></div>}</div></div>
      <div class="col-lg-4"><div class="card p-4"><h5>Acción</h5>@if (order.estado === 'Pendiente') {<p class="text-muted small">Confirma o cancela el pedido. El cambio se guarda en IndexedDB.</p><button class="btn btn-success w-100 mb-2" (click)="changeStatus('Confirmado')">Confirmar pedido</button><button class="btn btn-outline-danger w-100" (click)="changeStatus('Cancelado')">Cancelar pedido</button>} @else {<div class="alert alert-light">Este pedido ya está {{ order.estado.toLowerCase() }} y no requiere otra acción.</div>}<a class="btn btn-outline-secondary w-100 mt-3" routerLink="/historial">Volver al historial</a></div></div>
    </div>
  }
</div>
` })
export class DetailComponent implements OnInit {
  order?: Order; notFound = false; message = '';
  constructor(private route: ActivatedRoute, private service: OrderService, private router: Router) {}
  async ngOnInit(): Promise<void> { const id = Number(this.route.snapshot.paramMap.get('id')); if (!Number.isInteger(id) || id <= 0) { this.notFound = true; return; } this.order = await this.service.getOrder(id); if (!this.order) this.notFound = true; }
  async changeStatus(status: OrderStatus): Promise<void> { if (!this.order) return; const updated = await this.service.updateStatus(this.order.id, status); if (updated) { this.order = updated; this.message = `El pedido #${updated.id} ahora está ${updated.estado}.`; } }
  statusClass(status: OrderStatus): string { return status === 'Pendiente' ? 'status-pendiente' : status === 'Confirmado' ? 'status-confirmado' : 'status-cancelado'; }
}
