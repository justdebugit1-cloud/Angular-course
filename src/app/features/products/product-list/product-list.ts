import { Component, computed, effect, inject, signal } from '@angular/core';
import { Category, Product } from '../product.model';
import { ProductCard } from '../product-card/product-card';
import { CartItem } from '../../cart/cart.model';
import { CurrencyPipe } from '@angular/common';
import { ProductService } from '../product.service';
import { CartService } from '../../cart/cart.service';

@Component({
  imports: [ProductCard,CurrencyPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
constructor() {
  effect(() => {
    localStorage.setItem('cart', JSON.stringify(this.cart.items()));
  });
}

private productService = inject(ProductService);
cart = inject(CartService);
products = this.productService.products;
loading = this.productService.loading;

onAddToCart(product: Product) {
  this.cart.add(product);
}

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
