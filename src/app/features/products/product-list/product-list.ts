import { Component, computed, effect, signal } from '@angular/core';
import { Category, Product } from '../product.model';
import { ProductCard } from '../product-card/product-card';
import { CartItem } from '../../cart/cart.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [ProductCard,CurrencyPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
constructor() {
  effect(() => {
    localStorage.setItem('cart', JSON.stringify(this.cart()));
  });
}

    products = signal<Product[]>([
     { id: 1, 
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
    },
  ]);


cart = signal<CartItem[]>(JSON.parse(localStorage.getItem('cart') || '[]'));

onAddToCart(product: Product) {
  this.cart.update(items => {
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      return items.map(i =>
        i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
      );
    }
    return [...items, { product, quantity: 1 }];
  });
}

cartCount = computed(() =>
  this.cart().reduce((sum, i) => sum + i.quantity, 0)
);

cartTotal = computed(() =>
  this.cart().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
);

filter = signal<Category | 'All'>('All');
sort = signal<'none' | 'low' | 'high'>('none');

visibleProducts = computed(() => {
  const f = this.filter();
  let list = f === 'All' ? this.products() : this.products().filter(p => p.category === f);
  if (this.sort() === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (this.sort() === 'high') list = [...list].sort((a, b) => b.price - a.price);
  return list;
});


}
