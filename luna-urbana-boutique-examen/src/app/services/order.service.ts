import { Injectable } from '@angular/core';
import { Order, OrderItem, OrderStatus } from '../models/order.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly dbName = 'LunaUrbanaDB';
  private readonly storeName = 'pedidos';
  private dbPromise: Promise<IDBDatabase>;

  constructor() { this.dbPromise = this.openDb(); }

  private openDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  private async getStore(mode: IDBTransactionMode): Promise<IDBObjectStore> {
    const db = await this.dbPromise;
    return db.transaction(this.storeName, mode).objectStore(this.storeName);
  }

  async getOrders(): Promise<Order[]> {
    const store = await this.getStore('readonly');
    return new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as Order[]).sort((a,b) => b.id - a.id));
      req.onerror = () => reject(req.error);
    });
  }

  async getOrder(id: number): Promise<Order | undefined> {
    const store = await this.getStore('readonly');
    return new Promise((resolve, reject) => {
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result as Order | undefined);
      req.onerror = () => reject(req.error);
    });
  }

  async saveOrder(order: Order): Promise<void> {
    const store = await this.getStore('readwrite');
    return new Promise((resolve, reject) => {
      const req = store.put(order);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async createOrder(cliente: string, telefono: string, product: Product, cantidad: number): Promise<Order> {
    const existing = await this.getOrders();
    const id = existing.length ? Math.max(...existing.map(o => o.id)) + 1 : 1;
    const item: OrderItem = {
      productId: product.id,
      nombre: product.nombre,
      cantidad,
      precioUnitario: product.precio,
      subtotal: product.precio * cantidad
    };
    const order: Order = {
      id,
      cliente,
      telefono,
      fecha: new Date().toISOString(),
      estado: 'Pendiente',
      items: [item],
      total: item.subtotal
    };
    await this.saveOrder(order);
    return order;
  }

  async updateStatus(id: number, estado: OrderStatus): Promise<Order | undefined> {
    const order = await this.getOrder(id);
    if (!order) return undefined;
    order.estado = estado;
    await this.saveOrder(order);
    return order;
  }
}
