import { Component, OnInit } from '@angular/core';
import { DatePipe, DecimalPipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Order, OrderStatus } from '../models/order.model';
import { OrderService } from '../services/order.service';

@Component({ selector: 'app-history', standalone: true, imports: [DatePipe, DecimalPipe, NgClass, RouterLink, FormsModule], template: `
<div class="container py-5">
  <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
    <div><h1 class="page-title mb-1">Historial de pedidos</h1><p class="text-muted mb-0">Consulta tus operaciones guardadas.</p></div>
    <a class="btn btn-luna" routerLink="/registro">+ Nuevo pedido</a>
  </div>
  <div class="card p-3 mb-4"><div class="row align-items-center"><div class="col-md-5"><label class="form-label">Filtrar por estado</label><select class="form-select" [(ngModel)]="status"><option value="Todos">Todos</option><option value="Pendiente">Pendiente</option><option value="Confirmado">Confirmado</option><option value="Cancelado">Cancelado</option></select></div></div></div>
  @if (filteredOrders.length > 0) {
    <div class="table-responsive card"><table class="table table-hover align-middle mb-0"><thead><tr><th>Pedido</th><th>Cliente</th><th>Fecha</th><th>Total</th><th>Estado</th><th></th></tr></thead><tbody>
      @for (order of filteredOrders; track order.id) {
        <tr><td>#{{ order.id }}</td><td>{{ order.cliente }}</td><td>{{ order.fecha | date:'dd/MM/yyyy HH:mm' }}</td><td>Bs {{ order.total | number:'1.2-2' }}</td><td><span class="status-badge" [ngClass]="statusClass(order.estado)">{{ order.estado }}</span></td><td><a class="btn btn-sm btn-outline-dark" [routerLink]="['/detalle', order.id]">Ver detalle</a></td></tr>
      }
    </tbody></table></div>
  } @else { <div class="alert alert-info">No hay pedidos guardados con ese estado.</div> }
</div>
` })
export class HistoryComponent implements OnInit {
  orders: Order[] = []; status = 'Todos';
  constructor(private service: OrderService) {}
  async ngOnInit(): Promise<void> { this.orders = await this.service.getOrders(); }
  get filteredOrders(): Order[] { return this.orders.filter(o => this.status === 'Todos' || o.estado === this.status); }
  statusClass(status: OrderStatus): string { return status === 'Pendiente' ? 'status-pendiente' : status === 'Confirmado' ? 'status-confirmado' : 'status-cancelado'; }
}
