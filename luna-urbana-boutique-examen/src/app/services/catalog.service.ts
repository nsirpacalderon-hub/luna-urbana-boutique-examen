import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly products: Product[] = [
    { id: 1, nombre: 'Vestido Noche Urbana', categoria: 'Vestidos', precio: 220, stock: 6, descripcion: 'Vestido elegante con detalles brillantes para una salida especial.', imagen: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80' },
    { id: 2, nombre: 'Top Luna', categoria: 'Tops', precio: 95, stock: 10, descripcion: 'Top moderno de corte urbano para combinar con jeans o falda.', imagen: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=80' },
    { id: 3, nombre: 'Chaqueta Street', categoria: 'Chaquetas', precio: 280, stock: 4, descripcion: 'Chaqueta versátil con inspiración streetwear.', imagen: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80' },
    { id: 4, nombre: 'Falda Brillo', categoria: 'Faldas', precio: 150, stock: 8, descripcion: 'Falda con acabado brillante para looks de noche.', imagen: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=80' },
    { id: 5, nombre: 'Body Estrella', categoria: 'Tops', precio: 120, stock: 7, descripcion: 'Body de diseño elegante con detalles contemporáneos.', imagen: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80' },
    { id: 6, nombre: 'Pantalón Cargo', categoria: 'Pantalones', precio: 190, stock: 5, descripcion: 'Pantalón cargo cómodo con estilo urbano.', imagen: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80' }
  ];

  getProducts(): Product[] { return [...this.products]; }
  getProduct(id: number): Product | undefined { return this.products.find(p => p.id === id); }
}
