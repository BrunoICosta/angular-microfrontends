export type Role = 'admin' | 'manager' | 'viewer';

export type Locale = 'pt-BR' | 'en';

export interface User {
  readonly id: string;
  readonly name: string;
  readonly role: Role;
}

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly price: number;
  readonly stock: number;
}

export interface CartLine {
  readonly productId: string;
  readonly name: string;
  readonly price: number;
  readonly quantity: number;
}

export interface Order {
  readonly id: string;
  readonly lines: readonly CartLine[];
  readonly total: number;
  readonly placedAt: number;
}
