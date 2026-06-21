import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Product } from '../models/product.model';

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Laptop Pro X', description: 'High-performance laptop for professionals', price: 1299.99, category: 'Electronics', stock: 15, imageUrl: 'https://placehold.co/300x200?text=Laptop', createdAt: '2024-01-10' },
  { id: 2, name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones', price: 299.99, category: 'Electronics', stock: 45, imageUrl: 'https://placehold.co/300x200?text=Headphones', createdAt: '2024-01-15' },
  { id: 3, name: 'Office Chair Deluxe', description: 'Ergonomic office chair with lumbar support', price: 449.99, category: 'Furniture', stock: 8, imageUrl: 'https://placehold.co/300x200?text=Chair', createdAt: '2024-02-01' },
  { id: 4, name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with tactile switches', price: 149.99, category: 'Electronics', stock: 30, imageUrl: 'https://placehold.co/300x200?text=Keyboard', createdAt: '2024-02-10' },
  { id: 5, name: 'Standing Desk', description: 'Height-adjustable standing desk 180cm', price: 699.99, category: 'Furniture', stock: 5, imageUrl: 'https://placehold.co/300x200?text=Desk', createdAt: '2024-02-20' },
];

let products = [...MOCK_PRODUCTS];
let nextId = 6;

@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts(): Observable<Product[]> {
    return of([...products]).pipe(delay(400));
  }

  getProduct(id: number): Observable<Product> {
    const product = products.find(p => p.id === id);
    if (!product) return throwError(() => new Error('Product not found'));
    return of({ ...product }).pipe(delay(300));
  }

  addProduct(product: Omit<Product, 'id' | 'createdAt'>): Observable<Product> {
    const newProduct: Product = {
      ...product,
      id: nextId++,
      createdAt: new Date().toISOString().split('T')[0],
    };
    products = [...products, newProduct];
    return of(newProduct).pipe(delay(400));
  }

  updateProduct(product: Product): Observable<Product> {
    products = products.map(p => (p.id === product.id ? { ...product } : p));
    return of({ ...product }).pipe(delay(400));
  }

  deleteProduct(id: number): Observable<number> {
    products = products.filter(p => p.id !== id);
    return of(id).pipe(delay(300));
  }
}
