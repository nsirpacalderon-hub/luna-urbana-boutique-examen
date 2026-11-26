export type OrderStatus = 'Pendiente' | 'Confirmado' | 'Cancelado';

export interface OrderItem {
  productId: number;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Order {
  id: number;
  cliente: string;
  telefono: string;
  fecha: string;
  estado: OrderStatus;
  items: OrderItem[];
  total: number;
}
