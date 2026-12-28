import { Injectable, signal } from '@angular/core';
import { Product } from './product.model';

@Injectable({ providedIn: 'root' })

export class ProductService {
  private readonly _products = signal<Product[]>([  { id: 1, 
      name: 'Wireless Headphones', 
      description: 'Noise cancelling, 30h battery',
      price: 129, 
      category: 'Electronics', 
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' 
    },
    { 
      id: 2, 
      name: 'Denim Jacket', 
      description: 'Classic fit, all seasons',
      price: 59, 
      category: 'Fashion', 
      stock: 3,
      imageUrl: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400' 
    },
    { 
      id: 3, 
      name: 'Coffee Mug', 
      description: 'Holds exactly one debugging session',
      price: 12, 
      category: 'Home', 
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1616241673111-508b4662c707?w=400' 
    },
    { 
      id: 4, 
      name: 'Mechanical Keyboard', 
      description: 'Loud enough to annoy your wholeteam',
      price: 89, 
      category: 'Electronics', 
      stock: 0,
      imageUrl: 'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=400' 
    },]);
  readonly products = this._products.asReadonly();
}